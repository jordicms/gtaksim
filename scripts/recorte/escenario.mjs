// Abre Chrome sin ventana con la ciudad montada entera (escena.js) y le va pidiendo baldosas.
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {png} from './png.mjs'

const raiz=new URL('../../',import.meta.url)
const numeros=(t,Tipo)=>{if(!t)return null;const b=Buffer.from(t,'base64');return new Tipo(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))}
const malla=q=>({...q,pos:numeros(q.pos,Float32Array),nor:numeros(q.nor,Float32Array),col:numeros(q.col,Float32Array),uv:numeros(q.uv,Float32Array),ind:numeros(q.ind,Uint32Array)})
export async function escenario(){
 const {outputFiles:[programa]}=await build({entryPoints:[fileURLToPath(new URL('escena.js',import.meta.url))],bundle:true,write:false,format:'iife',target:'es2022'})
 const executablePath=process.env.BRISA_CHROME
 const navegador=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,timeout:60000,args:['--js-flags=--max-old-space-size=8000']})
 try{
   const pagina=await navegador.newPage(),errores=[]
   pagina.on('pageerror',e=>errores.push(e))
   pagina.setDefaultTimeout(300000)
   await pagina.addScriptTag({content:programa.text})
   if(errores.length)throw errores[0]
   const plano=await readFile(new URL('data/benicassim.json',raiz),'utf8')
   const modelos=await Promise.all(['Litoral','Paseo'].map(async n=>(await readFile(new URL('assets/'+n+'.glb',raiz))).toString('base64')))
   await pagina.evaluate(d=>window.monta(d),{plano,modelos})
   return {
     async baldosa(i,j){const {grupos,copias}=await pagina.evaluate(([i,j])=>window.baldosa(i,j),[i,j]);return {grupos:grupos.map(malla),copias}},
     modelo:async id=>malla(await pagina.evaluate(id=>window.modelo(id),id)),
     async lamina(id){const l=await pagina.evaluate(id=>window.pintaLamina(id),id);const bytes=Buffer.from(l.bytes,'base64');return {...l,bytes:l.calada?png(l.ancho,l.alto,bytes):bytes}},
     andable:(i,j)=>pagina.evaluate(([i,j])=>window.andable(i,j),[i,j]),
     resumen:()=>pagina.evaluate(()=>window.resumen()),
     cierra:()=>navegador.close()
   }
 }catch(e){await navegador.close();throw e}
}
