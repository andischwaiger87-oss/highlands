const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict')
const nodes={},events={}
const node=()=>({style:{},dataset:{},querySelector(k){return this[k]??=node()},focus(){},pause(){},append(){},classList:{add(){},remove(){},toggle(){}},innerHTML:'',animate(){},getContext(){return new Proxy({},{get:(_,key)=>()=>({addColorStop(){}})})},showModal(){this.open=true},close(){this.open=false},addEventListener(kind,fn){events[kind]=fn}})
let data,previousSave
function loadGame(){
const context=vm.createContext({events,console,assert,performance:{now:()=>1},window:{addEventListener(kind,fn){events[kind]=fn}},document:{querySelector(s){return nodes[s]??=node()},querySelectorAll(){return []},addEventListener(kind,fn){events[kind]=fn}},localStorage:{getItem(k){if(k==='highlands.aster.1')return data;if(k==='highlands.aster.1.previous')return previousSave},setItem(k,v){if(k==='highlands.aster.1')data=v;if(k==='highlands.aster.1.previous')previousSave=v}},Image:class{naturalWidth=1376;naturalHeight=610;complete=true},innerWidth:1440,innerHeight:900,requestAnimationFrame(){},setTimeout(){},clearTimeout(){},setInterval(){},addEventListener(kind,fn){events[kind]=fn}})
for(const f of ['story','books','reading','atmosphere','valley','wildlife','nature','ground','foley','exploration','movement','cottage','threshold','lines','voice/bank','voice','saves','presentation','opening','quiet','home','arrival','beta','game'])vm.runInContext(fs.readFileSync('public/'+f+'.js','utf8'),context)
// Validate the installed recordings separately from the no-audio game tests.
const bank=vm.runInContext('({...voiceBank})',context)
const lines=vm.runInContext('voiceLines()',context)
for(const [id,file] of Object.entries(bank)){
 assert(Object.hasOwn(lines,id),id)
 assert.match(file,/^[a-zA-Z0-9_]+-[0-9a-f]{20}\.mp3$/)
 assert(fs.statSync('public/voice/'+file).size>1500,file)
}
vm.runInContext('for(const id in voiceBank)delete voiceBank[id]',context)
vm.runInContext(`
assert(openingActive && $('#game').inert)
const beforeOpening=s.min
openingFrame(openingClock+8000)
assert.equal($('#opGlen').style.opacity,1)
if(s.place==='glen')events.keydown({key:'Escape',preventDefault(){}})
else openingFrame(openingClock+15001)
if(arrivalShot){
 assert($('#game').inert&&!$('#arrival').hidden)
 arrivalFrame(8)
 assert.equal($('#arrivalWords').textContent,arrivalLines[2])
 events.keydown({key:'Escape',preventDefault(){}})
 assert(!world.style.transform)
 assert.equal(s.arrivalPending,false)
}
assert(!openingActive&&!$('#game').inert);assert.equal(beforeOpening,s.min)
`,context)
return context
}
const context=loadGame()
vm.runInContext(`
function solve(id,moves,verify=false){
 closePanel();let spot=spots[s.place].findIndex(row=>row[4]===id);assert(spot>=0,id);approach(spot)
 for(let i=0;i<175&&target;i++)frame(previous+40)
 if(fittings[id]){
  assert.equal(opened,'lock-'+id)
  command('unlock-'+id);assert.equal(opened,'lock-'+id)
  for(const key of fittings[id][2]){
   assert(s.packed.includes(key),key)
   command('fit-'+key)
   assert(readProgress(localStorage.getItem('highlands.aster.1')).fitted.includes(key))
  }
  command('unlock-'+id)
 }
 assert.equal(opened,id,id);assert($('#content').innerHTML.includes('closeup'),id)
 for(let m of moves)command('move-'+m)
 if(verify)command('verify')
 assert(done(id),id+' failed '+s.boards[id])
 console.log('OK',s.place,id)
}
function visit(id){command('travel-'+id);assert.equal(s.place,id)}
assert($('#spots').innerHTML.includes('Runenstein'))
for(const [i,keys] of ['w','wd','d','sd','s','sa','a','wa'].entries()){
 x=50;y=84;stopMotion(true);held=Object.fromEntries([...keys].map(k=>[k,true]))
 for(let j=0;j<12;j++)frame(previous+30)
 assert.equal(gait.heading,2*i,'heading '+keys)
}
held={};scene('glen',true)
for(const interval of [16,100,250,500]){
 scene('glen',true);approach(1)
 for(let t=0;t<2500&&target;t+=interval)frame(previous+interval)
 assert.equal(s.place,'shore','missed shore at '+interval+' ms/frame')
}
scene('glen',true)
for(let turn=-50;turn<=50;turn++){
 for(let dir=0;dir<16;dir++){
  let theta=(turn*16+dir)*PI/8
  gait.heading=direction(theta,16)
  assert.equal(gait.heading,dir)
  for(const moving of [false,true]){
   pose(moving);assert(poses[requested.name]);assert(requested.index>=0&&requested.index<(moving&&dir%2===0?8:4))
  }
 }
}
stopMotion(true)
const headings=new Set([0])
for(let i=0;i<21;i++){turnToward(.016,PI);headings.add(gait.heading)}
assert.deepEqual([...headings],[0,1,2,3,4,5,6,7,8])
turnToward(.016,-PI);assert.equal(gait.heading,8)
for(let i=0;i<8;i++){gait.phase=i/2;pose(true);assert.equal(requested.index,i)}
let before=lastDraw;poses.step2.complete=false;loadFallback(2);poses.walk.complete=false;gait.heading=4;pose(true)
assert.equal(lastDraw,before);poses.walk.complete=true;pose(true);assert(lastDraw.startsWith('walk:'))
poses.step2.complete=true;pose(true);assert(lastDraw.startsWith('step2:'))
stopMotion(true)
const write=localStorage.setItem
localStorage.setItem=()=>{throw Error('quota')}
save(true);assert.equal(receipt.className,'problem');assert(!persistent)
localStorage.setItem=write
x=37;y=81;save(true);assert.equal(receipt.className,'confirmed');assert(persistent)
assert(saveSummary().includes('Automatisch gespeichert um'))
s.position=JSON.parse(localStorage.getItem(key)).position
x=0;y=0;scene('glen',true);assert.equal(x,37);assert.equal(y,81)
delete s.position
frame(500);map();command('travel-summit');assert.equal(s.place,'glen')
visit('shore')
for(const id of ['bridge','boat']){
 interact(id);assert.equal(opened,'locked');assert($('#content').innerHTML.includes(detail(id)));closePanel()
}
visit('glen')
solve('dawn',orders.dawn)
assert($('#content').innerHTML.includes('Sonnensplitter')&&$('#content').innerHTML.includes('take-dawn'))
assert.equal(keepsakes.length,19)
assert.equal(s.packed.length,0)
assert.equal(readProgress(localStorage.getItem(key)).packed.length,0)
assert(!readProgress(JSON.stringify({...s,packed:['owl']})))
assert(!readProgress(JSON.stringify({...s,packed:['dawn','dawn']})))
command('close');command('take-dawn');assert(!s.packed.length)
inventory();assert(!$('#content').innerHTML.includes('item-dawn'))
journal();assert($('#content').innerHTML.includes('Liegt noch vor Ort · Glen Aster'))
interact('dawn');assert.equal(opened,'result')
command('take-dawn');command('take-dawn')
assert.deepEqual(s.packed,['dawn'])
assert.deepEqual(readProgress(localStorage.getItem(key)).packed,['dawn'])
assert(pickup('dawn').includes('Im Rucksack'))
menu();assert.equal(modal.className,'pauseMenu')
command('replay');assert(openingActive);finishOpening();finishOpening();assert(!openingActive)

interact('@house');assert.equal(s.place,'house');interact('rest');assert($('#content').innerHTML.includes('Bis morgen ruhen'))
command('rest');assert.equal(opened,'sleep');assert($('#content').innerHTML.includes('nightClock'))
assert.equal(JSON.parse(localStorage.getItem(key)).day,2)
command('wake');command('wake');assert.equal(s.day,2);assert.equal(s.min,480);assert(!modal.open)
command('reset');assert($('#content').innerHTML.includes('Spielstand löschen'));command('menu');closePanel()
visit('house');interact('build');command('chair');command('toggle-2');command('finish');assert.equal(s.chair,1)
const frameSpot=spots.house.findIndex(r=>r[4]==='frame')
assert(!available(spots.house[frameSpot]))
approach(frameSpot);assert(!target)
interact('frame');interact('portrait');command('picture')
assert(!seen('portrait')&&!modal.open)
assert(!canReadLeaf())
assert.equal(s.objects.length,14);assert(!s.visible[2]);assert.equal(s.visible[5],0)
interact('build')
for(let i=5;i<14;i++){command('pick-'+i);assert(s.visible[i]);assert($('#decor').innerHTML.includes('data-item="'+i+'"'))}
command('flip');command('bigger');assert.equal(s.sizes[13],110);assert(s.mirrored[13])
command('undoRoom');assert.equal(s.sizes[13],100);assert(!s.visible[13]);assert.equal(s.chair,1)
interact('build');command('pick-5');command('smaller');command('flip');command('finish')
assert.equal(s.sizes[5],90);assert(s.mirrored[5])
interact('scope');assert($('#content').innerHTML.includes('Fernrohr schwenken'));closePanel()
solve('desk',[0,0,0,0,0,0,1,1,1,1,2,2,2],true)
visit('shore');solve('bridge',[1,3,0,1,2,3,1]);assert(!canTravel('wood'))
command('passage-bridge');assert.equal(s.place,'wood')
solve('circle',[0,3,5,6,9,11,14])
assert.equal(objective()[0],'leaflet')
command('take-circle')
command('write')
assert(!$('#content').innerHTML.includes('data-do="shelf"'))
command('shelf');assert.equal(opened,'write');assert(!canReadLeaf())
visit('house');interact('@library');assert.equal(s.place,'library');interact('shelf');command('read-3')
assert($('#content').innerHTML.includes('Gefaltetes Blatt'))
command('leaflet');assert(seen('leaflet'));assert(!frameReady())
visit('wood');solve('spiral',[0,1,1,2,2,2],true)
interact('unicorn');assert(seen('unicorn'))
visit('shore');solve('boat',[0,2,4,2,0,2]);command('passage-boat');assert.equal(s.place,'isle')
solve('tower',latin.flat().flatMap((n,i)=>Array(n).fill(i)),true)
command('take-tower')
solve('dial',[0,0,0,0,0,0,0,0,0,1,1,1,1,2,2],true)
solve('arch',orders.arch);command('take-arch')
visit('wood');interact('falls');assert.equal(s.place,'cave');interact('alien');assert(seen('alien'));visit('glen')
assert(!$('#people').innerHTML.includes('Pip'));assert(!meetingReady())
visit('house');assert(frameReady());solve('frame',orders.frame);assert(seen('portrait'));assert(meetingReady())
visit('glen');assert($('#people').innerHTML.includes('Pip'));interact('reunion');assert(seen('reunion'));visit('cave');solve('pool',echo.slice().reverse())
command('take-pool')
solve('door',[0,0,1,1,1,1,2,3,3,3,4,4,4],true)
command('passage-door');assert.equal(s.place,'summit');solve('sky',[0,4,6,8,10,11,12,13,14,16,18,20,24],true)
solve('heart',orders.heart)
assert.equal(s.done.length,14)
assert.equal(objective()[0],'gate')
command('gate');assert.equal(opened,'gate')
command('consider-stay');command('close');assert(!s.ending)
interact('heart');assert.equal(opened,'result')
command('take-heart');assert(s.packed.includes('heart'))
interact('heart');assert.equal(opened,'gate')
const thresholdState=JSON.stringify(s)
for(const v of ['stay','beyond']){
 s=JSON.parse(thresholdState)
 if(v==='stay')s.seen=['leaflet'] // the choice is independent of the hidden storyline
 gate();command('choose-'+v);assert(!s.ending)
 command('consider-'+v);assert(!s.ending)
 command('choose-'+v);assert.equal(s.ending,v)
 assert.equal(JSON.parse(localStorage.getItem(key)).ending,v)
 assert(!objective());assert($('#content').innerHTML.includes('img/'+v+'.webp'))
 command('lastline');assert.equal(opened,'lastline')
 command('close');journal();assert($('#content').innerHTML.includes('Epilog lesen'))
 command('ending');assert.equal(opened,'ending');closePanel()
}

visit('isle')
solve('knight',[1,8,19,22,15,6,3,14,23,16,5,2,9,18,21,10,7,0,11,20,17,24,13,4])
visit('house');interact('box');command('verify');assert(!done('box'));command('pip');command('assist');assert(!done('box'))
for(const id of ['owl','raven','deer','fox'])discover(id)
solve('box',[5,2,7,3].flatMap((n,i)=>Array(n).fill(i)),true)
assert.equal(s.done.length,Object.keys(puzzles).length)
for(let key of Object.keys(notes))discover(key)
visit('library');x=44;y=84;projectPosition();position();assert.equal(hero.style.height,'55%')
assert($('#spots').innerHTML.includes('way left-edge'));interact('shelf')
assert.equal(new Set(volumes.flat().map((_,id)=>cover(id).split('style=')[1].split('>')[0])).size,30)
assert(Object.keys(puzzles).every(id=>detail(id).length>0))
for(const id of Object.keys(places)){scene(id);air(7.5)}
visit('library');interact('write');assert.equal(modal.className,'folio');command('shelf-0')
for(let i=0;i<30;i++){command('read-'+i);assert($('#content').innerHTML.includes(titleOf(i)[0]))}
command('mark-2');assert(study.marks.includes(2));command('draft-2')
$('#writing').value='Text mit W A S D';$('#writing').oninput();assert.equal(study.drafts[2],'Text mit W A S D')
inventory()
assert.equal(s.log.length,s.seen.length+s.done.length)
const items=s.log.filter(id=>notes[id]?.[2]||puzzles[id]?.[7])
assert.deepEqual(items.sort(),keepsakes.slice().sort())
for(const id of items){
 if(!s.packed.includes(id)){
  assert(!$('#content').innerHTML.includes('item-'+id))
  visit(findPlace(id))
  interact(id==='portrait'?'frame':id)
  assert($('#content').innerHTML.includes('take-'+id),id)
  command('take-'+id)
  inventory()
 }
 assert($('#content').innerHTML.includes('item-'+id),id)
 command('item-'+id);assert(!$('#content').innerHTML.includes('undefined'));command('bag')
}
assert.equal(s.packed.length,19)
console.log('All 19 keepsakes can be collected manually on return')
for(let n=0;n<s.log.length/2;n++){
 command('page-'+n)
 for(const id of s.log.slice().reverse().slice(n*2,n*2+2))assert($('#content').innerHTML.includes(notes[id]?.[0]||puzzles[id][1]))
}
help();menu();map();closePanel()
const testState=JSON.stringify(s)
for(const place of ['library','house']){
 visit(place)
 if(place==='house'){
  s.visible.fill(1);s.sizes.fill(140)
  s.objects[7]=[68,97]
 }
 for(let a=5;a<=97;a++){
  x=a;y=0;projectPosition()
  assert(y>=backEdge(x)&&y<=99)
  if(place==='library'&&x>=22&&x<=34)assert(y>=95)
  if(place==='house'&&x===68)assert(y>=97)
 }
 for(let i=0;i<spots[place].length;i++){
  scene(place,true)
  const spot=spots[place][i]
  x=i%2?17:82;y=98
  held={w:true};approach(i)
  for(let f=0;target&&f<240;f++){
   frame(previous+33)
   if(indoor())assert(y>=backEdge(x)&&y<=99)
  }
  assert(!target,'unreachable '+spot[4])
  if(building)edit(false)
  closePanel()
 }
}
s=JSON.parse(testState);scene('glen')
const pointer={isPrimary:true,pointerId:7,button:0,clientX:5,clientY:20,target:{closest:()=>null}}
playSurface.setPointerCapture=()=>{}
events.pointerdown(pointer);assert(drag)
events.lostpointercapture(pointer);assert(!drag)
events.pointerdown(pointer);events.blur();assert(!drag)
const down={key:'w',target:{matches:()=>false},preventDefault(){}}
events.keydown(down);assert(held.w)
events.click({target:{closest:q=>q==='[data-spot]'?{dataset:{spot:'1'}}:null}})
assert(!held.w&&target)
events.keydown({...down,repeat:true})
for(let f=0;target&&f<200;f++)frame(previous+16)
assert.equal(s.place,'shore')
s=JSON.parse(testState);scene('house')
// No click event after pointerup and no animation frames during a slow
// transition. The movement timer must still deliver exactly one interaction.
let nextCheck
const nativeTimer=setTimeout
setTimeout=(fn)=>{if(fn.name==='check')nextCheck=fn}
performance.now=()=>previous+300
const markerNode={dataset:{spot:'1'}}
const press={...pointer,target:{closest:q=>q==='[data-spot]'?markerNode:null}}
events.pointerdown(press)
events.pointerup({...pointer,clientX:pointer.clientX+6})
const walk=target
assert.equal(walk.spot[4],'scope')
events.click({detail:1,target:press.target});assert.equal(target,walk)
for(let i=0;i<15&&target;i++)nextCheck()
assert.equal(opened,'scope')
closePanel()
events.pointerdown(press);events.pointercancel(press);events.pointerup(press)
assert(!target)
// Recreate the browser returning only #game for a visible, clickable marker.
const originalQuery=document.querySelectorAll
playSurface.closest=()=>null
const iconTarget={...markerNode,classList:{contains:()=>false},getBoundingClientRect:()=>({left:400,top:423,right:452,bottom:475,width:52,height:52})}
document.querySelectorAll=q=>q==='#spots .marker'?[{hidden:true},iconTarget]:[]
const surfacePress={...pointer,target:playSurface,clientX:422,clientY:449}
events.pointerdown(surfacePress);assert(drag.marker===iconTarget)
events.pointerup(surfacePress);assert(target.spot===spots.house[1])
target=null
events.pointerdown({...surfacePress,target:{closest:()=>true}});assert(!drag)
document.querySelectorAll=originalQuery
setTimeout=nativeTimer

const previousPlace=s.place,previousEnd=s.ending
for(const [place,n] of Object.entries({glen:1,house:2,library:2,wood:3,shore:4,isle:4,cave:5,summit:6})){
 s.place=place;opened='';assert.equal(desiredCue(),n)
}
opened='ending';s.ending='stay';assert.equal(desiredCue(),2)
s.ending='beyond';assert.equal(desiredCue(),7)
opened='reunion';assert.equal(desiredCue(),6)
opened='leaflet';assert.equal(desiredCue(),7)
s.place=previousPlace;s.ending=previousEnd;opened=''
const player=$('#music')
player.pause=()=>player.paused=true;player.play=()=>{player.paused=false;return Promise.resolve()}
sourceTrack='test'
for(let j=0;j<90;j++)musicMix(.05)
assert(Math.abs(player.volume-.095)<.001)
journal();for(let j=0;j<90;j++)musicMix(.05)
assert(Math.abs(player.volume-.095*.43)<.001)
opened='pool';musicMix(.05);assert(player.paused)
closePanel();musicMix(.05);assert(!player.paused)
sourceTrack=null
assert.equal(s.seen.length,Object.keys(notes).length)
console.log(s.done.length,'puzzles,',s.visited.length,'places,',s.seen.length,'discoveries')
`,context)
const saved=JSON.parse(data)
assert.equal(saved.done.length,16)
assert.equal(saved.chair,1)

assert.equal(saved.sizes[5],90)
assert(saved.mirrored[5]&&saved.visible[5])

// Simulate an existing player at the old end, with an uncovered portrait,
// a missing page, and a position now inside the armchair.
const legacy={...saved,place:'library',position:[26,84]}
for(const k of ['ending','knewPip','sharedTea','packed'])delete legacy[k]
for(const k of ['seen','done','log'])legacy[k]=legacy[k].filter(id=>!['leaflet','frame'].includes(id))
data=JSON.stringify(legacy)
vm.runInContext(`
assert.equal(y,96);assert.equal(x,26)
assert(seen('portrait')&&done('frame'))
assert.equal(s.packed.length,19)
assert.equal(objective()[0],'leaflet')
scene('summit');interact('heart');assert.equal(opened,'lostpage')
command('travel-library');interact('shelf');command('read-3');command('leaflet')
assert.equal(objective()[0],'gate')
scene('summit');interact('heart');assert.equal(opened,'gate')
command('consider-stay');command('choose-stay')
assert.equal(s.ending,'stay')
`,loadGame())
vm.runInContext(`
assert.equal(s.ending,'stay')
assert.equal(s.log.filter(id=>id==='frame').length,1)
interact('heart');assert.equal(opened,'ending')
command('choose-beyond');assert.equal(s.ending,'stay')
command('restart');finishArrival();assert.equal(s.packed.length,0);assert(!frameReady()&&!s.ending&&!seen('portrait'))
`,loadGame())
console.log('Save migration, confirmed endings, input recovery and indoor routes OK')
vm.runInContext(`
const clips=[]
globalThis.Audio=class{
 play(){clips.push(this);return Promise.resolve()}
 pause(){this.paused=true}
 removeAttribute(){this.src=''}
 load(){}
}
command('voices')
assert.equal(clips.length,0)
assert(!voiceButton('cup'))
for(const id in voiceLines())voiceBank[id]=id+'.mp3'
command('menu');assert($('#content').innerHTML.includes('Maeves Stimme'))
scene('house');s.day=2;hearth()
assert.equal(currentVoice.id,'cup')
assert($('#content').innerHTML.includes(blueCup))
const old=clips[0].onended
journal();assert(clips[0].paused)
command('say-intro');old();assert.equal(currentVoice.id,'intro')
sourceTrack='custom';$('#music').volume=0
for(let i=0;i<100;i++)musicMix(.05)
assert(Math.abs($('#music').volume-.095*.43*.3)<.001)
command('say-intro');assert(!currentVoice)
scene('glen');discover('deer');assert.equal(currentVoice.id,'deer')
assert($('#content').innerHTML.includes('In den Rucksack legen')&&!newFinds.has('deer'))
command('take-deer')
assert.equal(currentVoice.id,'deer');assert(newFinds.has('deer'))
assert(s.packed.includes('deer'))
clips.at(-1).onended();assert(!currentVoice)
discover('deer');assert(!currentVoice)
assert($('#content').innerHTML.includes('say-deer'))
assert(!$('#content').innerHTML.includes('In den Rucksack gelegt'))
inventory();assert($('#content').innerHTML.includes('pocket fresh'));assert(!newFinds.size)
discover('deer')
command('say-deer');assert.equal(currentVoice.id,'deer')
command('item-deer');assert(!currentVoice);assert($('#content').innerHTML.includes('say-deer'))
scene('shore');interact('boat');assert(!currentVoice);assert($('#content').innerHTML.includes('say-locked_boat'))
command('say-locked_boat');assert.equal(currentVoice.id,'locked_boat')
for(const id in puzzles){
 puzzle(id)
 assert(!currentVoice)
 assert($('#content').innerHTML.includes('say-task_'+id))
 assert(!$('#content').innerHTML.includes('say-extra_'+id))
 command('say-task_'+id);assert.equal(currentVoice.id,'task_'+id)
 command('hint');assert($('#feedback').innerHTML.includes('say-hint_'+id))
 command('say-hint_'+id);assert.equal(currentVoice.id,'hint_'+id)
 command('extra');assert(!currentVoice);assert($('#feedback').innerHTML.includes('say-extra_'+id))
 command('say-extra_'+id);assert.equal(currentVoice.id,'extra_'+id)
}
closePanel()

voiceMenu();$('#automatic').checked=false;$('#automatic').onchange()
discover('fox');assert(!currentVoice)
command('say-fox');assert(currentVoice)
document.hidden=true;events.visibilitychange();assert(!currentVoice);document.hidden=false
s.sound=false;command('say-fox');assert(!currentVoice)
s.sound=true;study.autoVoice=true;sourceTrack=null
win('dawn');assert.equal(currentVoice.id,'dawn')
s.done.push('door','heart');s.seen.push('alien','reunion','leaflet')
scene('summit');gate();assert.equal(currentVoice.id,'gate')
command('homeward');assert.equal(currentVoice.id,'home_tea')
assert(!s.ending);assert($('#content').innerHTML.includes('data-item="0"'))
command('gate');command('consider-beyond');assert.equal(currentVoice.id,'consider_beyond')
command('choose-beyond');assert.equal(currentVoice.id,'ending_beyond_pip')
command('lastline');assert.equal(currentVoice.id,'last_beyond_tea')
clips.at(-1).onerror();assert(!currentVoice)
`,loadGame())
console.log('Maeve playback, interruption, silence, mixing and epilogue variants OK')
previousSave=JSON.stringify(saved)
data='{"place":"library","seen":'
vm.runInContext(`
assert($('#toast').textContent.includes('Sicherung'));assert.equal(s.done.length,16)
assert.equal(s.sizes[5],90);assert.equal(s.ending,'beyond')
assert(!readProgress('{"place":"broken"}'))
assert(!readProgress(JSON.stringify({...s,done:['<img>']})))
const part={...fresh(),boards:{dawn:['sun','leaf'],desk:[2,4,0]},log:[]}
const snapshot=readProgress(JSON.stringify(part))
assert.equal(snapshot.boards.dawn.join(), 'sun,leaf')
assert.equal(snapshot.boards.desk.join(), '2,4,0')
assert(!readProgress(JSON.stringify({...part,place:'summit'})))
pendingProgress=snapshot;opened='menu';command('restore');assert(s.ending)
opened='confirmLoad';command('restore');assert(!s.ending);assert.equal(s.place,'glen')
assert.equal(s.boards.desk[1],4)
`,loadGame())
console.log('Previous save recovery, validation and confirmed restore OK')

data=previousSave=null
vm.runInContext(`
const front={start:40,end:110,storm:true}
assert.equal(weatherAt({...front,age:10},false).rain,0)
assert(weatherAt({...front,age:38},false).cloud>0)
const peak=weatherAt({...front,age:61},false)
assert.equal(peak.flash,1);assert.equal(peak.rain,1)
assert.equal(weatherAt({...front,age:61,storm:false,dry:true},false).rain,0)
assert.equal(weatherAt({...front,age:150},false).cloud,0)
assert(weatherAt({...front,age:150},true).rain>0)
assert.equal(lightAt(300),0);assert.equal(lightAt(720),1);assert.equal(lightAt(1350),0)
valley.front={...front,age:60}
valley.seconds=4.98;s.min=1439
advanceValley(.05,false)
assert.equal(s.day,2);assert.equal(s.min,0)
const oldTime=valley.t
menu();update(999);assert.equal(valley.t,oldTime);closePanel()
const originalFront=valley.front
s.done=['bridge','boat','spiral','door']
assert.deepEqual(readProgress(JSON.stringify({...s,moments:undefined})).moments,[])
assert(!readProgress(JSON.stringify({...s,moments:['library']})))
for(const id of Object.keys(places)){
 scene(id)
 assert.equal(valley.front,originalFront)
 assert.equal($('#sighting').hidden,true)
 s.min=70;time();const dark=land.style.filter
 s.min=690;time();assert.notEqual(land.style.filter,dark)
 if(perches[id]){
  x=perches[id][0]*100;y=floor()+2
  advanceValley(.1,true);assert(wildlife.away)
  air(valley.t)
  x=6;y=100
  for(let i=0;i<240;i++)advanceWildlife(.1)
  assert(!wildlife.away);assert.equal(wildlife.flight,0)
 }
 assert(soundDirection(99,90).pan>0)
 x=50;y=94
 assert(soundDirection(20,94).pan<0);assert(soundDirection(50,94).level>soundDirection(50,65).level)
 moment.wait=.04;waitForMoment(.09,true);assert(!moment.age)
 moment.wait=.04;waitForMoment(.09,false);assert(!$('#sighting').hidden)
 air(valley.t)
 waitForMoment(22,false);assert(!moment.age);assert(!s.moments.includes(id))
 moment.wait=.04;waitForMoment(.09,false)
 command('observe');assert.equal(opened,'moment');assert(s.moments.includes(id))
 command('moments');assert($('#content').innerHTML.includes('memory-'+id))
 command('memory-'+id);assert($('#content').innerHTML.includes(moments[id][3]))
 closePanel();waitForMoment(120,false);assert(!moment.age)
}
assert.equal(s.moments.length,8)
assert.equal(readProgress(localStorage.getItem(key)).moments.length,8)
journal();assert($('#content').innerHTML.includes('Stille Augenblicke'))
`,loadGame())
console.log('Weather, distance, 8 lighting profiles, wildlife, moments and migration OK')

data=previousSave=null
vm.runInContext(`
function checkStart(){
 map()
 const text=$('#content').innerHTML
 assert.equal(text.match(/class="pin/g).length,1)
 assert(text.includes('travel-glen'))
 for(const id of ['shore','library','house','wood','summit','isle','cave']){
  assert(!text.includes(places[id][0]))
  command('travel-'+id);assert.equal(s.place,'glen')
 }
 command('rooms');assert.equal(opened,'map')
 menu();assert(!$('#content').innerHTML.includes('travel-'));closePanel()
}
checkStart()
interact('@house')
map();assert($('#content').innerHTML.includes('travel-house'));assert(!$('#content').innerHTML.includes('rooms'))
menu();assert(!$('#content').innerHTML.includes('travel-library'));closePanel()
interact('@library')
map();assert($('#content').innerHTML.includes('Bibliothek im Cottage'))
assert(!$('#content').innerHTML.includes('travel-library'))
assert.equal($('#content').innerHTML.match(/class="pin/g).length,2)
command('rooms');assert.equal(opened,'rooms')
assert($('#content').innerHTML.includes('travel-house')&&$('#content').innerHTML.includes('travel-library'))
command('travel-house');assert.equal(s.place,'house')
interact('@glen');interact('@shore');map()
assert($('#content').innerHTML.includes('travel-shore'))
assert(readProgress(localStorage.getItem(key)).visited.includes('library'))
s.done.push('dawn','bridge')
command('travel-wood');assert.equal(s.place,'shore')
command('passage-bridge');assert.equal(s.place,'shore')
closePanel();interact('bridge');assert.equal(s.place,'wood')
command('reset');command('restart');assert(arrivalShot);finishArrival();checkStart()
assert.deepEqual(readProgress(localStorage.getItem(key)).visited,['glen'])
`,loadGame())
console.log('First arrivals, Cottage rooms, portal gates and new-game travel reset OK')

data=previousSave=null
vm.runInContext(`
function arrive(){
 for(let i=0;target&&i<200;i++)frame(previous+32)
 assert(!target)
}
win('dawn');closePanel();interact('@shore');interact('bridge')
assert.equal(opened,'lock-bridge')
assert($('#content').innerHTML.includes('fetch-dawn'))
command('fit-dawn');command('unlock-bridge');assert.equal(opened,'lock-bridge')
command('fetch-dawn');arrive()
assert.equal(s.place,'glen')
const fx=[],originalFoley=foley
foley=(kind,item)=>fx.push([kind,item])
currentVoice={id:'dawn'}
command('take-dawn');command('take-dawn')
assert.deepEqual(fx,[['pack','dawn']])
currentVoice=null;foley=originalFoley
command('retrace');arrive()
assert.equal(opened,'lock-bridge')
command('fit-dawn');command('unlock-bridge')
assert.equal(opened,'bridge')
closePanel()
const before=s.min
assert(skipStone(44,55));assert(!skipStone(7,84))
valley.t+=.9;air(valley.t)
assert(glimpse);assert.equal(s.min,before)
scene('glen');assert.equal(skips.length,0)
x=67;y=77;noticeNearby(1.2);assert(glimpse)
x=50;y=90;go(14,86);arrive();assert(tracks.length>0&&tracks.length<=12)
scene('house');assert(!tracks.length)
approach(spots.house.findIndex(sp=>sp[4]==='scope'));arrive()
assert.equal(gait.heading,0)
closePanel()
s.done.push('bridge','circle');scene('wood')
assert.equal(canReadLeaf(),false)
interact('unicorn');closePanel();scene('house');interact('box')
command('pip');command('assist');assert(!done('box'))
`,loadGame())
console.log('Retrieval, sound during narration, footprints, sight lines, skipping stones and clue gates OK')

data=previousSave=null
vm.runInContext(`
s.done.push('bridge','boat','spiral','door','tower','circle')
s.seen.push('portrait')
function observe(id){
 const i=spots[s.place].findIndex(sp=>sp[4]===id)
 approach(i)
 let watched=false
 for(let f=0;target&&f<240;f++){
  frame(previous+33)
  assert.notEqual(requested.name,'reach',id)
  if(target?.observing)watched=true
 }
 assert(watched&&!target&&opened===id,id)
 assert.equal(closestSpot(),i,id)
 assert.equal(gait.heading,encounters[id].look[0]<x?14:2,id)
 closePanel()
}
for(const size of [[1920,1065],[390,844],[844,390]]){
 ;[innerWidth,innerHeight]=size
 for(const id of ['fox','deer','owl','raven','eagle','unicorn','alien','reunion']){
  scene(findPlace(id))
  observe(id)
  if(id==='fox'){
   assert(x>12&&x<21)
   assert(!s.packed.includes('fox'))
   observe(id)
  }
 }
 for(const id of ['heather','hoof','pearl','print','thread','knight']){
  scene(findPlace(id))
  const sp=spots[s.place].find(v=>v[4]===id)
  const [a,b]=approachPoint(sp)
  assert(Math.abs(Math.abs(a-sp[0])*w/h-actorHeight(b)*.35)<.01,id)
 }
}
scene('shore')
const foxIndex=spots.shore.findIndex(sp=>sp[4]==='fox')
approach(foxIndex)
for(let f=0;target&&!target.observing&&f<220;f++)frame(previous+33)
assert(target?.observing)
held={d:true};frame(previous+40)
assert(!target&&!modal.open)
valley.reduced=true
approach(foxIndex)
for(let f=0;target&&f<220;f++){
 frame(previous+33)
 assert(!target?.observing&&!target?.bend)
}
assert.equal(opened,'fox')
`,loadGame())
console.log('Upright wildlife encounters, sight lines, ground contact and interruption OK')

data=previousSave=null
vm.runInContext(`
const changeSpot=()=>spots[s.place].find(sp=>sp[4]==='change')
assert(!available(changeSpot()))
scene('glen',true);scene('glen')
assert.equal(s.returned.length,0)
scene('house');assert(!available(changeSpot()))
scene('glen');assert(available(changeSpot()))
assert($('#decor').innerHTML.includes('newObject'))
const where=spots.glen.indexOf(changeSpot())
approach(where)
const bends=new Set()
for(let i=0;target&&i<200;i++){
 frame(previous+35)
 if(requested.name==='reach')bends.add(requested.index)
}
assert.equal(bends.size,6)
assert.equal(opened,'change')
assert.deepEqual(s.changes,['glen'])
closePanel();approach(where)
for(let i=0;target&&target.bend===undefined&&i<100;i++)frame(previous+40)
assert(target?.bend>0)
held={d:true};frame(previous+40)
assert(!target&&!modal.open)
scene('house');interact('daily')
assert.equal(opened,'daily')
command('home-candles');command('home-flowers');command('home-window')
assert(!modal.open&&s.home.window&&s.home.candles&&s.home.flowers)
interact('daily')
const timeBefore=s.min
command('home-tea')
assert.equal(s.min,timeBefore+10);assert.equal(opened,'armchair')
assert(!$('#content').innerHTML.includes('home-book'))
scene('library');interact('continue');assert.equal(opened,'armchair')
command('read-0');assert.equal(opened,'read')
scene('glen');discover('deer');command('take-deer')
scene('house');interact('daily');command('home-mantel');command('display-deer')
assert.equal(s.home.relic,'deer')
assert(s.packed.includes('deer'))
assert.equal(readProgress(JSON.stringify(s)).home.relic,'deer')
assert.equal(readProgress(JSON.stringify({...s,home:{relic:'bad'}})).home.relic,undefined)
closePanel()
s.done=['bridge','boat','spiral','door']
for(const id of Object.keys(places)){
 scene(id);scene(id==='glen'?'shore':'glen');scene(id)
 assert(available(changeSpot()))
 interact('change')
 assert.equal(opened,'change')
}
assert.equal(s.changes.length,8)
assert.equal(readProgress(JSON.stringify(s)).changes.length,8)
closePanel()
globalThis.Audio=class{play(){return Promise.resolve()}pause(){}removeAttribute(){}load(){}}
for(const id in asides)voiceBank['aside_'+id]='test.mp3'
study.thoughts=false;s.quietSeconds=0;muse('sky');assert(!currentVoice)
study.thoughts=true;muse('sky');assert(currentVoice)
currentVoice.clip.onplaying()
assert.deepEqual(s.thoughts,['sky'])
assert(s.quietSeconds>=300&&s.quietSeconds<=600)
assert.equal(readProgress(JSON.stringify(s)).thoughts[0],'sky')
stopVoice();muse('tea');assert(!currentVoice)
s.quietSeconds=0;valley.t+=300;muse('sky');assert(!currentVoice)
command('restart')
assert(!s.changes.length&&!s.thoughts.length&&!s.returned.length&&!s.home.relic)
`,loadGame())
console.log('Revisits, interruption, six reach poses, rituals, collectibles and voice cooldown OK')

data=previousSave=null
vm.runInContext(`
const old={...fresh()};delete old.arrivalPending
assert.equal(readProgress(JSON.stringify(old)).arrivalPending,false)
assert.equal(readProgress(localStorage.getItem(key)).arrivalPending,false)
s=fresh();s.log=[];scene('glen',true)
voiceBank.arrival='short.mp3'
globalThis.Audio=class{
 currentTime=0
 play(){return Promise.resolve()}
 pause(){}
 removeAttribute(){}
 load(){}
}
let pulses=0,lit=false
world.classList.add=name=>{if(name==='runeLight'){lit=true;pulses++}}
world.classList.remove=name=>{if(name==='runeLight')lit=false}
const startPan=[pan,panY]
showArrival(false)
assert(arrivalShot.waiting)
beginArrival()
assert.equal(currentVoice.id,'arrival')
for(const [time,index] of [[2.7,0],[3.4,1],[5.8,2],[8.46,2],[8.94,3]]){
 currentVoice.clip.currentTime=time
 arrivalFrame(.02)
 assert.equal($('#arrivalWords').textContent,arrivalLines[index])
 assert.equal(lit,index===3)
 assert(!world.style.transform)
 assert.deepEqual([pan,panY],startPan)
}
assert.equal(pulses,1)
arrivalFrame(2.2);assert(!currentVoice)
arrivalFrame(5)
assert(!arrivalShot&&!lit&&!playSurface.inert&&!world.style.transform)
s.arrivalPending=true;study.autoVoice=false;valley.reduced=true
showArrival(true)
assert(!currentVoice)
arrivalFrame(9.5)
assert(!world.style.transform&&!lit&&pulses===1)
arrivalFrame(5)
assert(!arrivalShot)
assert(!reportBody({kind:'Idee',message:'Mein Bericht'}).includes('Beta'))
assert(reportBody({kind:'Fehler',message:'abc',rating:'3',place:'Loch Aster',version:true}).includes('Loch Aster'))
`,loadGame())
console.log('First-run narration, interrupted playback, reduced motion and opt-in report fields OK')
vm.runInContext(`
study.drafts={free:'Mein Text',old:'Alter Text',broken:24}
drafts()
assert($('#content').innerHTML.includes('draft-free'))
assert(!$('#content').innerHTML.includes('draft-old'))
assert.equal(draftTitle('old'),'Ältere Notiz')
`,context)
