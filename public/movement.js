// Screen-relative heading, clockwise from north. Author the right-facing
// half of the turntable once and reflect it on the left.
const sheets=['north','northeast','walk','southeast','south']
const gait={vx:0,vy:0,angle:0,phase:0,heading:0,step:0}
function stopMotion(reset=false){
 gait.vx=gait.vy=0
 if(reset){gait.heading=0;gait.angle=0;gait.phase=0}
 pose(false)
}
function pose(moving){
 if(!moving&&gait.lastIdle===gait.heading)return
 gait.lastIdle=moving?-1:gait.heading
 const n=gait.heading,view=Math.min(n,8-n)
 let name=moving?sheets[view]:view===0?'maeve':'idle'
 const wide=name==='walk',single=name==='maeve'
 let index=moving?Math.floor(gait.phase)%4:view-1
 const width=single?100:wide?114.68:86.23
 figure.style.width=width+'%';figure.style.left=(100-width)/2+'%'
 figure.style.backgroundImage='url(img/'+name+'.webp)'
 figure.style.backgroundSize=single?'100% 100%':'400% 100%'
 figure.style.backgroundPosition=single?'center':(index*100/3)+'% center'
 figure.style.transform=n>4?'scaleX(-1)':'none'
 hero.style.marginTop=moving?(-.008*Math.pow(sin(gait.phase*PI/2),2)*hero.offsetHeight)+'px':'0'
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
function walkFrame(dt){
 if(building)return false
 let dx=Number(!!(held.d||held.arrowright))-Number(!!(held.a||held.arrowleft))
 let dy=Number(!!(held.s||held.arrowdown))-Number(!!(held.w||held.arrowup))
 if(dx||dy)target=null
 if(target){dx=target.a-x;dy=target.b-y}
 let length=Math.hypot(dx,dy)
 const speed=(s.place==='house'?28:22+(y-floor())*.38)*(held.shift?1.38:1)
 let desired=target?Math.min(speed,Math.sqrt(length*510)):speed
 const gain=1-Math.exp(-dt*(length?14:23))
 if(length){dx/=length;dy/=length}
 gait.vx+=(dx*desired-gait.vx)*gain;gait.vy+=(dy*desired-gait.vy)*gain
 let vx=gait.vx,vy=gait.vy
 if(target&&(length<.28||length<=Math.hypot(vx,vy)*dt)){
  x=target.a;y=target.b
  const sp=target.spot;target=null
  stopMotion(!!sp)
  if(sp)interact(sp[4])
  return false
 }
 let ox=x,oy=y
 x=clamp(x+vx*dt,6,94);y=clamp(y+vy*dt,floor(),108)
 const distance=Math.hypot(x-ox,y-oy)
 if(distance<.0005||!dt){
  if(!length)gait.vx=gait.vy=0
  if(length&&distance<.0001)gait.heading=(Math.round(Math.atan2(dx,-dy)*4/PI)+8)%8
  pose(false)
  return false
 }
 const angle=Math.atan2(x-ox,oy-y)
 const delta=Math.atan2(sin(angle-gait.angle),cos(angle-gait.angle))
 gait.angle+=clamp(delta,-16*dt,16*dt)
 gait.heading=(Math.round(gait.angle*4/PI)+8)%8
 let last=gait.phase
 gait.phase+=distance/Math.max(3.2,speed/(held.shift?6.6:4.85))
 if(Math.floor(gait.phase/2)!==Math.floor(last/2))stepSound()
 pose(true)
 return true
}

