import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4,Scene} from 'three'
import {aspecto} from '../src/acabado/coches/indice.js'
import {Flota,geometria} from '../src/acabado/coches/flota.js'
import {cabecera} from '../src/acabado/coches/modelos.js'
import {fleet,streetColor} from '../src/vehicles.js'

const de={cala:['compacto','utilitario'],serra:['berlina','familiar'],pinar:['furgoneta','monovolumen']}
test('cada coche ocupa lo mismo que el que choca y pisa el suelo',async()=>{
 globalThis.modelosPack={coches:readFileSync(new URL('../assets/acabado/coches.gz',import.meta.url)).toString('base64')}
 const g=await geometria(),p=g.attributes.position,I=g.index.array
 for(const [id,lista] of Object.entries(de)){
   const [l,w]=fleet.find(v=>v.id===id).size
   for(const n of lista){
     const {piezas,ejes}=cabecera.coches[n]
     for(const k of ['cuerpo0','cuerpo1','entero2']){
       let x=0,z=0,y=9
       for(let i=piezas[k][0];i<piezas[k][0]+piezas[k][1];i++){x=Math.max(x,Math.abs(p.getX(I[i])));z=Math.max(z,Math.abs(p.getZ(I[i])));y=Math.min(y,p.getY(I[i]))}
       // De ancho cuentan los retrovisores, que en el choque no están.
       assert.ok(z<l+.08&&z>l-.35&&x<w+.27,`${n} ${k}: ${x} × ${z}`)
       if(k==='entero2')assert.ok(Math.abs(y)<.05,`${n} no pisa: ${y}`)
     }
     assert.equal(ejes.length,4);assert.ok(ejes[0][2]<0&&ejes[0][0]<0&&ejes[3][2]>0&&ejes[3][0]>0)
   }
 }
})
test('un coche cogido de la calle no cambia de modelo ni de color; la pintura del garaje manda',()=>{
 for(let seed=.013;seed<1;seed+=.07)for(const parked of [true,false]){
   const v={seed,parked},a=aspecto(v),b=aspecto({seed,paint:streetColor(v)})
   assert.equal(a.modelo,b.modelo);assert.equal(a.color.getHex(),b.color.getHex())
 }
 const paint=streetColor({seed:.25,parked:true})
 assert.equal('#'+aspecto({seed:.25,paint,own:true}).color.getHexString(),paint)
})
test('la flota no se desborda cuando no caben más piezas',()=>{
 const f=new Flota(new Scene(),{},{piezas:3}),m=new Matrix4()
 f.empieza();assert.deepEqual([0,1,2,3].map(()=>f.ficha(m)),[0,1,2,-1])
})
