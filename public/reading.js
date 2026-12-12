places.library=['Bibliothek','book',11,58,'']
spots.house.push([85,27,'book','Bibliothek','@library'])
spots.library=[
 [6,53,'back','Zum Cottage','@house'],[22,33,'book','Bücherregal','shelf'],
 [26,61,'chair','Im Sessel weiterlesen','continue'],[57,51,'pen','Schreibbuch','write'],
 [85,39,'moon','Traumregal','dreams'],[55,27,'star','Lichter vor dem Fenster','window',1]
]
notes.window=['Zwei Fenster','Ein Stern klopft von draußen gegen die Scheibe. Ich hebe die Kerze und höre aus dem Dunkel ein leises Schnauben. Als die Scheibe beschlägt, zeichnet eine kleine Hand einen Kreis darin. Gerade groß genug, um hindurchzuschauen.']
const studyKey='highlands.books.1'
let study={read:[],last:0,marks:[],drafts:{}},shelfIndex=0,sourceTrack=null
try{Object.assign(study,JSON.parse(localStorage.getItem(studyKey)))}catch{}
const titleOf=id=>volumes[Math.floor(id/6)][id%6]
function saveStudy(){
 try{localStorage.setItem(studyKey,JSON.stringify(study));return true}
 catch{return false}
}
function shelf(index=shelfIndex){
 shelfIndex=index
 const tabs=[...shelves,'Lesezeichen'].map((name,i)=>act('shelf-'+i,name,'chip '+(i===index?'active':''))).join('')
 const ids=index===5?study.marks:volumes[index].map((_,i)=>6*index+i)
 const cards=ids.map(id=>{
  const [title,genre]=titleOf(id)
  return act('read-'+id,'<span class="binding" style="--cover:'+['#59422b','#234748','#56343f','#233b59','#5e2a21','#425130'][id%6]+'">'+icon(['moon','star','sun','spiral','leaf'][Math.floor(id/6)])+'</span><span><strong>'+title+'</strong><small>'+genre+(study.read.includes(id)?'  ·  Gelesen':'')+'</small></span>','volume')
 }).join('')
 panel('shelf','30 kurze Werke · '+study.read.length+' geöffnet','Maeves Bibliothek','<div class="row">'+tabs+'</div><div class="volumes">'+(cards||paragraph('Öffne ein Buch und setze dein erstes Lesezeichen.'))+'</div>'+buttons(act('write',icon('pen')+'Schreibbuch'),act('read-'+study.last,'Weiterlesen')),'wide')
}
function readBook(id){
 const [title,genre,body,prompt]=titleOf(id)
 study.last=id
 if(!study.read.includes(id))study.read.push(id)
 saveStudy()
 const index=Math.floor(id/6)
 if(shelfIndex!==5)shelfIndex=index
 panel('read',shelves[index]+' · '+genre,title,'<article>'+body.split('\n\n').map(paragraph).join('')+'</article><div class="note">'+prompt+'</div>'+buttons(primary('draft-'+id,icon('pen')+'Schreiben'),act('mark-'+id,study.marks.includes(id)?'Lesezeichen entfernen':'Lesezeichen setzen'),act('shelf','Zum Regal'),act('read-'+((id+1)%30),'Nächster Text')),'reader')
}
function drafts(){
 const ids=Object.keys(study.drafts).filter(id=>study.drafts[id]?.trim())
 panel('write','Eigene Texte · '+ids.length,'Schreibbuch',paragraph('Meine Geschichten beginnen oft mit einer einzigen Zeile. Manchmal schreibe ich nur auf, was ich vor dem Aufwachen noch gesehen habe.')+buttons(primary('draft-free','Freie Notiz'),act('draft-dream','Traumtagebuch'),act('shelf','Zum Bücherregal'))+
 ids.map(id=>'<div class="entry">'+act('draft-'+id,icon('pen')+draftTitle(id))+'</div>').join('')+
 (ids.length?buttons(act('export','Alle Texte herunterladen')):'')+'<p class="fine">Nur in diesem Browser gespeichert. Eigene Texte bleiben bei einem neuen Spiel erhalten.</p>')
}
function draftTitle(id){
 return id==='free'?'Freie Notiz':id==='dream'?'Traumtagebuch':titleOf(+id)[0]
}
function writeDraft(id){
 const fromBook=!isNaN(Number(id))
 const prompt=fromBook?titleOf(+id)[3]:id==='dream'?'Was war das letzte Bild vor dem Aufwachen?':'Was möchtest du festhalten?'
 panel('draft','Schreibbuch',draftTitle(id),paragraph(prompt)+'<textarea aria-label="Dein Text" id="writing" placeholder="Hier schreiben …"></textarea><div class="fine" id="saved" role="status">Automatische Speicherung in diesem Browser</div>'+buttons(primary('write','Zum Schreibbuch'),fromBook?act('read-'+id,'Zum Text'):'',act('export','Texte herunterladen')),'reader')
 const input=$('#writing')
 input.value=study.drafts[id]||''
 input.oninput=()=>{
  study.drafts[id]=input.value
  $('#saved').textContent=saveStudy()?'Lokal gespeichert':'Speicher voll oder gesperrt. Bitte lade deinen Text herunter.'
 }
 input.focus()
}
function exportTexts(){
 const txt=Object.entries(study.drafts).filter(([,body])=>body.trim()).map(([id,body])=>draftTitle(id)+'\n\n'+body).join('\n\n———\n\n')
 if(!txt){$('#saved').textContent='Es ist noch kein Text vorhanden.';return}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}))
 a.download='Maeves-Schreibbuch.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
let trackName=''
function musicMix(dt){
 const el=$('#music')
 const quiet=opened==='pool'
 if(sourceTrack){
  if(quiet&&!el.paused){el.pause();el.dataset.resume='yes'}
  if(!quiet&&el.dataset.resume==='yes'){el.dataset.resume='';el.play().catch(()=>{})}
  let target=(study.volume??.29)*.38*(modal.open&&opened!=='music'?.43:1)
  el.volume=clamp(el.volume+(target-el.volume)*(1-Math.exp(-dt*3)),0,1)
 }
}
function music(){
 const audioEl=$('#music')
 panel('music','Highlands','Eigene Musik',paragraph('Wähle ein Instrumentalstück von deinem Gerät. Es bleibt lokal und wird in einer Schleife gespielt, bis du es pausierst oder die Seite neu lädst.')+'<input type="file" id="song" accept="audio/*" aria-label="Musikdatei auswählen"><p id="track"></p><label>Musiklautstärke <input id="volume" type="range" min="0" max="1" step=".01"></label>'+buttons(sourceTrack?act('play',audioEl.paused?'Abspielen':'Pause'):'',primary('close','Zum Spiel')))
 $('#track').textContent=trackName
 $('#volume').value=study.volume??.29
 $('#volume').oninput=e=>{study.volume=+e.target.value;saveStudy()}
 $('#song').onchange=e=>{
  let file=e.target.files[0];if(!file)return
  if(sourceTrack)URL.revokeObjectURL(sourceTrack)
  sourceTrack=URL.createObjectURL(file);audioEl.src=sourceTrack;trackName=file.name
  startTrack()
 }
}
function startTrack(){
 if(!s.sound){s.sound=true;startSound();if(master)master.gain.value=.45;hud();save()}
 $('#music').muted=false;$('#music').volume=0
 $('#music').play().then(music).catch(()=>{if($('#track'))$('#track').textContent='Diese Datei lässt sich hier nicht abspielen.'})
}
function studyAction(cmd){
 let [key,id]=cmd.split('-')
 if(key==='shelf')shelf(id===undefined?shelfIndex:+id)
 else if(key==='read')readBook(+id)
 else if(key==='mark'){
  let idx=study.marks.indexOf(+id)
  if(idx===-1)study.marks.push(+id);else study.marks.splice(idx,1)
  readBook(+id)
 }
 else if(key==='write')drafts()
 else if(key==='draft')writeDraft(id)
 else if(key==='export')exportTexts()
 else if(key==='music')music()
 else if(key==='play'){
  if($('#music').paused)startTrack()
  else{$('#music').pause();music()}
 }else return false
 return true
}
