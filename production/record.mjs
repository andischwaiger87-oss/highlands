// Offline game build step. Only the server process has ElevenLabs credentials.
import {readFileSync, writeFileSync, existsSync, statSync, renameSync, mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

const root=fileURLToPath(new URL('../public/',import.meta.url))
const read=file=>readFileSync(resolve(root,file),'utf8')
const [story,interactions]=runInNewContext(['story','threshold','lines'].map(name=>read(name+'.js')).join('\n')+'\n;[storyLines(),interactionLines()]')
const hash=value=>createHash('sha256').update(value).digest('hex').slice(0,20)
const cap=12000
const model='eleven_multilingual_v2'
const voice_settings={stability:0.54,similarity_boost:0.78,style:0.12,use_speaker_boost:true,speed:0.96}
export async function makeVoice({mode,voice,key,dir=resolve(root,'voice'),send=fetch}){
 if(!['plan','audition','sample','story','interactions'].includes(mode))throw Error('Modus plan, audition, sample, story oder interactions wählen.')
 if(mode!=='plan'&&!/^[a-zA-Z0-9]{12,40}$/.test(voice||''))throw Error('Bitte die Voice-ID prüfen.')
 // Standalone audition. Keep the spoken words identical to the existing cup recording.
 const audition={audition:'[softly, with a smile] '+story.cup.replace('Aber ich','[puzzled] Aber ich').replace('Und die','[quietly, in wonder] Und die')}
 const selected={audition,plan:{...story,...interactions},story,interactions,sample:{cup:story.cup}}[mode]
 const requests=Object.entries(selected).map(([id,text])=>{
  const body=JSON.stringify(mode==='audition'?{text,model_id:'eleven_v4',language_code:'de'}:{text,model_id:model,voice_settings})
  return {id,text,body,file:id+'-'+hash(voice+'|'+body)+'.mp3'}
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
 const bank={...old}
 for(const {id,body,file} of requests){
  if(!present(file)){
   console.log('Erzeuge',id)
   const r=await send('https://api.elevenlabs.io/v1/text-to-speech/'+voice+'?output_format=mp3_44100_128',{
    method:'POST',headers:{'xi-api-key':key,'Content-Type':'application/json',Accept:'audio/mpeg'},
    redirect:'error',signal:AbortSignal.timeout(90000),body
   })
   if(!r.ok){
    const status=await r.json().then(obj=>obj?.detail?.status).catch(()=>null)
    throw Error('ElevenLabs HTTP '+r.status+(/^[a-z_]{3,48}$/.test(status||'')?' ('+status+')':'')+' bei '+id)
   }
   const data=Buffer.from(await r.arrayBuffer())
   if(data.length<=1500||!(data.toString('ascii',0,3)==='ID3'||(data[0]===255&&(data[1]&224)===224)))throw Error('Keine gültige MP3 bei '+id)
   writeFileSync(resolve(dir,file+'.part'),data)
   renameSync(resolve(dir,file+'.part'),resolve(dir,file))
  }
  if(mode==='audition'){console.log('Hörprobe',file);return}
  bank[id]=file
 }
 writeFileSync(bankFile,'const voiceBank = '+JSON.stringify(bank,null,1)+'\n')
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const opts=process.argv[2]==='request'?JSON.parse(readFileSync(new URL('./request.json',import.meta.url))):{mode:process.argv[2]||'plan',voice:process.env.MAEVE_VOICE_ID}
 await makeVoice({mode:opts.mode,voice:opts.voice,key:process.env.ELEVENLABS_API_KEY})
}
