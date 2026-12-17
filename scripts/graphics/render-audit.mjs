import {build} from 'esbuild'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {strict as assert} from 'node:assert'
import {archive} from './source.mjs'
import {launch,watch} from './browser.mjs'

const source=await archive(process.argv[2])
const dir=process.env.BRISA_CAPTURAS
if(dir)await mkdir(dir,{recursive:true})
const audit=JSON.parse(await readFile('docs/graphics/collection.json'))
assert.equal(audit.sha256,source.sha256)
const code=(await build({entryPoints:['scripts/graphics/preview.js'],bundle:true,write:false,target:'es2022'})).outputFiles[0].text
const browser=await launch()
try{
 const page=await browser.newPage({viewport:{width:592,height:384},deviceScaleFactor:1})
 const check=watch(page)
 await page.context().setOffline(true)
 await page.addScriptTag({content:code})
 const frames=24,warm=5
 const report={chrome:browser.version(),node:process.version+' '+process.arch,start:new Date(),
   system:await page.evaluate(()=>window.conditions),frames,warm,rows:[]}
 console.log(report.system)
 for(const {key,style,raw,hash} of source.models){
   const ref=audit.rows.find(r=>r.key===key&&r.style===style)
   assert.equal(ref.sha256,hash)
   const view=audit.rows.find(r=>r.key===key&&r.style==='real')
   const {shot,...row}=await page.evaluate(input=>window.inspectGraphics(input),{
     encoded:Buffer.from(raw).toString('base64'),view,frames,warm})
   check()
   assert.equal(row.glError,0)
   assert.equal(row.triangles,ref.triangles,key+' '+style)
   assert.equal(row.calls,ref.draws,key+' '+style)
   if(dir)await writeFile(join(dir,key+'-'+style+'.jpg'),Buffer.from(shot,'base64'))
   report.rows.push({key,style,...row})
   if(style==='toon')console.log(key,report.rows.slice(-3).map(r=>r.calls))
 }
 report.end=new Date()
 await writeFile(process.argv[3]??'docs/graphics/collection-render.json',JSON.stringify(report,null,2)+'\n')
}finally{await browser.close()}
