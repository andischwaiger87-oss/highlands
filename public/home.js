// Fixed positions on the panoramas. Each small change survives a missed visit.
const returns={
 glen:[34,72,8,'Zwei Löffel','Im Heidekraut blitzt Silber. Die Löffel sind mit einem roten Faden zusammengebunden. Einer ist an der Spitze ganz flach, als hätte jemand mit ihm gerudert.'],
 house:[44.5,50.65,7,'Die zweite Tasse','Auf dem Fenstersims steht eine Tasse. Ich hebe sie an. Kein Rand im Staub. Nur ein einzelnes nasses Blatt, sorgfältig zu einem Dreieck gefaltet.'],
 library:[43.5,52.95,3.8,'Die offene Seite','Gestern habe ich das Buch ganz sicher zugeklappt. Eine Feder hält die Seite offen. „Wenn du vor mir da bist, zeichne die Küste. Ich kümmere mich um den Rest.“'],
 shore:[39,75,10,'Flaschenpost','Der Korken löst sich mit einem leisen Plopp. Auf dem Papier ist eine Bucht. An einer winzigen Anlegestelle stehen zwei Striche. Einer ist noch feucht.'],
 wood:[70,79,10,'Über Nacht','Ein kleiner Wald aus honiggelben Hüten. Zwischen den Stielen führt ein schmaler Pfad hindurch. An beiden Enden steckt ein winziger Wegweiser.'],
 isle:[50,78,9,'Ein Boot aus Papier','Ich falte die Spitze ein Stück auf. Innen ist der Himmel eingezeichnet, mit zwei Monden. Ich streiche den Knick wieder glatt. Es soll ja noch schwimmen.'],
 cave:[43,72,8,'Der dritte Ton','Bei jedem Tropfen gibt das Gestein zwei Töne von sich. Ich tippe vorsichtig mit dem Nagel dagegen. Jetzt sind es drei. Beim nächsten Tropfen auch.'],
 summit:[64,77,8,'Das frühere Meer','Eine versteinerte Muschel, hier oben. In die letzte Windung hat jemand einen winzigen Anker geritzt. Die Leine läuft über den Rand des Steins hinaus.']
}
const returnPlaces=Object.keys(returns)
for(const [id,[a,b,,label]] of Object.entries(returns))
 spots[id].push([a,b-(id==='house'?6.5:5),'star',label,'change',1])
spots.house.push([49,32,'cup','Zeit für mich','daily'])
stands.house.daily=[50,91]
stands.house.change=[returns.house[0],83]
stands.library.change=[returns.library[0],91]
function prop(n){
 return '<span class="stillLife" aria-hidden="true" style="background-position:'+n%3*50+'% '+Math.floor(n/3)*50+'%"></span>'
}
function changeArt(){
 const id=s.place
 if(!s.returned.includes(id))return ''
 const [a,b,size]=returns[id]
 const depth=indoor()?0:Math.round(b*10)
 return '<div class="newObject" data-place="'+id+'" style="left:'+a+'%;top:'+b+'%;height:'+size+'%;z-index:'+depth+'">'+prop(returnPlaces.indexOf(id))+'</div>'
}
function readChange(id,here=false){
 if(!s.returned.includes(id)||(!here&&!s.changes.includes(id)))return
 const [,,,title,words]=returns[id]
 if(!s.changes.includes(id)){s.changes.push(id);save();markers()}
 panel('change','Bei meiner Rückkehr · '+places[id][0],title,
  '<div class="foundArt">'+prop(returnPlaces.indexOf(id))+'</div>'+paragraph(words)+
  buttons(primary('close','Verweilen'),act('changes','Bei meiner Rückkehr')))
 foley(['library','shore','isle'].includes(id)?'page':'inspect',id==='glen'?'raven':'tower')
}
function changesPage(){
 panel('changes','Maeves Tagebuch','Bei meiner Rückkehr',s.changes.slice().reverse().map(id=>
  buttons(act('recall-'+id,prop(returnPlaces.indexOf(id))+places[id][0]+' · '+returns[id][3]))).join('')+buttons(act('journal','Zum Tagebuch')))
}
function littleThings(){
 const a=s.home
 return (a.window?'<i class="openWindow"></i>':'')+
  (a.flowers?'<div class="vase">'+prop(8)+'</div>':'')+
  (a.candles?'<div class="votives"><i></i><i></i><i></i></div>':'')+
  (a.relic?'<div class="mantel">'+keepsake(a.relic)+'</div>':'')
}
function daily(){
 if(s.place!=='house')return
 const a=s.home
 const choice=(key,symbol,label)=>act('home-'+key,icon(symbol)+label,'btn ritual')
 panel('daily','Mein Cottage · Tag '+s.day,'Zeit für mich',
  '<div class="memory hearthView">'+roomContents()+'</div><div class="rituals">'+
  choice('tea','cup',a.tea===s.day?'Noch eine Tasse':'Tee aufgießen')+
  (canTravel('library')?choice('book','book','Im Sessel lesen'):choice('write','pen','Etwas schreiben'))+
  choice('window','leaf',a.window?'Fenster schließen':'Fenster öffnen')+
  choice('candles','fire',a.candles?'Kerzen löschen':'Kerzen anzünden')+
  choice('flowers','leaf',a.flowers?'Vase wegräumen':'Heide in die Vase')+
  choice('mantel','star','Auf den Kaminsims')+'</div>'+
  buttons(primary('close','Zurück ins Zimmer')),'ritualMenu')
}
function atHome(key){
 if(s.place!=='house')return
 if(key==='write')return drafts()
 if(key==='book'&&canTravel('library'))return armchair('book')
 if(key==='tea'){
  s.home.tea=s.day+Number(s.min>=1430);tick(10,false)

  return armchair('tea')
 }
 if(key==='mantel'){
  const list=s.packed.map(id=>act('display-'+id,keepsake(id)+itemName(id),'btn exhibit')).join('')
  return panel('display','Mein Cottage','Auf dem Kaminsims',
   paragraph(list?'Auch ausgestellte Stücke kannst du unterwegs verwenden.':'Wenn du einen Fund eingepackt hast, kannst du ihn hier ausstellen.')+
   '<div class="rituals">'+list+'</div>'+buttons(act('home-back','Zurück'),s.home.relic?act('display-clear','Wegstellen'):''))
 }
 if(['window','candles','flowers'].includes(key)){
  s.home[key]=!s.home[key]
  foley(key==='window'?'wood':key==='candles'?'wick':'page')
  furnish();save(false)
  if(key==='window'){
   closePanel()
   return toast(s.home.window?'Vom See zieht Luft herein.':'Das Fenster ist zu.')
  }
 }
 daily()
}
function showRelic(id){
 if(s.place!=='house'||opened!=='display')return
 if(id==='clear')delete s.home.relic
 else if(s.packed.includes(id))s.home.relic=id
 else return
 foley('inspect',id);furnish();save(false);daily()
}
function armchair(kind){
 const book=kind==='book'
 if(book&&!canTravel('library'))return
 const title=book?titleOf(study.last)[0]:'Eine Tasse Tee'
 const words=book?titleOf(study.last)[2].split('\n\n')[0]:
  s.home.window?'Der Wind streicht über den Rand der Tasse. Einen Augenblick lang riecht mein Tee nach dem See.':
  'Ich wärme mir die Finger an der Tasse. Durch das Fenster fällt ein schmaler Streifen Licht bis auf meine Knie.'
 const scene='<div class="seatScene '+kind+' '+s.place+'"><div class="seated" role="img" aria-label="Maeve '+(book?'liest':'trinkt Tee')+' im Sessel"></div></div>'
 panel('armchair','','',scene+'<section>'+tag(book?'Im Sessel':'Zehn Minuten später')+'<h1>'+title+'</h1>'+paragraph(words)+'<p class="seatWords" hidden></p>'+
  buttons(book?primary('read-'+study.last,'Weiterlesen'):canTravel('library')?primary('home-book','Ein Buch aufschlagen'):act('write','Etwas schreiben'),
   act('close','Aufstehen'))+'</section>','fireside')
 foley(book?'page':'pour')
 muse(kind)
}
