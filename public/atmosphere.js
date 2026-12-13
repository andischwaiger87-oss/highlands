// Ambient effects use a perspective plane for the lake, ballistic spray and embers,
// and separate wind fields for the drifting layers of mist.
const {sin,cos,PI}=Math
const TAU=2*PI
const phase=(n)=>n-Math.floor(n)
const hash=i=>phase(sin(i*12.23)*972.49)
const weatherPoints=Array.from({length:500},(_,i)=>[hash(i+1),hash(i+527),hash(i+1081)])
const lakeZones={
 glen:[.43,.57,.45,.75,.661],
 shore:[.476,.647,.345,.626,.597],
 isle:[.521,.602,.56,.73,.695],
 cave:[.69,.815,.07,.45,.218]
}
function ringlets(t,id){
 const [top,bottom,left,right,sun]=lakeZones[id]
 ctx.save()
 ctx.beginPath();ctx.moveTo(w*left,h*top);ctx.lineTo(w*right,h*top);ctx.lineTo(w*(right-.05),h*bottom)
 ctx.lineTo(w*(left+.095),h*bottom);ctx.closePath();ctx.clip()
 ctx.lineWidth=Math.max(.65,h/950)
 // Wavelets grow towards the viewer. Glitter follows the angle of the sun.
 for(let i=0;i<350;i++){
  const [a,b,c]=weatherPoints[i]
  let z=phase(b+t*(.029+.035*c)),u=left+(right-left)*a
  const X=w*(u+.004*sin(t*1.6+c*44)),Y=h*(top+(bottom-top)*z*z)
  let k=(.3+z)*(.35+c),glint=Math.exp(-Math.pow((sun-u)/(.016+.024*z),2))
  let p=.5+.5*cos(t*(2+3*c)+18*a+42*z)
  ctx.strokeStyle=i%4===0?'#344750':id==='cave'?'#86f9ff':'#fff6d8'
  ctx.globalAlpha=sin(z*PI)*p*(.17+.77*glint)
  ctx.beginPath();ctx.moveTo(X-w*.009*k,Y);ctx.quadraticCurveTo(X,Y-1.6*k,X+w*.009*k,Y);ctx.stroke()
 }
 for(let i=0;i<5;i++){
  const age=phase(t*.22+i*.247)
  ctx.strokeStyle='#eeffff';ctx.globalAlpha=.5*(1-age)
  ctx.beginPath();ctx.ellipse(w*(left+(right-left)*(.28+i*.106)),h*(top+(bottom-top)*(.41+.19*sin(i*7))),age*h*.046,age*h*.008,0,0,TAU);ctx.stroke()
 }
 ctx.restore()
}
function glow(X,Y,rx,ry,col,opacity){
 ctx.save();ctx.translate(X,Y);ctx.scale(rx,ry)
 const g=ctx.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,col);g.addColorStop(1,col+'00')
 ctx.globalAlpha=clamp(opacity,0,1);ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2)
 ctx.restore()
}
function mist(t,id){
 let line={glen:.354,shore:.41,wood:.52,isle:.45,cave:.69,summit:.395}[id]
 let center=id==='cave'?.24:id==='wood'?.44:.565
 for(let i=1;i<=29;i++){
  let [a,b,c]=weatherPoints[i]
  let age=phase(t*.022+a)
  const X=w*(center+(age-.5)*.51),Y=h*(line+.08*(b-.5)+.011*sin(t*.4+i))
  glow(X,Y,w*(.047+.12*c),h*(.015+.025*b),id==='cave'?'#78dfe7':id==='summit'?'#89b9e4':'#fffdf7',(.06+.13*c)*sin(PI*age))
 }
}
// The chimney sits just above the roof at (14.9%, 28.7%). Keep the base
// anchored and let older smoke spread and drift left into the existing haze.
function plume(t){
 for(let i=0;i<60;i++){
  const [a,b,c]=weatherPoints[i],p=phase(t*(.14+.025*b)+a)
  const curl=.014*p*sin(9*p-t*1.16)+.006*sin(14*p-t*.65)*p
  const X=.149-(.092+.029*gust(t,.15))*p*p+curl+(c-.5)*(.006+.027*p)
  const Y=.287-.215*p+.015*p*sin(7*p+.8*t+a)
  const r=(.005+.035*p)*(.78+.46*b)
  const opacity=Math.min(1,p*22)*Math.pow(1-p,1.35)
  glow(X*w,Y*h,r*w,r*h*1.85,i%4?'#f7f4ed':'#adb8c3',opacity*.32)
 }
}
function falls(t,id){
 const cave=id==='cave'
 const x0=cave?.09:.795,top=cave?0:.105,drop=cave?.70:.355
 ctx.save();ctx.strokeStyle=cave?'#9aefff':'#ffffff'
 for(let i=0;i<132;i++){
  const [a,b,c]=weatherPoints[i],p=phase(b+t*(.78+.38*c)),q=p*p
  const X=w*(x0+(a-.5)*(cave?.12:.051)-.045*q),Y=h*(top+drop*q)
  ctx.lineWidth=.5+c*1.3;ctx.globalAlpha=.26*sin(PI*p)
  ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X-.003*w*q,Y+h*.032*p);ctx.stroke()
  const u=phase(t*1.2+b),sprayX=w*(x0-.045+(a-.5)*.11*u),sprayY=h*(top+drop-.17*u*(1-u)*c)
  ctx.globalAlpha=.4*(1-u);ctx.fillStyle='#ddfaff';ctx.fillRect(sprayX,sprayY,1.3,1.3)
 }
 ctx.restore()
 glow((x0-.045)*w,h*(top+drop),.076*w,.082*h,'#dafaff',.24+.085*sin(t*4))
}
function ember(t){
 const warmth=.18+.025*sin(t*2.7)+.018*cos(t*4.5)
 glow(.144*w,.56*h,h*.26,h*.25,'#ffa34d',warmth)
 glow(.142*w,.55*h,w*.065,h*.095,'#ffb457',.19+.03*sin(t*4))
 // Let sparks fade in and out instead of flashing when a particle recycles.
 for(let i=0;i<14;i++){
  const [a,b,c]=weatherPoints[i],p=phase(t*(.22+c*.18)+b)
  const X=.144+.078*(a-.5)+.007*p*sin(t*2+i)
  glow(w*X,h*(.58-p*(.09+.055*c)),h*.0019,h*.004,'#ffbe63',.68*sin(PI*p))
 }
 for(let i=0;i<18;i++){
  const p=phase(t*.31+i/18)
  glow(w*(.141+.009*sin(p*9-.9*t)),h*(.53-.096*p),w*(.005+.019*p),h*.026,'#e4d6c6',.062*sin(p*PI))
 }
}
function wings(t,id){
 const sky=id!=='wood'
 for(let i=1;i<=(sky?7:4);i++){
  const speed=.034+i*.0001,beat=t*(sky?5.8:19)+i,side=sin(beat),L=(3.5+i*.86)*h/870
  const flee=sky?0:1-smooth(5,22,Math.hypot(x-33,y-70))
  const X=sky?w*(phase(t*speed+.2)-.08)+i*w*.023:w*(.33+.21*sin(.44*t+i)+.046*sin(t*1.1)+flee*.08*cos(i*4))
  const Y=sky?h*(.155+.033*sin(t*.63+i*.32)+.009*Math.abs(4-i)):h*(.67+.1*sin(t*.75+i)+.024*sin(t*2.9+i)-flee*.19)
  ctx.save();ctx.translate(X,Y);ctx.rotate(.2*cos(t+i))
  ctx.fillStyle=sky?'#161e24d9':i%2?'#fbe3ad':'#cd9458'
  for(let sign of [-1,1]){
   ctx.save();ctx.scale(sign,1);ctx.beginPath()
   ctx.moveTo(-1,0)
   if(sky){
    ctx.quadraticCurveTo(L*.35,-L*(.33+.52*side),L*1.16,-L*.86*side)
    ctx.quadraticCurveTo(L*.53,-L*(.09+.39*side),0,L*.19)
   }else{
    ctx.scale(.57+.41*side,1)
    ctx.bezierCurveTo(L,-L*1.5,L*1.8,L*.32,0,L*.23)
    ctx.bezierCurveTo(L*1.7,L*.3,L*.34,L*1.6,0,0)
   }
   ctx.fill();ctx.restore()
  }
  ctx.restore()
 }
}
function drift(t,id){
 for(let i=0;i<(id==='wood'?30:14);i++){
  const [a,b,c]=weatherPoints[i],age=phase(t*(.046+.056*c)+b)
  let X=w*(a-.22+.52*age+.073*sin(t*.83+i)+.034*gust(t,a)),Y=h*(-.03+1.14*age+.025*cos(t*2+i))
  if(id!=='wood'&&X>w*.33&&Y<h*.62)continue
  let l=h*(.003+.006*c)
  ctx.save();ctx.translate(X,Y);ctx.rotate(t*(1+c)+i)
  ctx.fillStyle=i%3?'#dda754':'#9e5729';ctx.globalAlpha=.45+.45*c
  ctx.beginPath();ctx.ellipse(0,0,l,l*(.1+.36*Math.abs(sin(4*t+i))),0,0,TAU);ctx.fill();ctx.restore()
 }
}
function northernLights(t,id){
 const intensity=(1-.84*valley.day)*(1-.9*valley.cloud)
 if(id==='summit'){
  ctx.save();ctx.globalCompositeOperation='screen'
  for(let i=0;i<100;i++){
   let u=i*.008+.035,v=.18+.047*sin(u*13+t*.81)+.024*sin(u*27+t*.67),height=.17+.069*cos(8*u+t)
   glow(u*w,(v-height*.5)*h,w*.019,h*height,'#35ffc0',intensity*.095*(1+sin(u*18+t)))
  }
  ctx.restore()
  glow(w*.492,h*.57,h*.154,h*.19,'#99f4ff',.20+.13*sin(t*2.8))
 }
 for(let i=0;i<65;i++){
  const [a,b,c]=weatherPoints[i],pulse=sin(t*(1+c*2)+28*b)
  if(pulse>.57)glow(w*a,h*b*.254,3+c*2,3+c*2,'#deefff',intensity*(pulse-.45))
 }
 const v=phase(t/14)
 if(v<.13){
  let X=w*(.6-.28*v/.13),Y=h*(.06+.19*v/.13)
  ctx.save();ctx.strokeStyle='#b9fffd';ctx.globalAlpha=intensity*sin(PI*v/.13);ctx.beginPath()
  ctx.moveTo(X,Y);ctx.lineTo(X+w*.048,Y-h*.032);ctx.stroke();ctx.restore()
 }
}
function sunbeams(t,id){
 const [u,v]=id==='glen'?[.921,.208]:id==='wood'?[.332,.079]:[.684,.106]
 ctx.save();ctx.globalCompositeOperation='screen'
 let intensity=(.11+.06*sin(t*.73))*valley.day*(1-valley.cloud)
 glow(w*u,v*h,h*.21,h*.21,'#ffd174',intensity*1.5)
 for(let i=0;i<6;i++){
  const [a,b,c]=weatherPoints[i],X=u*w,Y=v*h
  let beam=ctx.createLinearGradient(X,Y,X,h*.82)
  beam.addColorStop(0,'#ffecb5');beam.addColorStop(1,'#ffecb500')
  ctx.globalAlpha=intensity*(.28+.58*b);ctx.fillStyle=beam
  let end=X+w*((id==='wood'?.08:-.36)+a*.35+.032*sin(t*.39+i))
  ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(end,h*.86);ctx.lineTo(end+w*(.022+.067*c),h*.86);ctx.fill()
 }
 ctx.restore()
}
// Two lights cross paths, wait for each other, then leave together.
function companions(t,id){
 if(moment.age)return
 let period=(seen('unicorn')||seen('alien'))?75:118
 let age=phase((t+4)/period)*period
 if(age>13||id==='house')return
 let p=age/13,k=sin(PI*p),spread=.16*Math.pow(1-p,3)+.016
 let u=.355+p*.33,v=(id==='wood'||id==='cave'?.535:.3)+.046*sin(8*p)
 for(let j of [-1,1]){
  const X=(u+j*spread*cos(age*1.65))*w,Y=(v+j*.019*sin(age*1.65))*h
  let col=j>0?'#61fff7':'#fff0bf'
  glow(X,Y,26,26,col,k*.56);glow(X,Y,6,6,col,k)
  ctx.fillStyle=col;ctx.globalAlpha=k;ctx.beginPath();ctx.arc(X,Y,2,0,TAU);ctx.fill();ctx.globalAlpha=1
 }
}
function animateScene(t,id){
 const night=valley.day<.41
 const outside=['wood','glen','shore'].includes(id)
 if(outside)hillWeather(t,id,night)
 if(id==='library'||id==='house')hearthLight(t,id)
 if(id==='library'){
  for(const [u,v] of [[.145,.59],[.448,.43],[.466,.477],[.478,.485],[.81,.15]]){
   glow(w*u,h*v,h*.053,h*.086,'#ffb033',.29+.12*sin(14*t+u*50)+.04*cos(27*t))
  }
  for(let i=0;i<11;i++){
   let age=phase(t*.48+i*.09)
   glow(w*(.68+age*.012*sin(6*age-t*1.3)),h*(.525-age*.11),w*.008,h*.019,'#f3eddf',.14*(1-age))
  }
  return
 }
 if(lakeZones[id])ringlets(t,id)
 if(id==='house'){ember(t);return}
 mist(t,id)
 if(id==='glen')plume(t)
 if(outside){
  if(!night){sunbeams(t,id);if(valley.rain<.38)wings(t,id)}
  drift(t,id)
 }
 if(id==='wood'||id==='cave')falls(t,id)
 if(id==='isle'||id==='summit')northernLights(t,id)
 if(id==='isle'&&done('tower'))crescent(t)
 companions(t,id)
}

// A brief pass above the island after finding the lens. One short and one
// long light repeat the signal from the cottage telescope.
function crescent(t){
 const a=phase(t/36)*36
 if(a>9)return
 const k=a/9
 const X=w*(.91-.33*k),Y=h*(.12+.053*sin(PI*k)-.18*k**8)
 const flash=(a>3&&a<3.22)||(a>3.74&&a<4.64)
 const r=h*.018
 ctx.save()
 ctx.translate(X,Y);ctx.rotate(.2-.36*k)
 ctx.globalAlpha=Math.min(1,a,9-a)
 ctx.beginPath();ctx.moveTo(-r,0)
 ctx.quadraticCurveTo(0,r*.17,r,-r*.55)
 ctx.quadraticCurveTo(0,r*.88,-r,0)
 ctx.fillStyle='#cedef3';ctx.fill()
 if(flash)glow(0,r*.13,r*1.7,r*1.7,'#88fff9',.85)
 ctx.restore()
}

// A passing gust crosses the hillside before it reaches the foreground.
function gust(t,u){
 return .38*sin(t*.81-u*6)+.24*sin(t*1.72-u*11)+.54*Math.pow(.5+.5*cos(t*.57-u*4),4)
}
function hillWeather(t,id,night){
 const breeze=gust(t,.4)
 if(!night){
  ctx.save()
  const lane=phase(t/32)*1.8-.4
  ctx.translate(w*lane,h*.37);ctx.rotate(-.16)
  const shade=ctx.createLinearGradient(-w*.38,0,w*.38,0)
  shade.addColorStop(0,'#1d334900');shade.addColorStop(.39,'#182c4536')
  shade.addColorStop(.6,'#28354521');shade.addColorStop(1,'#21345300')
  ctx.fillStyle=shade;ctx.fillRect(-w*.38,-h*.6,w*.76,h*1.4);ctx.restore()
 }else{
  // Resting clusters light up in succession, close to the ground.
  for(let i=0;i<24;i++){
   const [a,b,c]=weatherPoints[70+i],p=sin(t*(1+c)+i*13)
   if(p<.25)continue
   const X=w*(a+.021*sin(t*.6+i)),Y=h*(.57+.26*b+.03*cos(.96*t+i))
   glow(X,Y,10,10,'#f3d87c',.52*p*p)
   glow(X,Y,2,2,'#fff6bb',p)
  }
 }
 if(id==='glen'){
  for(const u of [.192,.296])glow(w*u,h*.508,w*.027,h*.052,'#ffb950',(.26+.04*sin(t*4+u*40))*(night?2:.78))
 }
 // Seed heads are rooted along both sides of the trail.
 ctx.save();ctx.lineCap='round'
 const count=lowEffects?38:94
 for(let i=0;i<count;i++){
  const [a,b,c]=weatherPoints[105+i]
  const u=i%2?.02+.30*a:.72+.29*a
  const v=.78+.25*b+.028*sin(u*30)
  const X=w*u,Y=h*v,L=h*(.018+.056*c)*(.68+b*.52)
  const pressure=gust(t,u)+.15*sin(t*3+i)+breeze*.27
  const lean=L*(.5-a+.52*pressure),tip=Y-L+Math.abs(lean)*.23
  ctx.globalAlpha=(.28+.5*c)*(night?.44:1)
  ctx.strokeStyle=id==='wood'?'#6c8139':i%4?'#a69849':'#64462f';ctx.lineWidth=Math.max(.65,L*.022)
  ctx.beginPath();ctx.moveTo(X,Y);ctx.quadraticCurveTo(X+lean*.19,Y-L*.7,X+lean,tip);ctx.stroke()
  ctx.strokeStyle=id==='wood'?'#b8badd':i%4?'#e4be71':'#db86a7';ctx.lineWidth=Math.max(1,L*.045)
  ctx.beginPath();ctx.moveTo(X+lean,tip);ctx.lineTo(X+lean*1.2,tip-L*.115);ctx.stroke()
 }
 ctx.restore()
}
function hearthLight(t,id){
 const library=id==='library'
 const x0=library?.564:.49,y0=library?.28:.382
 const strength=(.5+.23*sin(.46*t)+.18*cos(.71*t))*(.12+.88*valley.day)*(1-.78*valley.cloud)
 glow(w*x0,y0*h,w*.19,h*.25,'#ffc980',.16*strength)
 for(let i=0;i<22;i++){
  const [a,b,c]=weatherPoints[176+i],p=phase(b+t*(.034+.022*c))
  const X=(x0+(a-.5)*.32+.019*sin(t*.85+i))*w,Y=(y0+.39-.38*p)*h
  glow(X,Y,1.3+2*c,1.3+2*c,'#fff2bb',.86*sin(p*PI)*strength)
 }
 if(!library){
  // Firelight on the wooden floor beyond the hearth.
  glow(w*.16,h*.77,w*.18,h*.073,'#ff962c',.13+.018*cos(4.5*t)+.022*sin(2.7*t))
 }
}
