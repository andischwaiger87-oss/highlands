// Treat imported files and local snapshots alike. Only known progress fields
// can reach the game. The writing desk has its own private, separate storage.
function readProgress(raw){
 if(!raw)return null
 try{
  const v=JSON.parse(raw)
  const integer=(n,max,min=0)=>Number.isSafeInteger(n)&&n>=min&&n<=max
  const list=(a,test)=>Array.isArray(a)&&a.every(test)
  const ids=(a,table)=>list(a,id=>typeof id==='string'&&Object.hasOwn(table,id))&&new Set(a).size===a.length
  const point=a=>list(a,n=>Number.isFinite(n)&&n>=0&&n<=110)&&a.length===2
  if(typeof v.place!=='string'||!Object.hasOwn(places,v.place)||!integer(v.day,1e8,1)||!integer(v.min,1439)||
    !ids(v.done,puzzles)||!ids(v.seen,notes)||!ids(v.visited,places))return null
  const needed={wood:'bridge',isle:'boat',cave:'spiral',summit:'door'}[v.place]
  if(needed&&!v.done.includes(needed))return null
  const state={...fresh(),place:v.place,day:v.day,min:v.min,sound:v.sound!==false,done:v.done,seen:v.seen,visited:v.visited}
  // Legacy saves have already arrived, even when still in the valley.
  state.arrivalPending=v.arrivalPending===true&&v.place==='glen'&&!v.done.length&&!v.seen.length
  if(v.moments!==undefined){
   if(!ids(v.moments,moments)||!v.moments.every(id=>state.visited.includes(id)))return null
   state.moments=v.moments
  }
  if(ids(v.returned,places))state.returned=v.returned.filter(id=>state.visited.includes(id))
  if(ids(v.changes,places))state.changes=v.changes.filter(id=>state.returned.includes(id))
  if(ids(v.thoughts,asides))state.thoughts=v.thoughts
  if(Number.isFinite(v.quietSeconds))state.quietSeconds=Math.max(0,Math.min(600,v.quietSeconds))
  const known=[...v.done,...v.seen]
  state.log=[...new Set([...(Array.isArray(v.log)?v.log.filter(id=>known.includes(id)):[]),...known])]
  // Legacy saves automatically owned every discovered keepsake. A new
  // save may deliberately have an empty bag despite a full journal.
  const found=state.log.filter(id=>keepsakes.includes(id))
  if(v.packed===undefined)state.packed=found
  else{
   if(!list(v.packed,id=>found.includes(id))||new Set(v.packed).size!==v.packed.length)return null
   state.packed=v.packed
  }
  // Unrecognized insertions never invalidate an otherwise playable save.
  if(Array.isArray(v.fitted))state.fitted=state.packed.filter(id=>v.fitted.includes(id)&&Object.values(fittings).some(row=>row[2].includes(id)))
  if(v.home){
   for(const flag of ['window','candles','flowers'])state.home[flag]=v.home[flag]===true
   if(state.packed.includes(v.home.relic))state.home.relic=v.home.relic
   if(integer(v.home.tea,v.day,1))state.home.tea=v.home.tea
  }
  if(point(v.position))state.position=v.position
  if(v.ending==='stay'||v.ending==='beyond'){
   if(!v.done.includes('heart')||!v.seen.includes('leaflet'))return null
   state.ending=v.ending;state.sharedTea=!!v.sharedTea;state.knewPip=!!v.knewPip
  }else if(v.ending)return null
  for(const name of ['rainDay','cupDay'])if(integer(v[name],v.day,1))state[name]=v[name]
  if(['cup','fire','frameThought'].includes(v.lastFire))state.lastFire=v.lastFire
  for(const name of ['rug','chair'])if(integer(v[name],2))state[name]=v[name]
  for(const [name,test] of Object.entries({objects:point,sizes:n=>integer(n,140,60),visible:n=>[0,1,true,false].includes(n),mirrored:n=>typeof n==='boolean'})){
   if(list(v[name],test)&&v[name].length<=furniture.length)state[name]=v[name]
  }
  for(const [id,a] of Object.entries(v.boards||{})){
   if(!Object.hasOwn(puzzles,id)||!Array.isArray(a)||a.length>25||state.done.includes(id))continue
   const type=puzzles[id][0]
   const valid=type==='order'?a.length<orders[id].length&&a.every(k=>orders[id].includes(k)):
    type==='knight'?a[0]===12&&a.every(n=>integer(n,24)):
    type==='echo'?a.length<echo.length&&a.every(n=>integer(n,4,1)):
    a.length===startBoard(id).length&&a.every(n=>integer(n,9))
   if(valid)state.boards[id]=a
  }
  return state
 }catch{return null}
}
function loadProgress(){
 try{
  const raw=localStorage.getItem(key)
  const progress=readProgress(raw)
  if(progress)return progress
  const backup=readProgress(localStorage.getItem(key+'.previous'))
  if(backup){loadNotice='Letzte intakte Sicherung geladen.';return backup}
  if(raw){
   localStorage.setItem(key+'.damaged',raw)
   loadNotice='Spielstand unlesbar. Eine Kopie bleibt im Browser erhalten.'
  }
 }catch{persistent=false}
 return fresh()
}
function storeProgress(raw){
 const last=localStorage.getItem(key)
 if(last&&readProgress(last)){
  // Even when quota is tight, try to save the primary snapshot.
  try{localStorage.setItem(key+'.previous',last)}catch{}
 }
 localStorage.setItem(key,raw)
}
let pendingProgress
function snapshots(){
 pendingProgress=null
 panel('snapshots','Unterwegs','Spielstand sichern',
  paragraph('Die Datei enthält Spielverlauf, Rätsel und Einrichtung. Deine eigenen Texte und Lesezeichen bleiben separat im Browser.')+
  buttons(primary('download','Spielstand herunterladen'),act('write','Zum Schreibbuch'))+
  '<label class="vsetting">Sicherung öffnen <input type="file" id="importSave" accept=".json,application/json"></label><p role="status" id="importInfo"></p>'+
  buttons(act('menu','Zurück')))
 const token=sequence
 $('#importSave').onchange=async e=>{
  const file=e.target.files[0]
  if(!file)return
  let state
  try{if(file.size<200000)state=readProgress(await file.text())}catch{}
  if(sequence!==token)return
  if(!state){$('#importInfo').textContent='Keine gültige Highlands-Sicherung. Dein Spielstand bleibt unverändert.';return}
  pendingProgress=state
  panel('confirmLoad','Sicherung · Tag '+state.day,places[state.place][0],
   paragraph(state.done.length+' gelöste Rätsel · '+state.seen.length+' Funde')+
   paragraph('Diese Sicherung ersetzt deinen aktuellen Spielstand. Deine eigenen Texte bleiben erhalten.')+
   buttons(act('snapshots','Abbrechen'),primary('restore','Sicherung laden')))
 }
}
function downloadProgress(){
 const file=new Blob([JSON.stringify({...s,position:[x,y]})],{type:'application/json'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(file)
 a.download='Highlands-Tag-'+s.day+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function restoreProgress(){
 if(!pendingProgress||opened!=='confirmLoad')return
 newFinds.clear();$('#bottom').classList.remove('unpacked')
 s=pendingProgress;pendingProgress=null
 migrateProgress()
 $('#music').muted=!s.sound
 if(master)master.gain.value=s.sound?.45:0
 scene(s.place,true)
}
