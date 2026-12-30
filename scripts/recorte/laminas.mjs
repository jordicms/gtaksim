// Pinta las láminas en el Chrome del equipo, sin ventana. Se abre una vez y se cierra al acabar.
import {fileURLToPath} from 'node:url'
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {png} from './png.mjs'

export async function pintor(){
 const {outputFiles:[programa]}=await build({entryPoints:[fileURLToPath(new URL('pinta.js',import.meta.url))],bundle:true,write:false,format:'iife',target:'es2022'})
 const executablePath=process.env.BRISA_CHROME
 const navegador=await chromium.launch({channel:executablePath?undefined:'chrome',executablePath,headless:true,timeout:60000})
 try{
   const pagina=await navegador.newPage()
   await pagina.addScriptTag({content:programa.text})
   return {
     async pinta(tipo,datos,calidad=.87){
       const {ancho,alto,webp}=await pagina.evaluate(([t,d,q])=>window.lamina(t,d,q),[tipo,datos,calidad])
       return {ancho,alto,bytes:Buffer.from(webp,'base64')}
     },
     async paraGlb(tipo,datos,opciones){return (await pagina.evaluate(([t,d,o])=>window.laminaGlb(t,d,o),[tipo,datos,opciones])).map(l=>{const b=Buffer.from(l.bytes,'base64');return {...l,bytes:l.calada?png(l.ancho,l.alto,b):b}})},
     cierra:()=>navegador.close()
   }
 }catch(e){await navegador.close();throw e}
}
