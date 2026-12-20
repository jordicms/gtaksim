import {readFile,mkdir,writeFile} from 'node:fs/promises'
const [file,label]=process.argv.slice(2)
if(!['antes','despues'].includes(label))throw Error('Indica el JSON de la comparativa y antes o despues')
const dir='docs/rendimiento-movil'
await mkdir(dir,{recursive:true})
const {images,...report}=JSON.parse(await readFile(file))
for(const [id,url] of Object.entries(images)){
 if(!/^[a-z0-9-]+$/.test(id)||!url.startsWith('data:image/jpeg;base64,'))throw Error('Imagen no válida')
 await writeFile(dir+'/'+label+'-'+id+'.jpg',Buffer.from(url.split(',')[1],'base64'))
}
await writeFile(dir+'/'+label+'.json',JSON.stringify(report,null,2)+'\n')
const mb=n=>Math.round(n/1048576)
console.table(report.rows.map(r=>({vista:r.id,fps:r.fps,p95:r.p95,p99:r.p99,draw:r.calls,tri:r.triangles,g:r.geometries,t:r.textures,js:mb(r.js),geo:mb(r.geometryBytes),buffers:mb(r.gpu.buffers),tex:mb(r.gpu.textures),gpu:mb(r.gpu.total),sect:r.sectors.blocks})))
