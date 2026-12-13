// Screen-relative heading, clockwise from north. Author the right-facing
// half of the turntable once and reflect it on the left.
const sheets=['north','northeast','walk','southeast','south']
const strides=sheets.map((_,i)=>'step'+i)
const gait={vx:0,vy:0,angle:0,goal:0,phase:0,heading:0}
function stopMotion(reset=false){
 gait.vx=gait.vy=0
 if(reset){gait.goal=gait.heading=gait.angle=gait.phase=0}
 else gait.heading=direction(gait.angle)*2
 pose(false)
}
// Normalize even after arbitrarily many left turns. The % operator alone
// returns negative remainders in JavaScript.
function direction(angle,count=8){
 if(!Number.isFinite(angle))return 0
 return ((Math.round(angle*count/(2*PI))%count)+count)%count
}
function turnToward(dt,angle){
 // Keep a stable walking view near sector boundaries. The eight half-views
 // between them are for turns, never held for a whole walking cycle.
 if(angle!==undefined&&cos(angle-gait.goal)<cos(PI/8+.035))
  gait.goal=direction(angle)*PI/4
 const delta=Math.atan2(sin(gait.goal-gait.angle),cos(gait.goal-gait.angle))
 const limit=dt*10.4
 gait.angle+=clamp(delta,-limit,limit)
 gait.angle=Math.atan2(sin(gait.angle),cos(gait.angle))
 gait.heading=direction(gait.angle,16)
}
const poses={}
let lastDraw='',requested=null
function preloadPoses(){
 for(const name of ['maeve','idle','turn',...strides]){
  const img=new Image()
  poses[name]=img
  img.onload=()=>{
   if(requested?.name===name||requested?.backup===name)paint(requested)
   else if(!lastDraw&&name==='maeve')paint({name,index:0,left:false})
  }
  if(strides.includes(name))img.onerror=()=>loadFallback(strides.indexOf(name))
  img.src='img/'+name+'.webp'
 }
}
function loadFallback(view){
 const name=sheets[view]
 if(poses[name])return
 const img=poses[name]=new Image()
 img.onload=()=>{if(requested?.backup===name)paint(requested)}
 img.src='img/'+name+'.webp'
}
function paint({name,index,left,backup,backupIndex}){
 if(!poses[name]?.naturalWidth||!poses[name].complete){
  if(!backup)return
  name=backup;index=backupIndex
 }
 const img=poses[name]
 if(!img?.naturalWidth||!img.complete)return
 const token=name+':'+index+':'+left
 if(lastDraw===token)return
 const c=figure.getContext('2d')
 const sw=img.naturalWidth/(name==='maeve'?1:strides.includes(name)?8:4),sh=img.naturalHeight
 const dw=sw*1000/sh
 // Paint only decoded, complete frames. Never remove the previous frame
 // while fetching another direction or loading the idle sheet.
 c.save()
 c.clearRect(0,0,figure.width,figure.height)
 c.translate(figure.width/2,0)
 if(left)c.scale(-1,1)
 c.drawImage(img,sw*index,0,sw,sh,-dw/2,0,dw,1000)
 c.restore()
 figure.style.backgroundImage='none'
 lastDraw=token
}
function pose(moving){
 let n=gait.heading
 if(!Number.isInteger(n)||n<0||n>15)n=gait.heading=0
 const sector=Math.min(n,16-n),view=Math.round(sector/2)
 const idle=view===0?'maeve':'idle',standing=Math.max(0,view-1)
 const name=n%2?'turn':moving?strides[view]:idle
 const index=n%2?Math.floor(sector/2):moving?Math.floor(gait.phase*2)%8:standing
 const backup=moving&&!(n%2)?sheets[view]:idle
 if(moving&&!(n%2)&&!poses[name].complete)loadFallback(view)
 requested={name,index,left:n>8,backup,backupIndex:backup===idle?standing:Math.floor(gait.phase)%4}
 paint(requested)
 figure.style.translate=moving?'0 '+(-.88*Math.pow(sin(gait.phase*PI/2),2))+'%':'0 0'
 hero.dataset.heading=String(n)
 hero.classList.toggle('moving',moving)
}
function stepSound(){
 const stone=['cave','isle','summit'].includes(s.place)
 tone(s.place==='house'?136:stone?110:87,.112,.13,0,.49)
 tone(stone?360:190,.075,.045,.02,.31)
}
// Velocity is measured in scene percentages per second. Normalize key vectors
// so a diagonal step covers the same ground as a straight one.
function walkFrame(dt,render=true){
 if(building)return false
 let dx=Number(!!(held.d||held.arrowright))-Number(!!(held.a||held.arrowleft))
 let dy=Number(!!(held.s||held.arrowdown))-Number(!!(held.w||held.arrowup))
 if(dx||dy)target=null
 if(target){dx=target.a-x;dy=target.b-y}
 let length=Math.hypot(dx,dy)
 const speed=((s.place==='house'||s.place==='library')?28:22+(y-floor())*.38)*(held.shift?1.38:1)
 let desired=target?Math.min(speed,Math.sqrt(length*510)):speed
 const gain=1-Math.exp(-dt*(length?14:23))
 if(length){
  dx/=length;dy/=length
  turnToward(dt,Math.atan2(dx,-dy))
  // Plant the leading foot before accelerating into a sharp turn.
  desired*=.3+.7*Math.max(0,cos(gait.goal-gait.angle))
 }else turnToward(dt)
 gait.vx+=(dx*desired-gait.vx)*gain;gait.vy+=(dy*desired-gait.vy)*gain
 let vx=gait.vx,vy=gait.vy
 if(target&&(length<.28||length<=Math.hypot(vx,vy)*dt)){
  x=target.a;y=target.b
  const sp=target.spot;target=null
  stopMotion()
  if(sp)interact(sp[4])
  return false
 }
 let ox=x,oy=y
 x=clamp(x+vx*dt,6,94);y=clamp(y+vy*dt,floor(),108)
 const distance=Math.hypot(x-ox,y-oy)
 if(distance<.0005||!dt){
  if(!length)gait.vx=gait.vy=0
  if(render)pose(false)
  return false
 }
 let last=gait.phase
 gait.phase+=distance/Math.max(3.2,speed/(held.shift?6.6:4.85))
 if(Math.floor(gait.phase/2)!==Math.floor(last/2))stepSound()
 // Let the trailing foot catch up while coasting to a stop.
 if(!length&&Math.hypot(vx,vy)<speed*.17)gait.phase=Math.floor(gait.phase/2)*2+1
 if(render)pose(true)
 return true
}
