// Only pre-recorded lines and an optional local audition are playable here.
let currentVoice=null, audition=null
const voiceLevel=()=>clamp(study.voiceVolume??.85,0,1)
const voiceSource=id=>id==='demo'?audition:voiceBank[id]?'voice/'+voiceBank[id]:''
function voiceButton(id){
 if(!voiceSource(id))return ''
 return act('say-'+id,icon('sound')+'<span>Maeve hören</span>','btn listen')
}
function voiceControls(){
 for(const b of $$('.listen')){
  const active=b.dataset.do==='say-'+currentVoice?.id
  b.classList.toggle('speaking',active)
  b.querySelector('span').textContent=active?'Stoppen':'Maeve hören'
 }
}
function stopVoice(){
 if(!currentVoice)return
 const {clip}=currentVoice
 currentVoice=null
 $('#aside').hidden=true
 if(opened==='armchair')$('.seatWords').hidden=true
 clip.onplaying=clip.onended=clip.onerror=null
 clip.pause()
 clip.removeAttribute('src')
 clip.load()
 voiceControls()
 musicMix(0)
}
function leaveVoice(){
 stopVoice()
 if(audition){URL.revokeObjectURL(audition);audition=null}
}
function speak(id,manual=false){
 const src=voiceSource(id)
 if(!src||document.hidden||(!manual&&(study.autoVoice===false||!voiceLevel())))return
 if(!s.sound||!voiceLevel()){
  if(manual)notifySave(!s.sound?'Bitte zuerst im Menü den Ton einschalten.':'Stimme im Menü lauter stellen.')
  return
 }
 const same=currentVoice?.id===id
 stopVoice()
 if(same&&manual)return
 const clip=new Audio()
 currentVoice={id,clip}
 clip.volume=voiceLevel()
 const finish=()=>{if(currentVoice?.clip===clip)stopVoice()}
 const failed=()=>{
  if(currentVoice?.clip!==clip)return
  finish()
  if(manual)notifySave('Aufnahme nicht abspielbar')
 }
 clip.onended=finish
 clip.onerror=failed
 clip.src=src
 voiceControls()
 musicMix(0)
 clip.play().catch(failed)
}
function voiceMenu(){
 panel('voices','Sarah · Deutsch','Maeves Stimme',
  (!s.sound?paragraph('Der Spielton ist im Menü ausgeschaltet.'):'')+
  '<label class="vsetting"><input type="checkbox" id="automatic"> Neue Entdeckungen und Schlüsselszenen vorlesen</label>'+
  '<label class="vsetting"><input type="checkbox" id="thoughtSwitch"> Auch gelegentliche Gedanken beim Erkunden</label>'+
  '<label class="vsetting">Lautstärke <input id="speechLevel" type="range" min="0" max="1" step=".01"></label>'+
  (voiceBank.cup?paragraph('„'+blueCup+'“')+buttons(voiceButton('cup')):paragraph('Noch keine Aufnahmen im Spiel. Du kannst hier eine eigene Sprechprobe zur Musik anhören.'))+
  '<label class="vsetting">Lokale Sprechprobe <input id="audition" type="file" accept="audio/*"></label>'+
  '<div id="sampleControls"></div><p class="fine">Die Datei bleibt auf deinem Gerät und wird beim Schließen vergessen.</p>'+
  buttons(act('menu','Zurück'),primary('close','Zum Spiel')))
 const auto=$('#automatic'),level=$('#speechLevel')
 const thoughts=$('#thoughtSwitch')
 thoughts.checked=study.thoughts!==false
 thoughts.disabled=study.autoVoice===false
 thoughts.onchange=()=>{study.thoughts=thoughts.checked;saveStudy()}
 auto.checked=study.autoVoice!==false
 auto.onchange=()=>{study.autoVoice=auto.checked;thoughts.disabled=!auto.checked;saveStudy()}
 level.value=voiceLevel()
 level.oninput=()=>{
  study.voiceVolume=+level.value
  if(currentVoice)currentVoice.clip.volume=voiceLevel()
  saveStudy()
 }
 $('#audition').onchange=e=>{
  leaveVoice()
  const file=e.target.files[0]
  if(file)audition=URL.createObjectURL(file)
  $('#sampleControls').innerHTML=voiceButton('demo')
  if(file)speak('demo',true)
 }
}
