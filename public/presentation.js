// Keepsakes are added by the discovery or puzzle itself. A replay must never
// look like a second pickup. The satchel stays marked until the player opens it.
let newFinds=new Set()
function pickup(id,first){
 if(!keepsakes.includes(id))return ''
 const name=notes[id]?.[2]||puzzles[id]?.[7]
 if(!name)return ''
 if(first){
  newFinds.add(id)
  $('#bottom').classList.add('unpacked')
 }
 const label=first?'In den Rucksack gelegt':'Im Rucksack'
 return '<div class="pickup'+(first?' acquired':'')+'" role="status">'+
  '<div class="token">'+keepsake(id)+'</div><div><small>'+label+'</small><strong>'+name+'</strong></div>'+
  '<div class="stow">'+icon('bag')+icon('check')+'</div></div>'
}
function menu(){
 const entry=(id,symbol,label)=>act(id,icon(symbol)+'<span>'+label+'</span>','option')
 const group=(title,body)=>'<section><h2>'+title+'</h2><div class="optionGrid">'+body+'</div></section>'
 const date='Tag '+s.day+' · '+String(Math.floor(s.min/60)).padStart(2,'0')+':'+String(s.min%60).padStart(2,'0')
 const header='<div class="menuArt"><div class="menuLocation">'+icon('mountain')+places[s.place][0]+'<span>'+date+'</span></div>'+
  '<div class="menuTitle">'+tag('Highlands')+'<h1>Das Schweigen<br>des Sees</h1>'+
  '<div class="milestones">'+icon('map')+s.visited.length+' Orte '+icon('rune')+s.done.length+' Rätsel '+icon('leaf')+s.seen.length+' Funde</div></div></div>'
 const resume=act('close',icon('play')+'Weiterspielen','resume')
 const travel=group('Maeves Welt',entry('travel-house','house','Zum Cottage')+entry('travel-library','books','Bibliothek')+
  entry('journal','book','Tagebuch')+entry('write','pen','Schreibbuch'))
 const preferences=group('Spiel & Klang',entry('sound',s.sound?'sound':'mute',s.sound?'Ton aus':'Ton ein')+entry('voices','voice','Maeves Stimme')+
  entry('music','music','Eigene Musik')+entry('help','controls','Steuerung')+
  entry('replay','film','Intro ansehen')+entry('snapshots','save','Spielstand sichern'))
 const footer='<div class="menuFoot"><div class="saveState">'+icon(persistent?'check':'warning')+saveSummary()+'</div>'+act('reset','Neues Spiel','resetLink')+'</div>'
 panel('menu','','',header+'<div class="menuPanel">'+resume+travel+preferences+footer+'</div>','pauseMenu')
}
