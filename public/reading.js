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
 let ok=true
 try{localStorage.setItem(studyKey,JSON.stringify(study))}catch{ok=false}
 saved('Bibliothek',ok,opened==='draft'||opened==='music'?false:'later')
 return ok
}
function cover(id){
 const title=titleOf(id)[0]
 const sheet=Math.floor(id/15)+1,x=id%5*25,y=Math.floor(id%15/5)*50
 return '<span class="binding" style="background-image:url(img/volumes'+sheet+'.webp);background-position:'+x+'% '+y+'%"><strong>'+title+'</strong>'+(study.marks.includes(id)?'<i aria-label="Lesezeichen"></i>':'')+'</span>'
}
function shelf(index=shelfIndex){
 shelfIndex=index
 const tabs=[...shelves,'Lesezeichen'].map((name,i)=>act('shelf-'+i,name,'chip '+(i===index?'active':''))).join('')
 const ids=index===5?study.marks:volumes[index].map((_,i)=>6*index+i)
 const cards=ids.map(id=>act('read-'+id,cover(id)+'<small>'+titleOf(id)[1]+(study.read.includes(id)?'  ·  Gelesen':'')+'</small>','volume')).join('')
 panel('shelf','30 kurze Werke · '+study.read.length+' geöffnet','Maeves Bibliothek','<div class="row">'+tabs+'</div><div class="volumes">'+(cards||paragraph('Öffne ein Buch und setze dein erstes Lesezeichen.'))+'</div>'+buttons(act('write',icon('pen')+'Schreibbuch'),act('read-'+study.last,'Weiterlesen')),'bookcase')
}
function readBook(id){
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
 const ids=Object.keys(study.drafts).filter(id=>study.drafts[id]?.trim())
 const menu=tag('Loch Aster · Tag '+s.day)+'<h1>Maeves Schreibbuch</h1>'+paragraph('Meine Geschichten beginnen oft mit einer einzigen Zeile. Manchmal schreibe ich nur auf, was ich vor dem Aufwachen noch gesehen habe.')+
  '<div class="paperlinks">'+(canReadLeaf()?act('read-3',icon('book')+'Die Tür im Regen'):'')+act('draft-free',icon('pen')+'Freie Notiz')+act('draft-dream',icon('moon')+'Traumtagebuch')+act('shelf',icon('book')+'Zum Bücherregal')+'</div>'
 const list=ids.map(id=>act('draft-'+id,draftTitle(id)+'<span>›</span>','leaflink')).join('')
 const pages=tag('Eigene Texte · '+ids.length)+'<h2>Meine Seiten</h2>'+(list?'<div class="saved-list">'+list+'</div>'+buttons(act('export','Alle Texte herunterladen')):'<blockquote>Der Regen lässt nach. Auf dem Fenstersims liegen zwei Federn, eine weiße und eine, die ich nur im Dunkeln sehen kann …</blockquote>'+paragraph('Schreibe die erste Zeile in deine freie Notiz oder antworte auf eine Frage aus einem Buch.'))+'<p class="fine">Nur in diesem Browser gespeichert. Eigene Texte bleiben bei einem neuen Spiel erhalten.</p>'
 panel('write','','','<section>'+menu+'</section><section>'+pages+'</section>','folio')
}
function draftTitle(id){
 return id==='free'?'Freie Notiz':id==='dream'?'Traumtagebuch':titleOf(+id)[0]
}
function writeDraft(id){
 const fromBook=!isNaN(Number(id))
 const prompt=fromBook?titleOf(+id)[3]:id==='dream'?'Was war das letzte Bild vor dem Aufwachen?':'Was möchtest du festhalten?'
 const intro='<section>'+tag('Schreibbuch · Tag '+s.day)+'<h1>'+draftTitle(id)+'</h1><blockquote>'+prompt+'</blockquote>'+buttons(act('write','Zum Schreibbuch'),fromBook?act('read-'+id,'Zum Text'):'',act('export','Texte herunterladen'))+'</section>'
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
 const txt=Object.entries(study.drafts).filter(([,body])=>body.trim()).map(([id,body])=>draftTitle(id)+'\n\n'+body).join('\n\n———\n\n')
 if(!txt){$('#saved').textContent='Es ist noch kein Text vorhanden.';return}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}))
 a.download='Maeves-Schreibbuch.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
// A soft, sparse variation on the two friends' call. User tracks replace it.
let scoreBus,trackBus,playlist=[],trackIndex=0,bar=0
function beginScore(){
 scoreBus=audio.createGain();scoreBus.gain.value=0;scoreBus.connect(audio.destination)
 try{
  trackBus=audio.createGain();trackBus.gain.value=0
  audio.createMediaElementSource($('#music')).connect(trackBus).connect(audio.destination)
  $('#music').volume=1
 }catch{trackBus=null}
 const phrase=()=>{
  if(sourceTrack||!s.sound||document.hidden||opened==='pool')return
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
 phrase();setInterval(phrase,8500)
}
function musicMix(dt){
 const el=$('#music'),quiet=opened==='pool'
 const level=quiet||document.hidden||!s.sound?0:(study.volume??.25)*.38*(modal.open&&opened!=='music'?.43:1)
 if(scoreBus&&scoreBus.level!==(sourceTrack?0:level)){
  scoreBus.level=sourceTrack?0:level;scoreBus.gain.setTargetAtTime(scoreBus.level,audio.currentTime,.25)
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
 panel('music','Klang im Glen','Eigene Musik',paragraph('Wähle ein oder mehrere Instrumentalstücke. Sie ersetzen die leise Spielmusik und laufen der Reihe nach in einer Schleife. Die Dateien bleiben auf deinem Gerät. Nach dem Neuladen kannst du sie erneut auswählen.')+
 '<input type="file" id="song" multiple accept="audio/*" aria-label="Musikdateien auswählen"><p id="track"></p><label>Musiklautstärke <input id="volume" type="range" min="0" max="1" step=".01"></label>'+
 buttons(sourceTrack?act('play',el.paused?'Abspielen':'Pause'):'',playlist.length>1?act('skip','Nächster Titel'):'',sourceTrack?act('original','Spielmusik'):'',primary('close','Zum Spiel')))
 $('#track').textContent=sourceTrack?(trackIndex+1)+' / '+playlist.length+' · '+playlist[trackIndex].name:'Spielmusik · Die zwei Lichter'
 $('#volume').value=study.volume??.25
 $('#volume').oninput=e=>{study.volume=+e.target.value;saveStudy()}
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
