import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {calles} from '../src/acabado/calles/indice.js'
import {peso,margen,vivero,falta} from '../src/acabado/piloto/zona.js'
import {pedido} from '../src/acabado/piloto/salida.js'
import {formas} from '../src/acabado/piloto/arbol.js'
import {pixelesRuido} from '../src/acabado/piloto/materiales.js'
import {prepararSombras} from '../src/acabado/piloto/luz.js'

test('la prueba cubre la salida y Sant Tomàs y se apaga fuera',()=>{
 assert.equal(peso(-977.3,-169.9),1)
 assert.equal(peso(-960,-330),1)
 // Un extremo sur al que no llegue el margen de ninguna otra calle con acabado.
 const cerca=(x,z)=>calles.filter(c=>falta(x,z,c.marco)<margen).length
 const suelta=calles.find(({marco:{x0,x1,z1}})=>!cerca((x0+x1)/2,z1+margen)&&cerca((x0+x1)/2,z1+margen/2)===1)
 assert.ok(suelta)
 const {x0,x1,z1}=suelta.marco,x=(x0+x1)/2
 assert.equal(peso(x,z1+margen),0)
 const borde=peso(x,z1+margen/2)
 assert.ok(borde>.4&&borde<.6)
 // Con ?acabado=no nadie aparta los árboles: se montan como siempre.
 assert.equal(vivero.huerto,null)
})
test('los árboles nuevos ocupan lo mismo que los de antes y los lejanos pesan menos',()=>{
 const cerca=formas(),lejos=formas(11),minimo=formas(4)
 for(const {madera,hojas} of [cerca,lejos,minimo]){
   hojas.computeBoundingBox();madera.computeBoundingBox()
   assert.ok(madera.boundingBox.min.y<0&&madera.boundingBox.min.y>-.12)
   assert.ok(hojas.boundingBox.min.y>.4&&hojas.boundingBox.max.y<1.35)
   assert.ok(Math.max(...hojas.boundingBox.max.toArray().filter((_,i)=>i!==1))<.85)
   assert.ok(Array.from(hojas.attributes.normal.array).every(Number.isFinite))
 }
 const caras=f=>(f.madera.attributes.position.count+f.hojas.attributes.position.count)/3
 assert.ok(caras(cerca)<5600&&caras(lejos)<1500&&caras(minimo)<500)
})
test('el ruido es repetible y no tiene costura al repetirse',()=>{
 const a=pixelesRuido(64),b=pixelesRuido(64)
 assert.deepEqual(a,b)
 let costura=0,interior=0
 for(let y=0;y<64;y++){costura+=Math.abs(a[y*256]-a[y*256+63*4]);interior+=Math.abs(a[y*256+30*4]-a[y*256+31*4])}
 assert.ok(costura<interior*2.5+64)
})
test('las dos capas de sombra y la curva de color encajan en la versión de Three',()=>{
 prepararSombras();prepararSombras()
 const luces=T.ShaderChunk.lights_fragment_begin
 assert.equal(luces.split('lejosP=').length,2)
 assert.match(luces,/NUM_DIR_LIGHT_SHADOWS != 2 && \( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS \)/)
 assert.match(T.ShaderChunk.tonemapping_pars_fragment,/AgXToneMapping\(color\)/)
})
test('el acabado viene puesto y con ?acabado=no el juego no toca luces ni materiales',async()=>{
 const antes=Object.getOwnPropertyDescriptor(globalThis,'location')
 const con=search=>{Object.defineProperty(globalThis,'location',{value:{search},configurable:true});return pedido()}
 try{assert.deepEqual(['','?acabado','?acabado=antes','?acabado=no'].map(con),[true,true,true,false])}
 finally{if(antes)Object.defineProperty(globalThis,'location',antes);else delete globalThis.location}
 const juego=await readFile('src/graphics/game.js','utf8')
 assert.match(juego,/const acabado=pedido\(\)\?piloto\(map,facade\.maps\):null/)
})
