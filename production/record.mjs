// Offline game build step. Only the server process has ElevenLabs credentials.
import {readFileSync, writeFileSync, existsSync, statSync, renameSync, mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

const root=fileURLToPath(new URL('../public/',import.meta.url))
const read=file=>readFileSync(resolve(root,file),'utf8')
const [story,interactions]=runInNewContext(['story','threshold','wildlife','lines'].map(name=>read(name+'.js')).join('\n')+'\n;[storyLines(),interactionLines()]')
const hash=value=>createHash('sha256').update(value).digest('hex').slice(0,20)
// Full cast changes are published together. Direct only fixed, authored lines.
function direct(id,line){
 const cues={
  aside_rain:"softly, taking a breath",aside_night:"wistful",aside_home:"warmly, relieved",
  aside_lake:"dreamily",aside_deer:"in a playful whisper",aside_sky:"hushed, curious",
  aside_puzzle:"surprised, smiling",aside_tea:"amused, with a tiny laugh",aside_book:"with a guilty smile",
  aside_wood:"softly, listening",aside_cave:"in hushed wonder",aside_island:"quietly, moved",
  arrival:'softly, in quiet wonder',intro:'warmly, confiding',fire:'relaxed, softly',frameThought:'with a knowing smile',
  gate:'in hushed anticipation',lostPage:'quietly, startled',leaflet:'softly, remembering',
  reunion:'with a playful smile',unicorn:'in quiet wonder',alien:'delighted, curious',
  portrait:'softly, moved',heart:'in awe',fox:'amused',owl:'hushed, listening',
  deer:'very softly',scope:'intrigued',tower:'in wonder',door:'with anticipation',
  consider_stay:'fondly, with relief',consider_beyond:'quietly, with resolve',
  ending_stay:'peacefully',ending_beyond:'breathless with wonder',ending_beyond_pip:'breathless with wonder'
 }
 const group={home:'with a wistful smile',last:'softly, moved',task:'thoughtful, clear',
  hint:'gently, encouraging',extra:'patiently',locked:'puzzled',moment:'softly, in wonder'}
 const cue=cues[id]||group[id.split('_')[0]]||'quietly curious'
 if(id==='intro')line=line.replace('Gestern Abend','[thoughtful] Gestern Abend').replace('Zwischen den Wellen','[hushed] Zwischen den Wellen')
 if(id==='gate')line=line.replace('Hier bin ich','[quietly] Hier bin ich')
 if(id==='reunion')line=line.replace('Pip lacht','[amused] Pip lacht')
 return '['+cue+'] '+line
}
const model='eleven_multilingual_v2'
const voice_settings={stability:0.54,similarity_boost:0.78,style:0.12,use_speaker_boost:true,speed:0.96}
export async function makeVoice({mode,voice,key,dir=resolve(root,'voice'),send=fetch}){
 const all=mode==='full'
 const cap=all?22500:12000
 if(!['plan','full','audition','sample','story','interactions'].includes(mode))throw Error('Modus plan, full, audition, sample, story oder interactions wählen.')
 if(mode!=='plan'&&!/^[a-zA-Z0-9]{12,40}$/.test(voice||''))throw Error('Bitte die Voice-ID prüfen.')
 // Standalone audition. Keep the spoken words identical to the existing cup recording.
 const audition={audition:'[softly, with a smile] '+story.cup.replace('Aber ich','[puzzled] Aber ich').replace('Und die','[quietly, in wonder] Und die')}
 const selected={audition,full:{...story,...interactions},plan:{...story,...interactions},story,interactions,sample:{cup:story.cup}}[mode]
 const requests=Object.entries(selected).map(([id,line])=>{
  const sample=all&&id==='cup'
  const text=sample?audition.audition:all?direct(id,line):line
  const body=JSON.stringify(all||mode==='audition'?{text,model_id:'eleven_v4',language_code:'de'}:{text,model_id:model,voice_settings})
  return {id,text,body,file:(sample?'audition':id)+'-'+hash(voice+'|'+body)+'.mp3'}
 })
 const present=file=>existsSync(resolve(dir,file))&&statSync(resolve(dir,file)).size>1500
 const pending=requests.filter(r=>!present(r.file))
 const total=pending.reduce((n,r)=>n+Array.from(r.text).length,0)
 console.log('Aufnahmen',pending.length,'Zeichen',total,'Maximum',cap)
 if(mode==='plan')return
 if(total>cap)throw Error('Zeichenlimit für diesen Lauf überschritten.')
 if(!key)throw Error('ELEVENLABS_API_KEY fehlt in den Actions Secrets.')
 mkdirSync(dir,{recursive:true})
 const bankFile=resolve(dir,'bank.js')
 const old=existsSync(bankFile)?JSON.parse(readFileSync(bankFile,'utf8').replace(/^const voiceBank = /,'')):{}
 const bank=all?{}:{...old}
 async function record({id,body,file}){
  if(!present(file)){
   console.log('Erzeuge',id)
   let r
   for(let attempt=0;attempt<4;attempt++){
    r=await send('https://api.elevenlabs.io/v1/text-to-speech/'+voice+'?output_format=mp3_44100_128',{
    method:'POST',headers:{'xi-api-key':key,'Content-Type':'application/json',Accept:'audio/mpeg'},
    redirect:'error',signal:AbortSignal.timeout(90000),body
   })
    if(!all||r.status!==429||attempt===3)break
    await new Promise(resolve=>setTimeout(resolve,3000*2**attempt))
   }
   if(!r.ok){
    const status=await r.json().then(obj=>obj?.detail?.status).catch(()=>null)
    throw Error('ElevenLabs HTTP '+r.status+(/^[a-z_]{3,48}$/.test(status||'')?' ('+status+')':'')+' bei '+id)
   }
   const data=Buffer.from(await r.arrayBuffer())
   if(data.length<=1500||!(data.toString('ascii',0,3)==='ID3'||(data[0]===255&&(data[1]&224)===224)))throw Error('Keine gültige MP3 bei '+id)
   writeFileSync(resolve(dir,file+'.part'),data)
   renameSync(resolve(dir,file+'.part'),resolve(dir,file))
  }
 }
 // Finish both in-flight requests before a failed run saves its reusable files.
 const width=all?2:1
 for(let i=0;i<pending.length;i+=width){
  const results=await Promise.allSettled(pending.slice(i,i+width).map(record))
  const failed=results.find(r=>r.status==='rejected')
  if(failed)throw failed.reason
 }
 if(mode==='audition'){console.log('Hörprobe',requests[0].file);return}
 for(const {id,file} of requests)bank[id]=file
 writeFileSync(bankFile,'const voiceBank = '+JSON.stringify(bank,null,1)+'\n')
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const opts=process.argv[2]==='request'?JSON.parse(readFileSync(new URL('./request.json',import.meta.url))):{mode:process.argv[2]||'plan',voice:process.env.MAEVE_VOICE_ID}
 await makeVoice({mode:opts.mode,voice:opts.voice,key:process.env.ELEVENLABS_API_KEY})
}
