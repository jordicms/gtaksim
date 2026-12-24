// Une la revisión a ojo (piscinas.json) con los vasos medidos y escribe
// src/laderas/piscinasDatos.js. Da a cada una el solado que cabe entre la casa,
// el linde y la calle, y avisa de la que no quepa.
//   node scripts/laderas/piscinas.mjs vasos.json
import {readFileSync,writeFileSync} from 'node:fs'
import {data,plots,dentro,alBorde,aCasa,aCierre,aCalle,aLlegada,ajeno,enAcera} from './ciudad.mjs'
import {partyWalls} from '../../src/partyWalls.js'
import {segment} from '../../src/geo.js'
// Los setos y muros entre vecinos: el solado se estrecha antes de cortarlos.
const setos=partyWalls(data).runs.map(r=>[r.point(0),r.point(r.length)])
const aSeto=a=>Math.min(...setos.map(([b,c])=>segment(...a,b,c).d))
const R=JSON.parse(readFileSync(new URL('piscinas.json',import.meta.url))),vasos=JSON.parse(readFileSync(process.argv[2]))
const fino=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.5);return Array.from({length:n},(_,j)=>[a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])})
const holgura=p=>{
 const q=fino(p),casa=Math.min(...q.map(a=>aCasa(...a))),valla=Math.min(...q.map(a=>aCierre(...a))),calle=Math.min(...q.map(a=>aCalle(...a)))
 const finca=plots.findIndex(f=>f&&q.every(a=>dentro(f,...a)))
 return {casa,valla,calle,finca,seto:Math.min(...q.map(aSeto)),linde:finca<0?0:Math.min(...q.map(a=>alBorde(plots[finca],...a))),mal:q.some(a=>ajeno(...a)||aLlegada(...a)<1.5||enAcera(...a,.2))}
}
const cabe=h=>h.casa>.3&&h.valla>.35&&h.calle>.8&&!h.mal
const solado=h=>Math.max(0,Math.min(1.4,Math.floor((Math.min(h.casa-.3,h.valla-.45,h.calle-.8,h.seto-.3)-.05)*10)/10))
const di=(n,p,h)=>console.log(cabe(h)?'  bien':'  NO  ',n,p[0].map(Math.round).join(),'casa',h.casa.toFixed(1),'valla',h.valla.toFixed(1),'calle',h.calle.toFixed(1),'linde',h.linde.toFixed(1),'finca',h.finca,h.mal?'reservado':'')
const movidas=[],nuevas=[]
for(const [i,dx,dz] of R.movidas){
 const p=data.pools[i].map(([x,z])=>[x+dx,z+dz]),h=holgura(p);di('movida '+i,p,h)
 if(cabe(h))movidas.push([i,dx,dz,solado(h)])
}
// Están en la ortofoto, pero el juego deduce la valla de esa casa y la quitaría entera.
const trasValla=p=>R.trasValla.some(([x,z])=>Math.hypot(p.reduce((t,a)=>t+a[0],0)/p.length-x,p.reduce((t,a)=>t+a[1],0)/p.length-z)<1.5)
for(const p of vasos){const h=holgura(p);h.mal||=trasValla(p);di('nueva',p,h);if(cabe(h))nuevas.push([solado(h),p])}
const j=v=>JSON.stringify(v)
writeFileSync(new URL('../../src/laderas/piscinasDatos.js',import.meta.url),`// Generado por scripts/laderas/piscinas.mjs. No editar.
export const quitadas=${j(R.quitadas)}
// Piscina, lo que se mueve en X y en Z, y el solado que cabe a su alrededor.
export const movidas=${j(movidas)}
// Solado y contorno.
export const nuevas=${j(nuevas)}
`)
console.log(movidas.length,'movidas',nuevas.length,'nuevas')
