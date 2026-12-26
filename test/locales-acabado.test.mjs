import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {retailBlocks} from '../src/shops.js'
import {disponer} from '../src/acabado/locales/trazo.js'
import {localesDe,RANURAS} from '../src/acabado/locales/indice.js'
import {levantar,modelo,abierto,horario} from '../src/acabado/locales/bajo.js'

const letra={pide:()=>({ancho:3,alto:.8,margen:.2,centro:0}),uv:()=>[0,0,1,1]}
const locales=[],conPlaca=[]
{
 const {fronts}=retailBlocks(JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url))))
 for(const [b,f] of fronts){
   if(!Object.values(f).some(q=>q.stores?.length))continue
   const caras=Object.fromEntries(Object.entries(f).map(([i,q])=>[i,{...q,bottom:q.bottom??20,lintel:q.lintel??30}]))
   locales.push(...localesDe({...b,fronts:caras,levels:3,base:20,h:10}))
   const con=Object.fromEntries(Object.entries(caras).map(([i,q])=>[i,{...q,plate:1}]))
   conPlaca.push(...localesDe({...b,fronts:con,levels:3,base:20,h:10}))
 }
}

// Su entrada no sale en el dibujo del juego ni se distingue en las vistas.
// Columbretes es un bar de playa abierto: se atiende en el mostrador.
// Pescalamarsala vende cebo las 24 h en una máquina, con la persiana bajada.
// El Rincón Creativo y Karlos Torres comparten el número 20 de Tárrega: el dibujo solo trae sus escaparates.
// Molimar y La Polar son naves: se entra por el portón, que está bajado.
const sinEntrada=['neutral','silvia-guirado','columbretes','pescalamarsala','el-rincon-creativo','karlos-torres','eventos-molimar','hielos-la-polar']
test('la placa de la calle se reconoce sobre el local que la lleva',()=>{
 assert.ok(locales.some(l=>!l.placa)&&locales.some(l=>l.placa))
 const y=id=>conPlaca.find(l=>l.store.id===id).placa[1]
 // La de Silvia Guirado va dentro del bajo; la corriente, por encima.
 assert.ok(y('silvia-guirado')<conPlaca.find(l=>l.store.id==='silvia-guirado').H)
 assert.ok(conPlaca.every(l=>l.placa.every(Number.isFinite)&&l.placa[1]>1.8))
})

test('los locales con acabado conservan su nombre, sus huecos y una entrada',()=>{
 assert.ok(locales.length>85,'hay '+locales.length)
 const texto=id=>disponer(id).textos.map(t=>t.s).join(' ')
 assert.match(texto('la-manduca'),/La Manduca/)
 assert.match(texto('optica-ana-marti'),/ÓPTICO/)
 assert.match(texto('florencia'),/F L O R E N C I A/)
 // Los que se ven cerrados no tienen vidrio; el resto sí. El quiosco de
 // Giuliani's sale en las fotos con la persiana metálica echada. Portales,
 // garajes y paredes laterales no son un comercio: van en acabado-estacio.
 const sin=locales.filter(l=>!l.portal&&!disponer(l.panel).huecos.length).map(l=>l.panel)
 assert.deepEqual(sin.sort(),['ariber','giulianis-beach','india-bisbe','lucio','muebles-bellido','nacher','pinturas-benicassim'])
 for(const l of locales){
   const m=modelo(l.panel)
   // La aseguradora entra por la esquina: basta con una puerta por comercio.
   const entra=m=>m.huecos.some(h=>h.puerta)||m.planos.some(q=>q.hoja||q.entrada)
   if(m.huecos.length&&!sinEntrada.includes(l.store.id))assert.ok(entra(m)||locales.some(o=>o.store.id===l.store.id&&entra(modelo(o.panel))),l.panel+' sin entrada')
 }
})

test('cada local cabe en su coste, sin invadir la acera ni a los vecinos',()=>{
 let ligero=0
 for(const l of locales)for(const fino of [false,true]){
   const r=levantar(l,letra,fino)
   if(!fino)ligero+=r.triangulos
   // Un local que no cupiera en ninguna ranura se vería siempre en versión ligera.
   else assert.ok(RANURAS.some(({sitio})=>['obra','fondo','vidrio','letras'].every((n,i)=>!r.geometrias[n]||r.geometrias[n].attributes.position.count<=sitio[i][0]&&r.geometrias[n].index.count<=sitio[i][1])),l.panel+' no cabe en ninguna ranura')
   assert.ok(r.triangulos<(fino?14000:1900),l.panel+' '+r.triangulos)
   const {position:p}=r.geometrias.obra.attributes
   // Los pies de toldo que el juego ya tenía siguen en su sitio.
   const pies=l.vuelos.filter(o=>o.y-o.t/2<1.9&&o.z>.4)
   for(let i=0;i<p.count;i++){
     const u=p.getX(i)/1000,y=p.getY(i)/1000,v=p.getZ(i)/1000
     assert.ok(Math.abs(u)<l.W/2+.55&&y>-.5&&y<l.H+.45,l.panel+' se sale: '+[u,y,v])
     // Por debajo de dos metros solo asoman tiradores, zócalos y macetas.
     if(y<1.95)assert.ok(v<.62||pies.some(o=>Math.abs(u-o.u)<o.w/2+.01&&Math.abs(v-o.z)<o.d/2+.01),l.panel+' estorba el paso a '+[u,y,v])
   }
 }
 assert.ok(ligero/locales.length<1000,'media ligera '+ligero/locales.length)
})

test('el horario sigue al oficio y cruza la medianoche',()=>{
 const azar=()=>.4
 assert.equal(abierto(horario('banco',azar),11),true)
 assert.equal(abierto(horario('banco',azar),18),false)
 assert.equal(abierto(horario('pub',azar),1.5),true)
 assert.equal(abierto(horario('pub',azar),12),false)
 assert.equal(abierto(horario('moda',azar),12),true)
 assert.equal(abierto(horario('moda',azar),23),false)
})
