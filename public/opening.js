let openingActive=false,openingRun=0,openingSound=false,filmPlaying=false
let openingTimer,openingClock=0,lastPaint=-1,openingBus
function openingLabel(){
 $('#filmSound').innerHTML=icon(openingSound?'sound':'mute')+(openingSound?'Ton aus':'Ton ein')
}
function openingAudio(){
 const movie=$('#openingVideo')
 movie.muted=!openingSound
 if(movie.hidden&&!filmPlaying&&openingSound&&window.AudioContext&&!openingBus){
  // A quiet instrumental phrase, isolated so skipping cuts the whole cue.
  const context=new AudioContext()
  openingBus=context
  const out=context.createGain()
  out.gain.value=.18;out.connect(context.destination)
  const note=(pitch,at,life,gain,attack)=>{
   const start=context.currentTime+at
   for(const [partial,level] of [[1,1],[2,.19],[3,.055]]){
    const o=context.createOscillator(),v=context.createGain()
    o.frequency.value=440*2**((pitch-69)/12)*partial
    v.gain.setValueAtTime(.0001,start)
    v.gain.linearRampToValueAtTime(gain*level,start+attack)
    v.gain.exponentialRampToValueAtTime(.0001,start+life)
    o.connect(v).connect(out);o.start(start);o.stop(start+life)
   }
  }
  for(const [i,n] of [43,38,40,36].entries()){
   note(n,i*3.4,6,.24,.8);note(n+7,i*3.4+.12,5,.13,.45)
  }
  for(const [i,n] of [62,67,71,69,67,62,64,67,71,74,71,69,67].entries())note(n,i*.88+.16,3.8,.22,.036)
 }else if((filmPlaying||!openingSound)&&openingBus){
  openingBus.close();openingBus=null
 }
 openingLabel()
}
function finishOpening(event){
 if(!openingActive)return
 openingActive=false;openingRun++
 clearTimeout(openingTimer)
 const v=$('#openingVideo')
 v.onended=v.onplaying=v.onerror=v.onwaiting=null
 v.pause();v.hidden=true
 const unlock=openingSound||event?.type==='click'||event?.type==='keydown'
 openingSound=false;filmPlaying=false;openingAudio()
 $('#opening').hidden=true
 $('#game').inert=false
 if(unlock)startSound()
 if(master)master.gain.value=s.sound&&!document.hidden?.45:0
 musicMix(0);previous=performance.now()
 if(s.arrivalPending)showArrival(unlock)
 else if(loadNotice){toast(loadNotice);loadNotice=''}
 else if(innerWidth/innerHeight<1.2)toast('Zum Umsehen seitlich wischen')
 if(savingProblem)notifySave(savingProblem+' nicht gespeichert · Browserspeicher prüfen',true)
}
function showOpening(replay=false){
 if(openingActive)return
 if(modal.open)closePanel()
 releaseInput();target=null;stopMotion()
 const stage=$('#opening'),v=$('#openingVideo'),skip=$('#skipFilm')
 const run=++openingRun
 openingActive=true;filmPlaying=false;openingSound=replay&&s.sound
 $('#game').inert=true;stage.hidden=false
 if(master)master.gain.value=0
 musicMix(0)
 skip.onclick=finishOpening
 $('#filmSound').onclick=()=>{
  openingSound=!openingSound
  if(openingSound)startSound(true)
  openingAudio()
 }
 skip.focus({preventScroll:true})
 openingLabel()
 openingClock=performance.now();lastPaint=-1
 stage.classList.remove('screening','fallback')
 $('#filmName').style.opacity=0
 $('#filmTime').style.transform='scaleX(0)'
 $('#opGlen').style.opacity=0
 if(typeof v.play!=='function'){
  if(openingSound)openingAudio()
  return
 }
 const fallback=()=>{
  if(run!==openingRun)return
  clearTimeout(openingTimer)
  v.onended=v.onplaying=v.onerror=v.onwaiting=null
  filmPlaying=false;v.pause();v.hidden=true
  stage.classList.remove('screening');stage.classList.add('fallback')
  openingClock=performance.now();openingAudio()
 }
 const stalled=()=>{
  clearTimeout(openingTimer)
  openingTimer=setTimeout(()=>filmPlaying?finishOpening():fallback(),filmPlaying?4500:8500)
 }
 v.onplaying=()=>{
  if(run!==openingRun)return
  if(!filmPlaying)openingClock=performance.now()
  clearTimeout(openingTimer);filmPlaying=true;v.hidden=false
  stage.classList.add('screening');openingAudio()
 }
 v.onended=finishOpening;v.onerror=fallback;v.onwaiting=stalled
 v.muted=!openingSound;v.hidden=false
 if(v.error)v.load()
 else if(v.currentTime>0)v.currentTime=0
 stalled()
 v.play().catch(()=>{
  if(run!==openingRun||!v.onerror)return
  openingSound=false;v.muted=true;openingLabel();v.play().catch(fallback)
 })
}
function openingFrame(ms){
 const movie=$('#openingVideo')
 if(!filmPlaying&&!movie.hidden&&typeof movie.play==='function')return
 const seconds=Math.max(0,(ms-openingClock)/1000)
 const t=filmPlaying?movie.currentTime:seconds
 if(t>=15||seconds>=19)return finishOpening()
 if(ms-lastPaint<33)return
 lastPaint=ms
 $('#filmTime').style.transform='scaleX('+t/15+')'
 const ease=n=>{const p=clamp(n,0,1);return p*p*(3-2*p)}
 $('#filmName').style.opacity=ease((t-9.2)/1.65)*(1-ease((t-13.7)/1.15))
 if(filmPlaying)return
 const blend=ease((t-5.3)/2)
 $('#opGlen').style.opacity=blend
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 drawOverture($('#opShore canvas'),t,false)
 if(blend)drawOverture($('#opGlen canvas'),t,true)
}
function drawOverture(canvas,t,glen){
 const g=canvas.getContext('2d')
 if(!g)return
 g.clearRect(0,0,1280,720)
 const sun=glen?848:764,water=glen?320:349
 // Fine horizontal reflections. Distant crests are shorter and closer together.
 for(let i=0;i<175;i++){
  const [a,b,c]=weatherPoints[i],depth=phase(b+t*.055)
  const X=sun+(a-.5)*245+5*sin(2*t+i)
  g.fillStyle='#ffedbd'
  g.globalAlpha=(.4+.36*sin(i+t*(2+c)))*sin(depth*PI)*Math.exp(-Math.abs(X-sun)/71)
  g.fillRect(X,water+depth*depth*74,2+depth*12*c,.6+depth)
 }
 for(let i=0;i<24;i++){
  const [a,b,c]=weatherPoints[i],p=phase(a+t/(glen?6:42))
  const X=glen?190-97*p*p+12*p*sin(t+p*9)+p*23*(c-.5):210+700*p
  const Y=glen?207-151*p+11*p*sin(i+t):208+55*b-13*sin(t*.4+i)
  const r=glen?7+p*29:128
  const haze=g.createRadialGradient(0,0,0,0,0,r)
  haze.addColorStop(0,'#fff9e8');haze.addColorStop(1,'#fff9e800')
  g.save();g.translate(X,Y);g.scale(1,glen?1.18:.21)
  g.globalAlpha=(glen?.3:.18)*sin(PI*p)
  g.fillStyle=haze;g.fillRect(-r,-r,r*2,r*2);g.restore()
 }
 g.globalAlpha=1
}
