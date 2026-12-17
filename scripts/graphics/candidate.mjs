import {build} from 'esbuild'
import {readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gzipSync} from 'node:zlib'
import {cityCatalog} from '../../src/graphics/assets/city.js'

// Resolve only the entry point's view. The adapter imports the original
// renderer and delegates all simulation and game controls to that build.
export const candidatePlugin={name:'brisa-candidata',setup(b){
 b.onResolve({filter:/^\.\/render\.js$/},args=>{
   if(args.importer===resolve('src/main.js'))return {path:resolve('src/graphics/candidate.js')}
 })
}}
function change(text,from,to){
 if(text.split(from).length!==2)throw Error('La compilación de Brisa ha cambiado. Revisa '+from.slice(0,40))
 return text.replace(from,()=>to)
}
async function candidate(){
 const options={entryPoints:['src/main.js'],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'}
 const script=async plugins=>(await build({...options,plugins})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
 const game=await script([]),variant=await script([candidatePlugin])
 if(game===variant)throw Error('No se ha instalado la propuesta')
 const pack={}
 for(const eco of [false,true]){
   const bench=cityCatalog('selection',eco).get('street.bench')
   const {url}=bench.lod[0]
   const glb=await readFile('assets/graphics/collection/'+url.split('/').at(-1))
   if(glb.byteLength!==bench.budget.downloadBytes)throw Error('Revisa el presupuesto del banco')
   pack[url]=gzipSync(glb,{level:9}).toString('base64')
 }
 const code='window.graphicsPack='+JSON.stringify(pack)+';'+variant
 const license=await readFile('assets/graphics/MESHOPT-LICENSE.txt','utf8')
 for(const [from,to] of [['Brisa.html','Brisa-Candidata.html'],['web/index.html','web/Brisa-Candidata.html']]){
   const before=await readFile(from,'utf8')
   let html=change(before,game,code)
   html=change(html,'<title>Brisa · Benicàssim</title>','<title>Brisa · Benicàssim · Candidata gráfica</title>')
   html=change(html,'<div id="clarity" hidden>',`<div class="row" hidden style="align-items:center;margin-top:8px">
      <button id="reviewGraphics" style="min-height:44px;flex:auto" aria-pressed="true" aria-keyshortcuts="Y">Gráficos · Propuesta</button>
      <small style="flex:1 1 124px;text-align:center;color:#b9dcd9;font-size:13px">Pulsa Y para comparar</small>
    </div>
    <div id="clarity" hidden>`)
   html=change(html,'<main id="hud">','<main id="hud"><output id="reviewNotice" hidden role="status" style="position:absolute;top:24%;left:50%;transform:translateX(-50%);background:#072e37ed;color:#fff4d5;padding:9px 16px;border-radius:12px;white-space:nowrap;pointer-events:none;z-index:4"></output>')
   html+='\n<!--\n'+license+'\n-->\n'
   await writeFile(to,html)
   console.log(to,Buffer.byteLength(html),'bytes · incremento',Buffer.byteLength(html)-Buffer.byteLength(before))
 }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await candidate()
