// Discoveries stay in the journal even if Maeve leaves the object behind.
const newFinds=new Set()
const leftBehind=id=>keepsakes.includes(id)&&s.log.includes(id)&&!s.packed.includes(id)
function findPlace(id){
 const spot=id==='portrait'?'frame':id
 return Object.keys(spots).find(place=>spots[place].some(row=>row[4]===spot))
}
function leaveFind(id,next){
 if(!leftBehind(id)||findPlace(id)!==s.place)return primary('close',next)
 return '<button class="btn" id="leaveFind" data-do="close" data-next="'+next+'">Liegen lassen</button>'
}
function pickup(id){
 if(!keepsakes.includes(id))return ''
 const name=notes[id]?.[2]||puzzles[id][7]
 const token='<span class="token">'+keepsake(id)+'</span>'
 const title='<strong>'+name+'</strong>'
 if(s.packed.includes(id))return '<div class="pickup">'+token+'<span><small>Im Rucksack</small>'+title+'</span><span class="stow">'+icon('bag')+icon('check')+'</span></div>'
 if(!leftBehind(id))return ''
 const place=findPlace(id)
 if(place!==s.place)return '<p class="note">'+name+' · Liegt noch vor Ort · '+places[place][0]+'</p>'
 const contents=token+'<span>'+title+'<span class="takeLabel">In den Rucksack legen</span></span><span class="stow">'+icon('bag')+'<b aria-hidden="true">+</b></span>'
 return '<div id="findSlot" role="status" aria-atomic="true">'+act('take-'+id,contents,'pickup take')+'</div>'
}
function packFind(id){
 if(!modal.open||!leftBehind(id)||findPlace(id)!==s.place)return
 const button=$('#findSlot [data-do="take-'+id+'"]')
 if(!button)return
 s.packed.push(id)
 newFinds.add(id)
 $('#bottom').classList.add('unpacked')
 // Keep the rest of the open dialog intact, including ongoing narration.
 button.className='pickup acquired'
 button.disabled=true
 button.querySelector('.takeLabel').textContent='In den Rucksack gelegt'
 button.querySelector('.stow').innerHTML=icon('bag')+icon('check')
 const leave=$('#leaveFind')
 if(leave){
  if(returnTrip?.item===id){
   leave.dataset.do='retrace'
   leave.textContent='Zurück · '+fittings[returnTrip.id][0]
  }else leave.textContent=leave.dataset.next
  leave.classList.add('gold')
 }
 save()
 markers()
 foley('pack',id)
}
// Returning from a setting should put the same control back under the thumb.
let menuReturn=null
function menuSaveState(){
 return icon(persistent?'check':'warning')+saveSummary()
}
function menuSound(){
 return icon(s.sound?'sound':'mute')+'<span>Spielton</span><i aria-hidden="true"></i>'
}
// Mobile browsers often hide their scroll bar until the first swipe.
function menuScrollPosition(){
 if(opened!=='menu')return
 const list=$('.menuScroll'),rail=$('.menuRail')
 const extent=list.scrollHeight-list.clientHeight
 rail.hidden=extent<=1
 if(extent>1){
  rail.style.backgroundSize='100% '+list.clientHeight/list.scrollHeight*100+'%'
  rail.style.backgroundPosition='0 '+clamp(list.scrollTop/extent,0,1)*100+'%'
 }
}
function menu(){
 const entry=(id,symbol,label)=>act(id,icon(symbol)+'<span>'+label+'</span>','option')
 const group=(title,body)=>'<section><h2>'+title+'</h2><div class="optionGrid">'+body+'</div></section>'
 const date='Tag '+s.day+' · '+String(Math.floor(s.min/60)).padStart(2,'0')+':'+String(s.min%60).padStart(2,'0')
 const header='<div class="menuArt"><div class="menuLocation">'+icon('mountain')+places[s.place][0]+'<span>'+date+'</span></div>'+
  '<div class="menuTitle">'+tag('Highlands')+'<h1>Das Schweigen<br> des Sees</h1>'+
  '<div class="milestones">'+icon('map')+s.visited.length+(s.visited.length===1?' Ort ':' Orte ')+icon('rune')+s.done.length+' Rätsel '+icon('leaf')+s.seen.length+(s.seen.length===1?' Fund':' Funde')+'</div><div class="releaseTag">'+betaVersion+'</div></div></div>'
 const resume=act('close',icon('play')+'Weiterspielen','resume')
 const travel=group('Maeves Welt',(canTravel('house')?entry('travel-house','house','Zum Cottage'):'')+
  (canTravel('library')?entry('travel-library','books','Bibliothek'):'')+
  entry('journal','book','Tagebuch')+entry('write','pen','Schreibbuch'))
 const sound='<button class="option menuSound" data-do="sound" role="switch" aria-checked="'+s.sound+'">'+menuSound()+'</button>'
 const preferences=group('Spiel & Klang',sound+entry('voices','voice','Maeves Stimme')+
  entry('music','music','Musik & Effekte')+entry('help','controls','Steuerung')+
  entry('view','eye','Freie Sicht')+entry('replay','film','Intro ansehen')+entry('snapshots','save','Spielstand sichern')+entry('report','comment','Feedback geben'))
 const footer='<div class="menuFoot"><div class="saveState">'+menuSaveState()+'</div>'+act('reset','Neues Spiel','resetLink')+'</div>'
 const options='<div class="menuScroll">'+travel+preferences+footer+'</div><div class="menuRail" aria-hidden="true" hidden></div>'
 panel('menu','','',header+'<div class="menuPanel">'+resume+options+'</div>','pauseMenu')
 const scroll=$('.menuScroll')
 scroll.onscroll=menuScrollPosition
 menuScrollPosition()
 if(menuReturn){
  const button=scroll.querySelector('[data-do="'+menuReturn.key+'"]')
  scroll.scrollTop=menuReturn.offset
  button?.focus({preventScroll:true})
  button?.scrollIntoView?.({block:'nearest'})
  menuReturn=null
 }
}
