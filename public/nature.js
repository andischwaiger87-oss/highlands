// Fixed-size sound bed. Each source shares one noise buffer but starts at a
// different offset. Only the balance changes as Maeve moves through a scene.
const soundMap={
 glen:[63,65,880,.084], shore:[39,72,1120,.16], wood:[77,68,1850,.175],
 cave:[9,72,1250,.19],isle:[12,70,920,.122],summit:[86,72,420,.15],
 house:[14,85,530,.115],library:[56,91,380,.048]
}
let nature
function soundDirection(u,v){
 const dx=(u-x)/34,dz=(v-y)/28
 return {pan:clamp(dx,-.95,.95),level:1/Math.sqrt(1+dx*dx+dz*dz)}
}
function spatial(gain){
 const panner=audio.createStereoPanner?.()
 if(panner)gain.connect(panner).connect(nature.bus)
 else gain.connect(nature.bus)
 return panner
}
function startNature(){
 const noise=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate)
 const a=noise.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 nature={bus:audio.createGain(),noise,next:0,note:3}
 nature.bus.connect(master)
 function bed(offset){
  const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
  gain.gain.value=0;filter.Q.value=.5;source.buffer=noise;source.loop=true
  source.connect(filter).connect(gain)
  const panner=spatial(gain)
  source.start(0,offset)
  return {gain,panner,filter}
 }
 nature.breeze=bed(0);nature.local=bed(1.7);nature.rain=bed(3.75)
}
function mixNature(){
 if(!nature||nature.next>audio.currentTime)return
 const now=audio.currentTime,t=valley.t
 nature.next=now+.10
 const level=opened==='pool'||!s.sound?0:currentVoice?.2:modal.open?.38:1
 nature.bus.gain.setTargetAtTime(level,now,.095)
 const id=s.place,[u,v,freq,amount]=soundMap[id]
 const open=id==='house'&&s.home.window
 const shelter=indoor()&&!open||id==='cave'
 const swell=.74+.24*sin(t*1.36)+.18*cos(t*.81)
 function mix(node,hz,gain,pan){
  node.filter.frequency.setTargetAtTime(hz,now,.34)
  node.gain.gain.setTargetAtTime(Math.max(0,gain),now,.27)
  node.panner?.pan.setTargetAtTime(pan,now,.17)
 }
 const local=soundDirection(u,v),glass=soundDirection(id==='library'?55:49,85)
 mix(nature.local,freq,amount*local.level*(id==='wood'?1:swell),local.pan)
 mix(nature.breeze,shelter?310:610+220*sin(t*.71),shelter?.035:.105+.045*gust(t,.4)+.036*valley.cloud,.42*sin(t*.28))
 mix(nature.rain,shelter?1250:3900,valley.rain*(id==='cave'?.019:open?.32*glass.level:indoor()?.13*glass.level:.095),indoor()?glass.pan:.15*cos(t*.24))
 if(nature.note<t&&!modal.open){
  nature.note=t+2+Math.random()*6
  if(id==='house')natureNote('crackle',14,84)
  else if(id==='cave')natureNote('drop',18+Math.random()*30,74)
  else if(id==='wood'&&valley.day<.35)natureNote('owl',14,69)
  else if(!shelter&&valley.day>.5&&valley.rain<.35&&Math.random()<.42)natureNote('chirp',Math.random()*100,58)
 }
}
// Short envelopes finish by themselves, including the tail of distant thunder.
function natureNote(type,u,v){
 if(!nature||!s.sound||document.hidden||openingActive||modal.open)return
 const {pan,level}=soundDirection(u,v)
 function note(f,end,duration,volume,delay=0,noise=false){
  const at=audio.currentTime+delay,gain=audio.createGain(),panner=spatial(gain)
  if(panner)panner.pan.value=pan
  const src=noise?audio.createBufferSource():audio.createOscillator()
  const tone=noise?audio.createBiquadFilter():src
  if(noise){src.buffer=nature.noise;src.connect(tone)}
  tone.frequency.setValueAtTime(f,at);tone.frequency.exponentialRampToValueAtTime(end,at+duration)
  tone.connect(gain);gain.gain.setValueAtTime(.00001,at)
  gain.gain.linearRampToValueAtTime(volume*level,at+duration*.12)
  gain.gain.exponentialRampToValueAtTime(.00001,at+duration)
  src.start(at);src.stop(at+duration)
 }
 switch(type){
  case 'thunder':note(265,57,4.7,indoor()?.22:.54,0,true);note(153,64,3,.22,.73,true);break
  case 'crackle':note(2300,760,.09,.16,0,true);note(1570,430,.16,.08,.14,true);break
  case 'drop':note(660,1280,.21,.062);note(1180,1240,.41,.023,.24);break
  case 'owl':note(493,407,.9,.09);note(442,414,1.3,.065,.88);note(442,414,1,.024,1.26);break
  case 'raven':case 'eagle':note(940,500,.54,.15,0,true);note(1120,650,.35,.08,.44,true);break
  case 'deer':case 'fox':case 'flutter':note(950,430,.57,.23,0,true);note(1400,540,.39,.11,.24,true);break
  case 'chirp':note(1670,2620,.19,.04);note(2280,1650,.29,.04,.16);break
  case 'answer':note(659,659,1.35,.067);note(988,988,2.1,.058,.81);break
 }
}
