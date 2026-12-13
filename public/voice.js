// Only pre-recorded lines and an optional local audition are playable here.
let currentVoice=null, audition=null
const voiceLevel=()=>clamp(study.voiceVolume??.85,0,1)
// The comparison uses the original recording at -6 dB to match Sarah's -22.7 LUFS.
const comparison={original:'Spielstimme',sarah:'Sarah · Hörprobe'}
const playbackLevel=id=>voiceLevel()*(id==='original'?.501:1)
const voiceSource=id=>id==='sarah'?'voice/audition-9938c8f58a9dbf0c7e42.mp3':id==='original'?voiceSource('cup'):id==='demo'?audition:voiceBank[id]?'voice/'+voiceBank[id]:''
function voiceButton(id){
 if(!voiceSource(id))return ''
 return act('say-'+id,icon('sound')+'<span>'+(comparison[id]||'Maeve hören')+'</span>','btn listen')
}
function voiceControls(){
 for(const b of $$('.listen')){
  const active=b.dataset.do==='say-'+currentVoice?.id
  b.classList.toggle('speaking',active)
  b.querySelector('span').textContent=active?'Stoppen':comparison[b.dataset.do.slice(4)]||'Maeve hören'
 }
}
function stopVoice(){
 if(!currentVoice)return
 const {clip}=currentVoice
 currentVoice=null
 clip.onended=clip.onerror=null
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
 clip.volume=playbackLevel(id)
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
 panel('voices','Klang im Glen','Maeves Stimme',
  (!s.sound?paragraph('Der Spielton ist im Menü ausgeschaltet.'):'')+
  '<label class="vsetting"><input type="checkbox" id="automatic"> Neue Entdeckungen und Schlüsselszenen vorlesen</label>'+
  '<label class="vsetting">Lautstärke <input id="speechLevel" type="range" min="0" max="1" step=".01"></label>'+
  (voiceBank.cup?paragraph('„'+blueCup+'“')+buttons(voiceButton('original'),voiceButton('sarah'))+'<p class="fine">Zum Vergleichen · Die Stimme im Spiel bleibt gleich.</p>':paragraph('Noch keine Aufnahmen im Spiel. Du kannst hier eine eigene Sprechprobe zur Musik anhören.'))+
  '<label class="vsetting">Lokale Sprechprobe <input id="audition" type="file" accept="audio/*"></label>'+
  '<div id="sampleControls"></div><p class="fine">Die Datei bleibt auf deinem Gerät und wird beim Schließen vergessen.</p>'+
  buttons(act('menu','Zurück'),primary('close','Zum Spiel')))
 const auto=$('#automatic'),level=$('#speechLevel')
 auto.checked=study.autoVoice!==false
 auto.onchange=()=>{study.autoVoice=auto.checked;saveStudy()}
 level.value=voiceLevel()
 level.oninput=()=>{
  study.voiceVolume=+level.value
  if(currentVoice)currentVoice.clip.volume=playbackLevel(currentVoice.id)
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
