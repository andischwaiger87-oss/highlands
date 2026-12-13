import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {makeVoice} from './record.mjs'

test('sample, interrupted recording, reuse and input checks',async t=>{
 const dir=mkdtempSync(join(process.cwd(),'maeve-'))
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 const texts=[]
 const options={voice:'testvoice1234567890',mode:'sample',key:'test',dir,send:async(url,params)=>{
  assert.match(url,/^https:\/\/api\.elevenlabs\.io\/v1\/text-to-speech\/testvoice1234567890\?/)
  assert.equal(params.headers['xi-api-key'],'test')
  const {text}=JSON.parse(params.body)
  assert.ok(text.trim())
  texts.push(text)
  return new Response('ID3'+'a'.repeat(1600))
 }}
 await assert.rejects(makeVoice({...options,key:''}),/API_KEY/)
 await assert.rejects(makeVoice({...options,voice:'../bad'}),/Voice-ID/)
 await assert.rejects(makeVoice({...options,send:async()=>new Response('error')}),/MP3/)
 const bank=()=>JSON.parse(readFileSync(join(dir,'bank.js'),'utf8').replace('const voiceBank = ',''))
 await makeVoice(options)
 assert.deepEqual(Object.keys(bank()),['cup'])
 assert.match(texts[0],/blaue Tasse/)
 options.mode='story'
 await assert.rejects(makeVoice({...options,send:async(...a)=>texts.length<3?options.send(...a):new Response('error',{status:429})}),/429/)
 assert.deepEqual(Object.keys(bank()),['cup'])
 await makeVoice(options)
 assert.equal(texts.length,Object.keys(bank()).length)
 assert.ok(bank().last_stay_tea && bank().ending_beyond_pip && bank().leaflet)
 await makeVoice({...options,send:()=>assert.fail('cache')})
 options.mode='interactions'
 await makeVoice(options)
 assert.equal(texts.length,Object.keys(bank()).length)
 assert.ok(bank().locked_boat&&bank().task_dawn&&bank().hint_frame&&bank().extra_heart&&bank().deer)
 await makeVoice({...options,send:()=>assert.fail('cache')})
})

test('standalone German audition keeps active game recordings intact',async t=>{
 const dir=mkdtempSync(join(process.cwd(),'audition-'))
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 const opts={voice:'testvoice1234567890',key:'test',dir}
 let original
 await makeVoice({...opts,mode:'sample',send:async(url,{body})=>{
  original=JSON.parse(body).text
  return new Response('ID3'+'a'.repeat(1600))
 }})
 const bank=()=>readFileSync(join(dir,'bank.js'),'utf8')
 const before=bank()
 await makeVoice({...opts,mode:'audition',send:async(url,{body})=>{
  const data=JSON.parse(body)
  assert.equal(data.language_code,'de')
  assert.equal(data.text.replace(/\[.*?\] /g,''),original)
  return new Response('ID3'+'b'.repeat(1600))
 }})
 assert.equal(bank(),before)
 await makeVoice({...opts,mode:'audition',send:()=>assert.fail('duplicate')})
})

test('full German recording reuses the audition and switches every line together',async t=>{
 const dir=mkdtempSync(join(process.cwd(),'full-'))
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 const opts={voice:'testvoice1234567890',key:'test',dir}
 const bank=()=>JSON.parse(readFileSync(join(dir,'bank.js'),'utf8').replace('const voiceBank = ',''))
 const clip=()=>new Response('ID3'+'a'.repeat(1600))
 await makeVoice({...opts,mode:'sample',send:clip})
 await makeVoice({...opts,mode:'audition',send:clip})
 const old=bank()
 let count=0
 const send=async(url,{body})=>{
  const {model_id,text,language_code}=JSON.parse(body)
  assert.equal(model_id,'eleven_v4')
  assert.equal(language_code,'de')
  assert(!text.includes('kleine blaue Tasse'))
  if(++count===3)return new Response('error',{status:403})
  return clip()
 }
 await assert.rejects(makeVoice({...opts,mode:'full',send}),/403/)
 assert.deepEqual(bank(),old)
 await makeVoice({...opts,mode:'full',send})
 assert.match(bank().cup,/^audition-/)
 assert(bank().moment_library&&bank().intro&&bank().hint_frame&&bank().ending_beyond_pip)
 assert.equal(count,Object.keys(bank()).length)
 await makeVoice({...opts,mode:'full',send:()=>assert.fail('duplicate')})
})
