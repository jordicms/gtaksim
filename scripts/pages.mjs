// Stage only files referenced by this build, excluding obsolete zone hashes.
import {artwork} from './loading.mjs'
import {imagenes} from './imagenes.mjs'
const app=['sw.js','version.json','manifest.webmanifest','icono-192.png','icono-512.png','icono-180.png']
import {createHash} from 'node:crypto'
import {readFile,mkdir,writeFile,copyFile,readdir,unlink} from 'node:fs/promises'
import {join,resolve} from 'node:path'
const out=resolve(process.argv[2]||'dist')
if(out===process.cwd()||out===resolve('web'))throw Error('Usa un directorio de publicación separado')
const html=await readFile('web/index.html','utf8')
const manifest=JSON.parse(html.match(/window\.zones=(\{[^;]+\});/)[1])
const hashes=new Set(Object.values(manifest))
if(!hashes.size)throw Error('No hay sectores para publicar')
const zones=join(out,'zones')
await mkdir(zones,{recursive:true})
for(const hash of hashes){
 if(!/^[a-f0-9]{64}$/.test(hash))throw Error('Nombre de sector incorrecto')
 const bytes=await readFile('web/zones/'+hash+'.gz')
 if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Sector dañado '+hash)
 await writeFile(join(zones,hash+'.gz'),bytes)
}
for(const name of artwork)await copyFile(join('web',name),join(out,name))
for(const name of imagenes)await copyFile('web/'+name,join(out,name))
await copyFile('web/rapier.gz',join(out,'rapier.gz'))
await copyFile('web/llegada.gz',join(out,'llegada.gz'))
await copyFile('web/detalle.ktx2',join(out,'detalle.ktx2'))
for(const name of app)await copyFile(join('web',name),join(out,name))
await writeFile(join(out,'.nojekyll'),'')
await writeFile(join(out,'index.html'),html)
for(const name of await readdir(zones)){
 if(/^[a-f0-9]{64}\.gz$/.test(name)&&!hashes.has(name.slice(0,-3)))await unlink(join(zones,name))
}
console.log(hashes.size+' archivos de sectores verificados para Pages')
