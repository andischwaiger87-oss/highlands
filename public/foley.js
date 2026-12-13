// Short, layered sound effects. Use the existing noise buffer and mute bus.
// Keep these independent of the ambient bed, which fades when a panel opens.
const effectVolume=()=>clamp(study.effects??.8,0,1)
function foley(kind,item='',pan=0){
 if(!audio||!nature||!s.sound||!effectVolume()||document.hidden||openingActive)return
 const now=audio.currentTime,amount=effectVolume()*(currentVoice?.52:1)
 const out=audio.createStereoPanner?.()
 if(out){out.pan.value=clamp(pan,-1,1);out.connect(master)}
 function pulse(hz,end,vol,delay,duration,noise=false,attack=.006){
  const at=now+delay
  const src=noise?audio.createBufferSource():audio.createOscillator()
  const color=noise?audio.createBiquadFilter():src
  if(noise){
   src.buffer=nature.noise
   color.type='bandpass';color.Q.value=.85;src.connect(color)
  }
  color.frequency.setValueAtTime(hz,at)
  color.frequency.exponentialRampToValueAtTime(end,at+duration)
  const g=audio.createGain()
  g.gain.setValueAtTime(.00001,at)
  g.gain.linearRampToValueAtTime(vol*amount,at+attack)
  g.gain.exponentialRampToValueAtTime(.00001,at+duration)
  color.connect(g);g.connect(out||master)
  if(noise)src.start(at,Math.random()*4)
  else src.start(at)
  src.stop(at+duration+.01)
 }
 const rub=(hz,end,vol,delay,duration,attack=.035)=>pulse(hz,end,vol,delay,duration,true,attack)
 function clasp(t){
  rub(3650,1400,.32,t,.062,.002)
  pulse(1870,1260,.075,t,.051)
  pulse(410,180,.135,t+.033,.088)
  rub(2200,640,.22,t+.032,.068,.002)
 }
 function material(t){
  if(['heather','eagle','owl','unicorn','desk','portrait'].includes(item)){
   rub(3100,1250,.19,t,.29)
   rub(4900,3600,.10,t+.084,.18)
  }else if(['raven','circle','box','alien','knight'].includes(item)){
   for(const [f,v] of [[1210,.083],[2610,.035],[3890,.016]])pulse(f,f,v,t,.34)
   pulse(1730,1730,.053,t+.076,.24)
  }else if(['tower','arch','dawn','heart','pool','reunion'].includes(item)){
   pulse(987,987,.089,t,.46);pulse(2494,2494,.043,t+.009,.29)
  }else{
   rub(1100,375,.29,t,.11,.004);pulse(285,128,.15,t,.14)
  }
 }
 switch(kind){
  case 'pour':
   rub(1620,670,.23,0,1.05,.11);rub(3330,2210,.12,.17,.72,.07)
   for(let i=0;i<8;i++)pulse(510+i*27,803+i*41,.026,.13+i*.093,.12)
   pulse(1470,1470,.049,1,.44);pulse(2450,2450,.018,1.04,.38);break
  case 'wick':rub(4200,1600,.19,0,.26,.015);rub(950,380,.16,.07,.45);break
  case 'pack':
   rub(920,2350,.28,0,.255,.045)
   rub(1660,490,.32,.115,.39,.066)
   material(.19)
   pulse(145,65,.2,.26,.18)
   rub(780,1410,.25,.32,.29,.075)
   clasp(.52)
   break
  case 'bag':rub(510,1780,.33,0,.34,.058);clasp(.085);break
  case 'inspect':material(0);break
  case 'fit':material(0);rub(265,690,.32,.09,.38,.064);clasp(.31);break
  case 'locked':pulse(211,82,.12,0,.15);rub(880,275,.17,.08,.19);break
  case 'page':
   rub(4100,1660,.12,0,.24,.055);rub(1100,2800,.21,.057,.29,.087);rub(770,430,.18,.21,.15)
   break
  case 'wood':
   pulse(188,83,.145,0,.22);rub(580,335,.31,.025,.31)
   pulse(326,238,.048,.067,.34);rub(760,310,.27,.3,.135,.006);break
  case 'stone':
   rub(490,210,.295,0,.32);rub(1920,760,.12,.021,.17);pulse(129,63,.12,.15,.235);break
  case 'dial':rub(1290,620,.17,0,.085,.003);pulse(365,143,.082,.008,.068);break
  case 'splash':
   rub(2550,720,.26,0,.22,.014);pulse(455,932,.109,.024,.185)
   pulse(705,1350,.048,.107,.144);break
  case 'step':{
   const hard=['rock','boards','gravel'].includes(item),soft=item==='rug'
   const r=.9+Math.random()*.2
   pulse((hard?148:106)*r,57,soft?.054:.117,0,.134)
   rub(hard?920:570,240,soft?.09:.20,.008,.13,.009)
   if(item==='boards')pulse(223*r,184,.044,.022,.171)
   else if(!soft)rub((item==='grass'?3200:2190)*r,950,.105,.032,.205,.03)
   if(item==='gravel'||item==='rock')rub(3300*r,1250,.104,.074,.091,.004)
   if(valley.rain>.3&&!indoor())rub(3580,1420,.116,.016,.225)
   break
  }
 }
}
