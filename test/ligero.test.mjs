import test from 'node:test'
import assert from 'node:assert/strict'
import {calles} from '../src/acabado/calles/indice.js'
import {ligeras} from '../src/acabado/ligero/indice.js'
import {lugares} from '../src/acabado/ligero/lugares.js'
import {lee,escribe,buscador} from '../src/acabado/ligero/lista.js'
import {alzado,apta,cruda} from '../src/acabado/fachada/alzado.js'
import {orillas} from '../src/acabado/suelo/plano.js'
import {acorta} from '../src/acabado/fachada/tramo.js'

test('la lista de caras vuelve igual después de comprimirla',()=>{
 const caras={'-300.4,2850.1/-298.9,2861.0/2':0,'12.0,-7.5/0.3,18.2/11':35,'0.3,18.2/12.0,18.2/1':4}
 assert.deepEqual(lee(escribe(caras)),caras);assert.deepEqual(lee(''),{})
 // Las de otro cuadro ni se leen.
 const {desde,todas}=buscador({0:escribe(caras),get 1(){throw Error('leído')}},k=>k==='x'?1:0)
 assert.equal(desde('12.0,-7.5/0.3,18.2/11'),35);assert.equal(desde('9.0,9.0/8.0,8.0/1'),undefined)
 assert.throws(()=>todas(),/leído/)
})
test('cada urbanización lleva una sola lista de fachadas y el suelo por cuadros',()=>{
 for(const l of lugares){
   const suyas=ligeras.filter(c=>c.id.startsWith(l.id+'-')),con=suyas.filter(c=>c.fachadas)
   assert.ok(suyas.length,l.id);assert.equal(con.length,1,l.id)
   // Cuentan también las que ya son de una calle con ficha propia: en La Bartola son casi todas.
   const {x0,x1,z0,z1}=l.limites,propias=calles.filter(c=>c.fachadas&&!c.ligera).flatMap(c=>Object.keys(c.fachadas.caras)).filter(k=>{const [x,z]=k.split(/[,/]/).map(Number);return x>x0&&x<x1&&z>z0&&z<z1})
   const pocas=Object.keys(con[0].fachadas.caras).length
   assert.ok(pocas&&pocas+propias.length>80,l.id+' '+pocas+' '+propias.length)
   if(!l.suelto)for(const c of suyas){assert.ok(c.suelo.vias.length,c.id);assert.ok(c.suelo.soloAceras,c.id)}
 }
})
test('una calle con ficha propia manda: sus caras no están en lo ligero y va delante',()=>{
 const propias=calles.filter(c=>c.fachadas&&!c.ligera),de=new Set(propias.flatMap(c=>Object.keys(c.fachadas.caras)))
 for(const c of ligeras)for(const k in c.fachadas?.caras)assert.ok(!de.has(k),k)
 assert.ok(calles.findIndex(c=>c.ligera)>calles.findLastIndex(c=>!c.ligera))
 // Lo ligero llega menos lejos; las demás calles no cambian.
 const ligera=ligeras.find(c=>c.fachadas)
 assert.ok(acorta([ligera],true)>1&&acorta([ligera],false)>1)
 assert.equal(acorta([propias[0]],true),1);assert.equal(acorta([ligera,propias[0]],true),1)
})
test('una marquesina sobre postes no se tapia, y con ?ligero=no no queda nada',async()=>{
 assert.equal(apta({tone:'#fff',flatPatio:{}},{length:5}),false)
 const antes=globalThis.location
 globalThis.location={search:'?ligero=no'}
 try{assert.deepEqual((await import('../src/acabado/ligero/indice.js?no')).ligeras,[])}finally{if(antes)globalThis.location=antes;else delete globalThis.location}
})
test('sin acera no se pavimenta la orilla: solo el lado que la tiene',()=>{
 const via=fuera=>({w:5,largo:12,en:(s,d)=>[s,d],borde:()=>2.5,fuera:(s,k)=>fuera(s,k)})
 assert.deepEqual(orillas(via(()=>2.5),2),[])
 const una=orillas(via((s,k)=>k>0?4:2.5),2)
 assert.equal(una.length,1);assert.ok(una[0].every(([,z])=>z>=0))
 // La acera que empieza a media calle no se adelanta.
 assert.ok(orillas(via(s=>s<6?2.5:4),2).every(p=>p.every(([x])=>x>=6)))
})

test('la piedra del zócalo vuelve al color de la foto',()=>{
 assert.equal(cruda('mamposteria','#eae5dd'),'#b9a88e')
 assert.equal(cruda('mamposteria','#b9a68e'),'#b9a68e')
 assert.equal(cruda('ladrillo','#eae5dd'),'#eae5dd')
})

test('la reja medida delante de una persiana se dibuja en una casa ligera',()=>{
 const block={p:[[0,0],[8,0],[8,6],[0,6]],base:0,h:3.5,levels:1},hierro=(metal,vida)=>{
   const spec={tone:'#f0e3bf',plain:true,upper:[],ground:[[.5,1.4,'persiana',.92,2.3,'#f8f6ee',metal]]}
   return alzado(block,0,spec,vida,false).geometrias.hierro?.attributes.position.count??0
 }
 assert.equal(hierro('#2f3030',{chalet:true})-hierro(null,{chalet:true}),4)
})
