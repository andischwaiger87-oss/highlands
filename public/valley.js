// One weather front travels across the entire valley. The clock stops with
// gameplay, so neither a long reading session nor a hidden tab skips a sighting.
function smooth(a,b,n){
 const p=clamp((n-a)/(b-a),0,1)
 return p*p*(3-2*p)
}
function lightAt(minutes){
 return smooth(300,425,minutes)*(1-smooth(1140,1300,minutes))
}
function newFront(first=false){
 const start=28+Math.random()*48,end=start+40+Math.random()*58
 return {start,end,age:0,storm:Math.random()<.26,dry:!first&&Math.random()<.27,rumble:false}
}
const valley={t:0,seconds:0,front:newFront(true),cloud:0,rain:0,day:1,flash:0,boltX:0,
 reduced:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
function weatherAt(front,storyRain){
 const {age,start,end,storm}=front
 const cloud=smooth(start-25,start+8,age)*(1-smooth(end-5,end+29,age))
 const rain=front.dry&&!storm?0:smooth(start,start+13,age)*(1-smooth(end-13,end,age))
 return {
  cloud:Math.max(storyRain?.7:0,cloud),
  rain:Math.max(storyRain?.57:0,rain*(storm?1:.64)),
  flash:storm?Math.max(0,1-Math.abs(age-start-21)/1.1)**2:0
 }
}
function lightScene(){
 const id=s.place,day=lightAt(s.min+valley.seconds/5)
 valley.day=day
 const shade=indoor()?.19:id==='cave'?.24:id==='summit'?.2:.48
 const light=1-shade*(1-day)+(id==='summit'?.14*day:0)
 const filter='brightness('+light+') saturate('+(.75+.25*day)+') hue-rotate('+10*(1-day)+'deg)'
 land.style.filter=filter
 world.style.setProperty?.('--ambient',filter)
 figure.style.filter='brightness('+(.32+.68*light-.08*valley.cloud)+')'
 $('#people').style.filter=filter
}
function advanceValley(dt,walking){
 valley.t+=dt
 valley.seconds+=dt
 if(valley.seconds>=5){
  valley.seconds-=5
  s.min=(s.min+1)%1440
  if(!s.min)s.day++
  time()
  if(s.min%6===0)save(false)
 }
 if(valley.front.age>valley.front.end+38)valley.front=newFront()
 const f=valley.front
 f.age+=dt
 Object.assign(valley,weatherAt(f,done('heart')&&s.day===(s.rainDay||1)))
 valley.boltX=.32+.42*hash(f.start)
 if(f.storm&&!f.rumble&&f.age>f.start+24){
  f.rumble=true
  if(s.place!=='cave')natureNote('thunder',valley.boltX*100,62)
 }
 advanceWildlife(dt)
 waitForMoment(dt,walking)
}
function windowMask(id){
 ctx.beginPath()
 if(id==='house'){
  for(const [a,b] of [[.338,.414],[.436,.632],[.657,.733]])ctx.rect(a*w,.188*h,(b-a)*w,.307*h)
 }else{
  ctx.moveTo(.39*w,.507*h);ctx.lineTo(.39*w,.23*h)
  ctx.bezierCurveTo(.4*w,.057*h,.697*w,.057*h,.708*w,.23*h)
  ctx.lineTo(.708*w,.507*h);ctx.closePath()
 }
 ctx.clip()
}
// The room stays warm. Only the glass gets rain and reflected sky.
function paintFront(id){
 const {day,cloud,rain,flash,reduced}=valley,t=valley.t
 const inside=indoor(),cave=id==='cave',night=1-day
 ctx.save()
 if(inside)windowMask(id)
 if(cave){
  glow(.416*w,.14*h,.12*w,.42*h,'#fff7c0',day*(1-cloud*.79)*.34)
  glow(.215*w,.74*h,.23*w,.14*h,'#00cbf7',night*.34)
  ctx.restore();return
 }
 const cool=ctx.createLinearGradient(0,0,0,h*.93)
 cool.addColorStop(0,'#0c2246');cool.addColorStop(.52,'#304874');cool.addColorStop(1,'#0e293a')
 ctx.fillStyle=cool;ctx.globalAlpha=(inside?.72:.36)*night+.26*cloud
 ctx.fillRect(0,0,w,h)
 ctx.globalAlpha=1
 if(id==='summit'||id==='isle')glow(w*.57,0,w*.7,h*.46,'#9ccfff',.46*day)
 if(inside)glow(w*.53,h*.24,w*.26,h*.43,'#ffecbc',day*(1-cloud)*.25)
 if(!inside&&id!=='wood'&&night>.1){
  for(let i=0;i<60;i++){
   const [a,b,c]=weatherPoints[i]
   const u=.33+a*.41
   const v=b*(.13+.14*sin(PI*a))
   glow(w*u,h*v,1+c*1.6,1+c*1.6,'#dcf6ff',night*(1-cloud)*(.6+.25*sin(t*2+i)))
  }
 }
 if(cloud>.01){
  const n=lowEffects?8:18
  for(let i=0;i<n;i++){
   const [a,b,c]=weatherPoints[i]
   const u=phase(a+t*(.008+c*.006))*1.9-.45
   glow(w*u,h*((inside?.17:0)+b*.21),w*(.18+.26*c),h*(.067+b*.12),i%3?'#1e3447':'#9aafbe',cloud*(id==='wood'?.07:.19))
  }
 }
 if(!reduced&&flash>0)glow(w*valley.boltX,h*.21,w*.29,h*.31,'#dee7ff',.37*flash)
 if(rain>.01){
  const n=lowEffects?105:290
  const breeze=.23+.1*sin(t*.9)
  ctx.strokeStyle='#c1e3fe';ctx.lineWidth=Math.max(.65,h/1050)
  ctx.globalAlpha=rain*(inside?.57:.42)
  ctx.beginPath()
  for(let i=0;i<n;i++){
   const [a,b,c]=weatherPoints[i],speed=.64+c*.77
   const X=w*phase(a+t*speed*.106),Y=h*phase(b+t*speed),L=h*speed*(inside?.008:.015)
   ctx.moveTo(X,Y);ctx.lineTo(X+L*breeze,Y+L)
  }
  ctx.stroke()
  if(lakeZones[id]){
   const [top,bottom,left,right]=lakeZones[id]
   for(let i=0;i<24;i++){
    const [a,b,c]=weatherPoints[310+i],age=phase(c+t*1.6)
    ctx.globalAlpha=rain*.6*(1-age)
    ctx.beginPath();ctx.ellipse(w*(left+.07+(right-left-.12)*a),h*(top+b*(bottom-top)),h*.015*age,h*.003*age,0,0,TAU);ctx.stroke()
   }
  }
 }
 ctx.restore()
}
