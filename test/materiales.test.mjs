import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {DataArrayTexture,RepeatWrapping,LinearMipmapLinearFilter,NoColorSpace,DirectionalLight} from 'three'
import {materials,resolution} from '../src/surfaceTypes.js'
import {unpackMaps,arrayMap,neutralSurfaces} from '../src/surfaceMaps.js'
import {roofPalette,roofFrame,roofRecord,floorPoint,worldPoint,installSurvey,sampleStep,roofSheet} from '../src/roofPlan.js'
import {covering} from '../src/roofs.js'
import {shell,skyline} from '../src/blocks.js'
import {flightLight} from '../src/sky.js'
import {collides,buildingIndex} from '../src/geo.js'
import survey from '../data/cubiertas.json' with {type:'json'}
import tiles from '../assets/pnoa.json' with {type:'json'}

const city=JSON.parse(read('data/benicassim.json'))
test('El paquete de obra mantiene independientes la luz, los ejes XY de la normal y la rugosidad',()=>{
 const pixels=new Uint8ClampedArray(128)
 for(let i=0;i<32;i++)pixels[i*4]=i+8
 const bytes=unpackMaps(pixels,2,2)
 assert.deepEqual([...bytes],[16,18,20,22,17,19,21,23,8,10,12,14,9,11,13,15,32,34,36,38,33,35,37,39,24,26,28,30,25,27,29,31])
 assert.throws(()=>unpackMaps(pixels,2,3))
 assert.throws(()=>unpackMaps(pixels.slice(1),2,2))
})
test('El mapa neutro es inmediato y las seis capas tienen niveles de detalle independientes',()=>{
 const base=neutralSurfaces().value
 assert.ok(base instanceof DataArrayTexture)
 assert.equal(base.image.depth,materials.length)
 for(let i=0;i<base.image.depth;i++)assert.deepEqual([...base.image.data.slice(i*4,i*4+4)],[128,128,128,210])
 for(const n of [resolution,resolution/2]){
   const t=arrayMap(new Uint8Array(4*n*n*materials.length),n)
   assert.equal(t.minFilter,LinearMipmapLinearFilter)
   assert.ok(t.generateMipmaps)
   assert.equal(t.wrapS,RepeatWrapping)
   assert.equal(t.wrapT,RepeatWrapping)
   assert.equal(t.colorSpace,NoColorSpace)
   assert.equal(t.flipY,false)
 }
})
test('Las ortofotos y sus colores se asocian solo al plano catastral de origen',()=>{
 const blocks=structuredClone(city.buildings)
 assert.ok(installSurvey(blocks,survey))
 assert.equal(blocks.filter(b=>b.roofRecord).length,survey.stats.matched)
 assert.equal(survey.rows.filter(n=>((n>>>5)&2047)>0).length,survey.stats.panels)
 assert.ok(survey.stats.panels>11000)
 assert.ok(survey.stats.matched>21000)
 assert.ok(tiles.length>=24)
 assert.ok(tiles.every(([e,n,px,hash])=>Number.isInteger(e)&&Number.isInteger(n)&&px>0&&/^[a-f0-9]{64}$/.test(hash)))
 assert.equal(installSurvey(blocks.reverse(),survey),false)
 assert.equal(installSurvey(blocks.slice(1),survey),false)
 assert.ok(city.buildings.every(b=>!b.roofRecord))
})
test('Cada cubierta queda dentro de su recorte, sin compartir píxeles con otra parcela',()=>{
 const used=new Uint8Array(roofSheet**2)
 for(const [i,record] of survey.rows.entries()){
   if(!record)continue
   const x=(record>>>5)&2047,y=(record>>>16)&2047
   const k=record>>>28
   assert.equal(record,roofRecord(record&31,x,y,!!(record&134217728),k))
   assert.ok(roofPalette[record&31]&&k<=9)
   if(!x)continue
   const b=city.buildings[i],f=roofFrame(b.p)
   const w=Math.ceil(f.w/sampleStep),d=Math.ceil(f.d/sampleStep)
   assert.ok(x>=2&&y>=2&&x+w+2<=roofSheet&&y+d+2<=roofSheet)
   for(let v=y-2;v<y+d+2;v++)for(let u=x-2;u<x+w+2;u++)assert.equal(used[v*roofSheet+u]++,0)
   for(const p of b.p){
     const [a,c]=floorPoint(f,...p),q=worldPoint(f,a,c)
     assert.ok(Math.hypot(p[0]-q[0],p[1]-q[1])<1e-8)
     assert.ok(a>=0&&c>=0&&a<=f.w+.001&&c<=f.d+.001)
   }
 }
})
test('Las pendientes y los casetones se conservan al pasar al horizonte',()=>{
 let pitches=0,stairs=0
 for(const [i,key] of survey.rows.entries()){
   if(key<134217728)continue
   const block={...city.buildings[i],base:5,roofRecord:key}
   if(key>>>28)stairs++
   else pitches++
   const group=[block],close=shell({group,seed:217}),far=skyline({group,seed:217})
   function peak(tops){
     assert.ok(tops.position.every(Number.isFinite))
     return Math.max(...tops.position.filter((_,k)=>k%3===1))
   }
   const y=peak(close.tops)
   assert.ok(y>block.h+5&&y<block.h+8)
   assert.equal(y,peak(far.tops))
   for(let j=0;j<close.tops.uv.length;j+=2){
     if(close.tops.uv[j]>2)assert.ok(close.tops.normal[j*1.5+1]>.6)
   }
 }
 assert.equal(pitches,survey.stats.hips)
 assert.equal(stairs,survey.stats.stairs)
 assert.ok(stairs>0&&pitches>0)
})
test('La cubierta respeta los patios y proyecta su normal hacia el cielo',()=>{
 const p=[[0,0],[12,0],[12,10],[0,10]],holes=[[[2,2],[2,4],[4,4],[4,2]]]
 for(const far of [false,true]){
   let area=0
   covering({tri(a,b,c,shade,uv){
     const q=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])
     assert.ok(q>0)
     area+=q*.5
     assert.ok(uv.every(t=>far?t[0]===0&&t[1]===0:t[0]>=4))
     assert.ok(!collides(holes[0],(a[0]+b[0]+c[0])/3,(a[2]+b[2]+c[2])/3,0))
   }},{p,holes,h:6,base:0},null,'#fcf7e3',far)
   assert.equal(area,116)
 }
})
test('Las copas detectadas en jardines evitan las piscinas y las plantas de los edificios',()=>{
 const occupied=buildingIndex([...city.buildings,...city.pools.map(p=>({p}))])
 assert.equal(survey.trees.length,survey.stats.trees)
 for(const [x,z,h] of survey.trees){
   assert.ok(h>2&&h<=8)
   assert.ok(!occupied(x,z,2))
 }
})
test('La sombra de vuelo vuelve al detalle de calle tras aterrizar',()=>{
 const light=new DirectionalLight(),cam=light.shadow.camera
 flightLight(light,null,5)
 assert.equal(cam.right,36)
 for(const height of [9,20,55,96,260]){
   assert.ok(flightLight(light,{h:height+41},41)>0)
   assert.ok(cam.right>36&&cam.far>240)
 }
 assert.equal(flightLight(light,{h:41},41),0)
 assert.equal(cam.left,-36)
 assert.equal(cam.right,36)
 assert.equal(cam.far,240)
 assert.equal(light.shadow.normalBias,.022)
 assert.equal(light.shadow.bias,-.00013)
})
test('El paquete local lleva las texturas y las dos vistas aéreas, la web las pide por separado',()=>{
 const web=read('web/index.html','utf8'),file=read('Brisa.html','utf8')
 for(const name of ['relieve','cubiertas','huerta']){
   const bytes=read('assets/'+name+'.webp')
   assert.equal(bytes.toString('ascii',8,12),'WEBP')
   assert.ok(read('web/'+name+'.webp').equals(bytes))
   const uri='data:image/webp;base64,'+bytes.toString('base64')
   assert.ok(file.includes(uri)&&!web.includes(uri))
   assert.ok(web.includes('./'+name+'.webp'))
   assert.ok(read('web/'+name+'-movil.webp').equals(read('assets/'+name+'-movil.webp')))
   assert.ok(web.includes('./'+name+'-movil.webp'))
 }
 for(const game of [web,file])assert.ok(game.includes('Obra derivada de')&&game.includes('scne.es')&&game.includes('polyhaven.com/license'))
})
