// Screen-relative heading, clockwise from north. Author the right-facing
// half of the turntable once and reflect it on the left.
const sheets=['north','northeast','walk','southeast','south']
const strides=sheets.map((_,i)=>'step'+i)
const gait={vx:0,vy:0,angle:0,goal:0,phase:0,heading:0,turnRate:0,rest:0,looked:false}
function actorHeight(depth=y){
 return s.place==='library'?55+(depth-89)*.55:s.place==='house'?49+(depth-78)*.52:17+(depth-floor())*1.04
}
function stopMotion(reset=false){
 gait.vx=gait.vy=gait.turnRate=gait.rest=0
 gait.looked=false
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
 // Brake into the last direction instead of snapping through the front view.
 const speed=Math.min(11.4,Math.sqrt(Math.abs(delta)*161))
 gait.turnRate=Math.min(speed,gait.turnRate+dt*105)
 const limit=dt*gait.turnRate
 gait.angle+=clamp(delta,-limit,limit)
 gait.angle=Math.atan2(sin(gait.angle),cos(gait.angle))
 gait.heading=direction(gait.angle,16)
}
const poses={}
let lastDraw='',requested=null
function preloadPoses(){
 for(const name of ['maeve','idle','turn',...strides,'reach']){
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
// Torso centres measured in thousandths of sprite height. Correct the
// changes of camera framing between sheets without blending silhouettes.
const centres={
 turn:[10,-5,-6,2],idle:[5,8,10,-2],maeve:[3],
 step1:[-5,-4,5,19,3,2,2,24],step2:[14,10,14,22,23,23,23,18],
 step3:[-10,-15,-6,-3,-8,-5,-6,-3]
}
const strideTiming=[0,.66,2.0,3.54,4,4.66,6,7.54]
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
 const center=centres[name]?.[index]??0
 const sole=name==='step1'&&index%4===3?14:name==='idle'?5:0
 c.drawImage(img,sw*index,0,sw,sh,-dw/2-center,sole,dw,1000)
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
 // Give the passing leg more time than the two similar contact poses.
 const step=gait.phase*2%8
 let sample=Math.floor(step)
 if(view>=1&&view<=3){
  sample=0
  while(sample<7&&strideTiming[sample+1]<=step)sample++
 }
 const index=n%2?Math.floor(sector/2):moving?sample:standing
 const backup=moving&&!(n%2)?sheets[view]:idle
 if(moving&&!(n%2)&&!poses[name].complete)loadFallback(view)
 requested={name,index,left:n>8,backup,backupIndex:backup===idle?standing:Math.floor(gait.phase)%4}
 paint(requested)
 // Keep the sole on the ground. Weight transfer varies the contact shadow.
 const pressure=moving?.79+.21*cos(gait.phase*PI):1
 hero.style.setProperty?.('--contact',String(pressure))
 hero.dataset.heading=String(n)
 hero.classList.toggle('moving',moving)
}
function faceSpot(sp,dt){
 const encounter=encounters[sp[4]]
 const [a,b]=encounter?.look||sp
 // Sight starts near eye level. Keep some depth for subjects behind
 // Maeve even when their heads are lower than hers in the panorama.
 const dx=(a-x)*w
 let dy=(b-y)*h
 if(encounter){
  const height=actorHeight()*h
  // Only part of a flying bird's elevation represents horizontal distance.
  dy=Math.min((dy+height*.9)*.65,-height*.55)
 }
 if(Math.hypot(dx,dy)>1)turnToward(dt,Math.atan2(dx,-dy))
 pose(false)
 return Math.cos(gait.goal-gait.angle)>.999
}
function noticeNearby(dt){
 gait.rest+=dt
 const hint=traces[s.place]
 if(hint&&!seen(hint[3])&&!glimpse&&gait.rest>1.1){
  const [a,b]=approachPoint(spots[s.place].find(sp=>sp[4]===hint[3]))
  if(Math.hypot(x-a,y-b)<9)revealTrace()
 }
 if(valley.reduced||gait.looked||gait.rest<1.6||near==null)return
 const sp=spots[s.place][near]
 if(sp&&sp[4][0]!=='@')gait.looked=faceSpot(sp,dt)
}
// Velocity is measured in scene percentages per second. Normalize key vectors
// so a diagonal step covers the same ground as a straight one.
function walkFrame(dt,render=true){
 if(building)return false
 let dx=Number(!!(held.d||held.arrowright))-Number(!!(held.a||held.arrowleft))
 let dy=Number(!!(held.s||held.arrowdown))-Number(!!(held.w||held.arrowup))
 if(dx||dy)target=null
 if(target?.arrived){
  arrival(dt,target.spot)
  return false
 }
 if(target){dx=target.a-x;dy=target.b-y}
 let length=Math.hypot(dx,dy)
 const speed=((s.place==='house'||s.place==='library')?28:22+(y-floor())*.38)*(held.shift?1.38:1)
 let desired=target?Math.min(speed,Math.sqrt(length*510)):speed
 const gain=1-Math.exp(-dt*(length?13:19))
 if(length){
  dx/=length;dy/=length
  turnToward(dt,Math.atan2(dx,-dy))
  // Plant the leading foot before accelerating into a sharp turn.
  const facing=cos(gait.goal-gait.angle)
  desired*=smooth(-.28,.94,facing)
  gait.looked=false;gait.rest=0
 }else turnToward(dt)
 gait.vx+=(dx*desired-gait.vx)*gain;gait.vy+=(dy*desired-gait.vy)*gain
 let vx=gait.vx,vy=gait.vy
 if(target&&(length<.28||length<=(vx*dx+vy*dy)*dt)){
  x=target.a;y=target.b
  const sp=target.spot
  gait.vx=gait.vy=0
  if(sp){
   target.arrived=true
   arrival(dt,sp)
  }else{target=null;stopMotion()}
  return false
 }
 let ox=x,oy=y
 ;[x,y]=onGround(x+vx*dt,y+vy*dt)
 const distance=Math.hypot(x-ox,y-oy)
 if(distance<.0005||!dt||(!length&&Math.hypot(vx,vy)<.7)){
  if(!length)gait.vx=gait.vy=0
  if(render)pose(false)
  return false
 }
 // The same footfall must cover less screen space in the distance.
 // Use the changing projected height and foreshorten steps along the path.
 const stride=actorHeight()*.405
 const travelled=Math.hypot((x-ox)*w/h,(y-oy)*1.23)
 const cadence=clamp(travelled/(dt*stride),1.75,held.shift?3.5:2.74)
 const old=gait.phase
 const weight=clamp(Math.hypot(vx,vy)/(speed*.76),0,1)
 gait.phase+=2*dt*cadence*weight
 if(Math.floor(gait.phase/2)!==Math.floor(old/2))groundContact(gait.phase%4<2?1:-1)
 if(render)pose(weight>.18)
 return true
}

// A short, interruptible ground inspection. The soles stay anchored while
// the torso lowers. Each source row has a different baseline.
function arrival(dt,sp){
 const id=sp[4],find=groundFind(sp)
 if(find&&!valley.reduced&&poses.reach?.naturalWidth&&poses.reach.complete&&
    !s.packed.includes(id)&&!done(id)){
  const left=find[0]<x
  if(target.bend===undefined){
   const angle=(left?-1:1)*PI/2
   turnToward(dt,angle)
   pose(false)
   if(cos(angle-gait.angle)<.999)return
   target.bend=0
  }
  target.bend+=dt
  const frames=[0,1,2,3,4,5,5,5,4,3,2,1,0]
  const index=frames[Math.floor(target.bend/.085)]
  if(index!==undefined){
   requested={name:'reach',index,left}
   paintReach(index,left)
   return
  }
 }else if(!valley.reduced){
  if(!faceSpot(sp,dt))return
  // Let the player see the turn before the discovery panel opens.
  if(encounters[id]){
   target.observing=(target.observing||0)+dt
   if(target.observing<.42)return
  }
 }
 target=null;stopMotion();interact(id)
}
function paintReach(index,left){
 const token='reach:'+index+':'+left
 if(lastDraw===token)return
 const c=figure.getContext('2d')
 const y0=index<3?0:551,base=index<3?542:1012
 const foot=[249,219,196,226,199,176][index]
 const k=1.84
 c.save()
 c.clearRect(0,0,figure.width,figure.height)
 c.translate(figure.width/2,990)
 if(left)c.scale(-1,1)
 c.drawImage(poses.reach,index%3*512,y0,512,base-y0+6,-foot*k,(y0-base)*k,512*k,(base-y0+6)*k)
 c.restore()
 lastDraw=token
}
