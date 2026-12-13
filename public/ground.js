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
function approachPoint(sp){
 if(sp[4]==='change'&&!indoor()){
  const [u,v]=returns[s.place]
  const depth=clamp(v,floor(),108)
  const reach=(17+(depth-floor())*1.04)*.35*h/w
  return onGround(u+(u>50?reach:-reach),depth)
 }
 const [a,b]=stands[s.place]?.[sp[4]]||[sp[0],Math.max(floor()+2,sp[1]+6)]
 return onGround(a,b)
}
function projectPosition(){
 ;[x,y]=onGround(x,y)
 if(target)[target.a,target.b]=onGround(target.a,target.b)
}
