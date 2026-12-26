// Puertas de finca que no se alcanzan a pie, y qué coche o mueble hay delante.
//   node scripts/calleviva/puertas.mjs [--escribe]
// Con --escribe suma a src/calleviva/libres.js el coche más cercano a cada una.
import {writeFileSync} from 'node:fs'
import {libres} from '../../src/calleviva/libres.js'
import {map} from '../laderas/ciudad.mjs'
import {simulation} from '../../src/sim.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {lineSafe} from '../parcelas-a/pie.mjs'
import {dist} from '../../src/geo.js'
const s=simulation(map),celda=v=>Math.floor(v/5),cosas=new Map();let n=0
const quita=new Set()
const mete=(p,r,di)=>{const c=celda(p[0])+','+celda(p[1]);if(!cosas.has(c))cosas.set(c,[]);cosas.get(c).push([p,r,di])}
for(const l of map.street.viario.lots){
 for(const q of l.slots)if(q.occupied)mete(q.p,4.5,['coche',q.id,q.k,q.s.toFixed(1)].join(' '))
 for(const q of l.sites)mete(q.p,2.6,q.kind)
}
for(const r of lotPlan(map).rows)for(const e of r.entries??[]){
 const d=e.recess??0,p=(v,o=0)=>r.point(e.u+o,v),last=p(d+(e.leaf?-.422:.739)),cerca=[]
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const [q,R,di]of cosas.get((celda(last[0])+i)+','+(celda(last[1])+j))??[])if(dist(q,last)<R)cerca.push([dist(q,last),di])
 if(!cerca.length)continue
 cerca.sort((a,b)=>a[0]-b[0])
 n++
 if([p(-1.658),p(-1.034),p(-.738,-1.741),p(-.738,1.741)].some(a=>lineSafe(s,a,last,.335)))continue
 console.log(r.id,e.u,last.map(Math.round).join(),'|',cerca.map(q=>q[1]).join(' ; '))
 const c=cerca.find(q=>q[1].startsWith('coche'));if(c)quita.add(c[1].split(' ').slice(1).join(' '))
}
console.log(n,'puertas con algo cerca')
if(process.argv.includes('--escribe'))writeFileSync(new URL('../../src/calleviva/libres.js',import.meta.url),`// Generado por scripts/calleviva/puertas.mjs. No editar.
// Coches de la ortofoto que se quitan porque, con la acera del juego, tapan la puerta
// de una finca: calle, lado y metro.
export const libres=${JSON.stringify([...libres,...[...quita].map(q=>q.split(' ').map(Number))]).replaceAll('],[','],\n [')}
export const quedaLibre=(id,k,s)=>libres.some(q=>q[0]===id&&q[1]===k&&Math.abs(q[2]-s)<.3)
`)
