// Lee el dibujo de siempre de unas caras sin medir y lo apunta como ficha corta
// para `src/acabado/calles/terra/volumen.js`: qué lámina de hueco lleva cada
// tramo de cada planta, el color del muro y los balcones que ya tenía.
//   node scripts/acabado/dibujo.mjs '<clave>' ['<clave>'…]
// Repite el reparto de src/fronts.js (`layout` y `cladding`) y de blocks.js.
import {readFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import * as B from '../../src/blocks.js'
import {skinStyle} from '../../src/housing.js'
import {homeTile} from '../../src/rowHomes.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {claveDe} from '../../src/acabado/fachada/tramo.js'
import {axes} from '../../src/parcelasA/relieve.js'

export function bloques(){
 const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
 return B.recipe(buildings.filter(b=>b?.p),0,0,height,()=>40,fronts).group
}
const detalle={mint:1,ruby:1,terra:1,clay:1,balear:1,dune:1,brise:3,brick:2,rose:0,stone:3,white:1}
const variantes={mint:28,ruby:12,brick:12,terra:12,classic:18,convent:20,slate:22,rose:14,white:16,stone:22}
const r2=v=>+v.toFixed(2)
// Láminas por planta y balcones de una cara con reparto de casa.
function deCasa(f,a){
 const {seed,style,kind,module:m,levels,house}=f,n=f.bays,L=a.length,H=a.level
 const viejo=['bayer','cross','tomas'].includes(kind),arriba=detalle[house]??(['agueda','comba','promenade'].includes(kind)?2+seed%2:kind==='cross'?seed%3:seed%4)
 const base=variantes[house]??(viejo&&arriba===0?seed%5===0?14:18:viejo&&arriba===1?16:arriba===2?12:arriba===3&&seed%3===0?22:-1)
 const entrada=m?.entry??(seed%2?0:n-1),plantas=[],barras=[]
 for(let p=0;p<levels;p++){
   plantas.push(Array.from({length:n},(_,j)=>{
     let id=house==='mint'?(j%3===1?29:28):base>=0?base+(p*11+j+seed+Math.floor(j/3))%2:arriba
     if(p&&f.stores?.[0]?.panel==='eco-room')id=p%2?29:1
     if(p&&f.stores?.[0]?.id==='nou-cafe')id=3
     if(!p)id=m?homeTile(f,j):f.stores?null:j===entrada?style==='garage'?7:viejo&&seed%3?24+seed%2:4+seed%3:viejo&&seed%3?26+(j+seed)%2:8+seed%3
     if(p&&m)id=homeTile(f,j,p)??id
     return id
   }))
 }
 const hondo=Math.min(m?.terracotta?.473:.721,f.reach-.162),historico=viejo
 if(style==='side'){if(m.balcony)barras.push([.5,L-.556,.744,'peto',m.timber?'#d3bd9e':'#f8efd9'])}
 else if(m){if(arriba<2&&hondo>=.164){const q=m.terracotta&&n<=4?n:1;for(let j=0;j<q;j++)barras.push([(j+.5)/q,q===1?L-.368:L/n*.671,hondo,'barras',m.light?'#e7e5d6':'#3b3b37'])}}
 else if(arriba<2&&f.reach>=.25){const q=historico&&!arriba?n:1;for(let j=0;j<q;j++)barras.push([(j+.5)/q,q>1?L/n*.706:L-.42,Math.min(f.reach,arriba?.77:.52),'barras',house==='white'?'#dacfaf':seed%4?'#343338':'#394646'])}
 return {H:r2(H),c:f.own??f.tint,p:plantas,...m?.type&&{tipo:m.type,entrada:m.entry},...barras.length&&{barras:barras.map(b=>b.map(v=>typeof v==='number'?r2(v):v))},...!m&&{liso:arriba>1||undefined}}
}
// Piel general: dos láminas por vuelta, una fila cada 3,1 m.
function dePiel(b,a){
 const f=b.home?.band??b.family?.band??b.hotel?.band??skinStyle(b.p[0],b.h,b.coastal),n=Math.max(1,Math.round(a.length/3.3)),q=Math.round(b.h/3.1)
 return {H:r2(b.h/q),c:b.home?.tint??b.family?.tint??b.hotel?.body??null,piel:f,n,filas:q}
}
if(process.argv[1].endsWith('dibujo.mjs')){
 const pide=new Set(process.argv.slice(2))
 for(const b of bloques())b.p.forEach((_,i)=>{const k=claveDe(b,i);if(!pide.delete(k))return
   const f=b.fronts?.[i],a=axes(b,i)
   const nota=b.balcony?.index===i||b.endWall?'terrazas ya levantadas':f?.gallery||f?.upper!=null||f?.stores?.[0]?.gallery!=null?'lámina propia':''
   console.log(` '${k}':${JSON.stringify(f?deCasa(f,a):dePiel(b,a))},${nota&&' // '+nota}`)})
 for(const k of pide)console.log('// no está: '+k)
}
