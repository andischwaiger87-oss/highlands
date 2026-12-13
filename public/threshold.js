// The expedition and the optional picture follow separate paths.
// Finding the visitors is never a prerequisite for Maeve's decision.
function nextGoal(){
 if(s.ending)return
 return route.find(([id])=>id==='leaflet'?!seen(id):id==='gate'||!done(id))
}
function frameReady(){
 return seen('portrait')||(together()&&done('arch')&&seen('leaflet'))
}
function meetingReady(){
 return together()&&(seen('portrait')||seen('reunion'))
}
function marginNote(){
 if(meetingReady()&&!seen('reunion'))return 'Am Gartentor klirrt Porzellan.'
 if(frameReady()&&!seen('portrait'))return 'Vier Zeichen im Holz. Wo hing das Bild in meinem Traum?'
 if(seen('leaflet')&&done('arch')&&!together()){
  if(!seen('unicorn'))return 'Im Hain blitzt zwischen den blauen Blumen ein silberner Faden auf.'
  return 'Das türkisfarbene Licht müsste von der Decke der Grotte zu sehen sein.'
 }
 return ''
}
function canReadLeaf(){
 return seen('leaflet')||(canTravel('library')&&done('circle')&&done('desk'))
}
function leaflet(){
 if(!canReadLeaf())return
 const first=!seen('leaflet')
 if(first){
  s.seen.push('leaflet');s.log.push('leaflet');tick(2);markers();hud();duet()
 }
 const left=tag('Traumheft · 17. Oktober')+'<h1>Fünf vor vier</h1>'+paragraph(notes.leaflet[1])+voiceButton('leaflet')+'<p class="signature">M.</p>'
 const right=tag('Heute · Tag '+s.day)+'<h2>Die grüne Scheibe</h2>'+
  paragraph('Ich habe die Seite zweimal gelesen. Im Traum verrutscht beim zweiten Lesen meist ein Wort. Diesmal bleibt alles stehen.')+
  paragraph('Das Datum liegt einen ganzen Winter vor meinem ersten Besuch am Loch Aster. Damals hatte ich dieses Haus noch nie gesehen. Und hier, über dem Schreibtisch, fehlt bis heute ein Stück grünes Glas.')+
  paragraph('Unten links ist eine Ecke abgerissen. Auf der Kante klebt ein Hauch von Blattgold.')+
  buttons(act('read-3','Zurück zum Buch'),primary('close','Blatt ins Tagebuch legen'))
 panel('leaflet','','','<section>'+left+'</section><section>'+right+'</section>','folio oldleaf')
 if(first)speak('leaflet')
}
function lostPage(){
 const goal=objective()
 const dest=canTravel(goal[2])?goal[2]:goal[2]==='library'&&canTravel('house')?'house':'glen'
 panel('lostpage','Am Sternengrat','Eine Lücke in der Scheibe',detail('window')+
  paragraph(lostWords)+voiceButton('lostPage')+
  paragraph(goal[1])+buttons(primary('travel-'+dest,'Zurück · '+places[dest][0]),act('close','Hier bleiben')))
}
const endings={
 stay:{
  label:'In den Highlands bleiben',title:'Die erste Zeile',scene:'Am Loch Aster',
  resolve:'Ich wende mich um. Unten ist im Fenster der Bibliothek noch Licht. Ich weiß endlich, wie ich anfangen will.',
  words:'Bei Sonnenaufgang sitze ich wieder am Tisch. Wasser tropft vom Fensterbrett. Ich höre ihm eine Weile zu und schreibe dann den ersten Satz seit Wochen, den ich stehen lasse.',
  inspect:'Die erste Zeile lesen',
  last:'„Zur selben Stunde, in der ich von diesem Haus träumte, ließ drüben jemand das Licht für mich an.“\n\nDer Punkt am Ende des Satzes löst sich von der Seite. Ich sehe ihm nach, bis er zwischen den Tropfen am Fenster verschwindet.'
 },
 beyond:{
  label:'Durch das Sternentor gehen',title:'Die andere Seite des Fensters',scene:'Unter zwei Monden',
  resolve:'Ich stecke das Traumblatt ein. Hinter dem Ring bewegt sich das Wasser im Takt meiner Schritte.',
  words:'Der Sand klingt wie Porzellan. Über den weißen Terrassen fliegt die silberne Sichel eine enge Kurve. Die beiden Monde, die Kuppel am Hafen, der Knick in der Bucht. ',
  inspect:'Den leuchtenden Spuren folgen',
  last:'Die dreizehigen Abdrücke führen direkt an ein beleuchtetes Fenster. Ich lege meinen Finger in die grüne Lücke der dritten Scheibe. Er passt.\n\nDrinnen liegen meine Bücher. An meinem Tisch bewegt sich die Feder. Ich kann die erste Zeile gerade noch lesen.\n\n„Heute Nacht träumte ich von einer Frau am Fenster.“'
 }
}
function vista(name,alt){
 return '<div class="vista '+name+'"><img alt="'+alt+'" src="img/'+name+'.webp"><i></i></div>'
}
function lookHome(){
 if(opened!=='gate'||s.ending||!done('heart')||s.place!=='summit')return
 const room='<div class="memory" role="img" aria-label="Mein eingerichtetes Cottage am Loch Aster">'+roomContents()+'</div>'
 const mark=study.marks.at(-1)
 const id=seen('reunion')?'tea':s.visible[9]?'chair':s.cupDay?'blue':mark!==undefined?'book':s.visible[3]?'lamp':'ordinary'
 const title=id==='book'?'Lesezeichen · '+titleOf(mark)[0]:'Loch Aster · Tag '+s.day
 panel('homeward','','',room+'<section>'+tag(title)+'<h1>Morgen früh</h1>'+paragraph(homeThoughts[id])+
  buttons(act('gate','Zurück zum Sternentor'),voiceButton('home_'+id),canTravel('house')?act('travel-house','Das Cottage besuchen'):act('map','Zur Karte'))+'</section>','threshold')
 speak('home_'+id)
}
function gate(branch){
 if(!done('heart')||s.place!=='summit')return
 if(s.ending)return epilogue()
 if(!seen('leaflet'))return lostPage()
 const choice=endings[branch],line=choice?'consider_'+branch:'gate'
 if(choice)new Image().src='img/'+branch+'.webp'
 const art=vista('gate','Ein Sternentor zwischen dem Cottage und einem See unter zwei Monden')
 const options=Object.entries(endings).map(([v,e])=>act('consider-'+v,icon(v==='stay'?'house':'star')+e.label)).join('')
 const body=choice?
  paragraph(choice.resolve)+'<p class="fine">Diese Entscheidung bleibt in deinem Spielstand. Danach kannst du das Tal weiter erkunden.</p>'+
  buttons(act('gate','Zurück zur Wahl'),primary('choose-'+branch,branch==='stay'?'Ich bleibe':'Ich gehe hindurch')):
  paragraph(gateThought)+
  '<details class="reread"><summary>Den letzten Satz noch einmal lesen</summary><p>„Ich wache auf, bevor ich die Klinke berühre.“</p><p>Die Tinte verläuft. Darunter liegt meine Hand schon auf der Klinke.</p></details>'+
  act('homeward',icon('house')+'Ein Blick nach Hause','btn homeward')+
  '<div class="row alternatives">'+options+'</div>'+act('close','Später entscheiden','later')
 panel(choice?'consider-'+branch:'gate','','',art+'<section>'+tag('Sternengrat · Die Schwelle')+'<h1>'+(choice?choice.label:'Das Sternentor')+'</h1>'+body+voiceButton(line)+'</section>','threshold')
 speak(line)
}
function decide(branch){
 if(s.ending||!done('heart')||!seen('leaflet')||s.place!=='summit'||!endings[branch]||opened!=='consider-'+branch)return
 s.ending=branch
 s.sharedTea=seen('reunion')
 s.knewPip=seen('alien')
 save(true);hud();markers();duet();epilogue()
}
function epilogue(last=false){
 const e=endings[s.ending]
 if(!e)return
 const away=s.ending==='beyond'
 const art=vista(s.ending,away?'Eine Küste aus Muschelkalk mit leuchtenden Spuren':'Maeves Schreibbuch am Fenster im Morgenlicht')
 const text=endingText(s.ending,last,s.knewPip,s.sharedTea)
 const line=last?'last_'+s.ending+(s.sharedTea?'_tea':''):'ending_'+s.ending+(away&&s.knewPip?'_pip':'')
 const next=last?buttons(act('ending','Noch einmal lesen'),primary('close','Freie Erkundung')):buttons(primary('lastline',e.inspect))
 panel(last?'lastline':'ending','','',art+'<section>'+tag((last?'Epilog · ':'')+e.scene)+'<h1>'+e.title+'</h1>'+paragraph(text)+next+voiceButton(line)+'</section>','threshold')
 speak(line)
}
