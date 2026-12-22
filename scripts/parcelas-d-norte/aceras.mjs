// Cuánto entra la acera del juego en cada línea de cierre. La llama lindes.mjs
// en un proceso aparte: aquí survey.js carga los cierres de la vez anterior.
// Entrada: [[a,b],…]. Salida: por línea, lo que hay que retirar cada extremo.
import {readFileSync as read} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
import {survey} from '../../src/survey.js'
import {outer} from '../../src/viario/curbs.js'

const runs=Object.values(survey(data).viario).flatMap(b=>b?.runs?[...b.runs.values()]:[]).map(r=>{
 const p=Array.from({length:Math.ceil(r.length/3)+1},(_,i)=>r.at(Math.min(r.length,i*3),0)),k=j=>p.map(v=>v[j])
 return [r,Math.min(...k(0))-16,Math.max(...k(0))+16,Math.min(...k(1))-16,Math.max(...k(1))+16]
})
const retiro=([a,b])=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],need=[]
 for(let u=0;u<=l;u+=.5){
   const p=[a[0]+u*d[0],a[1]+u*d[1]]
   for(const [r,x0,x1,z0,z1]of runs){
     if(p[0]<x0||p[0]>x1||p[1]<z0||p[1]>z1)continue
     const h=r.project(...p)
     if(!h||h.s<=.05||h.s>=r.length-.05||h.d>14)continue
     const c=r.at(h.s,h.offset),q=r.at(Math.min(r.length,h.s+.1),0),o=r.at(Math.max(0,h.s-.1),0),m=Math.hypot(q[0]-o[0],q[1]-o[1])
     // Only the street alongside counts; the corner trims the other one.
     if(Math.hypot(c[0]-p[0],c[1]-p[1])>.35||Math.abs((q[0]-o[0])*d[0]+(q[1]-o[1])*d[1])/m<.75)continue
     const v=outer(r,h.s,h.offset<0?-1:1)-h.d
     if(v>.05)need.push([u/l,v+.12])
   }
 }
 if(!need.length)return [0,0]
 let best
 for(let s=0;s<=2.6;s+=.05){
   const e=Math.max(0,...need.map(([t,v])=>t<.001?v>s+1e-9?99:0:(v-s*(1-t))/t))
   if(e<=2.6&&(!best||s+e<best[0]+best[1]))best=[+s.toFixed(2),+e.toFixed(2)]
 }
 return best??[Math.max(...need.map(n=>n[1])),Math.max(...need.map(n=>n[1]))].map(v=>+v.toFixed(2))
}
console.log(JSON.stringify(JSON.parse(read(0,'utf8')).map(retiro)))
