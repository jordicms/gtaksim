import {createHash} from 'node:crypto'
import {cityCatalog} from '../src/graphics/assets/city.js'
import {loading} from './loading.mjs'
import {generateKTX} from './ktx.mjs'
import {imagenes} from './imagenes.mjs'
import {bake} from './zones.mjs'
import {cocer} from './montadas.mjs'
import {trazadoAparte} from './trazado.mjs'
import {carasAparte} from './caras.mjs'
import {arrivalPack} from './llegada.mjs'
import {build} from 'esbuild'
import {sinListas,listas} from './listas.mjs'
import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {execFileSync} from 'node:child_process'
const read=p=>readFile(p,'utf8')
// La versión es el último cambio guardado: sale en la portada, en Ajustes y en los avisos.
const version={id:'local',fecha:''}
try{const [id,fecha]=execFileSync('git',['log','-1','--format=%H %cI'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim().split(' ');Object.assign(version,{id:id.slice(0,8),fecha})}catch{}
// Las listas de lo visible no van en el programa: `sinListas` vacía el import de
// cada vista.js y abajo salen todas juntas, en su propio archivo.
const result=await build({plugins:[sinListas],entryPoints:['src/main.js'],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'})
const diagnostic=await build({entryPoints:['src/mobileTools.js'],bundle:true,minify:true,write:false,target:'es2022',globalName:'brisaTools'})
const optional=`if(document.body.hasAttribute('data-diagnostic')||['diagnostico','ensayo'].some(k=>new URLSearchParams(location.search).has(k))){${diagnostic.outputFiles[0].text}}`
const physics=await build({entryPoints:['src/rapier.js'],bundle:true,minify:true,write:false,format:'esm',target:'es2022',
 banner:{js:'/*! Rapier · @dimforge/rapier3d-compat · Apache-2.0\n'+await read('node_modules/@dimforge/rapier3d-compat/LICENSE')+'\n*/'}})
const rapier=gzipSync(physics.outputFiles[0].contents,{level:9})
const data=gzipSync(await read('data/benicassim.json'),{level:9}).toString('base64')
const model=gzipSync(await readFile('assets/Levante-GT.glb'),{level:9}).toString('base64')
const coast=gzipSync(await readFile('assets/Litoral.glb'),{level:9}).toString('base64')
const paseo=gzipSync(await readFile('assets/Paseo.glb'),{level:9}).toString('base64')
// Resolve the approved city assets at build time. Never bundle the exhibition catalogue.
const assets=cityCatalog('selection').list.filter(asset=>asset.bindings)
const ecoBench=cityCatalog('selection',true).get('street.bench')
const models={}
for(const bench of [assets.find(asset=>asset.id==='street.bench'),ecoBench]){
 const {url}=bench.lod[0]
 if(!/^graphics\/v2-banco-paseo-(real|low)\.glb$/.test(url))throw Error('Banco no previsto para el juego')
 const glb=await readFile('assets/graphics/collection/'+url.slice('graphics/'.length))
 if(glb.byteLength!==bench.budget.downloadBytes)throw Error('Revisa el presupuesto del banco')
 models[url]=gzipSync(glb,{level:9}).toString('base64')
}
const graphics=JSON.stringify({assets,ecoBench,models}).replaceAll('<','\\u003c')
const script=result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const arrival=await arrivalPack(JSON.parse(await read('data/benicassim.json')))
const splash=await loading(arrival)
await writeFile('web/llegada.gz',arrival)
const css=await read('src/style.css')+'\n'+splash.css
const worker=await build({plugins:[sinListas],entryPoints:['src/worker.js'],bundle:true,minify:true,write:false,target:'es2022'})
const code=gzipSync(worker.outputFiles[0].contents).toString('base64')
const manifest=await bake(JSON.parse(await read('data/benicassim.json')))
const montadas=await cocer(JSON.parse(await read('data/benicassim.json')))
Object.assign(manifest,montadas)
const [surfaces,roofs,fields]=await Promise.all(['relieve','cubiertas','huerta'].map(name=>readFile('assets/'+name+'.webp')))
for(const name of imagenes)await copyFile('assets/'+name,'web/'+name)
// Coches y gente del acabado, y las listas de lo visible: dentro del archivo suelto y aparte en la web.
const sueltos={}
await mkdir('web/zones',{recursive:true})
for(const name of ['coches','lamina-coches','gente','listas']){
 const bytes=name==='listas'?await listas():await readFile('assets/acabado/'+name+'.gz'),hash=createHash('sha256').update(bytes).digest('hex')
 await writeFile('web/zones/'+hash+'.gz',bytes)
 manifest[name]=hash
 sueltos[name]=bytes.toString('base64')
}
// El mapa, los modelos y el trabajador: dentro del archivo suelto y aparte en la
// web. Llevan su huella en el nombre, así que al publicar otra versión solo se
// baja lo que ha cambiado, y no se quedan en el texto de la página.
const [calles,caras]=await Promise.all([trazadoAparte(),carasAparte()])
const piezas={pack:data,trazado:gzipSync(calles,{level:9}).toString('base64'),caras:gzipSync(caras,{level:9}).toString('base64'),levante:model,paseo,litoral:coast,workerCode:code}
for(const [name,text] of Object.entries(piezas)){
 const bytes=Buffer.from(text,'base64'),hash=createHash('sha256').update(bytes).digest('hex')
 await writeFile('web/zones/'+hash+'.gz',bytes)
 manifest[name]=hash
}
const dentro=Object.entries(piezas).map(([name,text])=>`window.${name}="${text}";`).join('')
// Se piden en cuanto la portada está en pantalla, mientras llega el resto.
const antes=`<script>{const e=document.getElementById('brisaCover'),vista=new Promise(r=>{if(e.complete)r();e.addEventListener('load',r);e.addEventListener('error',r);setTimeout(r,2500)});window.adelanto={};for(const [k,h] of ${JSON.stringify(Object.keys(piezas).map(k=>[k,manifest[k]]))}){
 const control=new AbortController(),respuesta=vista.then(()=>fetch('./zones/'+h+'.gz',{priority:'low',signal:control.signal}))
 adelanto[k]={control,respuesta};respuesta.catch(()=>{})
}}</script>`
const ktx=generateKTX()
await writeFile('web/detalle.ktx2',ktx)
await writeFile('web/rapier.gz',rapier)
const inicio='<script>'+(await build({entryPoints:['src/inicio.js'],bundle:true,minify:true,write:false,target:'es2022',define:{BRISA_VERSION:JSON.stringify(version)}})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'</script>'
const template=(await read('src/page.html')).replace('/*STYLE*/',()=>css)
const license='\n<!--\n'+await read('THREE-LICENSE.txt')+'\n'+await read('assets/graphics/MESHOPT-LICENSE.txt')+'\n-->'
// Only the hosted page can be installed and kept on the device.
const app=['sw.js','manifest.webmanifest','icono-192.png','icono-512.png','icono-180.png']
for(const name of app)await copyFile((name.endsWith('.png')?'assets/':'src/')+name,'web/'+name)
await writeFile('web/sw.js',(await read('src/sw.js')).replace('BRISA_VERSION',version.id))
await writeFile('web/version.json',JSON.stringify(version))
const install='<link rel="manifest" href="./manifest.webmanifest"><meta name="theme-color" content="#0c1a23"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Brisa"><link rel="apple-touch-icon" href="./icono-180.png"><link rel="icon" type="image/png" href="./icono-192.png">'
const page=(screen,extra,head='')=>template.replace('<!--APP-->',()=>head).replace('<!--LOADING-->',()=>screen).replace('<!--INICIO-->',()=>inicio).replace('/*JS*/',()=>`window.physicsRevision="${createHash('sha256').update(rapier).digest('hex').slice(0,12)}";${extra}window.graphicsPack=${graphics};${optional};${script}`)+license
await writeFile('Brisa.html',page(splash.offline,dentro+'window.roofPack="data:image/webp;base64,'+roofs.toString('base64')+'";window.fieldPack="data:image/webp;base64,'+fields.toString('base64')+'";window.reliefPack="data:image/webp;base64,'+surfaces.toString('base64')+'";window.rapierPack="'+rapier.toString('base64')+'";window.modelosPack='+JSON.stringify(sueltos)+';window.ktx="'+gzipSync(ktx).toString('base64')+'";'))
await writeFile('Brisa-Diagnostico.html',(await read('Brisa.html')).replace('<body>','<body data-diagnostic>'))
await writeFile('web/index.html',page(splash.online+antes,'window.zones='+JSON.stringify(manifest)+';',install))
// Lo que necesita otro juego para abrir la ciudad con src/ciudad.js. No se publica con Brisa.
await writeFile('web/ciudad.json',JSON.stringify({version,zones:manifest,graphicsPack:{assets,ecoBench,models}}))
console.log(Object.keys(manifest).length-Object.keys(sueltos).length-Object.keys(piezas).length-Object.keys(montadas).length+' sectores con detalles · '+ktx.length+' bytes KTX2')
const studio=await build({entryPoints:['src/estudio.js'],bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline'})
const viewer=(await read('src/estudio.html')).replace('/*LOADING_CSS*/',()=>splash.css)
 .replace('<!--LOADING-->',()=>splash.collection.replace('<!--INICIO-->\n','')).replace('/*ESTUDIO*/',()=>`window.litoral="${coast}";${studio.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')}`)
await writeFile('Litoral.html',viewer+'\n<!--\n'+await read('THREE-LICENSE.txt')+'\n-->')
const other=viewer.replace('window.litoral="'+coast+'"','window.paseo="'+paseo+'"').replaceAll('Litoral','Paseo').replace('Colección litoral','Colección paseo')
await writeFile('Paseo.html',other+'\n<!--\n'+await read('THREE-LICENSE.txt')+'\n-->')
