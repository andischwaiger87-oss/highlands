// Run against the local game with the installed Chrome browser. No game data
// is uploaded. All test saves belong to temporary Playwright contexts.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
async function run(){
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'})
 const errors=[]
 try{
  for(const [width,height] of [[320,640],[360,780],[412,892],[500,832],[844,390],[1366,768]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<900})
   page.on('pageerror',err=>errors.push(String(err)))
   page.setDefaultTimeout(5000)
   // Hold back the film to check the first paint on a slow connection.
   let release
   if(width===360){
    const loading=new Promise(resolve=>{release=resolve})
    await page.route('**/intro.mp4',async route=>{await loading;await route.continue()})
   }
   await page.goto(pathToFileURL(path.resolve('public/index.html')).href,{waitUntil:'domcontentloaded'})
   if(release){
    try{
     await page.locator('#opening').waitFor()
     assert.equal(await page.locator('.opScene:visible').count(),0)
     assert(await page.locator('#opening').evaluate(el=>getComputedStyle(el,'::after').backgroundImage.includes('intro-start.webp')))
    }finally{release()}
    await page.waitForSelector('#opening.screening')
   }
   if(width===1366){
    await page.waitForSelector('#opening.screening')
    assert.equal(await page.locator('#openingVideo').evaluate(el=>el.videoWidth),1920)
    await page.locator('#filmSound').click()
    assert(await page.locator('#openingVideo').evaluate(el=>!el.muted&&!el.paused))
   }
   await page.locator('#skipFilm').click()
   await page.locator('#arrival').waitFor()
   if(width===1366){
    await page.waitForFunction(()=>currentVoice?.id==='arrival'&&currentVoice.clip.currentTime>0)
    const start=await page.locator('#world').boundingBox()
    await page.waitForFunction(()=>arrivalShot?.time>4)
    assert.deepEqual(await page.locator('#world').boundingBox(),start)
    assert(!await page.locator('#world.runeLight').count())
    await page.waitForFunction(()=>world.classList.contains('runeLight'),null,{timeout:10000})
    assert.deepEqual(await page.locator('#world').boundingBox(),start)
    assert(await page.evaluate(()=>{
     const glow=getComputedStyle(world,'::after')
     return glow.animationName==='runeLight'&&glow.animationIterationCount==='1'&&glow.pointerEvents==='none'
    }))
   }
   await page.locator('#skipArrival').click()
   assert(await page.evaluate(()=>!arrivalShot&&!currentVoice&&!world.style.transform&&!world.classList.contains('runeLight')&&!playSurface.inert))
   if(width===1366){
    const playing=async id=>page.waitForFunction(n=>playingCue===n&&cueStatus==='playing'&&scenery.currentTime>0,id)
    await playing(1)
    await page.evaluate(()=>scene('house'))
    await playing(2)
    const time=await page.evaluate(()=>scenery.currentTime)
    await page.evaluate(()=>scene('library'))
    await page.waitForFunction(t=>playingCue===2&&scenery.currentTime>t,time)
    await page.evaluate(()=>readBook(6))
    await playing(7)
    await page.evaluate(()=>{closePanel();scene('glen')})
    await playing(1)
   }
   assert(await page.locator('#opening').isHidden())
   await page.locator('#top .menu').click()
   await page.waitForSelector('.pauseMenu .resume')
   const inspect=async name=>{
    const report=await page.locator('#modal').evaluate(d=>{
     const buttons=[...d.querySelectorAll('button')].map(b=>{
      const r=b.getBoundingClientRect(),scroll=b.closest('.menuScroll')
      if(!scroll)return r
      const box=scroll.getBoundingClientRect()
      return {width:r.width,left:r.left,right:r.right,top:Math.max(box.top,r.top),bottom:Math.min(box.bottom,r.bottom)}
     }).filter(r=>r.width>0&&r.bottom>r.top)
     const overlap=buttons.some((r,i)=>buttons.slice(i+1).some(q=>Math.min(r.right,q.right)>Math.max(r.left,q.left)+2&&Math.min(r.bottom,q.bottom)>Math.max(r.top,q.top)+2))
     return {overflow:d.scrollWidth-d.clientWidth,overlap}
    })
    if(report.overflow>1||report.overlap)errors.push([width,name,report])
   }
   await inspect('pause')
   const action=id=>page.locator('#modal [data-do="'+id+'"]').click()
   assert.match(await page.locator('.releaseTag').innerText(),/beta 0\.9\.0/i)
   if(width<900){
    const checkMenu=async()=>{
     const failures=await page.evaluate(()=>{
      const d=document.querySelector('#modal'),list=d.querySelector('.menuScroll'),fail=[]
      if(list.scrollWidth>list.clientWidth+1||d.scrollHeight>d.clientHeight+1)fail.push('overflow')
      const rail=d.querySelector('.menuRail')
      if((list.scrollHeight>list.clientHeight+1)!==(rail.offsetWidth>0))fail.push('scroll indicator')
      for(const button of [document.querySelector('#top .menu'),...d.querySelectorAll('button')]){
       const r=button.getBoundingClientRect()
       if(r.width<44||r.height<44||button.scrollWidth>button.clientWidth+1)fail.push(button.dataset.do)
      }
      for(const part of ['.close','.resume']){
       const b=d.querySelector(part),r=b.getBoundingClientRect()
       if(!b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))fail.push(part)
      }
      return fail
     })
     assert.deepEqual(failures,[],width+'px menu: '+failures)
    }
    await page.waitForTimeout(250)
    await checkMenu()
    if(process.env.MENU_PREVIEWS)await page.screenshot({path:'menu-previews/'+width+'.jpg',quality:88})
    const list=page.locator('.menuScroll'),toggle=page.locator('.menuSound')
    await list.evaluate(el=>el.scrollTop=70)
    const offset=await list.evaluate(el=>el.scrollTop)
    await toggle.tap()
    assert.equal(await toggle.getAttribute('aria-checked'),'false')
    assert.equal(await list.evaluate(el=>el.scrollTop),offset)
    await toggle.tap()
    assert.equal(await toggle.getAttribute('aria-checked'),'true')
    await list.evaluate(el=>el.scrollTop=el.scrollHeight)
    await checkMenu()
    await inspect('scrolled pause')
    await page.locator('.resetLink').tap()
    await action('menu')
    assert(await page.evaluate(()=>document.activeElement?.dataset.do==='reset'))
    await page.locator('.resume').tap()
    assert(await page.locator('#modal').isHidden())
    await page.locator('#top .menu').tap()
   }
   await action('report')
   await inspect('feedback')
   await page.evaluate(()=>{
    window.open=url=>{window.issueDraft=url}
    Object.defineProperty(navigator,'share',{configurable:true,value:async data=>{window.sharedDraft=data}})
    Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true})
    study.drafts.free='NEVER-SEND-THIS'
   })
   await page.locator('#reportForm [type=submit]').click()
   assert(!await page.evaluate(()=>window.issueDraft))
   await page.locator('#reportMessage').fill('Eingabe & Bewegung #2')
   await page.locator('#reportForm [type=submit]').click()
   const draft=new URL(await page.evaluate(()=>window.issueDraft))
   assert.equal(draft.origin+draft.pathname,'https://github.com/andischwaiger87-oss/highlands/issues/new')
   assert.equal(draft.searchParams.get('body'),'Fehler\n\nEingabe & Bewegung #2')
   await page.locator('#reportKind').selectOption('2')
   await page.locator('#reportRating').selectOption('4')
   await page.locator('#reportPlace').check()
   await page.locator('#reportVersion').check()
   await page.locator('#attachment summary').click()
   await page.locator('#reportImage').setInputFiles('public/intro-start.webp')
   await page.waitForFunction(()=>document.querySelector('#imageCheck img').naturalWidth>0)
   await inspect('feedback with screenshot')
   await page.locator('#reportForm [type=submit]').click()
   const text=new URL(await page.evaluate(()=>window.issueDraft)).searchParams.get('body')
   assert.match(text,/4 von 5.*Glen Aster.*Beta 0\.9\.0/s)
   assert(!text.includes('NEVER-SEND-THIS')&&!text.includes('intro-start'))
   await page.locator('#imageCheck button').click()
   assert(await page.locator('#imageCheck').isHidden())
   await action('menu')
   await action('report')
   await page.locator('#reportKind').selectOption('2')
   await page.locator('#reportRating').selectOption('5')
   await page.locator('#reportImage').setInputFiles('public/intro-start.webp')
   await page.locator('#shareReport').click()
   assert(await page.evaluate(()=>window.sharedDraft.files[0].name==='intro-start.webp'&&window.sharedDraft.text.includes('5 von 5')))
   await action('menu')
   await action('reset')
   await action('restart')
   await page.waitForSelector('#arrival')
   await page.keyboard.press('Escape')
   assert(await page.locator('#arrival').isHidden())
   if(width===360){
    await page.mouse.move(width-22,height*.63)
    await page.mouse.down()
    await page.mouse.move(16,height*.63,{steps:6})
    await page.mouse.up()
    await page.locator('[aria-label="Runenstein"]').tap()
    await page.waitForSelector('#modal.challenge',{timeout:12000})
    await action('move-sun')
    await page.locator('#modal .close').click()
    await page.reload({waitUntil:'domcontentloaded'})
    await page.locator('#skipFilm').click()
    assert(await page.locator('#arrival').isHidden())
    assert(await page.evaluate(()=>!playSurface.inert&&s.boards.dawn.join()==='sun'))
   }
   await page.locator('#bottom .map').click()
   assert.equal(await page.locator('.pin').count(),1)
   assert.equal(await page.locator('.pin').textContent(),'Glen Aster')
   await inspect('new game map')
   await page.locator('#modal .close').click()
   await page.locator('#top .menu').click()
   assert.equal(await page.locator('#modal [data-do^="travel-"]').count(),0)
   await page.locator('#modal .close').click()
   await page.evaluate(()=>interact('@house'))
   await page.evaluate(()=>map())
   assert.equal(await page.locator('.pin').count(),2)
   await inspect('first homecoming')
   await page.evaluate(()=>{closePanel();interact('@library');interact('@house');interact('@glen');interact('@shore');map()})
   assert.equal(await page.locator('.pin').count(),3)
   assert.equal(await page.locator('.pin[data-do="travel-library"]').count(),0)
   await action('rooms')
   await inspect('rooms')
   await action('travel-library')
   assert.equal(await page.evaluate(()=>s.place),'library')
   await page.evaluate(()=>map())
   assert.equal(await page.locator('.pin.current').getAttribute('data-do'),'rooms')
   await page.locator('#modal .close').click()
   await page.evaluate(()=>readBook(3))
   await inspect('book')
   if(width<900){
    const box=await page.locator('article').boundingBox()
    assert(box.x>=16&&box.x+box.width<=width-16)
    assert.equal(await page.locator('#content').evaluate(e=>getComputedStyle(e).display),'block')
   }
   for(const cmd of ['write','draft-free','journal','bag','voices','music','snapshots']){
    await page.evaluate(action=>command(action),cmd)
    await inspect(cmd)
   }
   await page.evaluate(()=>command('voices'))
   await action('say-cup')
   await page.waitForFunction(()=>currentVoice?.id==='cup'&&currentVoice.clip.currentTime>0)
   await inspect('Sarah')
   await page.evaluate(()=>{scene('glen');moment.wait=0;waitForMoment(.1,false)})
   const sight=page.locator('#sighting')
   if(width<900)await sight.tap()
   else await sight.click()
   await page.waitForFunction(()=>currentVoice?.id==='moment_glen'&&currentVoice.clip.currentTime>0)
   await page.locator('[data-do="moments"]').click()
   await inspect('memories')
   await page.locator('[data-do="memory-glen"]').click()
   await inspect('moment')
   assert(await page.evaluate(()=>s.moments.includes('glen')))
   await page.evaluate(()=>{scene('glen');discover('deer')})
   const take=page.getByRole('button',{name:/Geweihspitze.*In den Rucksack legen/i})
   await take.waitFor()
   await inspect('unpacked find')
   await page.getByRole('button',{name:'Liegen lassen'}).click()
   await page.evaluate(()=>inventory())
   assert.equal(await page.locator('[data-do="item-deer"]').count(),0)
   await page.evaluate(()=>{closePanel();interact('deer')})
   if(width<900)await take.tap()
   else await take.click()
   await page.waitForSelector('.pickup.acquired')
   assert.equal(await page.locator('.pickup .takeLabel').innerText(),'In den Rucksack gelegt')
   assert.deepEqual(await page.evaluate(()=>s.packed),['deer'])
   await inspect('pickup')
   await page.evaluate(()=>{closePanel();discover('deer')})
   assert.equal(await page.locator('.pickup.acquired').count(),0)
   await page.evaluate(()=>{inventory()})
   await page.waitForSelector('.pocket.fresh')
   await page.evaluate(()=>{scene('glen');win('dawn');scene('shore');interact('bridge')})
   await inspect('missing key')
   await action('fetch-dawn')
   await page.waitForSelector('[data-do="take-dawn"]')
   await action('take-dawn')
   await action('retrace')
   await page.waitForSelector('[data-do="fit-dawn"]')
   await action('fit-deer')
   await inspect('wrong fit')
   await action('fit-dawn')
   await inspect('key placed')
   await action('unlock-bridge')
   assert.equal(await page.evaluate(()=>opened),'bridge')
   await page.evaluate(()=>{menu();command('replay')})
   await page.keyboard.press('Escape')
   assert(await page.locator('#opening').isHidden())
   if(width===1366||width===360){
    assert(await page.evaluate(()=>{
     if(!nature?.local.panner)return false
     s.done=['bridge','boat','spiral','door']
     for(const id of Object.keys(places)){
      scene(id)
      valley.front={age:60.96,start:40,end:110,storm:true}
      for(const minute of [720,1290,15]){
       s.min=minute;time();advanceValley(.04,false)
       nature.next=0;mixNature()
       moment.age=1;air(valley.t)
      }
      natureNote('thunder',40,70)
     }
     return true
    }))
   }
   await page.evaluate(()=>{s.done=['bridge','boat','spiral','door'];s.visited=Object.keys(places);map()})
   assert.equal(await page.locator('.pin').count(),7)
   await inspect('full map')
   await page.evaluate(()=>{scene('house');s.quietSeconds=500;revealPoints();valley.t+=7;quietFrame()})
   await page.waitForSelector('#spots.quiet')
   await page.locator('#top .reveal').click()
   assert.equal(await page.locator('#spots.quiet').count(),0)
   await page.locator('#top .menu').click()
   if(width<900){
    await inspect('pause with travel')
    assert(!/\b1 Funde/.test(await page.locator('.milestones').innerText()))
    await page.locator('.menuScroll').evaluate(el=>el.scrollTop=el.scrollHeight)
    await page.waitForTimeout(100)
    assert(await page.locator('.resetLink').evaluate(el=>{
     const r=el.getBoundingClientRect()
     return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===el
    }))
    await page.locator('.menuScroll').evaluate(el=>el.scrollTop=0)
    assert.equal(await page.locator('.menuScroll [data-do^="travel-"]').count(),2)
    if(process.env.MENU_PREVIEWS){
     await page.waitForTimeout(250)
     await page.screenshot({path:'menu-previews/'+width+'-travel.jpg',quality:88})
    }
   }
   await action('view')
   await inspect('view options')
   await action('photo')
   assert(await page.locator('header').isHidden())
   await page.mouse.click(width/2,height/2)
   assert(await page.locator('header').isVisible())
   await page.locator('[aria-label="Zeit für mich"]').click()
   await page.waitForSelector('.ritualMenu')
   await inspect('daily')
   await action('home-candles')
   await action('home-flowers')
   await action('home-mantel')
   await inspect('mantel')
   await action('display-deer')
   await page.evaluate(()=>{s.quietSeconds=0;nextAttempt=0;s.thoughts=[]})
   await action('home-tea')
   await page.waitForFunction(()=>s.thoughts.includes('tea'))
   await inspect('tea')
   await action('home-book')
   await inspect('fireside book')
   await action('read-3')
   await inspect('read again')
   await page.evaluate(()=>scene('glen'))
   await page.evaluate(()=>poses.reach.decode())
   await page.evaluate(()=>approach(spots.glen.findIndex(sp=>sp[4]==='change')))
   await page.waitForSelector('.foundArt')
   await inspect('return')
   await action('changes')
   await inspect('changes')
   await page.evaluate(()=>journal())
   await inspect('journal')
   await action('thoughts')
   await inspect('thoughts')
   // Compare the visible sprite baselines to the painted surfaces, not
   // the outer boxes. The backgrounds and sprite sheets scale differently.
   const floating=await page.evaluate(async()=>{
    const issues=[]
    function contact(selector,transparent,level){
     const r=document.querySelector('#decor '+selector).getBoundingClientRect()
     const frame=world.getBoundingClientRect()
     const delta=r.bottom-r.height*transparent-frame.top-frame.height*level/100
     if(!r.width||!r.height||Math.abs(delta)>1)issues.push([selector,delta])
     return r
    }
    scene('house')
    s.home.flowers=true;s.home.candles=true
    s.visible.fill(1);s.mirrored.fill(true);s.sizes.fill(140)
    furnish()
    await Promise.all([...document.querySelectorAll('#decor img')].map(img=>img.decode()))
    const cup=contact('.newObject .stillLife',.15,50.65)
    const vase=contact('.vase .stillLife',.05,50.65)
    const frame=world.getBoundingClientRect()
    if(cup.left<frame.left+frame.width*.414||cup.right>vase.left+.063*vase.width)issues.push('cup clearance')
    const gaps=[.018,.04,.04,.05,null,.094,.049,.031,.043,.034,.017,.106,.057,.029]
    gaps.forEach((gap,i)=>{
     if(gap)contact('[data-item="'+i+'"] > *',gap,s.objects[i][1])
    })
    scene('library')
    const book=contact('.newObject .stillLife',.11,52.95)
    if(book.width<1.6*book.height||Math.abs((book.left+book.right)/2-world.getBoundingClientRect().left-.435*frame.width)>1)issues.push('book projection')
    return issues
   })
   assert.deepEqual(floating,[],width+'px scenery contact '+JSON.stringify(floating))
   if(width===1366){
    // Render the actual foley graph, measuring energy independently of the score.
    const levels=await page.evaluate(async()=>{
     const live=audio,bus=master,voice=currentVoice
     const samples=[]
     try{
      for(const [speaking,volume] of [[false,.8],[true,.8],[false,0]]){
       const offline=new OfflineAudioContext(2,44100,44100)
       audio=offline;master=offline.createGain();master.gain.value=.45;master.connect(offline.destination)
       currentVoice=speaking?{id:'dawn'}:null
       study.effects=volume
       foley('pack','dawn')
       audio=live;master=bus;currentVoice=voice
       const data=(await offline.startRendering()).getChannelData(0)
       samples.push(Math.sqrt(data.reduce((sum,v)=>sum+v*v,0)/data.length))
      }
     }finally{audio=live;master=bus;currentVoice=voice;study.effects=.8}
     return samples
    })
    console.log('Pickup levels',levels)
    assert(levels[0]>levels[1]&&levels[1]>.0001&&levels[2]===0)
   }
   if(width===412||width===1366){
    await page.evaluate(()=>{
     s.min=1120
     scene('shore')
     approach(spots.shore.findIndex(sp=>sp[4]==='fox'))
    })
    await page.waitForSelector('[data-do="take-fox"]')
    await page.evaluate(()=>closePanel())
    assert(await page.evaluate(()=>x>12&&x<21&&gait.heading===14&&lastDraw==='idle:0:true'))
    if(process.env.MENU_PREVIEWS)await page.screenshot({path:'menu-previews/'+width+'-fox.jpg',quality:92})
   }
   console.log(width,height,'checked')
   await page.close()
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
