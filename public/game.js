'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const shapes={
 cup:'M3 6h13v6a6.5 6.5 0 0 1-13 0zM16 7h2a3.5 3.5 0 0 1 0 7h-2M2 21h18M7 1v2m5-2v2',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 play:'M7 4l13 8-13 8z',
 music:'M9 17V5l12-2v12M9 9l12-2M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0M21 15a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0',
 voice:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8',
 books:'M3 3h4v18H3zM8 3h4v18H8zM14 5l4-1 4 16-4 1zM3 7h4m1 9h4',
 film:'M2 4h20v16H2zM6 4v16M18 4v16M2 9h4m-4 6h4m12-6h4m-4 6h4M10 9l4 3-4 3z',
 save:'M4 3h12l5 5v13H3V3zM7 3v6h9V3M7 21v-8h10v8',
 controls:'M2 5h20v14H2zM5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m3 0h1m3 0h1m3 0h1M8 15h8',
 warning:'M12 2L1 21h22zM12 9v5m0 3v.2',
 exit:'M11 3H4v18h7M9 12h13m-5-5 5 5-5 5',
 pen:'M3 21l8-8M6 17Q5 4 22 2L17 11l-5 1 3 2-3 3Z',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',
 book:'M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1',
 bag:'M5 9Q5 4 12 4t7 5v11q0 2-2 2H7q-2 0-2-2zM9 4V3q3-3 6 0v1M5 12H3v7h2m14-7h2v7h-2M8 14h8v5H8zM9 9h6',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
 menu:'M4 6h16M4 12h16M4 18h16',full:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 house:'M2 11l10-9 10 9M5 9v12h14V9M9 21v-8h6v8M17 6V3h2v5',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.2 2.2m11.6 11.6L20 20M4 20l2.2-2.2M17.8 6.2 20 4',
 moon:'M19 16A10 10 0 0 1 8 3a10 10 0 1 0 13 13z',
 star:'M12 1q1 10 11 11-10 1-11 11Q11 13 1 12 11 11 12 1z',
 goal:'M12 1l9 11-9 11-9-11zM12 7l4 5-4 5-4-5zM1 12h3m16 0h3',
 water:'M2 7q3-3 7 0t7 0 6 0M2 12q3-3 7 0t7 0 6 0M2 17q3-3 7 0t7 0 6 0',
 mountain:'M1 20 9 5l5 8 3-5 6 12zM6 11l3 2 2-3',
 rune:'M12 2v20M12 12 5 5v7l7 7 7-7V5z',
 leaf:'M4 19C0 3 14 8 21 2c1 16-6 21-17 17ZM2 22l13-12',
 paw:'M6 17c0-2 4-7 6-7s6 5 6 7c0 5-4 2-6 2s-6 3-6-2ZM2 9a1.6 2.5 0 1 0 3 0 1.6 2.5 0 1 0-3 0M7 5a1.6 2.5 0 1 0 3 0 1.6 2.5 0 1 0-3 0m7 0a1.6 2.5 0 1 0 3 0 1.6 2.5 0 1 0-3 0m2 4a1.6 2.5 0 1 0 3 0 1.6 2.5 0 1 0-3 0',
 tower:'M4 21h16L18 9l2-2V3h-3v2h-3V3h-4v2H7V3H4v4l2 2zM6 9h12m-8 12v-5a2 2 0 0 1 4 0v5',
 lock:'M5 10h14v11H5zM8 10V6a4 4 0 1 1 8 0v4m-4 4v3',
 back:'M9 4l-7 7 7 7M3 11h12q6 0 6 8',
 gem:'M2 9l5-6h10l5 6-10 13zM2 9h20M12 22 8 9l4-6 4 6z',
 fire:'M12 2q2 5-3 9l-2-3c-8 12 5 18 11 11Q23 13 12 2zM12 14q-5 6 0 8t0-8',
 chair:'M6 11V5q0-2 6-2t6 2v6m-12 8v3m12-3v3M3 12a2 2 0 1 1 4 0v2h10v-2a2 2 0 1 1 4 0v7H3z',
 boat:'M2 14h20l-4 6H6zM12 14V2l7 9h-7M9 5l-5 6h5z',
 spiral:'M12 12q0-3 3-1c4 6-8 8-8 0S23 2 21 14 1 24 2 11Q3 1 15 2',
 comment:'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
 close:'M5 5l14 14m0-14L5 19',check:'M3 12l6 6L21 5'
}
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[n]+'"/></svg>'
const act=(id,text,c='btn')=>'<button class="'+c+'" data-do="'+id+'">'+text+'</button>'
const navBtn=(id,name,img,caption=false)=>'<button data-do="'+id+'" class="'+id+'" aria-label="'+name+'" title="'+name+'"><span class="round">'+icon(img)+'</span>'+(caption?name:'')+'</button>'
const tag=t=>'<div class="eyebrow">'+t+'</div>'
const keepsakes=['deer','heather','fox','owl','raven','eagle','portrait','unicorn','alien','dawn','desk','circle','tower','arch','knight','box','reunion','pool','heart']
const key='highlands.aster.1'
function fresh(){
 return {arrivalPending:true,returned:[],changes:[],thoughts:[],quietSeconds:38,home:{},place:'glen',day:1,min:1092,sound:true,done:[],seen:[],packed:[],fitted:[],moments:[],visited:['glen'],boards:{},chair:0,rug:0,
 objects:[[33,83],[46,86],[78,80],[62,76],[40,85]],visible:[1,1,1,1,1]}
}
let persistent=true,loadNotice=''
let s=loadProgress()
const modal=$('#modal'),world=$('#world'),hero=$('#hero'),figure=$('#figure'),land=$('#land')
let x=49,y=108,w,h,pan=0,panY=0,target=null,near,building=false,opened='',toastID,drag,held={},sequence=0
let savedAt,noticeTimer,quietTimer,savingProblem='',walkingLast=false
const receipt=$('#receipt')
function attachReceipt(){
 const parent=modal.open?modal:$('#game')
 if(receipt.parentNode!==parent)parent.append(receipt)
}
function notifySave(label,failed=false){
 clearTimeout(noticeTimer)
 attachReceipt()
 if(!receipt.hidden&&receipt.className==='confirmed'){
  receipt.className=''
  void receipt.offsetWidth
 }
 receipt.className=failed?'problem':'confirmed'
 receipt.innerHTML=icon(failed?'warning':'check')+'<span>'+label+'</span>'
 receipt.hidden=false
 if(!failed)noticeTimer=setTimeout(()=>receipt.hidden=true,2300)
}
function saved(kind,ok,announce){
 if(!ok||announce)clearTimeout(quietTimer)
 if(!ok){
  savingProblem=kind
  notifySave(kind+' nicht gespeichert · Browserspeicher prüfen',true)
  return
 }
 if(savingProblem&&savingProblem!==kind)return
 if(savingProblem){savingProblem='';announce=true}
 if(!announce)return
 const confirm=()=>notifySave(kind==='Spielstand'?'Automatisch gespeichert':kind+' gespeichert')
 if(announce==='later')quietTimer=setTimeout(confirm,620)
 else confirm()
}
function save(announce='later'){
 const now=Date.now()
 try{
  storeProgress(JSON.stringify({...s,savedAt:now,position:[x,y]}))
  savedAt=now;persistent=true
 }catch{persistent=false}
 saved('Spielstand',persistent,announce)
}
function saveSummary(){
 if(!persistent)return 'Der Spielstand konnte nicht gespeichert werden. Prüfe, ob dieser Browser lokalen Speicher erlaubt und noch Platz frei ist.'
 const at=new Date(savedAt).toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit',second:'2-digit'})
 return 'Automatisch gespeichert um '+at+' Uhr · In diesem Browser'
}
const done=id=>s.done.includes(id),seen=id=>s.seen.includes(id),objective=nextGoal
const accessible=id=>({glen:true,house:true,library:true,shore:true,wood:done('bridge'),isle:done('boat'),cave:done('spiral'),summit:done('door')})[id]
const clamp=(v,l,r)=>Math.max(l,Math.min(v,r))
const pct=v=>v+'%'
function toast(message){
 clearTimeout(toastID);$('#toast').textContent=message;$('#toast').className='show'
 toastID=setTimeout(()=>$('#toast').className='',3100)
}
let audio,master
function startSound(allowIntro=false){
 if((openingActive&&allowIntro!==true)||!s.sound||!window.AudioContext)return
 if(audio){
  if(audio.state==='suspended')audio.resume()
  if(cueStatus==='blocked'){cueStatus='ready';musicMix(0)}
  return
 }
 audio=new AudioContext();master=audio.createGain();master.gain.value=openingActive?0:.45;master.connect(audio.destination);beginScore()
 startNature()
}
function tone(f,d=.25,vol=.09,delay=0,end=1){
 if(!audio||!s.sound)return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*end,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g).connect(master);o.start(t);o.stop(t+d)
}
function duet(){
 tone(392,1.6,.105);tone(493.88,1.8,.11,.5)
 tone(784,1.1,.047,1.48);tone(987.76,1.3,.037,1.91)
}
const chime=()=>[392,493.88,587.33,783.99].forEach((f,i)=>tone(f,1.4,.15,i*.135))
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice();if(audio)master.gain.value=openingActive||document.hidden||!s.sound?0:.45;$('#music').muted=document.hidden||!s.sound;musicMix(0);releaseInput();previous=performance.now();if(target&&!document.hidden)ensureWalking(target)})
window.addEventListener('pointerdown',startSound)
function time(){
 let m=Math.floor(s.min)%1440
 lightScene()
 $('#clock').innerHTML=icon(m<360||m>=1230?'moon':'sun')+'Tag '+s.day+'<i></i>'+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
}
function tick(n,announce=true){
 s.min+=n
 if(s.min>=1440){s.day++;s.min%=1440}
 time();save(announce)
}
function hud(){
 $('#location').textContent=places[s.place][0];time()
 $('#top').innerHTML=navBtn('reveal','Symbole zeigen · H','eye')+navBtn('sound',s.sound?'Ton ausschalten':'Ton einschalten',s.sound?'sound':'mute')+(document.fullscreenEnabled?navBtn('full','Vollbild','full'):'')+navBtn('menu','Menü','menu')
 $('#bottom').innerHTML=navBtn('map','Karte','map',true)+navBtn('journal','Tagebuch','book',true)+navBtn('bag','Rucksack','bag',true)
 const obj=objective()
 $('#quest').innerHTML=tag(icon('goal')+(s.ending?'Freie Erkundung':'Aktuelles Ziel'))+(obj?obj[1]:'Erkunde das Tal')
 $('#quest').dataset.do='journal'
}
const together=()=>seen('unicorn')&&seen('alien')
let glimpse=false,glimpseTimer
function scheduleTrace(){
 clearTimeout(glimpseTimer)
 const hint=traces[s.place]
 if(!hint||seen(hint[3]))return
 glimpseTimer=setTimeout(()=>{
  if(!openingActive&&!arrivalShot&&!modal.open&&!building&&!document.hidden){
   glimpse=!glimpse
   const el=$('.trace')
   if(el)el.hidden=!glimpse
   if(glimpse)duet()
   proximity()
  }
  scheduleTrace()
 },glimpse?12500:7500+Math.random()*16000)
}
function available(sp){
 const id=sp[4]
 if(id==='change')return s.returned.includes(s.place)
 if(id==='frame')return frameReady()
 if(id==='reunion')return meetingReady()
 if(id==='unicorn')return done('circle')||seen(id)
 if(id==='alien')return done('tower')||seen(id)
 return sp[5]!==2||glimpse||seen(id)
}
function friendsAtHome(){
 return '<img src="img/unicorn.webp" alt="Fionn" style="height:25%;left:33%;top:71%"><img src="img/alien.webp" alt="Pip" style="height:13%;left:39%;top:71%">'
}
let checkNearby=true
function markers(){
 checkNearby=true;near=null;$('#action').innerHTML='';$('#keys').hidden=false
 $('#spots').innerHTML=spots[s.place].map(([a,b,img,title,id,secret],i)=>{
  const remaining=leftBehind(id==='frame'?'portrait':id)
  const threshold=id==='heart'&&done(id)
  if(threshold){title=s.ending?'Epilog':'Sternentor';img='star'}
  if(id==='shelf'&&objective()?.[0]==='leaflet')title='Bücherregal · Klarträumen'
  const main=objective()?.[0]===(threshold?'gate':id==='shelf'?'leaflet':id)
  const destination=id[0]==='@'?id.slice(1):portals[id]
  const passage=destination&&(id[0]==='@'||done(id)||(id==='falls'&&done('spiral')))
  const label=passage&&id[0]!=='@'?places[destination][0]:title
  const subdued=seen(id)||done(id)||id==='change'&&s.changes.includes(s.place)
  const cls=passage?'way '+(a<14?'left-edge':a>84?'right-edge':''):main?'primary':secret&&!seen(id)&&!done(id)?'secret':''
  const symbol=remaining?'bag':passage?(img==='back'?'back':id==='boat'?'boat':id==='@house'?'house':'exit'):done(id)&&!threshold?'check':img
  return '<button '+(!available(spots[s.place][i])?'hidden ':'')+'aria-label="'+label+'" data-spot="'+i+'" style="left:'+pct(a)+';top:'+pct(b)+'" class="marker '+(subdued?'known ':'')+(remaining?'waiting ':'')+(secret===2?'trace ':'')+cls+'"><span class="badge">'+icon(symbol)+'</span><small>'+label+(passage?' ›':'')+'</small></button>'
 }).join('')
 let friend=s.place==='wood'?'unicorn':s.place==='cave'?'alien':''
 $('#people').innerHTML=s.place==='glen'&&meetingReady()?friendsAtHome():friend&&seen(friend)?'<img alt="'+notes[friend][0]+'" src="img/'+friend+'.webp" style="'+(friend==='alien'?'height:25%;left:29%;top:74%':'height:34%;left:22%;top:77%')+'">':''
}
const floor=()=>({glen:63,house:79,library:84,shore:71,wood:67,isle:67,cave:70,summit:72})[s.place]
function scene(id,initial=false){
 if(!accessible(id)){toast(places[id][4]);return}
 if(!initial&&id!==s.place){
  if(indoor()||id==='house'||id==='library')foley('wood')
  else if(id==='isle'||s.place==='isle')foley('splash')
  else if(id==='cave'||s.place==='cave')foley('stone')
 }
 if(!initial&&id!==s.place&&s.visited.includes(id)&&!s.returned.includes(id))s.returned.push(id)
 if(initial)nextAttempt=0
 hereSince=valley.t;puzzleUntil=0
 skips.length=tracks.length=0;returnTrip=null
 closePanel();target=null;releaseInput();s.place=id
 if(!s.visited.includes(id))s.visited.push(id)
 if(!initial){s.min+=9;if(s.min>=1440){s.day++;s.min%=1440}}
 if(id==='summit')new Image().src='img/gate.webp'
 if(id==='house')for(const name of ['library','item0','item1','item2'])new Image().src='img/'+name+'.webp'
 x=49;y=indoor()?98:108
 if(initial&&s.position?.length===2&&s.position.every(Number.isFinite)){
  x=clamp(s.position[0],6,94);y=clamp(s.position[1],floor(),108)
 }
 walkingLast=false;stopMotion(true)
 land.src='img/'+id+'.webp'
 if(!initial)land.animate([{opacity:.18},{opacity:1}],{duration:570})
 enterValley(initial)
 glimpse=false;hud();markers();scheduleTrace();furnish();resize();save(true)
}
function resize(){
 checkNearby=true
 let ratio=innerWidth/innerHeight
 h=innerHeight;w=Math.max(innerWidth,h*Math.min(1.58,Math.max(1.23,ratio)))
 if(ratio>1.91)h=Math.min(innerHeight*1.14,w/1.91)
 world.style.width=w+'px';world.style.height=h+'px'
 resizeAir()
 projectPosition()
 pan=clamp(w*x/100-innerWidth*.5,0,w-innerWidth)
 panY=(h-innerHeight)*(indoor()?1:.43);position()
}
function position(){
 world.style.left=-pan+'px'
 world.style.top=-panY+'px'
 hero.style.left=pct(x);hero.style.top=pct(y)
 let size=actorHeight()
 hero.style.height=pct(size)
 hero.style.zIndex=Math.round(y*10)
}
function go(a,b,spot){
 // A fresh click takes ownership even when a keyup was lost.
 held={}
 const [u,v]=onGround(a,b)
 target={a:u,b:v,spot}
 proximity()
 ensureWalking(target)
 const dest=$('#destination')
 dest.style.left=pct(target.a);dest.style.top=pct(target.b);dest.className='';void dest.offsetWidth;dest.className='go'
}
// Some browsers suspend animation frames while compositing a panorama
// transition. Keep the pending walk alive without scheduling a second RAF.
function ensureWalking(walk){
 setTimeout(function check(){
  if(target!==walk||modal.open||building||document.hidden)return
  const now=performance.now()
  if(now-previous>215)update(now)
  if(target===walk)setTimeout(check,160)
 },250)
}
function approach(i){
 const spot=spots[s.place][i]
 if(!spot||!available(spot)||building||modal.open)return
 go(...approachPoint(spot),spot)
 foley('dial')
}
function closestSpot(limit=Infinity){
 let closest=null
 spots[s.place].forEach((sp,i)=>{
  if(!available(sp))return
  const [a,b]=approachPoint(sp)
  const dist=Math.hypot((x-a)*1.3,y-b)
  if(dist<limit){closest=i;limit=dist}
 })
 return closest
}
function proximity(){
 const closest=target||building?null:closestSpot(10)
 const pending=target?.spot
 if(pending!==proximity.pending){
  proximity.pending=pending
  $$('.marker').forEach((el,i)=>el.classList.toggle('approaching',!!pending&&spots[s.place][i]===pending))
 }
 if(closest===near)return
 near=closest
 $$('.marker').forEach((el,i)=>el.classList.toggle('near',i===near))
 $('#keys').hidden=near!==null
 $('#action').innerHTML=near!==null?'<kbd>E</kbd>'+($$('.marker')[near]?.getAttribute('aria-label')||spots[s.place][near][3]):''
}
function nearest(){
 const i=closestSpot()
 if(i!==null)approach(i)
}
const motes=Array.from({length:72},()=>[Math.random(),Math.random(),Math.random()*5+1])
const ctx=$('#air').getContext('2d')
function air(t){
 ctx.clearRect(0,0,w,h)
 let id=s.place
 for(const [a,b,c] of motes){
  let X=(a*w+t*c*3)%w,Y=(b*h+Math.sin(c+t*.45)*14)%h
  ctx.fillStyle='rgba(255,235,166,'+(.22+.22*Math.sin(t*1.8+c*22))+')'
  ctx.beginPath();ctx.arc(X,Y,c*.33,0,Math.PI*2);ctx.fill()
 }
 animateScene(t,id)
 flock(t,id)
 paintFront(id)
 if(glimpse&&id==='shore'&&!seen('light')){
  for(let i=0;i<3;i++){
   ctx.beginPath();ctx.fillStyle='#beffff';ctx.shadowColor='#12ffff';ctx.shadowBlur=7
   ctx.arc(w*(.679+i*.011+.025*Math.sin(t*.6)),h*(.50+i*.004+.002*Math.sin(t*5)),1.9,0,Math.PI*2);ctx.fill()
  }
  ctx.shadowBlur=0
 }
 drawTracks();waterPlay();drawMoment(id)
}
// Reduce only the resolution of translucent particles on slower devices.
let previous=0,lastAir=0,slowFrames=0,lowEffects=false
function resizeAir(){
 const layer=$('#air'),ratio=Math.min(1,(lowEffects?560:1200)/h)
 layer.width=Math.round(w*ratio);layer.height=Math.round(h*ratio)
 ctx.setTransform(layer.width/w,0,0,layer.height/h,0,0)
}
function advance(dt){
 // Integrate late frames in short steps without redrawing intermediate poses.
 const steps=Math.max(1,Math.ceil(dt/.04))
 let moving=false
 for(let j=0;j<steps;j++){
  const arriving=!!target
  moving=walkFrame(dt/steps,j===steps-1)
  if(arriving&&!target&&!moving)break
 }
 return moving
}
function frame(ms){
 requestAnimationFrame(frame)
 update(ms)
}
function update(ms){
 if(ms<=previous)return
 const elapsed=(ms-previous)/1000
 previous=ms
 if(document.hidden)return
 if(openingActive)return openingFrame(ms)
 const dt=clamp(elapsed,0,target ? .6 : .14)
 musicMix(dt);mixNature()
 if(arrivalShot)return arrivalFrame(dt)
 if(modal.open)return
 if(!lowEffects){
  slowFrames=elapsed>.068?slowFrames+1:Math.max(0,slowFrames-1)
  if(slowFrames>6){lowEffects=true;resizeAir()}
 }
 // Idle scenes still animate, but don't project every piece of furniture
 // and repaint Maeve when neither the ground nor her position has changed.
 const moving=target||gait.vx||gait.vy||cos(gait.goal-gait.angle)<.999999||Object.keys(held).length
 const walking=moving?advance(dt):false
 if(!moving&&!drag&&!building)noticeNearby(dt)
 if(walkingLast&&!walking&&!building)save(false)
 walkingLast=walking
 advanceValley(dt,walking)
 if(!modal.open)quietTime(dt,walking)
 if(!building&&!drag&&(walking||target)){
  let dest=clamp(x*w/100-innerWidth*.5,0,w-innerWidth)
  pan+=(dest-pan)*Math.min(1,dt*6)
 }
 if(moving||drag||building||checkNearby){
  position();proximity();checkNearby=false
 }
 if(ms-lastAir>(lowEffects?55:33)){
  air(valley.t);lastAir=ms
 }
}

// Menus, narrative and room editor
function closePanel(){
 if(opened==='report')$('#reportForm').reset()
 menuReturn=null;revealPoints();leaveVoice();sequence++;opened='';modal.close();attachReceipt()
}
function panel(id,sub,title,body,cls=''){
 if(opened==='report')$('#reportForm').reset()
 leaveVoice();sequence++;opened=id;releaseInput();target=null;stopMotion()
 if(['read','map','journal','write','shelf','leaflet'].includes(id))foley('page')
 if(id==='bag')foley('bag')
 if(id==='locked')foley('locked')
 modal.className=cls
 $('#content').innerHTML='<button data-do="close" class="close" aria-label="Schließen">'+icon('close')+'</button>'+(title?tag(sub)+'<h1>'+title+'</h1>':'')+body
 if(!modal.open)modal.showModal()
 attachReceipt();modal.scrollTop=0
}
const buttons=(...list)=>'<div class="row">'+list.join('')+'</div>'
const primary=(id,label)=>act(id,label,'btn gold')
const paragraph=t=>'<p>'+t+'</p>'
// A walkable passage can be a first visit. A shortcut never can.
function canTravel(id){
 return s.visited.includes(id)&&accessible(id)
}
function map(){
 const rooms=canTravel('library')
 const pins=Object.entries(places).map(([id,[name,img,a,b]])=>{
  const cottage=id==='house'&&rooms
  if(id==='library'||(!cottage&&!canTravel(id)))return ''
  const here=id===s.place||(cottage&&s.place==='library')
  const action=cottage?'rooms':'travel-'+id
  const label=cottage?'Mein Cottage · Räume auswählen':name
  return '<button class="pin'+(here?' current':'')+'"'+(here?' aria-current="location"':'')+' aria-label="'+label+'" style="left:'+pct(a)+';top:'+pct(b)+'" data-do="'+action+'"><span class="round">'+icon(img)+'</span><span>'+name+(cottage?' '+icon('book'):'')+'</span></button>'
 }).join('')
 const location=s.place==='library'?'Bibliothek im Cottage':places[s.place][0]
 const help=s.visited.length===1?'Neue Orte erscheinen nach deinem ersten Besuch.':'Wähle einen besuchten Ort für die Schnellreise.'
 panel('map','','','<div class="chart">'+pins+'</div><div class="mapfooter"><h2>'+location+'</h2><span>'+help+'</span></div>','map')
}
function cottageRooms(){
 const choices=['house','library'].filter(canTravel).map(id=>{
  const label=id==='house'?'Wohnstube':'Bibliothek'
  const here=id===s.place
  return '<button class="roomChoice" data-do="travel-'+id+'"'+(here?' aria-current="location"':'')+'><img alt="" src="img/'+id+'.webp"><span>'+icon(here?'check':places[id][1])+label+'</span></button>'
 }).join('')
 panel('rooms','Schnellreise','Mein Cottage','<div class="roomChoices">'+choices+'</div>'+buttons(act('map',icon('map')+'Zur Karte')))
}
function keepsake(id){
 if(id==='portrait')return '<img class="miniature" src="img/portrait.webp" alt="">'
 if(id==='reunion')return '<svg class="cup" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h15v3q0 8-7 8H9q-6 0-6-8ZM18 10q8-1 2 5l-3 1M2 22h18M8 6q-2-2 0-4m4 5q-2-2 0-4"/></svg>'
 const i=({pool:13,heart:9})[id]??keepsakes.indexOf(id)
 return '<span class="relic '+id+'" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></span>'
}
// Older saves stored discoveries and solved puzzles separately.
function migrateProgress(){
 s.log??=[...s.done,...s.seen]
 if(seen('portrait')&&!done('frame')){s.done.push('frame');s.log.push('frame')}
}
migrateProgress()
function journal(page=0){
 const o=objective(),log=s.log.slice().reverse(),total=Math.max(1,Math.ceil(log.length/2))
 const entries=log.slice(page*2,page*2+2).map(id=>{
  const [name,story,item]=notes[id]||[puzzles[id][1],puzzles[id][6],puzzles[id][7]]
  const status=leftBehind(id)?'<p class="leftBehind">'+icon('bag')+item+' · Liegt noch vor Ort · '+places[findPlace(id)][0]+'</p>':''
  return '<div class="record">'+(item?keepsake(id):'')+'<h2>'+name+'</h2>'+paragraph(story)+status+voiceButton(id)+(id==='portrait'?act('picture','Bild ansehen'):'')+'</div>'
 }).join('')
 const lead=tag('Maeves Tagebuch · Tag '+s.day)+'<h1>Das Schweigen des Sees</h1>'+paragraph(intro)+voiceButton('intro')+
  '<div class="seals">'+s.done.length+' / '+Object.keys(puzzles).length+' Rätsel &ensp;·&ensp; '+s.visited.length+' / '+Object.keys(places).length+' Orte &ensp;·&ensp; '+s.seen.length+' / '+Object.keys(notes).length+' Funde</div>'+
  buttons(act('map',icon('map')+'Karte'),act('write',icon('pen')+'Schreibbuch'),
   s.changes.length?act('changes','Bei meiner Rückkehr'):'',s.thoughts.length?act('thoughts','Flüchtige Gedanken'):'',
   s.moments.length?act('moments',icon('star')+'Stille Augenblicke'):'',
   seen('leaflet')?act('leaflet','Traumblatt'):'',s.ending?act('ending','Epilog lesen'):'')
 const goal=page?'':(o?'<div class="todo">'+tag(places[o[2]][0])+o[1]+'</div>':'')+(marginNote()?paragraph(marginNote()):'')
 const pager=total>1?'<div class="pages">'+(page?act('page-'+(page-1),'‹ Neuer'):'<span></span>')+'<span>'+ (page+1)+' / '+total+'</span>'+(page+1<total?act('page-'+(page+1),'Älter ›'):'<span></span>')+'</div>':''
 panel('journal','','','<section>'+lead+'</section><section>'+goal+tag('Feldnotizen')+(entries||'<div class="record"><h2>Am Ufer</h2>'+paragraph('Mitten auf dem See blieb der erste Punkt stehen. Erst als der zweite auf gleicher Höhe war, zog er weiter.')+'</div>')+pager+'</section>','diary')
}
function inventory(){
 $('#bottom').classList.remove('unpacked')
 const list=s.packed.slice().reverse()
 const cards=list.map(id=>act('item-'+id,keepsake(id)+'<span>'+(notes[id]?.[2]||puzzles[id][7])+'</span>','pocket'+(newFinds.has(id)?' fresh':''))).join('')
 newFinds.clear()
 panel('bag','','','<div class="packshot"></div><section>'+tag('Maeves Ausrüstung')+'<h1>Rucksack</h1>'+
  buttons(act('map',icon('map')+'Karte'),act('journal',icon('book')+'Tagebuch'))+
  '<div class="divider">Erinnerungsstücke &ensp;·&ensp; '+list.length+' / '+keepsakes.length+'</div>'+
  '<div class="pockets">'+cards+'<div class="pocket empty" aria-hidden="true"></div>'.repeat(Math.max(0,6-list.length))+'</div>'+
  (list.length?'':paragraph('In den Taschen ist noch Platz. Tippe bei einem Fund auf „In den Rucksack legen“, um ihn mitzunehmen.'))+'</section>','satchel')
}
function examine(id){
 if(!s.packed.includes(id))return
 foley('inspect',id)
 const [title,story,item]=notes[id]||[puzzles[id][1],puzzles[id][6],puzzles[id][7]]
 panel('item',title,item,'<div class="specimen">'+keepsake(id)+'</div>'+paragraph(story)+buttons(primary('bag','Zurück zum Rucksack'),voiceButton(id),act('journal','Tagebuch')))
}
function help(){
 panel('help','Highlands','Steuerung',paragraph('Tippe auf einen Ort oder eine Markierung. Maeve geht dorthin und untersucht das Ziel. Wische auf schmalen Bildschirmen zur Seite, um dich umzusehen.')+paragraph('Mit WASD oder den Pfeiltasten gehst du selbst. Halte Umschalt für einen schnelleren Schritt. E wählt ein Ziel in der Nähe. M öffnet die Karte, J das Tagebuch und R den Rucksack. Esc schließt Fenster.')+paragraph('Tippe auf „In den Rucksack legen“, um einen Fund mitzunehmen. Lässt du ihn liegen, findest du ihn am Rucksacksymbol wieder. Das Tagebuch merkt sich den Ort.')+paragraph('Tippe auf freies Wasser, um einen Stein springen zu lassen. Bleib bei verborgenen Spuren kurz stehen. Manche Fassungen öffnen sich erst, wenn du ein Fundstück aus dem Rucksack einsetzt.')+paragraph('Das Auge oder H zeigt die Symbole sechs Sekunden lang. P öffnet den Fotomodus. Unter „Freie Sicht“ kannst du die Symbole dauerhaft einblenden.')+paragraph('Die goldene Raute markiert dein Ziel am aktuellen Ort. Achte auch auf ein feines Glitzern. Im Cottage kannst du über das Sesselsymbol Möbel einrichten.')+buttons(act('menu','Menü'),primary('close','Verstanden')))
}
// Each still occupies one cell of a 4 × 4 filmstrip.
const views=[
 'bridge','boat','scope','dawn','desk','box','rest','circle',
 'spiral','falls','door','pool','arch','tower','dial','heart',
 'deer','heather','fox','owl','raven','eagle','knight','sky',
 'light','hoof','pearl','print','hum','thread','window','ruin'
]
function detail(id){
 if(id==='frame')return '<div class="closeup wood-frame" role="img" aria-label="Landschaft im Goldrahmen über dem Kamin"></div>'
 const i=views.indexOf(id)
 if(i<0)return ''
 const view='<span class="still" style="background-image:url(img/'+(i<16?'details':'traces')+'.webp);background-position:'+i%4*100/3+'% '+Math.floor(i%16/4)*100/3+'%">'+(id==='scope'?'<i></i>':'')+'</span>'
 if(id==='scope')return '<div class="scope" role="img" aria-label="Inselruine und blinkendes Licht auf dem Berg">'+view+'</div><label class="sweep">Insel <input type="range" min="0" max="100" value="65" id="aim" aria-label="Fernrohr schwenken"> Gipfel</label>'
 return '<div class="closeup" aria-hidden="true">'+view+'</div>'
}
function discover(id){
 if(id==='reunion'&&!meetingReady())return
 if(id==='portrait'&&!done('frame')&&!seen(id))return
 if(id==='leaflet')return leaflet()
 if((id==='unicorn'&&!seen(id)&&!done('circle'))||(id==='alien'&&!seen(id)&&!done('tower')))return
 const first=!seen(id)
 let [title,story,item]=notes[id]
 if(!seen(id)){s.seen.push(id);s.log.push(id);if(['alien','unicorn','portrait','reunion'].includes(id))duet();else chime();tick(2);markers();hud()}
 if(['alien','unicorn'].includes(id)&&frameReady()&&!seen('portrait'))story+=' Ich denke wieder an die vier Zeichen aus meinem Traum.'
 if(id==='portrait'&&meetingReady()&&!seen('reunion'))story+=' Vor dem Gartentor klirrt Porzellan.'
 let pic=id==='portrait'?'<img class="portrait" src="img/portrait.webp" alt="Pip umarmt Fionn am See">':['alien','unicorn'].includes(id)?'<img class="friend" src="img/'+id+'.webp" alt="">':''
 panel(id,'Entdeckung · '+places[s.place][0],title,pickup(id)+(pic||detail(id==='reunion'?'rest':id))+paragraph(story)+buttons(leaveFind(id,'Weiter'),voiceButton(id),act('journal','Tagebuch')))
 if(first)speak(id)
 if(id==='scope')$('#aim').oninput=e=>$('.scope').style.setProperty('--shift',(-2-.75*e.target.value)+'%')
}
const requirements={bridge:['dawn'],boat:['circle'],falls:['spiral'],dial:['tower'],arch:['dial'],door:['arch','pool'],heart:['sky']}
const portals={bridge:'wood',falls:'cave',door:'summit',boat:'isle'}
function hearth(){
 const sparks=Array.from({length:9},(_,i)=>'<i style="left:'+(42+i*2)+'%;animation-delay:-'+i*.39+'s"></i>').join('')
 const fire='<div class="hearth">'+detail('rest')+sparks+'</div>'
 const line=s.day>=2&&(!s.cupDay||s.day===s.cupDay)?'cup':seen('portrait')?'frameThought':'fire'
 const words={cup:blueCup,frameThought,fire:fireThought}[line]
 panel('rest','Mein Cottage','Am Kamin',fire+paragraph(words)+buttons(primary('rest','Bis morgen ruhen'),act('home-back','Zeit für mich'),voiceButton(line),act('close','Aufstehen')))
 if(line==='cup')s.cupDay=s.day
 if(s.lastFire!==line){s.lastFire=line;save(false);speak(line)}
}
function sleepUntilMorning(){
 if(opened!=='rest')return
 const minutes=Math.floor(s.min)%1440,day=s.day
 s.day++;s.min=480;enterValley(true);tick(0,false)
 const stars=Array.from({length:38},(_,i)=>'<i style="left:'+hash(i+1)*100+'%;top:'+hash(i+58)*45+'%"></i>').join('')
 const timeLabel=m=>'Tag '+(day+Math.floor(m/1440))+' · '+String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
 const night='<div class="night-view"><div class="stars">'+stars+'</div><div class="moonrise">'+icon('moon')+'</div><div class="sunrise">'+icon('sun')+'</div></div>'
 panel('sleep','','',night+'<div class="night-copy"><span id="nightClock">'+timeLabel(minutes)+'</span><h1 id="nightText">Am Kamin wird es still</h1>'+act('wake','Überspringen','chip')+'</div>','nightfall')
 const token=sequence,short=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 let start
 function pass(ms){
  if(token!==sequence||opened!=='sleep')return
  start??=ms
  const p=Math.min(1,(ms-start)/(short?1250:4600))
  const m=Math.round(minutes+Math.min(1,p/.77)*(1920-minutes))
  $('#nightClock').textContent=timeLabel(short?1920:m)
  $('#nightText').textContent=p>.76||short?'Morgen am Loch Aster':p>.29?'Die Glut erlischt':'Am Kamin wird es still'
  if(p<1)requestAnimationFrame(pass)
  else wake()
 }
 requestAnimationFrame(pass)
}
function wake(){
 if(opened!=='sleep')return
 closePanel();tone(392,1,.045);tone(494,1.3,.04,.48)
 if(persistent&&!savingProblem)notifySave('Tag '+s.day+' · 08:00 · Automatisch gespeichert')
}
function interact(id){
 if(id[0]==='@')return scene(id.slice(1))
 if(notes[id])return discover(id)
 if(id==='frame'&&!frameReady())return
 if(id==='heart'&&done('sky')&&!seen('leaflet'))return lostPage()
 if(id==='heart'&&done(id))return leftBehind(id)?result(id):gate()
 if(id==='shelf')return shelf(0)
 if(id==='dreams')return shelf(1)
 if(id==='change')return readChange(s.place,true)
 if(id==='daily')return daily()
 if(id==='continue')return armchair('book')
 if(id==='write')return drafts()
 if(id==='build')return edit(true)
 if(id==='rest')return hearth()
 const locked=requirements[id]?.find(v=>!done(v))
 if(locked){
  const step=route.find(v=>v[0]===locked)
  return panel('locked','Verschlossen',spots[s.place].find(v=>v[4]===id)[3],detail(id)+paragraph(lockedWords[id])+'<div class="note">'+step[1]+' · '+places[step[2]][0]+'</div>'+buttons(voiceButton('locked_'+id),act('map','Karte öffnen'),primary('close','Zurück')))
 }
 if(needsFitting(id))return tryLock(id)
 if(id==='falls'||done(id)&&portals[id])return scene(portals[id])
 if(done(id))return result(id)
 puzzle(id)
}
function result(id){
 if(id==='frame')return discover('portrait')
 if(id==='heart'){
  if(!seen('leaflet'))return lostPage()
  return panel('result','Sternengrat · Das Herz des Sees',puzzles.heart[1],pickup(id)+detail(id)+paragraph(puzzles.heart[6])+
   buttons(primary('gate',s.ending?'Zum Epilog':'Zum Sternentor'),voiceButton(id),act('close','Später zurückkehren')))
 }
 const p=puzzles[id],next=portals[id],goal=objective()
 panel('result','Rätsel gelöst',p[1],pickup(id)+detail(id)+paragraph(p[6])+(goal?'<div class="note">'+goal[1]+' · '+places[goal[2]][0]+'</div>':'')+
 buttons(next?primary('passage-'+id,'Weiter · '+places[next][0]):leaveFind(id,'Weiter erkunden'),voiceButton(id),next?act('close','Hier bleiben'):act('map','Karte')))
}
function win(id){
 const first=!done(id)
 if(first){puzzleUntil=valley.t+15;s.done.push(id);s.log.push(id);delete s.boards[id];if(id==='heart')s.rainDay=s.day;tick(5);chime();markers();hud()}
 result(id)
 if(opened==='result')speak(id)
}
function command(cmd){
 const [key,val]=cmd.split('-')
 if(opened==='menu'&&['music','help','view','voices','snapshots','report','reset'].includes(key)){
  menuReturn={key,offset:$('.menuScroll').scrollTop}
 }
 if(opened==='sleep'&&(key==='close'||key==='wake'))return wake()
 if(building)return adjustRoom(key,val)
 if(['fit','fetch','unlock'].includes(key))return lockAction(key,val)
 if(key==='retrace')return retrace()
 if(key==='reveal')return revealPoints()
 if(key==='photo')return photograph(true)
 if(key==='view')return viewOptions()
 if(key==='thoughts')return thoughtsPage()
 if(key==='changes')return changesPage()
 if(key==='recall')return readChange(val)
 if(key==='home')return atHome(val)
 if(key==='display')return showRelic(val)
 if(key==='observe')return observe()
 if(key==='moments')return momentJournal()
 if(key==='memory')return readMoment(val)
 if(key==='rooms'&&opened==='map'&&canTravel('library'))return cottageRooms()
 if(key==='passage'){
  if(opened==='result'&&portals[val]&&done(val)&&spots[s.place].some(sp=>sp[4]===val))return scene(portals[val])
  return
 }
 if(key==='travel'){
  if(!canTravel(val))return
  if(val===s.place)return closePanel()
  return scene(val)
 }
 if(key==='report')return feedbackPage()
 if(key==='replay')return showOpening(true)
 if(key==='snapshots')return snapshots()
 if(key==='download')return downloadProgress()
 if(key==='restore')return restoreProgress()
 if(key==='say'){
  // Keep the echo puzzle's notes and the spoken instructions separate.
  if(opened==='pool')sequence++
  return speak(val,true)
 }
 if(key==='voices')return voiceMenu()
 if(key==='leaflet')return leaflet()
 if(key==='homeward')return lookHome()
 if(key==='gate')return gate()
 if(key==='consider')return gate(val)
 if(key==='choose')return decide(val)
 if(key==='ending'||key==='lastline')return epilogue(key==='lastline')
 if(studyAction(cmd))return
 if(key==='take')return packFind(val)
 if(key==='item')return examine(val)
 if(key==='page')return journal(+val)
 if(key==='sound'){
  stopVoice();s.sound=!s.sound;$('#music').muted=!s.sound;startSound();if(master)master.gain.value=s.sound?.45:0
  save()
  if(opened==='menu'){
   // No re-render here. Keep focus, scroll position and the native dialog opener.
   const toggle=$('.menuSound'),hudSound=$('#top .sound')
   toggle.innerHTML=menuSound()
   toggle.setAttribute('aria-checked',String(s.sound))
   hudSound.title=s.sound?'Ton ausschalten':'Ton einschalten'
   hudSound.setAttribute('aria-label',hudSound.title)
   hudSound.querySelector('.round').innerHTML=icon(s.sound?'sound':'mute')
   $('.saveState').innerHTML=menuSaveState()
  }else hud()
  return
 }
 if(key==='full'){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('Vollbild ist hier nicht verfügbar.'));return}
 if(key==='reset')return panel('reset','Neues Spiel','Von vorn beginnen?',paragraph('Dabei gehen der bisherige Spielstand und die Einrichtung verloren.')+buttons(act('menu','Abbrechen'),act('restart','Spielstand löschen')))
 if(key==='restart'){newFinds.clear();$('#bottom').classList.remove('unpacked');s=fresh();s.log=[];$('#music').muted=false;if(master)master.gain.value=.45;scene('glen',true);return showArrival(true)}
 if(key==='rest')return sleepUntilMorning()
 if(key==='picture'&&seen('portrait'))return discover('portrait')
 if(key==='close')return closePanel()
 if(['map','bag','journal','menu','help'].includes(key))return ({map,bag:inventory,journal,menu,help})[key]()
 puzzleAction(cmd)
}

// Puzzle state is serialized after each move.
function toggle(a,i){
 for(let j=0;j<a.length;j++)if(Math.abs(i%4-j%4)+Math.abs((i>>2)-(j>>2))<=1)a[j]=1-a[j]
}
function wheel(a,i,k=1){
 for(let j=0;j<3;j++)a[(i+j)%5]=(a[(i+j)%5]+k*[1,2,1][j]+20)%5
}
function startBoard(id){
 let a=[]
 switch(puzzles[id][0]){
  case 'box':return [0,0,0,0]
  case 'knight':return [12]
  case 'code':return [0,0,0]
  case 'cross':return [0,0,0,0]
  case 'lights':a=Array(16).fill(1);[0,3,5,6,9,11,14].forEach(i=>toggle(a,i));return a
  case 'rings':return [0,1,3]
  case 'water':return [0,0]
  case 'latin':return Array(16).fill(0)
  case 'wheels':a=Array(5).fill(0);[2,4,1,3,3].forEach((k,i)=>wheel(a,i,-k));return a
  case 'picross':return Array(25).fill(0)
  default:return []
 }
}
function puzzle(id){
 let p=puzzles[id]
 if(!s.boards[id])s.boards[id]=startBoard(id)
 panel(id,'Rätsel · '+['','Moderat','Knifflig','Schwer','Meisterhaft'][p[2]],p[1],'<section>'+detail(id)+paragraph(p[3])+voiceButton('task_'+id)+(id==='frame'?'<details class="note"><summary>Traumblatt und Inschrift</summary>'+paragraph(notes.leaflet[1])+voiceButton('leaflet')+paragraph(puzzles.arch[6])+voiceButton('arch')+'</details>':'')+'</section><section>'+'<div id="board"></div><div role="status" id="feedback"></div><div class="row">'+act('hint','Hinweis')+act('clear','Zurücksetzen')+(seen('unicorn')||seen('alien')?act('extra','Zweiter Hinweis')+act('pip',together()?'Mit Fionn und Pip lösen':seen('unicorn')?'Mit Fionn lösen':'Mit Pip lösen'):'')+'</div></section>','challenge')
 drawBoard()
}
const tile=(i,t,on=false,label='')=>'<button class="tile '+(on?'on':'')+'" data-do="move-'+i+'" '+(label?'aria-label="'+label+'"':'')+'>'+t+'</button>'
const grid=(n,body,cls='')=>'<div class="grid '+cls+'" style="--cols:'+n+'">'+body+'</div>'
const vis=a=>a.reduce(([m,n],v)=>[Math.max(m,v),n+(v>m)], [0,0])[1]
const groups=a=>a.join('').split(/0+/).filter(Boolean).map(g=>g.length).join(' ')
function matrix(a,pic){
 let rows=pic?sky.map(row=>row.split('')):latin
 let n=rows.length,cols=rows.map((_,j)=>rows.map(r=>r[j]))
 const clue=(row,vertical=false)=>'<small>'+(pic?groups(row).split(' ').join(vertical?'<br>':' '):vis(row))+'</small>'
 let html='<small></small>'+cols.map(row=>clue(row,true)).join('')+(pic?'':'<small></small>')
 for(let i=0;i<n;i++){
  html+=clue(rows[i])
  for(let j=0;j<n;j++){
   let k=i*n+j
   html+=tile(k,pic?(a[k]?'✦':'·'):(a[k]||'·'),pic&&a[k],'Reihe '+(i+1)+', Spalte '+(j+1)+', Wert '+a[k])
  }
  if(!pic)html+=clue(rows[i].slice().reverse())
 }
 if(!pic)html+='<small></small>'+cols.map(r=>clue(r.reverse())).join('')+'<small></small>'
 return grid(6,html,'numbers')
}
const symbols={star:'Stern',leaf:'Blatt',sun:'Sonne',water:'Wasser'}
const passengers=['Fuchs','Gans','Korn','Allein']
function drawBoard(){
 let id=opened,type=puzzles[id][0],a=s.boards[id],body=''
 switch(type){
  case 'order':
   body=grid(4,Object.entries(symbols).map(([v,n])=>tile(v,icon(v)+'<small>'+n+'</small>',a.includes(v))).join(''))+'<div class="inline">'+(a.map(v=>symbols[v]).join(' · ')||'Wähle das erste Zeichen')+'</div>';break
  case 'echo':
   body=primary('listen','Ruf abspielen')+grid(4,[1,2,3,4].map(v=>tile(v,v)).join(''))+'<div class="inline">'+(a.join(' · ')||'Deine Antwort')+'</div>';break
  case 'knight':
   body=grid(5,Array.from({length:25},(_,i)=>tile(i,a.includes(i)?a.indexOf(i)+1:jump(a.at(-1),i)?'✧':'·',a.at(-1)===i,'Feld '+(i+1))).join(''),'numbers')+act('undo','Zug zurück')
   break
  case 'box':{
   const clues=animalClues
   body='<details class="note"><summary>Feldnotizen · '+clues.filter(seen).length+' / 4</summary>'+clues.map((id,i)=>seen(id)?paragraph(notes[id][1])+voiceButton(id):paragraph(['Feder','Münze','Geweih','Stein'][i]+' fehlt.')).join('')+'</details>'
   body+=grid(4,a.map((v,i)=>tile(i,v)).join(''))+primary('verify','Prüfen')
   break
  }
  case 'code':case 'rings':case 'wheels':
   body=grid(a.length,a.map((v,i)=>tile(i,type==='rings'?'↑→↓←'[v]:v,type!=='code'&&!v)).join(''))+primary('verify','Prüfen');break
  case 'cross':
   body=[0,1].map(side=>'<div class="note"><b>'+(side?'Zielufer':'Startufer')+'</b> '+a.map((v,i)=>v===side?(i===3?'Maeve':passengers[i]):'').filter(Boolean).join(' · ')+'</div>').join('')+'<div class="inline">'+passengers.map((v,i)=>a[i]===a[3]?act('move-'+i,v):'').join('')+'</div>';break
  case 'water':
   body='<div class="inline">'+a.map((v,i)=>'<div class="jug"><div class="glass" style="--amount:'+pct(100*v/(i?3:5))+'">'+v+' / '+(i?3:5)+' l</div>'+['Füllen','Leeren','Umgießen'].map((l,j)=>act('move-'+(i*3+j),l,'chip')).join('')+'</div>').join('')+'</div>';break
  case 'lights':body=grid(4,a.map((v,i)=>tile(i,v?'✦':'◇',v,'Stein '+(i+1)+(v?' an':' aus'))).join(''),'numbers');break
  case 'latin':case 'picross':body=matrix(a,type==='picross')+primary('verify','Prüfen')
 }
 $('#board').innerHTML=body
}
function jump(k,i){return Math.abs((i%5-k%5)*(Math.floor(i/5)-Math.floor(k/5)))===2}
function puzzleAction(cmd){
 let id=opened,p=puzzles[id];if(!p)return
 let type=p[0],a=s.boards[id],v=cmd.slice(5),i=Number(v),message=$('#feedback'),complete=false
 if(currentVoice&&(!currentVoice.id.startsWith('task_')||cmd==='listen'))stopVoice()
 message.innerHTML=''
 if(cmd==='hint'||cmd==='extra'){
  message.innerHTML=paragraph(p[cmd==='hint'?4:5])+voiceButton(cmd+'_'+id)
  return
 }
 if((cmd==='pip'||cmd==='assist')&&id==='box'&&!animalClues.every(seen)){
  message.textContent='Auf dem Deckel fehlen noch Spuren. Die Feldnotizen zeigen, welche Tiere ich noch suchen muss.'
  return
 }
 if(cmd==='pip'){message.innerHTML='Die Lösung gemeinsam einsetzen? '+act('assist','Jetzt lösen');return}
 if(cmd==='assist'&&(seen('alien')||seen('unicorn')))return win(id)
 if(cmd==='listen'){
  let token=++sequence;a.length=0;drawBoard();save()
  echo.forEach((v,j)=>setTimeout(()=>{
   if(sequence!==token)return
   const el=$$('.tile')[v-1]
   el.classList.add('on');tone([0,293,349,440,523][v],.52,.23);setTimeout(()=>el.classList.remove('on'),330)
  },j*550));return
 }
 sequence++
 if(cmd==='clear'){s.boards[id]=startBoard(id);drawBoard();save();return}
 if(cmd==='undo'&&type==='knight'){if(a.length>1)a.pop();drawBoard();save();return}
 if(cmd==='verify'&&type==='box'){
  if(!animalClues.every(seen))message.textContent='Erst muss ich die vier Fundstücke sammeln.'
  else if(a.join('')==='5273')win(id)
  else message.textContent='Die Schatulle bleibt verschlossen.'
  return
 }
 if(cmd==='verify'){
  complete=type==='code'?a.join('')===(id==='desk'?'643':'942'):type==='picross'?a.join('')===sky.join(''):type==='latin'?validLatin(a):a.every(n=>n===0)
  if(!complete)message.textContent='Noch stimmt die Anordnung nicht.'
 }else if(cmd.startsWith('move-')){
  if(type==='echo')tone([0,293,349,440,523][i],.33)
  else if(type==='water'||type==='cross')foley('splash')
  else if(['wheels','rings','lights'].includes(type))foley('stone')
  else foley('dial')
  switch(type){
   case 'knight':
    if(i===a.at(-1)&&a.length>1)a.pop()
    else if(!a.includes(i)&&jump(a.at(-1),i))a.push(i)
    else message.textContent='Wähle ein freies Feld im L-Abstand.'
    complete=a.length===25
    break
   case 'box':case 'code':a[i]=(a[i]+1)%10;break
   case 'rings':a[i]=(a[i]+1)%4;a[(i+1)%3]=(a[(i+1)%3]+1)%4;break
   case 'wheels':wheel(a,i);break
   case 'order':case 'echo':{
    const goal=type==='echo'?echo.slice().reverse():orders[id]
    if(type==='order'&&a.includes(v))return
    a.push(type==='echo'?i:v)
    if(a.length===goal.length){
     complete=goal.join()===a.join()
     if(!complete){a.length=0;message.textContent='Die Folge stimmt noch nicht. Versuche es erneut.'}
    }break
   }
   case 'lights':toggle(a,i);complete=a.every(Boolean);break
   case 'cross':{
    let b=a.slice();b[3]^=1;if(i!==3)b[i]^=1
    if(b[1]!==b[3]&&(b[1]===b[0]||b[1]===b[2]))message.textContent=b[1]===b[0]?'Der Fuchs würde die Gans fressen.':'Die Gans würde das Korn fressen.'
    else{a.splice(0,4,...b);complete=a.every(Boolean)}
    break
   }
   case 'water':{
    let k=Math.floor(i/3),other=1-k,max=[5,3],amt=Math.min(a[k],max[other]-a[other])
    if(i%3===0)a[k]=max[k]
    else if(i%3===1)a[k]=0
    else{a[k]-=amt;a[other]+=amt}
    complete=a[0]===4;break
   }
   case 'latin':a[i]=a[i]%4+1;break
   case 'picross':a[i]^=1;break
  }
  drawBoard();save()
 }
 if(complete)win(id)
}
function validLatin(a){
 return latin.every((row,i)=>{
  let col=latin.map(r=>r[i]),u=a.slice(i*4,i*4+4),v=latin.map((_,j)=>a[j*4+i])
  function matches(x,y){return !x.includes(0)&&new Set(x).size===4&&vis(x)===vis(y)&&vis(x.slice().reverse())===vis(y.slice().reverse())}
  return matches(u,row)&&matches(v,col)
 })
}

// Use the original pressed marker even if the camera or its label moves
// before release. Native click remains available for keyboard and AT.
let activated=null
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-do]')
 if(button){command(button.dataset.do);return}
 const point=e.target.closest('[data-spot]')
 if(point){
  if(e.detail&&point===activated)return
  return approach(+point.dataset.spot)
 }
 if(e.target.closest('#action'))nearest()
 if(e.target===modal)command('close')
})
modal.addEventListener('cancel',e=>{e.preventDefault();command('close')})
// The browser can report only the outer game surface during a scene change.
// Keep capture on that stable surface and hit-test the visible markers there.
const playSurface=$('#game')
function surfaceHit(nodes,px,py){
 function inside(el){
  const rect=el?.getBoundingClientRect()
  return rect&&rect.width>0&&rect.height>0&&px>=rect.left&&px<=rect.right&&py>=rect.top&&py<=rect.bottom
 }
 return nodes.find(el=>!el.hidden&&(inside(el)||(el.classList.contains('way')&&inside(el.querySelector('small')))))
}
playSurface.addEventListener('pointerdown',e=>{
 if(modal.open||e.isPrimary===false||e.button!==0||e.target.closest('[data-do],#action,#build,nav'))return
 if(!building)revealPoints()
 releaseInput();activated=null
 let marker=e.target.closest('[data-spot]')
 let item=building?e.target.closest('[data-item]'):null
 if(e.target===playSurface||e.target===world){
  if(building)item=surfaceHit($$('#decor [data-item]').sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex)),e.clientX,e.clientY)
  else marker=surfaceHit($$('#spots .marker'),e.clientX,e.clientY)
 }
 drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,marker,place:s.place,pan,item,pos:item?s.objects[+item.dataset.item].slice():null}
 if(item){
  selectedPiece=+item.dataset.item
  $$('#decor [data-item]').forEach(el=>el.classList.toggle('selected',el===item))
  showTools()
 }
 try{playSurface.setPointerCapture?.(e.pointerId)}catch{ /* A cancelled pointer can expire before capture. */ }
})
playSurface.addEventListener('pointermove',e=>{
 if(!drag||drag.pointer!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(drag.item){
  const i=+drag.item.dataset.item
  const margin=clamp(drag.item.getBoundingClientRect().width/w*46,4,36)
  let a=clamp(drag.pos[0]+100*dx/w,margin,100-margin),b=clamp(drag.pos[1]+100*dy/h,71,i===4?91:97)
  s.objects[i]=[a,b];drag.item.style.left=pct(a);drag.item.style.top=pct(b)
 }else if(w>innerWidth&&(!drag.marker||Math.abs(dx)>12))pan=clamp(drag.pan-dx,0,w-innerWidth)
})
playSurface.addEventListener('pointerup',e=>{
 if(!drag||drag.pointer!==e.pointerId)return
 const tap=drag
 checkNearby=true;drag=null
 if(tap.place!==s.place||modal.open)return
 if(photoMode){if(Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<10)photograph(false);return}
 if(building){save();furnish()}
 else if(tap.marker){
  activated=tap.marker
  if(Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<=14)approach(+tap.marker.dataset.spot)
 }else if(Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<10){
  let a=(e.clientX+pan)/w*100,b=(e.clientY+panY)/h*100
  let i=spots[s.place].findIndex(([u,v,img,label,id],index)=>{
   if(!available(spots[s.place][index]))return false
   const radius=({deer:6,fox:5,owl:5,frame:5,'@house':11,dawn:5,alien:5,unicorn:6,boat:8,build:6})[id]||4
   return Math.hypot((a-u)*1.3, (b-v-(id==='deer'?15:id==='@house'?9:id==='fox'?10:4))*.58)<radius
  })
  if(i>=0)approach(i);else if(!skipStone(a,b))go(a,b)
 }
})
function releaseInput(){
 held={}
 const old=drag
 checkNearby=true;drag=null
 if(old){
  try{if(playSurface.hasPointerCapture?.(old.pointer))playSurface.releasePointerCapture(old.pointer)}catch{}
  if(old.item){save();furnish()}
 }
}
for(const type of ['lostpointercapture','pointercancel'])playSurface.addEventListener(type,e=>{
 if(drag?.pointer===e.pointerId)releaseInput()
})
addEventListener('keydown',e=>{
 if(openingActive){
  if(e.key==='Escape'){e.preventDefault();finishOpening(e)}
  return
 }
 if(arrivalShot){
  if(e.key==='Escape'){e.preventDefault();finishArrival()}
  return
 }
 const k=e.key.toLowerCase();if(e.target.matches('textarea,input,select'))return;startSound()
 if(opened==='report')return
 if(photoMode){e.preventDefault();photograph(false);return}
 if(k==='escape'){
  if(!modal.open){e.preventDefault();if(building)edit(false);else menu()}
  return
 }
 if(building||opened==='sleep')return
 let link={m:'map',j:'journal',r:'bag'}[k]
 if(link&&!e.repeat){opened===link?closePanel():command(link);return}
 if(modal.open)return
 if(k==='h')return revealPoints()
 if(k==='p'&&!e.repeat)return photograph(true)
 if(k==='i'&&!e.repeat&&moment.age)return observe()
 if(k==='e'&&!e.repeat)return nearest()
 if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k))return
 if(k!=='shift')e.preventDefault()
 // Repeats after returning from another window must not override a click.
 if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)held[k]=true
})
addEventListener('keyup',e=>delete held[e.key.toLowerCase()])
addEventListener('blur',releaseInput)
addEventListener('pagehide',()=>{stopVoice();if(walkingLast)save(false)})
addEventListener('resize',()=>{releaseInput();resize();menuScrollPosition()})
preloadPoses()
$('#music').volume=0
scene(s.place,true)
requestAnimationFrame(frame)
for(const name of ['house','shore','map'])new Image().src='img/'+name+'.webp'
showOpening()

