import test from 'node:test'
import assert from 'node:assert/strict'
import {calles} from '../src/acabado/calles/indice.js'
import {apta} from '../src/acabado/fachada/alzado.js'
import {heredado,hereda} from '../src/acabado/fachada/heredado.js'
import {colores} from '../src/acabado/calles/ferrandis-corte/colores.js'
import {quiosco} from '../src/acabado/calles/torre-placa/quiosco.js'

const de=id=>calles.find(c=>c.id===id)
test('la Torre Sant Vicent va seguida de la Estació a la playa',()=>{
 const l=['torre-dalt','torre-baix','torre-alameda'].map(id=>de(id).marco)
 for(let i=1;i<l.length;i++)assert.equal(l[i].x0,l[i-1].x1)
 assert.equal(de('maritim-torre').marco.z0,de('maritim-artola-sud').marco.z1)
 assert.equal(de('maritim-torre').marco.z1,de('torre-placa').marco.z0)
 assert.equal(de('ferrandis-corte').marco.z1,de('ferrandis-z560').marco.z0)
 assert.equal(de('peris-baix').marco.z1,de('peris-dalt').marco.z0)
 // El quiosco acristalado ya está modelado: ninguna calle le pone un muro.
 for(const c of calles)if(c.fachadas)for(const k of quiosco)assert.ok(!(k in c.fachadas.caras),c.id+' tapa el quiosco')
 for(const c of calles)if(c.fachadas)for(const k of colores)assert.ok(!(k in c.fachadas.caras),c.id+' tapa las terrazas de colores')
})

test('un porche abierto no recibe muro y las rejas medidas se conservan',()=>{
 const a={length:5}
 assert.ok(apta({ground:[]},a))
 for(const k of ['porticoSide','shelter','bays','cornerPorch','screenWall'])assert.ok(!apta({ground:[],[k]:true},a),k)
 const caras=[],k={fino:true,cara:(m,p)=>caras.push(p)}
 const m={a:{at:t=>(t-.5)*5,point:(...p)=>p,height:6,level:3,length:5,levels:2},mitad:2.5,fondo:.6,arriba:1,atras:1}
 assert.ok(!hereda({upper:[]}))
 assert.equal(heredado(k,{upper:[]},m),0)
 // Los parasoles medidos siguen encima del muro nuevo.
 assert.ok(hereda({sunScreens:[]})&&hereda({overlays:[]}))
 // Una contraventana a cada lado del hueco, y dentro de su fachada.
 assert.ok(heredado(k,{shutters:[[.5,1.2,3.8,1.3,'#445544']]},m)>10)
 for(const p of caras)for(const [u,y,v] of p){assert.ok([u,y,v].every(Number.isFinite));assert.ok(Math.abs(u)<=2.53&&v<=.6)}
})
