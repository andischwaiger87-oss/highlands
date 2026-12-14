places.library=['Bibliothek','book']
spots.house.push([85,27,'book','Bibliothek','@library'])
spots.library=[
 [6,53,'back','Zum Cottage','@house'],[22,33,'book','Bücherregal','shelf'],
 [26,61,'chair','Im Sessel weiterlesen','continue'],[57,51,'pen','Schreibbuch','write'],
 [85,39,'moon','Traumregal','dreams'],[55,27,'star','Lichter vor dem Fenster','window',1]
]
const studyKey='highlands.books.1'
let study={read:[],last:0,marks:[],drafts:{}},shelfIndex=0,sourceTrack=null
try{Object.assign(study,JSON.parse(localStorage.getItem(studyKey)))}catch{}
const validBook=id=>Number.isInteger(id)&&id>=0&&id<volumes.length*6
for(const key of ['read','marks'])study[key]=Array.isArray(study[key])?study[key].filter(validBook):[]
if(!validBook(study.last))study.last=0
if(!study.drafts||typeof study.drafts!=='object')study.drafts={}
const hasText=body=>typeof body==='string'&&body.trim()
const titleOf=id=>volumes[Math.floor(id/6)][id%6]
function saveStudy(){
 let ok=true
 try{localStorage.setItem(studyKey,JSON.stringify(study))}catch{ok=false}
 saved('Bibliothek',ok,['draft','music','voices'].includes(opened)?false:'later')
 return ok
}
function cover(id){
 const title=titleOf(id)[0]
 const sheet=Math.floor(id/15)+1,x=id%5*25,y=Math.floor(id%15/5)*50
 return '<span class="binding" style="background-image:url(img/volumes'+sheet+'.webp);background-position:'+x+'% '+y+'%"><strong>'+title+'</strong>'+(study.marks.includes(id)?'<i aria-label="Lesezeichen"></i>':'')+'</span>'
}
function shelf(index=shelfIndex){
 if(!canTravel('library'))return
 shelfIndex=index
 const tabs=[...shelves,'Lesezeichen'].map((name,i)=>act('shelf-'+i,name,'chip '+(i===index?'active':''))).join('')
 const ids=index===5?study.marks:volumes[index].map((_,i)=>6*index+i)
 const cards=ids.map(id=>act('read-'+id,cover(id)+'<small>'+titleOf(id)[1]+(study.read.includes(id)?'  ·  Gelesen':'')+'</small>','volume')).join('')
 panel('shelf','30 kurze Werke · '+study.read.length+' geöffnet','Maeves Bibliothek','<div class="row">'+tabs+'</div><div class="volumes">'+(cards||paragraph('Öffne ein Buch und setze dein erstes Lesezeichen.'))+'</div>'+buttons(act('write',icon('pen')+'Schreibbuch'),act('read-'+study.last,'Weiterlesen')),'bookcase')
}
function readBook(id){
 if(!canTravel('library'))return
 const [title,genre,body,prompt]=titleOf(id)
 study.last=id
 if(!study.read.includes(id))study.read.push(id)
 saveStudy()
 const index=Math.floor(id/6)
 if(shelfIndex!==5)shelfIndex=index
 const left='<section>'+cover(id)+buttons(act('mark-'+id,study.marks.includes(id)?'Lesezeichen entfernen':'Lesezeichen setzen'),act('shelf','Zum Regal'))+'</section>'
 const right='<section>'+tag(shelves[index]+' · '+genre)+'<h1>'+title+'</h1><article>'+body.split('\n\n').map(paragraph).join('')+'</article><blockquote>'+prompt+'</blockquote>'+buttons(id===3&&canReadLeaf()?primary('leaflet',seen('leaflet')?'Traumblatt ansehen':'Gefaltetes Blatt öffnen'):'',act('draft-'+id,icon('pen')+'Schreiben'),act('read-'+((id+1)%30),'Nächster Text ›'))+'</section>'
 panel('read','','',left+right,'folio reading')
}
function drafts(){
 const pagesWithText=Object.keys(study.drafts).filter(id=>hasText(study.drafts[id]))
 const ids=pagesWithText.filter(id=>id==='free'||id==='dream'||(validBook(+id)&&String(+id)===id))
 const menu=tag('Loch Aster · Tag '+s.day)+'<h1>Maeves Schreibbuch</h1>'+paragraph('Meine Geschichten beginnen oft mit einer einzigen Zeile. Manchmal schreibe ich nur auf, was ich vor dem Aufwachen noch gesehen habe.')+
  '<div class="paperlinks">'+(canTravel('library')&&canReadLeaf()?act('read-3',icon('book')+'Die Tür im Regen'):'')+act('draft-free',icon('pen')+'Freie Notiz')+act('draft-dream',icon('moon')+'Traumtagebuch')+(canTravel('library')?act('shelf',icon('book')+'Zum Bücherregal'):'')+'</div>'
 const list=ids.map(id=>act('draft-'+id,draftTitle(id)+'<span>›</span>','leaflink')).join('')
 const recovered=ids.length!==pagesWithText.length?paragraph('Weitere ältere Notizen sind im Textdownload enthalten.'):''
 const pages=tag('Eigene Texte · '+ids.length)+'<h2>Meine Seiten</h2>'+(pagesWithText.length?recovered+'<div class="saved-list">'+list+'</div>'+buttons(act('export','Alle Texte herunterladen')):'<blockquote>Der Regen lässt nach. Auf dem Fenstersims liegen zwei Federn, eine weiße und eine, die ich nur im Dunkeln sehen kann …</blockquote>'+paragraph('Schreibe die erste Zeile in deine freie Notiz oder antworte auf eine Frage aus einem Buch.'))+'<p class="fine">Nur in diesem Browser gespeichert. Eigene Texte bleiben bei einem neuen Spiel erhalten.</p>'
 panel('write','','','<section>'+menu+'</section><section>'+pages+'</section>','folio')
}
function draftTitle(id){
 return id==='free'?'Freie Notiz':id==='dream'?'Traumtagebuch':validBook(+id)?titleOf(+id)[0]:'Ältere Notiz'
}
function writeDraft(id){
 draftSource=id
 const fromBook=!isNaN(Number(id))
 const prompt=fromBook?titleOf(+id)[3]:id==='dream'?'Was war das letzte Bild vor dem Aufwachen?':'Was möchtest du festhalten?'
 const intro='<section>'+tag('Schreibbuch · Tag '+s.day)+'<h1>'+draftTitle(id)+'</h1><blockquote>'+prompt+'</blockquote>'+buttons(act('write','Zum Schreibbuch'),fromBook&&canTravel('library')?act('read-'+id,'Zum Text'):'',act('export','Texte herunterladen'))+'</section>'
 const page='<section>'+tag(icon('pen')+'Manuskript')+'<textarea aria-label="Dein Text" id="writing" placeholder="Hier schreiben …"></textarea><div class="fine" id="saved" role="status">Automatische Speicherung in diesem Browser</div></section>'
 panel('draft','','',intro+page,'folio manuscript')
 const input=$('#writing')
 input.value=study.drafts[id]||''
 input.oninput=()=>{
  study.drafts[id]=input.value
  $('#saved').textContent=saveStudy()?'Lokal gespeichert':'Speicher voll oder gesperrt. Bitte lade deinen Text herunter.'
 }
 input.focus()
}
function exportTexts(){
 const txt=Object.entries(study.drafts).filter(([,body])=>hasText(body)).map(([id,body])=>draftTitle(id)+'\n\n'+body).join('\n\n———\n\n')
 if(!txt){$('#saved').textContent='Es ist noch kein Text vorhanden.';return}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}))
 a.download='Maeves-Schreibbuch.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
// Keep a single streaming player for the landscape. Resume each piece on
// return, so walking through a door never restarts the same opening bars.
const scoreTitles={
 1:'Glen Aster',2:'The Lamp in the Window',3:'Silver Under the Oaks',
 4:'Across Loch Aster',6:'Two Lights on the Ridge',7:'The Second Moon'
}
const landscape={glen:1,house:2,library:2,wood:3,shore:4,isle:4,cave:5,summit:6}
let draftSource,scenery,sceneryBus
let playingCue=0,cueFade=0,cueStatus='idle',cueAttempt=0
const bookmarks=new Map()
function desiredCue(){
 if(opened==='ending'||opened==='lastline')return s.ending==='beyond'?7:2
 if(opened==='reunion')return 6
 if(opened==='leaflet'||opened==='sleep'||
    (opened==='shelf'&&shelfIndex===1)||
    (opened==='read'&&study.last<12)||
    (opened==='draft'&&(draftSource==='dream'||Number(draftSource)<12)))return 7
 return landscape[s.place]
}
function cueTitle(){
 return scoreTitles[desiredCue()]||'Die zwei Lichter'
}
function playCue(){
 if(!scenery||cueStatus!=='ready'||!playingCue)return
 const attempt=++cueAttempt
 cueStatus='starting'
 scenery.play().then(()=>{
  if(attempt===cueAttempt)cueStatus='playing'
 }).catch(err=>{
  if(attempt===cueAttempt)cueStatus=err.name==='NotAllowedError'?'blocked':'failed'
 })
}
function switchCue(id){
 if(playingCue&&Number.isFinite(scenery.duration)){
  bookmarks.set(playingCue,scenery.currentTime<scenery.duration-3?scenery.currentTime:0)
 }
 cueAttempt++
 scenery.pause()
 playingCue=id
 scenery.onloadedmetadata=null
 cueStatus='idle'
 if(!id)return
 const resume=bookmarks.get(id)||0
 scenery.onloadedmetadata=()=>{
  if(playingCue===id&&resume>0&&resume<scenery.duration-3)scenery.currentTime=resume
 }
 scenery.src='music/0'+id+'.mp3'
 cueStatus='ready'
 playCue()
}
function mixLandscape(dt,level,quiet){
 if(!scenery)return false
 const wanted=desiredCue()
 const id=scoreTitles[wanted]?wanted:0
 const pause=quiet||document.hidden||!s.sound||!!sourceTrack||!studyVolume()
 if(pause){
  if(cueStatus==='playing'||cueStatus==='starting'){
   cueAttempt++;scenery.pause();cueStatus='ready'
  }
  cueFade=0
 }else{
  if(id!==playingCue){
   cueFade=Math.max(0,cueFade-dt/1.1)
   if(!cueFade)switchCue(id)
  }
  if(id===playingCue){
   playCue()
   if(cueStatus==='playing')cueFade=Math.min(1,cueFade+dt/1.65)
  }
 }
 const gain=level*cueFade*1.35
 if(sceneryBus){
  if(sceneryBus.level!==gain){
   sceneryBus.level=gain
   sceneryBus.gain.setTargetAtTime(gain,audio.currentTime,.075)
  }
 }else scenery.volume=gain
 return !!id&&cueStatus!=='failed'&&cueStatus!=='blocked'
}
function studyVolume(){return clamp(study.volume??.25,0,1)}
// The original instrumental motif fills the cave and covers missing media.
let scoreBus,trackBus,playlist=[],trackIndex=0,bar=0
function beginScore(){
 scoreBus=audio.createGain();scoreBus.gain.value=0;scoreBus.connect(audio.destination)
 try{
  trackBus=audio.createGain();trackBus.gain.value=0
  audio.createMediaElementSource($('#music')).connect(trackBus).connect(audio.destination)
  $('#music').volume=1
 }catch{trackBus=null}
 scenery=new Audio()
 scenery.loop=true
 // Local file URLs have opaque origins. Stream directly in that case.
 if(location.protocol!=='file:'){
  try{
   sceneryBus=audio.createGain();sceneryBus.gain.value=0
   audio.createMediaElementSource(scenery).connect(sceneryBus).connect(audio.destination)
  }catch{sceneryBus=null}
 }
 if(!sceneryBus)scenery.volume=0
 musicMix(0)
 const phrase=()=>{
  if(!scoreBus.level)return
  const soft=['house','library'].includes(s.place)
  const chords=[[43,50,59,62],[40,47,55,62],[36,48,55,64],[38,50,57,62]]
  const notes=chords[bar%4],now=audio.currentTime+.12
  const play=(midi,delay,peak,length,attack)=>{
   const at=now+delay,f=440*2**((midi-69)/12)
   for(const [ratio,strength] of [[1,1],[2,.19],[3,.055]]){
    const o=audio.createOscillator(),g=audio.createGain()
    o.frequency.value=f*ratio
    g.gain.setValueAtTime(0,at)
    g.gain.linearRampToValueAtTime(peak*strength,at+attack)
    g.gain.exponentialRampToValueAtTime(.00001,at+length)
    o.connect(g).connect(scoreBus);o.start(at);o.stop(at+length)
   }
  }
  play(notes[0],0,.22,10,1.8)
  notes.slice(1).forEach((n,i)=>play(n,i*(soft?1.1:.82)+.35,.17-i*.025,5,.04))
  if(bar%4===0){play(67,3.8,.17,4,.065);play(71,4.4,.15,4,.07)}
  if(bar%4===1){play(79,2.4,.055,4,.14);play(83,3,.047,4,.14)}
  bar++
 }
 scoreBus.phrase=phrase
 if(scoreBus.level)phrase()
 setInterval(phrase,8500)
}
function musicMix(dt){
 const el=$('#music'),quiet=openingActive||opened==='pool'
 const level=quiet||document.hidden||!s.sound?0:studyVolume()*.38*(modal.open&&!['music','voices'].includes(opened)?.43:1)*(currentVoice ? .30 : 1)
 const streamed=mixLandscape(dt,level,quiet)
 const fallback=sourceTrack||streamed?0:level
 if(scoreBus&&scoreBus.level!==fallback){
  const entering=!scoreBus.level&&fallback
  scoreBus.level=fallback;scoreBus.gain.setTargetAtTime(fallback,audio.currentTime,.18)
  if(entering)scoreBus.phrase?.()
 }
 if(!sourceTrack)return
 if(quiet&&!el.paused){el.pause();el.dataset.resume='yes'}
 if(!quiet&&el.dataset.resume==='yes'){el.dataset.resume='';el.play().catch(()=>{})}
 if(trackBus){
  if(trackBus.level!==level){trackBus.level=level;trackBus.gain.setTargetAtTime(level,audio.currentTime,.28)}
 }
 else el.volume=clamp(el.volume+(level-el.volume)*(1-Math.exp(-dt*3)),0,1)
}
function music(){
 const el=$('#music')
 panel('music','Klang im Glen','Musik & Effekte',paragraph('Die Musik folgt Maeve durch das Tal. Während sie spricht, wird sie leiser. Am Klangbecken verstummt sie.')+
 '<p class="fine">Eigene Musik auswählen, um den Soundtrack bis zum Neuladen zu ersetzen. Die Dateien bleiben auf deinem Gerät.</p>'+
 '<input type="file" id="song" multiple accept="audio/*" aria-label="Musikdateien auswählen"><p id="track"></p><label>Musiklautstärke <input id="volume" type="range" min="0" max="1" step=".01"></label>'+
 '<label class="vsetting">Schritte & Interaktionen <input id="effects" type="range" min="0" max="1" step=".01"></label>'+
 buttons(sourceTrack?act('play',el.paused?'Abspielen':'Pause'):'',playlist.length>1?act('skip','Nächster Titel'):'',sourceTrack?act('original','Spielmusik'):'',act('menu','Menü'),primary('close','Zum Spiel')))
 $('#track').textContent=sourceTrack?(trackIndex+1)+' / '+playlist.length+' · '+playlist[trackIndex].name:'Spielmusik · '+cueTitle()
 $('#volume').value=study.volume??.25
 $('#volume').oninput=e=>{study.volume=+e.target.value;saveStudy()}
 $('#effects').value=effectVolume()
 $('#effects').oninput=e=>{study.effects=+e.target.value;saveStudy()}
 $('#effects').onchange=()=>foley('pack','circle')
 $('#song').onchange=e=>{
  if(!e.target.files.length)return
  playlist=Array.from(e.target.files)
  selectTrack(0)
 }
}
function selectTrack(index){
 const el=$('#music')
 el.pause();el.dataset.resume=''
 if(sourceTrack)URL.revokeObjectURL(sourceTrack)
 if(index===null){
  sourceTrack=null;playlist=[];el.removeAttribute('src');el.load();music();return
 }
 trackIndex=index%playlist.length
 sourceTrack=URL.createObjectURL(playlist[trackIndex])
 el.src=sourceTrack
 el.onended=()=>selectTrack(trackIndex+1)
 startTrack()
}
function startTrack(){
 const el=$('#music'),src=sourceTrack
 if(!s.sound&&opened==='music'){s.sound=true;startSound();if(master)master.gain.value=.45;hud();save()}
 el.muted=!s.sound||document.hidden
 if(trackBus){trackBus.level=null;trackBus.gain.cancelScheduledValues(audio.currentTime);trackBus.gain.value=0}
 else el.volume=0
 el.play().then(()=>{if(opened==='music'&&src===sourceTrack)music()}).catch(()=>{
  if(src===sourceTrack&&opened==='music')$('#track').textContent='Diese Datei lässt sich hier nicht abspielen.'
 })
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
 else if(key==='skip')selectTrack(trackIndex+1)
 else if(key==='original')selectTrack(null)
 else if(key==='play'){
  if($('#music').paused)startTrack()
  else{$('#music').pause();music()}
 }else return false
 return true
}
