// Perch in the painted panorama, distance measured on Maeve's walking plane.
const perches={
 glen:[.71,.565,3],shore:[.289,.579,4],wood:[.423,.592,3],
 isle:[.592,.548,2],cave:[.374,.332,4],summit:[.638,.555,2]
}
const wildlife={flight:0,away:false,alert:0,breath:0}
function advanceWildlife(dt){
 const perch=perches[s.place]
 if(!perch)return
 const [u]=perch
 const d=Math.hypot(x-u*100,(y-floor()-2)*.69)
 if(d<15&&!wildlife.away&&!wildlife.flight){
  wildlife.away=true
  natureNote(s.place==='cave'?'flutter':'chirp',u*100,floor())
 }
 if(wildlife.away){
  wildlife.flight=Math.min(9,wildlife.flight+dt)
  if(d>22&&wildlife.flight>=9)wildlife.away=false
 }else wildlife.flight=Math.max(0,wildlife.flight-dt*.72)
 const animal=spots[s.place].find(sp=>sp[2]==='paw')
 if(!animal)return
 const near=Math.hypot(x-animal[0],(y-floor()-2)*.68)<13
 const prev=wildlife.alert
 wildlife.alert=clamp(prev+(near?1:-.42)*dt,0,1)
 if(prev===0&&near)natureNote(animal[4],animal[0],floor()+2)
 wildlife.breath+=dt*(1+.58*wildlife.alert)
}
function flock(t,id){
 const perch=perches[id]
 if(!perch)return
 const [u,v,n]=perch,bat=id==='cave',dir=u>.5?-1:1
 for(let i=0;i<n;i++){
  const age=Math.max(0,wildlife.flight-i*.19)
  if(age>7)continue
  const spread=i-(n-1)/2,beat=age*(bat?29:19)+i*2
  const lift=1-Math.exp(-age*3)
  const X=w*(u+spread*.014+dir*(.082+i*.007)*age+.022*lift*sin(age*1.6+i))
  const Y=h*(v+.004*sin(i*3)-lift*(bat?.044:.13)-age*(bat?.022:.039)+lift*(.021*sin(age*2+i)+.004*cos(beat)))
  const scale=h*(bat?.009:.011)*(1-.065*age)
  ctx.save();ctx.translate(X,Y);ctx.scale(scale*dir*(wildlife.away?1:-1),scale)
  ctx.rotate(lift*(-.26+.26*cos(age*2+i)))
  ctx.globalAlpha=(1-smooth(5,7,age))*(bat?.84:.93)
  ctx.fillStyle=bat?'#0c1820':'#281e1a'
  ctx.beginPath();ctx.ellipse(0,0,.59,.29,-.16,0,TAU);ctx.fill()
  ctx.save();ctx.translate(.41,-.22);ctx.rotate(.25*sin(t*3+i))
  ctx.beginPath();ctx.arc(0,0,.217,0,TAU);ctx.fill()
  ctx.beginPath();ctx.moveTo(.16,-.05);ctx.lineTo(.49,0);ctx.lineTo(.14,.08);ctx.fill();ctx.restore()
  ctx.beginPath();ctx.moveTo(-.38,.03);ctx.lineTo(-1,.06);ctx.lineTo(-.46,.25);ctx.fill()
  for(const sign of [-1,1]){
   const flap=sin(beat)*lift,reach=.6+.83*lift
   ctx.save();ctx.scale(1,sign===1?1:.75)
   ctx.beginPath();ctx.moveTo(.21,0)
   ctx.quadraticCurveTo(-.31,-.27-flap*.83,sign*.27-reach,-.07-flap*1.32)
   ctx.quadraticCurveTo(-.61,-flap*.59+.16,-.38,.13)
   ctx.fill();ctx.restore()
  }
  ctx.restore()
 }
 // Condensation drifts away from the stag's and fox's muzzle on approach.
 if(wildlife.alert&&(id==='glen'||id==='shore')){
  const [a,b,side]=id==='glen'?[.765,.429,-1]:[.104,.437,1]
  for(let i=0;i<6;i++){
   const age=phase(wildlife.breath*.27-i*.035)
   glow(w*(a+side*age*.045),h*(b-age*age*.045+.002*sin(i)),h*(.003+.026*age),h*(.003+.015*age),'#fff4dd',.18*sin(age*PI)*wildlife.alert)
  }
 }
 if(id==='wood'&&wildlife.alert){
  const age=phase(wildlife.breath*.11)
  const X=w*(.14+.047*sin(age*9)*age),Y=h*(.26+.37*age)
  ctx.save();ctx.translate(X,Y);ctx.rotate(.7*sin(age*13))
  ctx.globalAlpha=wildlife.alert*sin(PI*age);ctx.fillStyle='#eee2bd'
  ctx.beginPath();ctx.ellipse(0,0,.003*h,.012*h,0,0,TAU);ctx.fill();ctx.restore()
 }
}

// Optional memories never unlock a puzzle or alter either ending.
const moments={
 glen:[.465,.48,'Am Weidezaun','Ein goldener Funke hängt im Draht. Ein zweiter schwebt schon über dem Weg. Er kommt zurück, und für einen Atemzug leuchtet der ganze Zaun.'],
 shore:[.58,.545,'Gegen die Strömung','Zwei helle Kreise laufen über den See. Dort, wo sie sich schneiden, sehe ich bis auf den Grund. Auf der alten Straße liegen meine Fußspuren.'],
 wood:[.39,.4,'Unter den Eichen','Ich versuche, die Tanzschritte der beiden Lichter mitzuschreiben. Auf halber Strecke wechselt die Handschrift.'],
 isle:[.54,.395,'Zwischen den Steinen','Im Torbogen beginnen zwei Sterne zu kreisen. Als ich ein Auge schließe, sehe ich zwischen ihnen den schmalen Streifen eines fremden Meeres.'],
 cave:[.285,.72,'Der dritte Ton','Zwei Tropfen steigen aus dem Becken. Kurz, lang. Ich summe einen dritten Ton dazu. Diesmal gibt die Grotte alle drei zurück.'],
 summit:[.59,.235,'Eine winzige Korrektur','Zwei Lichter ziehen über den Grat. Eines biegt nach links ab. Viel später, als ich schon den Stift wegstecke, tut das andere es auch.'],
 house:[.15,.473,'Im Ruß','Zwei Funken steigen im Kamin auf. Ich streiche über den Sims und finde im Ruß den Abdruck einer winzigen Hand. Drei Finger. Daneben die Spur einer feuchten Nase.'],
 library:[.545,.449,'Zwischen den Zeilen','Ein Lichtpunkt fällt auf die Seite, dann ein zweiter. Wo eben noch ein Punkt stand, steht nun ein Doppelpunkt. Ich lasse das Buch offen.']
}
const moment={wait:0,age:0}
function resetMoment(){
 moment.wait=32+Math.random()*56
 moment.age=0
 $('#sighting').hidden=true
}
function enterValley(initial){
 if(initial){
  valley.front=newFront(true)
  valley.seconds=valley.cloud=valley.flash=valley.rain=0
 }
 Object.assign(wildlife,{flight:0,away:false,alert:0,breath:0})
 resetMoment()
}
function waitForMoment(dt,walking){
 if(building||s.moments.includes(s.place)){if(moment.age)resetMoment();return}
 if(moment.age){
  moment.age+=dt
  if(moment.age>21)resetMoment()
  return
 }
 if(walking||drag){moment.wait=Math.max(moment.wait,25);return}
 moment.wait-=dt
 if(moment.wait>0)return
 moment.age=.01
 const [u]=moments[s.place]
 natureNote('answer',u*100,floor())
 const button=$('#sighting')
 button.innerHTML=icon('star')+'<span>Innehalten</span>'
 button.hidden=false
}
function drawMoment(id){
 if(!moment.age)return
 const [u,v]=moments[id],a=moment.age,p=a/21
 const fade=smooth(0,1,a)*(1-smooth(19,21,a))
 for(const sign of [-1,1]){
  const r=sign*(.017+.019*cos(a*.73))
  const U=u+r*cos(a*.87)+(id==='summit'?.085*(sin(PI*p)-.5):0)
  const V=v+r*sin(a*.87)*.77+(['house','cave'].includes(id)?-.17*p:id==='library'?.11*p:0)
  const col=sign===1?'#fff0ac':'#8efaff'
  const pulse=.79+.2*sin(a*3+sign*2)
  glow(U*w,V*h,h*.041,h*.041,col,fade*.56*pulse)
  glow(U*w,V*h,h*.007,h*.007,col,fade)
  if(id==='shore'||id==='cave'){
   const k=phase(a*.47+sign*.2)
   ctx.save();ctx.strokeStyle=col;ctx.globalAlpha=(1-k)*fade
   ctx.beginPath();ctx.ellipse(U*w,v*h,k*h*.067,k*h*.011,0,0,TAU);ctx.stroke();ctx.restore()
  }
 }
}
function observe(){
 if(!moment.age||modal.open)return
 const id=s.place
 resetMoment()
 if(!s.moments.includes(id)){s.moments.push(id);save()}
 readMoment(id)
 speak('moment_'+id)
}
function readMoment(id){
 if(!s.moments.includes(id))return
 const [,,title,words]=moments[id]
 panel('moment','Stille Augenblicke · '+places[id][0],title,paragraph(words)+buttons(primary('close','Verweilen'),voiceButton('moment_'+id),act('moments','Im Tagebuch ansehen')))
}
function momentJournal(){
 panel('moments','Maeves Tagebuch','Stille Augenblicke',
  s.moments.map(id=>buttons(act('memory-'+id,icon('star')+moments[id][2]+' · '+places[id][0]))).join('')+buttons(act('journal','Zum Tagebuch')))
}
