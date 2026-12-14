// The film plays on every load. This first look belongs to one new save.
let arrivalShot=null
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
 // Keep the landscape still. The last subtitle cues one glimmer on the carving.
 const t=shot.time,line=t<3.25?0:t<5.65?1:t<8.8?2:3
 if(line!==shot.line){
  shot.line=line
  $('#arrivalWords').textContent=arrivalLines[line]
  if(line===3&&!valley.reduced)world.classList.add('runeLight')
 }
 if(t>=11.65)finishArrival()
}
function finishArrival(){
 if(!arrivalShot)return
 arrivalShot=null
 if(currentVoice?.id==='arrival')stopVoice()
 if(s.arrivalPending){s.arrivalPending=false;save(false)}
 $('#arrivalWords').textContent=''
 $('#arrival').hidden=true
 world.classList.remove('runeLight')
 playSurface.classList.remove('arriving')
 playSurface.inert=false
 lastAir=0
 revealPoints()
 position()
 if(loadNotice){toast(loadNotice);loadNotice=''}
 else if(innerWidth<w)toast('Zum Umsehen seitlich wischen')
}
