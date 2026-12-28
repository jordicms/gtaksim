import {turnos} from '../src/acabado/piloto/obra.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {retailBlocks} from '../src/shops.js'
import {disponer} from '../src/acabado/locales/trazo.js'
import {localesDe,montar,deFondoAFrente,CABEN,RANURAS} from '../src/acabado/locales/indice.js'
import {levantar,modelo,abierto,horario} from '../src/acabado/locales/bajo.js'
import {abecedario} from '../src/acabado/locales/letras.js'

const letra={pide:()=>({ancho:3,alto:.8,margen:.2,centro:0}),uv:()=>[0,0,1,1]}
const locales=[],conPlaca=[],bloques=[]
{
 const {fronts}=retailBlocks(JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url))))
 for(const [b,f] of fronts){
   if(!Object.values(f).some(q=>q.stores?.length))continue
   const caras=Object.fromEntries(Object.entries(f).map(([i,q])=>[i,{...q,bottom:q.bottom??20,lintel:q.lintel??30}]))
   bloques.push({...b,fronts:caras,levels:3,base:20,h:10});locales.push(...localesDe(bloques.at(-1)))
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
   // El HOTEL en vertical del Bulevard sube por la fachada: ya lo ponía ahí el juego.
   const alto=Math.max(l.H,l.volada?l.volada.y+l.volada.alto/2:0)
   for(let i=0;i<p.count;i++){
     const u=p.getX(i)/1000,y=p.getY(i)/1000,v=p.getZ(i)/1000
     assert.ok(Math.abs(u)<l.W/2+.55&&y>-.5&&y<alto+.45,l.panel+' se sale: '+[u,y,v])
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

test('al cruzar la ciudad, el mapa de letras devuelve el sitio de los locales que se van',()=>{
 const lienzo={getContext:()=>({measureText:()=>({actualBoundingBoxAscent:17,actualBoundingBoxDescent:5,actualBoundingBoxLeft:0,actualBoundingBoxRight:260}),fillText(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(255)})})}
 globalThis.document={createElement:()=>lienzo}
 const mapa=abecedario(),cerca=[]
 // Caben unos 350 de estos textos; se piden 540 y a la vez solo hay 60 locales.
 for(let n=0;n<180;n++){
   const c=mapa.cuaderno();cerca.push([c,[0,1,2].map(i=>c.pide('rótulo '+n+' '+i,'bold 20px Arial'))])
   if(cerca.length>60)cerca.shift()[0].suelta()
 }
 delete globalThis.document
 const vivos=cerca.flatMap(([,l])=>l)
 assert.ok(vivos.every(f=>f.w>0),'un local a la vista se queda sin rótulo')
 for(const [i,a] of vivos.entries())for(const b of vivos.slice(i+1))assert.ok(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,'dos rótulos se pisan')
 assert.ok(mapa.alto<=2048)
})
test('con todo lleno, el local que se tiene delante le quita el sitio al más lejano',t=>{
 const lienzo={getContext:()=>({measureText:()=>({actualBoundingBoxAscent:17,actualBoundingBoxDescent:5,actualBoundingBoxLeft:0,actualBoundingBoxRight:60}),fillText(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4).fill(255)})})}
 globalThis.document={createElement:()=>lienzo}
 const sun=new T.DirectionalLight(),camera=new T.PerspectiveCamera(),fin=locales.find(l=>/zaldivar/.test(l.panel)).o
 const cola=[bloques],m=montar({scene:new T.Scene(),camera,sun,maps:{},small:true,bloques:cola}),anda=n=>{for(let i=0;i<n;i++){turnos.cuadro();m.actualizar({h:12,light:1},true)}}
 assert.equal(cola.length,0)
 // También al abrir, si otra tarea agotó el turno, sigue la fachada de base.
 camera.position.set(fin[0],fin[1]+1.6,fin[2]-120)
 const ocupado=t.mock.method(turnos,'trabaja',()=>false)
 anda(4);assert.ok(m.pendientes>0);assert.equal(m.mallas,undefined)
 assert.equal(ocupado.mock.callCount(),4)
 ocupado.mock.restore()
 const antes=m.locales.length
 cola.push(bloques.slice());m.actualizar({h:12,light:1},false)
 assert.equal(cola.length,0);assert.equal(m.locales.length,antes)
 // Se llega desde 120 m, con el sitio ya ocupado por lo de atrás.
 camera.position.set(fin[0],fin[1]+1.6,fin[2]-120);anda(400)
 camera.position.set(fin[0],fin[1]+1.6,fin[2]);anda(400)
 // Quieto y con todo lleno, los que no caben no se vuelven a levantar para nada.
 anda(700);const {obra}=m.mallas,pone=obra.poner;let intentos=0
 obra.poner=function(...a){intentos++;return pone.apply(this,a)};anda(1300);assert.equal(intentos,0)
 delete globalThis.document
 const d=l=>l.O.distanceTo(camera.position),puestos=m.locales.filter(l=>l.ids[0].obra!==undefined),fuera=m.locales.filter(l=>!puestos.includes(l)&&d(l)<(l.portal?84:150))
 assert.ok(puestos.length<=CABEN&&fuera.length,'la prueba necesita que no quepan todos')
 assert.deepEqual(fuera.filter(l=>d(l)<(l.portal?72:125)).map(l=>l.panel),[],'un local a la vista se queda sin acabado')
})
test('los rótulos en bandera se leen por las dos caras y no se repiten en la pared',()=>{
 const con=locales.filter(l=>l.volada)
 assert.ok(con.length>=17)
 for(const l of con){
   const t=levantar(l,letra,true).geometrias,p=t.obra.attributes.position,n=t.obra.attributes.normal,{u,v0,v1}=l.volada,lados=new Set()
   for(let i=0;i<p.count;i++)if(p.getZ(i)>v0*1000+40&&p.getZ(i)<=v1*1000+1&&Math.abs(Math.abs(p.getX(i)/1000-u)-.041)<.002)lados.add(Math.sign(n.getX(i)))
   assert.ok(lados.has(1)&&lados.has(-1),l.panel)
 }
})
test('el interior se dibuja de dentro afuera, para que lo pegado no parpadee de lejos',()=>{
 const g=new T.BufferGeometry(),cara=z=>[0,0,z,1,0,z,0,1,z]
 g.setAttribute('position',new T.Int16BufferAttribute([...cara(-50),...cara(-4000),...cara(-900),...cara(-4000)],3))
 g.setIndex([...Array(12).keys()]);deFondoAFrente(g)
 assert.deepEqual([...g.index.array],[3,4,5,9,10,11,6,7,8,0,1,2])
 assert.equal(deFondoAFrente(g),g)
 assert.deepEqual([...g.index.array],[3,4,5,9,10,11,6,7,8,0,1,2])
})
