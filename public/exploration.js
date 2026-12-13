// Keepsakes can be tried without consuming them. A fitted lock remembers
// the impression of each item, even when Maeve leaves the puzzle halfway.
const fittings={
 bridge:['Waldtor','Im Holz fehlt ein Stück der aufgehenden Sonne.',['dawn']],
 boat:['Ruderboot','Ein winziges Schloss hält die Leine fest. Im Messing erkenne ich den Kreis aus dem Hain.',['circle']],
 dial:['Sonnenuhr','Das Licht fällt durch eine leere Fassung. Etwas muss die Strahlen bündeln.',['tower']],
 door:['Bronzetür','Zwei Mulden liegen nebeneinander. In der einen steht Wasser, über der anderen zieht ein Stern seine Bahn.',['pool','arch']]
}
const itemName=id=>notes[id]?.[2]||puzzles[id][7]
const animalClues=['owl','raven','deer','fox']
function needsFitting(id){
 return fittings[id]&&!done(id)&&!s.boards[id]&&fittings[id][2].some(k=>!s.fitted.includes(k))
}
function tryLock(id){
 const [title,words,items]=fittings[id]
 const missing=items.filter(k=>!s.fitted.includes(k)&&!s.packed.includes(k))
 const slots=items.map(k=>s.fitted.includes(k)?
  '<span class="imprint set">'+keepsake(k)+'<small>'+itemName(k)+'</small></span>':
  '<span class="imprint">'+icon('gem')+'<small>Freie Fassung</small></span>').join('')
 const paths=missing.map(k=>{
  const place=findPlace(k)
  return buttons(act('fetch-'+k,icon('bag')+itemName(k)+' holen · '+places[place][0]))
 }).join('')
 const choices=s.packed.filter(k=>!items.includes(k)||!s.fitted.includes(k)).reverse()
 const options=choices.map(k=>act('fit-'+k,keepsake(k)+'<span>'+itemName(k)+'</span>','tryItem')).join('')
 const ready=!needsFitting(id)
 panel('lock-'+id,'Vor Ort · '+places[s.place][0],title,
  '<div class="setting">'+detail(id)+'<div class="imprints">'+slots+'</div></div>'+
  (ready?paragraph('Die Fassung gibt nach. Hinter ihr bewegt sich etwas.')+buttons(primary('unlock-'+id,'Mechanismus untersuchen')):
   paragraph(words)+'<div role="status" id="fitResult">'+(missing.length?'Noch am Fundort':'Wähle einen Gegenstand aus dem Rucksack.')+'</div>'+paths+
   (options?'<div class="kit">'+options+'</div>':''))+
  buttons(act('close','Später'),voiceButton('locked_'+id)),'fitting')
}
function lockAction(key,val){
 const id=opened.slice(5)
 if(!opened.startsWith('lock-')||!fittings[id]||done(id)||findPlace(id)!==s.place)return
 const items=fittings[id][2]
 if(key==='unlock'&&id===val&&!needsFitting(id))return puzzle(id)
 if(key==='fetch'&&items.includes(val)&&leftBehind(val)){
  const place=findPlace(val)
  if(!canTravel(place))return
  const destination=s.place
  scene(place)
  returnTrip={destination,id,item:val}
  return approach(spots[place].findIndex(sp=>sp[4]===val))
 }
 if(key!=='fit'||!s.packed.includes(val)||(items.includes(val)&&s.fitted.includes(val)))return
 if(!items.includes(val)){
  foley('locked')
  const message=$('#fitResult')
  message.textContent='Das passt nicht. Die Kanten stimmen nicht überein.'
  if(!valley.reduced)message.animate([{translate:'-3px'},{translate:'3px'},{translate:'0px'}],{duration:210})
  message.scrollIntoView?.({block:'nearest'})
  return
 }
 s.fitted.push(val)
 save(false);tryLock(id);foley('fit',val)
}
let returnTrip=null
function retrace(){
 if(!returnTrip||!s.packed.includes(returnTrip.item)||!canTravel(returnTrip.destination))return
 const {destination,id}=returnTrip
 scene(destination)
 approach(spots[destination].findIndex(sp=>sp[4]===id))
}

// Tap an unobstructed stretch of water. Each successive bounce travels a
// shorter distance and has a lower apex. The far bank answers the last one.
const skips=[],tracks=[]
function skipStone(a,b){
 const zone=lakeZones[s.place]
 if(!zone)return false
 const [top,bottom,left,right]=zone,u=a/100,v=b/100
 if(u<left||u>right||v<top||v>bottom)return false
 if(skips.length>=3)skips.shift()
 const dir=u<(left+right)/2?1:-1
 const hops=[[u,v,0]]
 for(let j=1;j<=3;j++){
  const [p,q,t]=hops[j-1],k=.68**(j-1)
  hops.push([p+dir*Math.min(.043,(right-left)*.20)*k,Math.max(top+.004,q-.015*k),t+.305*k])
 }
 skips.push({hops,start:valley.t,next:0})
 return true
}
function revealTrace(){
 const hint=traces[s.place]
 if(!hint||seen(hint[3])||glimpse)return
 glimpse=true
 const el=$('.trace')
 if(el)el.hidden=false
 scheduleTrace();checkNearby=true
 natureNote('answer',hint[0],floor()+2)
}
function waterPlay(){
 for(let j=skips.length-1;j>=0;j--){
  const skip=skips[j],age=valley.t-skip.start
  if(age>2.5){skips.splice(j,1);continue}
  for(const [i,[u,v,t]] of skip.hops.entries()){
   if(age<t)continue
   if(skip.next===i){
    skip.next++
    if(age-t<.15)foley('splash','',clamp((u*w-pan)/innerWidth*2-1,-1,1))
    if(i===3)revealTrace()
   }
   const a=age-t
   if(a>1.45)continue
   const X=u*w,Y=v*h
   ctx.save();ctx.translate(X,Y)
   ctx.lineWidth=Math.max(.85,h/930);ctx.strokeStyle='#e2ffff'
   for(let k=0;k<3;k++){
    const p=(a-.105*k)/1.44
    if(p<=0)continue
    const radius=h*(.006+.066*p)/(1+i*.19)
    ctx.globalAlpha=.87*(1-p)**2
    ctx.beginPath();ctx.ellipse(0,0,radius,radius*.19,0,0,TAU);ctx.stroke()
   }
   if(!valley.reduced){
    ctx.globalAlpha=.87;ctx.fillStyle='#fffae5'
    if(a<.29)for(let k=0;k<9;k++){
     const x0=h*a*(hash(k+2)-.5)*.16,y0=h*a*(a*.59-.172*hash(k+22))
     if(y0<0)ctx.fillRect(x0,y0,1.8,2.1)
    }
    const next=skip.hops[i+1]
    if(next&&age<next[2]){
     const p=a/(next[2]-t)
     ctx.fillStyle='#31322f';ctx.beginPath()
     ctx.ellipse((next[0]-u)*w*p,(next[1]-v)*h*p-h*.113*.53**i*p*(1-p),3,1.8,p*7,0,TAU);ctx.fill()
    }
   }
   ctx.restore()
  }
 }
}
function groundContact(side){
 const kind=({house:'boards',library:'rug',shore:'gravel',wood:'grass',glen:x<37||x>65?'grass':'gravel'})[s.place]||'rock'
 foley('step',kind,side*.12)
 if(indoor()||valley.reduced)return
 const size=actorHeight()/100
 const angle=Math.atan2(gait.vx*w,-gait.vy*h)
 const offset=size*.049*side
 tracks.push({u:x/100+offset*cos(angle)*h/w,v:y/100+offset*sin(angle)*.45-.009*size,
  angle,kind,size,start:valley.t,wet:valley.rain>.24||s.place==='cave'})
 if(tracks.length>12)tracks.shift()
}
function drawTracks(){
 while(tracks.length&&valley.t-tracks[0].start>3.7)tracks.shift()
 for(const step of tracks){
  const age=valley.t-step.start,L=step.size*h
  ctx.save();ctx.translate(step.u*w,step.v*h);ctx.scale(1,.48);ctx.rotate(step.angle)
  ctx.globalAlpha=.29*(1-age/3.7)
  ctx.fillStyle=step.wet?'#17232c':'#25190e'
  if(step.kind!=='rock'||step.wet){
   ctx.beginPath();ctx.ellipse(0,-L*.021,L*.019,L*.037,0,0,TAU);ctx.fill()
   ctx.fillRect(-L*.015,L*.021,L*.03,L*.024)
  }
  ctx.restore()
  if(age>.38)continue
  ctx.save();ctx.globalAlpha=.54*(1-age/.38)
  ctx.fillStyle=step.wet?'#c5ecfa':step.kind==='grass'?'#d8c779':'#e0c3a2'
  for(let i=1;i<=6;i++){
   const X=step.u*w+L*age*(hash(i)-.5)*.55
   const Y=step.v*h+L*age*(age*.84-.34*hash(17+i))
   if(Y<step.v*h)ctx.fillRect(X,Y,1.8,step.kind==='grass'?4:1.9)
  }
  ctx.restore()
 }
}
