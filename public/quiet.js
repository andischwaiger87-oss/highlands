// Passage labels and reachable targets stay usable even with the HUD at rest.
let quietAfter=0,photoMode=false
function revealPoints(){
 quietAfter=valley.t+6
 $('#spots').classList.remove('quiet')
}
function quietFrame(){
 if(!quietAfter||valley.t<quietAfter||drag||building)return
 quietAfter=0
 $('#spots').classList.toggle('quiet',study.fadeSpots!==false)
}
function photograph(on){
 if(on&&modal.open)closePanel()
 if(on)stopVoice()
 photoMode=on
 target=null;releaseInput();stopMotion()
 $('#game').classList.toggle('landscape',on)
 if(!on)revealPoints()
}
function viewOptions(){
 panel('view','Erkundung','Freie Sicht',
  '<label class="vsetting"><input type="checkbox" id="fadeSpots"> Symbole nach sechs Sekunden ausblenden</label>'+
  paragraph('Wegweiser bleiben sichtbar. Geh näher heran oder tippe auf das Auge, um die Symbole wieder einzublenden. Mit H geht das auch per Tastatur.')+
  paragraph('Im Fotomodus kannst du seitlich wischen. Tippe ins Bild oder drücke Esc, um zurückzukehren.')+
  buttons(primary('photo',icon('mountain')+'Fotomodus · P'),act('menu','Menü'),act('close','Zum Spiel')))
 const fade=$('#fadeSpots')
 fade.checked=study.fadeSpots!==false
 fade.onchange=()=>{study.fadeSpots=fade.checked;saveStudy();revealPoints()}
}

// Time here is active exploration time, independent of clock jumps and panels.
let hereSince=0,puzzleUntil=0,nextAttempt=0
function thoughtForHere(){
 const age=valley.t-hereSince
 if(age<2)return
 if(puzzleUntil>valley.t)return 'puzzle'
 if(!indoor()&&s.place!=='cave'&&valley.rain>.34&&!s.thoughts.includes('rain'))return 'rain'
 switch(s.place){
  case 'house':if(s.returned.includes('house')&&s.visible[0])return 'home';break
  case 'glen':
   if(x>69&&x<90&&seen('deer')&&s.returned.includes('glen'))return 'deer'
   if(valley.day<.27&&x<48)return 'night'
   break
  case 'shore':if(age>12)return 'lake';break
  case 'wood':if(age>8)return 'wood';break
  case 'isle':if(age>10)return 'island';break
  case 'cave':if(age>9&&x<48)return 'cave';break
  case 'summit':if(age>6&&!done('heart'))return 'sky'
 }
}
function muse(id){
 if(!id||valley.t<nextAttempt||s.thoughts.includes(id)||s.quietSeconds>0||study.thoughts===false||
    currentVoice||!s.sound||!voiceLevel()||study.autoVoice===false||!voiceSource('aside_'+id)||
    document.hidden||openingActive||photoMode||building||(!audio&&typeof Audio==='undefined'))return
 nextAttempt=valley.t+20
 speak('aside_'+id)
 if(currentVoice?.id!=='aside_'+id)return
 const voice=currentVoice
 voice.clip.onplaying=()=>{
  if(voice!==currentVoice||s.thoughts.includes(id))return
  s.thoughts.push(id);s.quietSeconds=300+Math.floor(Math.random()*301)
  const sub=opened==='armchair'?$('.seatWords'):$('#aside')
  sub.textContent='„'+asides[id]+'“'
  sub.hidden=false
  save(false)
 }
}
function quietTime(dt,walking){
 quietFrame()
 if(building||photoMode)return
 s.quietSeconds=Math.max(0,s.quietSeconds-dt)
 if(!s.quietSeconds&&!walking&&!target&&!drag&&!moment.age&&gait.rest>1.8)muse(thoughtForHere())
}
function thoughtsPage(){
 panel('thoughts','Maeves Tagebuch','Flüchtige Gedanken',s.thoughts.slice().reverse().map(id=>
  '<div class="record">'+paragraph('„'+asides[id]+'“')+voiceButton('aside_'+id)+'</div>').join('')+buttons(act('journal','Zum Tagebuch')))
}
