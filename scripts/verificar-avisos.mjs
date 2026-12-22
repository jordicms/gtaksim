// Offline by default. A deliberate --enviar-prueba sends one synthetic event.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {Script} from 'node:vm'
import {endpoint,transport} from '../src/mobileAlerts.js'
const root=process.argv[2]||'dist/avisos/prueba-102023a'
const html=await readFile(join(root,'index.html'),'utf8')
const sw=await readFile(join(root,'sw.js'),'utf8')
const dsn=html.match(/<body data-diagnostic data-sentry="([^"]+)">/)?.[1]
assert(endpoint(dsn),'Falta un DSN público válido')
assert(html.includes('Activar avisos')&&html.includes('Enviar prueba'))
for(const key of ['diagnostico-1','paseo-1','sectors-v1','zones-v1'])assert(html.includes('brisa-prueba-102023a-'+key))
for(const key of ['app-v1','zones-v1'])assert(sw.includes('brisa-prueba-102023a-'+key))
for(const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(script[1])
console.log('Página de diagnóstico y cachés verificadas')
if(process.argv.includes('--enviar-prueba')){
 let accepted
 const client=transport(null,dsn,async(url,options)=>{
   const response=await fetch(url,options)
   assert.equal(response.status,200)
   const {id}=await response.json()
   assert.equal(id,JSON.parse(options.body.split('\n')[0]).event_id)
   accepted=id
   return response
 })
 assert.equal(await client.send('test',{events:[],samples:[],start:Date.now()}),'ok')
 assert.ok(accepted)
 console.log('Sentry aceptó la prueba',accepted)
}
