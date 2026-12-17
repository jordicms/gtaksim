import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {build} from 'esbuild'
import {cityCatalog} from '../src/graphics/assets/city.js'
import {library} from '../src/graphics/assets/library.js'

test('El juego solo enlaza la presentación de ciudad, sin laboratorio, catálogo de exposición ni sondas',async()=>{
 const result=await build({entryPoints:['src/main.js'],bundle:true,metafile:true,write:false,target:'es2022'})
 const paths=Object.keys(result.metafile.inputs).filter(p=>p.startsWith('src/graphics/'))
 assert.ok(paths.includes('src/graphics/game.js'))
 // The loader needs rigid parts for instancing and byte counts to evict models.
 assert.deepEqual(paths.filter(p=>p.includes('/diagnostics/')),['src/graphics/diagnostics/metrics.js'])
 assert.deepEqual(paths.filter(p=>/\/(lab|exhibition)\/|\/(catalog|city|collection)\.js$/.test(p)),[])
})

test('Web y autónomo incluyen solo los nueve reemplazos validados y los dos bancos de Alta y Eco',async()=>{
 const files=['graphics/v2-banco-paseo-low.glb','graphics/v2-banco-paseo-real.glb']
 const ids=['street.bench','street.bin','tree.palm','tree.pine','tree.olive','tree.cypress','plant.shrub','plant.hedge','plant.grass']
 const license=await readFile('assets/graphics/MESHOPT-LICENSE.txt','utf8')
 for(const file of ['Brisa.html','web/index.html']){
   const html=await readFile(file,'utf8')
   assert.ok(html.includes(license))
   assert.match(html,/id="graphicsMode" aria-pressed="true" aria-keyshortcuts="Y">Gráficos · Mejorados/)
   assert.doesNotMatch(html,/Brisa-(?:Candidata|Graphics|Comparativa)\.html|window\.probe=|v2Power|v2Stripe/)
   const {assets,ecoBench,models}=JSON.parse(html.match(/window\.graphicsPack=(\{[^;]*\});/)[1])
   assert.deepEqual(Object.keys(models).sort(),files)
   assert.deepEqual([...new Set(html.match(/graphics\/[\w-]+\.glb/g))].sort(),files)
   for(const url of files){
     assert.deepEqual(gunzipSync(Buffer.from(models[url],'base64')),await readFile('assets/graphics/collection/'+url.slice(9)))
   }
   const high=library(assets),eco=high.replace('street.bench',ecoBench)
   assert.deepEqual(high.list.map(a=>a.id),ids)
   for(const mode of [high,eco]){
     const selected=cityCatalog('selection',mode===eco)
     for(const id of ids)assert.deepEqual(mode.get(id),selected.get(id))
   }
 }
})
