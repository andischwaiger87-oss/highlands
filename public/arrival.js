// The film plays on every load. This first look belongs to one new save.
let arrivalShot=null
const runeIndex=spots.glen.findIndex(sp=>sp[4]==='dawn')
function showArrival(unlocked){
 if(!s.arrivalPending||s.place!=='glen'||done('dawn'))return
 const waiting=!unlocked&&s.sound&&voiceLevel()&&study.autoVoice!==false&&!!voiceSource('arrival')
 arrivalShot={waiting,elapsed:0,paint:-1,time:0,stall:0,line:-1}
 releaseInput()
 playSurface.inert=true
 playSurface.classList.add('arriving')
 $('#arrival').hidden=false
 $('#enterGlen').hidden=!waiting
 $('#enterGlen').onclick=beginArrival
 $('#skipArrival').onclick=finishArrival
 if(waiting)$('#enterGlen').focus()
 else beginArrival()
}
function beginArrival(){
 if(!arrivalShot)return
 arrivalShot.waiting=false
 $('#enterGlen').hidden=true
 $('#skipArrival').focus({preventScroll:true})
 s.arrivalPending=false
 save(false)
 startSound()
 speak('arrival')
 arrivalFrame(0)
}
function arrivalFrame(dt){
 const shot=arrivalShot
 shot.elapsed+=dt
 if(!valley.reduced&&shot.elapsed-shot.paint>.033){
  air(valley.t+shot.elapsed)
  shot.paint=shot.elapsed
 }
 if(shot.waiting)return
 // Follow Sarah's pauses, but keep the silent scene moving if the clip
 // fails, stalls or the tab loses audio focus.
 const clip=currentVoice?.id==='arrival'&&currentVoice.clip
 if(clip){
  if(clip.currentTime>shot.time){shot.time=clip.currentTime;shot.stall=0}
  else if((shot.stall+=dt)>2)stopVoice()
 }else shot.time+=dt
 // Let the camera settle before Maeve names the source of the sound.
 const t=shot.time,line=t<3.25?0:t<5.65?1:t<8.8?2:3
 if(line!==shot.line){
  shot.line=line
  $('#arrivalWords').textContent=arrivalLines[line]
 }
 if(!valley.reduced){
  const progress=smooth(.6,8.8,t)*(1-smooth(10.9,13.8,t))
  const endScale=w>innerWidth?1.42:2.04
  const zoom=1+progress*(endScale-1)
  const [u,v]=spots.glen[runeIndex]
  const dx=clamp(.65*innerWidth-w*u/100*endScale,innerWidth-w*endScale,0)+pan
  const dy=clamp(.40*innerHeight-h*v/100*endScale,innerHeight-h*endScale,0)+panY
  world.style.transform='translate('+dx*progress+'px,'+dy*progress+'px) scale('+zoom+')'
 }
 if(t>=13.8||valley.reduced&&t>=11.65)finishArrival()
}
function finishArrival(){
 if(!arrivalShot)return
 arrivalShot=null
 if(currentVoice?.id==='arrival')stopVoice()
 if(s.arrivalPending){s.arrivalPending=false;save(false)}
 $('#arrivalWords').textContent=''
 $('#arrival').hidden=true
 world.style.transform=''
 playSurface.classList.remove('arriving')
 playSurface.inert=false
 lastAir=0
 revealPoints()
 position()
 if(loadNotice){toast(loadNotice);loadNotice=''}
 else if(innerWidth<w)toast('Zum Umsehen seitlich wischen')
}
function guideToRune(){
 const guide=$('#runeGuide')
 const show=s.place==='glen'&&!done('dawn')&&w*spots.glen[runeIndex][0]/100-pan>innerWidth
 if(guide.hidden!==!show)guide.hidden=!show
}
