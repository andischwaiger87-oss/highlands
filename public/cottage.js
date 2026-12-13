// The first five slots keep the original save format. New pieces start packed away.
const furniture=[
 ['Sessel',34,33,83],['Teetisch',19,46,86],['Farn',23,78,80],
 ['Stehlampe',48,62,76],['Teppich',15,40,85],['Ledersofa',36,60,85],
 ['Bücherregal',29,40,72],['Globus',31,71,78],['Schreibtisch',33,58,79],
 ['Schaukelstuhl',36,29,89],['Olivenbaum',44,81,75],['Reisetruhe',21,69,92],
 ['Heidekorb',15,22,82],['Laterne',14,54,90]
]
const woodColors=['#723429','#153d39','#ae8450']
let selectedPiece=0,roomBefore
function extendRoom(){
 s.sizes??=[];s.mirrored??=[]
 furniture.forEach(([,height,a,b],i)=>{
  s.objects[i]??=[a,b];s.visible[i]??=0
  s.sizes[i]??=100;s.mirrored[i]??=false
 })
}
function furnitureArt(i){
 if(i===4)return '<span class="swatch" style="background:'+woodColors[s.rug]+'"></span>'
 if(i<4)return '<img draggable="false" alt="" src="img/item'+(i?i+2:s.chair)+'.webp">'
 let k=i-5
 return '<span class="cutout" style="background-position:'+k%3*50+'% '+Math.floor(k/3)*50+'%"></span>'
}
function furnish(){
 if(s.place!=='house'){$('#decor').innerHTML=changeArt();return}
 $('#decor').innerHTML=changeArt()+roomContents()
}
function roomContents(){
 extendRoom()
 return littleThings()+s.objects.map(([a,b],i)=>{
  if(!s.visible[i])return ''
  const focus=building&&selectedPiece===i?' selected':''
  const style='left:'+pct(a)+';top:'+pct(b)+';--size:'+s.sizes[i]/100
  if(i===4)return '<div data-item="4" class="rug'+focus+'" style="'+style+';--wool:'+woodColors[s.rug]+'"></div>'
  return '<div class="furn'+focus+'" data-item="'+i+'" style="'+style+';height:'+pct(furniture[i][1])+';z-index:'+Math.round(b*10)+';--flip:'+(s.mirrored[i]?-1:1)+'">'+furnitureArt(i)+'</div>'
 }).join('')
}
function showTools(){
 const i=selectedPiece
 const variants=i===0?act('chair','Stoff · '+['Moos','Leder','Leinen'][s.chair],'chip'):i===4?act('rug','Wolle · '+['Rost','Tanne','Sand'][s.rug],'chip'):''
 $('#tools').innerHTML='<b>'+furniture[i][0]+'</b>'+act('toggle-'+i,s.visible[i]?'Wegstellen':'Aufstellen','chip')+
  (s.visible[i]?variants+act('smaller','−','chip')+'<span>'+s.sizes[i]+' %</span>'+act('bigger','+','chip')+(i===4?'':act('flip','Spiegeln','chip')):'')
 $$('#catalog button').forEach((el,j)=>{
  el.classList.toggle('chosen',i===j);el.classList.toggle('placed',!!s.visible[j])
 })
}
function edit(enabled){
 if(enabled&&!building){
  extendRoom()
  roomBefore=JSON.stringify({objects:s.objects,visible:s.visible,sizes:s.sizes,mirrored:s.mirrored,chair:s.chair,rug:s.rug})
  selectedPiece=0
 }
 checkNearby=true;building=enabled;held={};target=null;stopMotion();$('#game').classList.toggle('edit',building)
 $('#build').hidden=!enabled
 if(enabled){
  $('#build').innerHTML='<div class="toolbar"><strong>Mein Cottage</strong><span>Zum Platzieren auswählen und im Zimmer ziehen</span>'+act('undoRoom','Verwerfen','chip')+primary('finish','Fertig')+'</div>'+
  '<div id="catalog">'+furniture.map(([label],i)=>act('pick-'+i,furnitureArt(i)+'<small>'+label+'</small>','sample')).join('')+'</div><div class="inline" id="tools"></div>'
  showTools()
 }
 if(!enabled){projectPosition();position();save(true)}
 furnish()
}
function adjustRoom(key,val){
 if(key==='finish'){edit(false);return}
 if(key==='undoRoom'){Object.assign(s,JSON.parse(roomBefore));edit(false);toast('Änderungen verworfen');return}
 if(key==='pick'||key==='toggle'){
  selectedPiece=+val
  s.visible[selectedPiece]=key==='pick'||!s.visible[selectedPiece]
  if(s.visible[selectedPiece])pan=clamp(s.objects[selectedPiece][0]*w/100-innerWidth*.5,0,w-innerWidth)
 }else if(key==='chair'||key==='rug'){
  selectedPiece=key==='chair'?0:4
  s[key]=(s[key]+1)%3;s.visible[selectedPiece]=1
  $$('#catalog button').forEach((el,j)=>{if(j===selectedPiece)el.innerHTML=furnitureArt(j)+'<small>'+furniture[j][0]+'</small>'})
 }else if(key==='flip')s.mirrored[selectedPiece]=!s.mirrored[selectedPiece]
 else if(key==='smaller'||key==='bigger')s.sizes[selectedPiece]=clamp(s.sizes[selectedPiece]+(key==='smaller'?-10:10),60,140)
 save();showTools();furnish()
}
