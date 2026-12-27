// Repasa lo ya plantado con las reglas de encaje.mjs, sin volver a medir copas.
//   node scripts/laderas/repasar.mjs [--mira] zona…
import {readFileSync,writeFileSync} from 'node:fs'
import {map,aCierre} from './ciudad.mjs'
import {encaje} from './encaje.mjs'
const encaja=encaje(map,aCierre)
const zonas=process.argv.slice(2).filter(z=>!z.startsWith('--')),mira=process.argv.includes('--mira')
const B='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',especies=['pino','olivo','mata','naranjo','joven','cipres']
for(const zona of zonas){
 const url=new URL(`../../src/flora/plantado/${zona}.js`,import.meta.url),cuenta={}
 const texto=readFileSync(url,'utf8').replace(/'(-?\d+),(-?\d+)':'([^']*)'/g,(_,i,j,t)=>{
   const v=n=>(B.indexOf(t[n])*64+B.indexOf(t[n+1]))/4096*180
   let o=''
   for(let n=0;n<t.length;n+=7){
     const e=especies[+t[n+4]],r=B.indexOf(t[n+6])/10,c=encaja(i*180+v(n),j*180+v(n+2),e,r)
     const q=cuenta[e]??={hay:0,fuera:0,menor:0,otra:0};q.hay++
     if(!c){q.fuera++;continue}
     const s=c.especie===e,m=Math.min(B.indexOf(t[n+6]),Math.floor(c.r*10+.001))
     if(!s)q.otra++;else if(m<B.indexOf(t[n+6]))q.menor++
     o+=t.slice(n,n+4)+especies.indexOf(c.especie)+t[n+5]+B[m]
   }
   return `'${i},${j}':'${o}'`
 })
 if(!mira)writeFileSync(url,texto)
 console.log(zona,JSON.stringify(cuenta))
}
