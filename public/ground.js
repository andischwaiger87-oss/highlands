// The panoramas already include the library furniture. This contour follows
// the visible rug in front of the armchair, writing chair, basket and ladder.
const rugEdge=[[16,95],[23,96],[35,96],[41,89],[45,89],[49,93],[62,93],[66,89],[73,89],[80,90],[85,94]]
const baseWidths=[.48,.61,.32,.13,0,.49,.48,.29,.49,.39,.25,.49,.46,.31]
const indoor=()=>s.place==='house'||s.place==='library'
function backEdge(a){
 if(s.place==='library'){
  const i=rugEdge.findIndex(pt=>pt[0]>=a)
  if(i<1)return i===0?95:94
  const [u,v]=rugEdge[i-1],[r,t]=rugEdge[i]
  return v+(t-v)*(a-u)/(r-u)
 }
 if(s.place!=='house')return floor()
 // Project each piece's base onto the floor, leaving a continuous aisle
 // across the front even if all pieces are at their maximum size.
 let edge=Math.max(78,Math.min(83,106-a),Math.min(82,a+1))
 for(let i=0;i<furniture.length;i++){
  if(i===4||!s.visible[i])continue
  const [u,v]=s.objects[i]
  const radius=furniture[i][1]*s.sizes[i]/100*baseWidths[i]*h/w+3
  const margin=Math.max(0,Math.abs(a-u)-radius)
  edge=Math.max(edge,Math.min(97,v+3)-margin*1.35)
 }
 return edge
}
function onGround(u,v){
 const a=s.place==='library'?clamp(u,16,85):clamp(u,indoor()?9:6,indoor()?91:94)
 return [a,clamp(v,backEdge(a),indoor()?99:108)]
}
// Keep the interaction icon on its object and Maeve's boots on the floor.
// Distinct standing positions also let E reach adjacent objects.
const stands={
 library:{'@house':[16,97],shelf:[22,96],continue:[32,96],write:[54,93],dreams:[82,93],window:[65,90]},
 house:{'@glen':[9,97],rest:[15,84],frame:[22,83],build:[40,92],scope:[65,81],desk:[91,83],box:[79,82],'@library':[88,97]}
}
// A marker can sit well above the subject. Stage the encounter from a
// separate patch of walkable ground, with the gaze on the painted subject.
const encounters={
 fox:    {stand:[17,74],look:[9.5,42]},
 deer:   {stand:[71,66],look:[77,42]},
 owl:    {stand:[26,70],look:[14,24]},
 raven:  {stand:[57,70],look:[69,15]},
 eagle:  {stand:[62,75],look:[74,14]},
 unicorn:{stand:[36,79],look:[22,54]},
 alien:  {stand:[40,76],look:[29,57]},
 reunion:{stand:[47,72],look:[36,58]}
}
// Only these interactions take place at ground level. Depth is the
// contact line below the marker, side is where Maeve plants her boots.
const groundFinds={
 heather:[78,1],hoof:[76,-1],pearl:[69,1],print:[75,-1],thread:[74,-1],knight:[77,1]
}
function groundFind(sp){
 const id=sp[4]
 if(id==='change'&&!indoor()){
  const [u,v]=returns[s.place]
  return [u,v,u>50?1:-1]
 }
 const find=groundFinds[id]
 if(find)return [sp[0],...find]
}
function approachPoint(sp){
 const find=groundFind(sp)
 if(find){
  const [u,v,side]=find
  const depth=clamp(v,floor(),108)
  const reach=actorHeight(depth)*.35*h/w
  return onGround(u+side*reach,depth)
 }
 const [a,b]=encounters[sp[4]]?.stand||stands[s.place]?.[sp[4]]||[sp[0],Math.max(floor()+2,sp[1]+6)]
 return onGround(a,b)
}
function projectPosition(){
 ;[x,y]=onGround(x,y)
 if(target&&!target.arrived){
  ;[target.a,target.b]=target.spot?approachPoint(target.spot):onGround(target.a,target.b)
 }
}
