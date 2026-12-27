import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {montar,fachadas,archivos} from '../scripts/montadas.mjs'
import {guardar,leer,casillaDe} from '../src/acabado/fachada/hechas.js'
import {montadas} from '../src/acabado/fachada/montadas.js'
import {alzado,medidas} from '../src/acabado/fachada/alzado.js'
import {compactar,enCorto,paletaDe,acabado,tallaDe} from '../src/acabado/fachada/malla.js'
import {vidaDe,MENUDO,COTA} from '../src/acabado/fachada/tramo.js'

const todas=[...fachadas(JSON.parse(read('data/benicassim.json','utf8')))]
// Una de cada nueve; con BRISA_TODAS=1, las 541 de Castelló.
const casas=todas.filter((_,i)=>process.env.BRISA_TODAS||i%9===0)
const hoja={u:.3137,v:.2718,du:.0459,dv:.0683}
// Como la construye el juego cuando no la tiene montada.
function aqui(f,nivel,small,hoja){
 const m=medidas(f.block,f.i,f.spec,f),{a}=m,o=a.point(0,0,0),q=a.point(1,0,0),eje={x:q[0]-o[0],z:q[2]-o[2]}
 const r=alzado(f.block,f.i,f.spec,{...vidaDe(f,small),hoja},nivel===2,m),piezas=[]
 for(const [n,g] of Object.entries(r.geometrias)){const c=compactar(n,g,nivel?0:MENUDO,eje,small?o[1]+COTA:undefined);if(c)piezas.push([n,c.geometria,c.matriz])}
 const [w,h]=tallaDe(2*m.mitad,a.height-m.bajo,!nivel),px=nivel<2?r.huella(w,h):null
 return {eje,piezas,huella:px&&(small?new Uint8Array(enCorto(px,w,h).buffer):px)}
}
const acaba=g=>{for(;;){const q=g.next();if(q.done)return q.value}}
const NOMBRES=['revoco','piedra','madera','vidrio','vario','mate','ladrillo']
const paletas=()=>Object.fromEntries(NOMBRES.map(n=>[n,Array.from({length:paletaDe(n).cuantos},(_,i)=>[0,1].map(e=>Math.round(paletaDe(n)[i*2+e]*255)))]))
const vacia=()=>NOMBRES.forEach(n=>{paletaDe(n).fill(0).cuantos=0})

test('Una fachada montada al compilar es, número a número, la que construye el juego',()=>{
 assert.ok(todas.length>500)
 let numeros=0
 for(const small of [true,false])for(const nivel of small?[1]:[0,1,2]){
   vacia();const guardadas=casas.map(([clave,f])=>({clave,niveles:{[nivel]:montar(f,nivel,small)}})),datos=guardar(guardadas,paletas())
   // En el juego la paleta ya puede llevar otros acabados delante.
   vacia();acabado(paletaDe('vario'),7,201);acabado(paletaDe('revoco'),9,33)
   const q=leer(datos.buffer)
   for(const [clave,f] of casas)for(const sitio of [hoja,null]){
     const a=aqui(f,nivel,small,sitio),b=acaba(q.casa(clave,nivel,a.eje,sitio))
     assert.deepEqual(b.piezas.map(p=>p[0]),a.piezas.map(p=>p[0]),clave)
     a.piezas.forEach(([n,g,matriz],i)=>{
       const [,h,otra]=b.piezas[i],quien=clave+' '+nivel+' '+n
       assert.deepEqual(otra.elements,matriz.elements,quien)
       assert.deepEqual(Object.keys(h.attributes).sort(),Object.keys(g.attributes).sort(),quien)
       for(const k of Object.keys(g.attributes)){
         const x=g.attributes[k],y=h.attributes[k]
         assert.equal(y.constructor,x.constructor);assert.equal(y.array.constructor,x.array.constructor);assert.equal(y.itemSize,x.itemSize);assert.equal(y.normalized,x.normalized)
         assert.ok(Buffer.from(y.array.buffer).equals(Buffer.from(x.array.buffer)),quien+' '+k);numeros+=x.array.length
       }
       assert.ok(Buffer.from(h.index.array.buffer).equals(Buffer.from(g.index.array.buffer)),quien+' índices')
     })
     if(nivel<2)assert.ok(Buffer.from(b.huella).equals(Buffer.from(a.huella)),clave+' huella');else assert.ok(!b.huella)
   }
 }
 console.log(casas.length+' fachadas, '+numeros+' números iguales')
})
test('Los archivos publicados son los de este código y estos datos',()=>{
 const zonas=JSON.parse(read('web/index.html','utf8').match(/window\.zones=(\{[^}]+\})/)[1])
 const deben=new Set(todas.flatMap(([,f])=>['movil','pc'].map(p=>casillaDe(p,f.block.p[f.i]))))
 assert.deepEqual(Object.keys(zonas).filter(k=>k.startsWith('fachadas-')).sort(),[...deben].sort())
 const k=casillaDe('movil',todas[40][1].block.p[todas[40][1].i]),suyas=new Map(todas.filter(([,f])=>casillaDe('movil',f.block.p[f.i])===k))
 assert.ok(gunzipSync(read('web/zones/'+zonas[k]+'.gz')).equals(Buffer.from(archivos(suyas).get(k))),'Pasa npm run build')
})
test('Lo que falta, falla o tarda se construye en el juego, y lo puesto se suelta',async()=>{
 let hora=0,llega
 const datos=guardar([],{}).buffer,m=montadas({'fachadas-movil/0,0':'x','fachadas-movil/1,0':'y'},'movil',k=>k.endsWith('0,0')?new Promise(r=>{llega=()=>r(datos)}):Promise.reject(Error('sin red')),()=>hora)
 assert.equal(m.casilla([-10,0]),null);assert.equal(m.lector(null),null)
 const a=m.casilla([5,5]),b=m.casilla([50,5])
 assert.equal(m.lector(a),undefined);assert.equal(m.lector(b),undefined)
 await new Promise(setImmediate);assert.equal(m.lector(b),null)
 hora=5000;assert.equal(m.lector(a),null)
 llega();await new Promise(setImmediate);assert.equal(m.lector(a).tiene('nadie',1),false)
 assert.equal(m.cuantas,2);m.limpiar(new Set([a]));assert.equal(m.cuantas,1)
})
