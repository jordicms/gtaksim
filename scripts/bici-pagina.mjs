// Página de ensayo: el juego tal cual, con la partida y la cámara a la vista
// del guion. No se publica ni cambia Brisa.html.
import {readFile,writeFile,mkdtemp} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {build} from 'esbuild'
import {sinListas} from './listas.mjs'
import {chromium} from 'playwright-core'

export async function rehearsal(){
 const options={plugins:[sinListas],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
 const bundle=async entry=>(await build({...options,...entry})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
 const html=await readFile('Brisa.html','utf8'),original=await bundle({entryPoints:['src/main.js']})
 if(!html.includes(original))throw Error('Ejecuta npm run build: Brisa.html no corresponde a estas fuentes')
 const hook=await readFile('src/main.js','utf8')+`
 import {ahead} from './pursuit.js'
 Object.defineProperty(window,'ensayo',{get:()=>({s,view,get cam(){return cam},set cam(v){cam=v},
   set orbit(v){orbit=v},set lift(v){lift=v},ready,jump:id=>{jump(s,trips.find(t=>t.id===id));resetCamera()},
   quality(v){high=v;setPolicy('manual')}})})
 `
 const script=await bundle({stdin:{contents:hook,resolveDir:'src',loader:'js'}})
 const file=join(await mkdtemp(join(tmpdir(),'brisa-bici-')),'ensayo.html')
 await writeFile(file,html.replace(original,()=>script))
 return file
}
export const browse=()=>chromium.launch({executablePath:process.env.BRISA_CHROME,channel:process.env.BRISA_CHROME?undefined:'chrome',
 headless:true,args:['--enable-gpu','--use-angle=metal']})
