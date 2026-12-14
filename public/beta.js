const betaVersion='Beta 0.9.0'
const issueForm='https://github.com/andischwaiger87-oss/highlands/issues/new'
const reportKinds=[
 ['Fehler','Was hast du gemacht? Was ist passiert und was hättest du erwartet?'],
 ['Idee','Was würdest du in den Highlands gerne erleben oder verändern?'],
 ['Spielerlebnis','Welcher Moment ist dir geblieben? Wo hättest du dir mehr Orientierung gewünscht?']
]
// Only these fields cross the boundary. Never serialize the save, study or DOM.
function reportBody({kind,rating,message,place,version}){
 return [kind,rating?'Bewertung · '+rating+' von 5':'',place?'Ort · '+place:'',version?betaVersion:''].filter(Boolean).join('\n')+'\n\n'+message.trim()
}
function feedbackPage(){
 panel('report','Highlands · '+betaVersion,'Feedback geben',
  '<form id="reportForm">'+
  '<div class="reportFields"><label>Dein Anliegen<select id="reportKind">'+
  reportKinds.map(([kind],i)=>'<option value="'+i+'">'+kind+'</option>').join('')+
  '</select></label><label>Bewertung<select id="reportRating"><option value="">Optional</option>'+
  [5,4,3,2,1].map(n=>'<option value="'+n+'">'+n+' von 5</option>').join('')+'</select></label></div>'+
  '<label for="reportMessage" id="reportPrompt"></label>'+
  '<textarea id="reportMessage" maxlength="1200" required placeholder="Deine Rückmeldung …"></textarea>'+
  '<div class="includeFields"><label><input type="checkbox" id="reportPlace"> '+places[s.place][0]+'</label>'+
  '<label><input type="checkbox" id="reportVersion"> '+betaVersion+'</label></div>'+
  '<details id="attachment"><summary>Screenshot hinzufügen</summary>'+
  '<p>Wähle ein Bild ohne persönliche Angaben. Beim Teilen über dein Gerät kannst du es direkt mitsenden. Auf GitHub fügst du es selbst in den Entwurf ein.</p>'+
  '<input type="file" id="reportImage" aria-label="Screenshot auswählen" accept="image/png,image/jpeg,image/webp">'+
  '<div id="imageCheck" hidden><img alt="Vorschau des Screenshots"><button type="button" class="chip">Entfernen</button></div></details>'+
  '<p class="fine">GitHub öffnet deinen Text als Entwurf. Erst wenn du ihn dort mit deinem Konto abschickst, wird er öffentlich. Spielstand und Schreibbuch bleiben auf deinem Gerät.</p>'+
  '<div class="row"><button class="btn gold" type="submit">Auf GitHub öffnen ↗</button>'+
  '<button class="btn" type="button" id="shareReport">Teilen</button><button class="btn" type="button" id="copyReport">Text kopieren</button></div>'+
  '<div id="reportStatus" role="status"></div><textarea hidden readonly id="manualCopy" aria-label="Bericht zum Kopieren"></textarea>'+
  '</form>'+buttons(act('menu','Zurück zum Menü')),'reportPanel')
 const form=$('#reportForm'),message=$('#reportMessage'),kind=$('#reportKind'),rating=$('#reportRating')
 const status=$('#reportStatus'),upload=$('#reportImage'),preview=$('#imageCheck'),manual=$('#manualCopy')
 const tell=text=>{status.textContent=text}
 const prompt=()=>{$('#reportPrompt').textContent=reportKinds[kind.value][1]}
 kind.onchange=prompt;prompt()
 const info=()=>reportBody({kind:reportKinds[kind.value][0],rating:rating.value,message:message.value,
  place:$('#reportPlace').checked?places[s.place][0]:'',version:$('#reportVersion').checked})
 const title=()=>'Highlands · '+reportKinds[kind.value][0]
 form.oninput=()=>{manual.hidden=true;tell('');message.setCustomValidity('')}
 function valid(){
  message.setCustomValidity(!message.value.trim()&&!(kind.value==='2'&&rating.value)?'Bitte schreibe eine kurze Rückmeldung.':'')
  message.required=!(kind.value==='2'&&rating.value)
  return form.reportValidity()
 }
 form.noValidate=true
 form.onsubmit=e=>{
  e.preventDefault()
  if(!valid())return
  const url=new URL(issueForm)
  url.searchParams.set('title',title())
  url.searchParams.set('body',info())
  window.open(url.href,'_blank','noopener,noreferrer')
  tell(upload.files.length?'Füge den Screenshot auf GitHub in das Textfeld ein.':'Falls kein Fenster aufgeht, kannst du den Text kopieren.')
 }
 $('#copyReport').onclick=async()=>{
  if(!valid())return
  const text=info()
  try{await navigator.clipboard.writeText(text);tell('Text kopiert.')}
  catch{manual.hidden=false;manual.value=text;manual.focus();manual.select();tell('Bitte kopiere den markierten Text.')}
 }
 const share=$('#shareReport')
 share.hidden=!navigator.share
 share.onclick=async()=>{
  if(!valid())return
  const data={title:title(),text:info()}
  if(upload.files.length)data.files=[upload.files[0]]
  try{
   if(navigator.canShare&&!navigator.canShare(data))throw Error()
   await navigator.share(data)
  }catch(err){
   if(err.name!=='AbortError')tell('Teilen ist hier nicht möglich. Kopiere den Text und füge das Bild separat hinzu.')
  }
 }
 const image=preview.querySelector('img')
 const reset=()=>{
  if(image.src)URL.revokeObjectURL(image.src)
  image.removeAttribute('src');preview.hidden=true
 }
 preview.querySelector('button').onclick=()=>{reset();upload.value='';tell('')}
 upload.onchange=()=>{
  reset()
  const file=upload.files[0]
  if(!file)return
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8*1024*1024){
   upload.value='';tell('Bitte wähle PNG, JPEG oder WebP mit höchstens 8 MB.');return
  }
  image.onerror=()=>{reset();upload.value='';tell('Das Bild konnte nicht geöffnet werden.')}
  image.src=URL.createObjectURL(file)
  preview.hidden=false
 }
 form.onreset=reset
}
