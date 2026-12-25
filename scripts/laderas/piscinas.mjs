// Une la revisión a ojo (piscinas.json) con los vasos medidos y escribe
// src/laderas/piscinasDatos.js. Da a cada una el solado que cabe entre la casa,
// el linde y la calle, y avisa de la que no quepa.
//   node scripts/laderas/piscinas.mjs vasos.json
import {readFileSync,writeFileSync} from 'node:fs'
import {data,plots,dentro,alBorde,aCasa,aCierre,aCalle,aLlegada,ajeno,enAcera} from './ciudad.mjs'
import {partyWalls} from '../../src/partyWalls.js'
import {segment,collides} from '../../src/geo.js'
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
// La que no cabe tal cual se arrima lo justo, hasta tres metros, y si hace falta se
// encoge un poco: la casa del Catastro y la ortofoto no casan siempre al centímetro.
const saltos=[];for(let x=-3;x<=3;x+=.4)for(let z=-3;z<=3;z+=.4)if(Math.hypot(x,z)<=3)saltos.push([x,z])
saltos.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))
const libre=(p,m=0)=>{const q=fino(p);return q.every(a=>aCasa(...a)>.35+m)&&q.every(a=>aCierre(...a)>.4+m&&aCalle(...a)>.85+m)&&!q.some(a=>ajeno(...a)||aLlegada(...a)<1.5||enAcera(...a,.2))&&(f=>f>=0&&plots[f])(plots.findIndex(f=>f&&q.every(a=>dentro(f,...a))))}
const medio=p=>[0,1].map(i=>p.reduce((t,a)=>t+a[i],0)/p.length)
const redondea=v=>Math.round(v*10)/10
// Ni encima de otra piscina, vieja o recién puesta.
const otras=i=>[...data.pools.filter((_,j)=>j!==i&&!R.quitadas.includes(j)&&!R.movidas.some(q=>q[0]===j)),...nuevas.map(q=>q[1])]
function acomoda(p,m=0,i=-1){
 const [x,z]=medio(p),cerca=otras(i).filter(q=>Math.hypot(q[0][0]-x,q[0][1]-z)<30)
 for(const k of [1,.88,.76])for(const [dx,dz]of saltos){
   const q=p.map(a=>[redondea(x+(a[0]-x)*k+dx),redondea(z+(a[1]-z)*k+dz)])
   if(cerca.every(o=>fino(o).every(a=>fino(q).every(b=>Math.hypot(a[0]-b[0],a[1]-b[1])>1))&&!collides(o,x+dx,z+dz,0))&&libre(q,m))return {q,k,d:Math.hypot(dx,dz)}
 }
}
const estimadas=[],quitadas=[...R.quitadas]
const movidas=[],nuevas=[]
for(const [i,dx,dz] of R.movidas){
 const p=data.pools[i].map(([x,z])=>[x+dx,z+dz]),h=holgura(p);di('movida '+i,p,h)
 if(cabe(h))movidas.push([i,dx,dz,solado(h)])
 else{const a=acomoda(p,0,i);if(a){quitadas.push(i);nuevas.push([solado(holgura(a.q)),a.q]);estimadas.push([i,a.d.toFixed(1),a.k,...medio(a.q).map(Math.round)])}}
}
// Están en la ortofoto, pero el juego deduce la valla de esa casa y la quitaría entera.
const trasValla=p=>R.trasValla.some(([x,z])=>Math.hypot(p.reduce((t,a)=>t+a[0],0)/p.length-x,p.reduce((t,a)=>t+a[1],0)/p.length-z)<1.5)
for(const p of vasos){
 if(nuevas.some(q=>Math.hypot(...medio(q[1]).map((v,i)=>v-medio(p)[i]))<4))continue // el mismo vaso, medido dos veces
 const h=holgura(p);h.mal||=trasValla(p);di('nueva',p,h)
 if(cabe(h))nuevas.push([solado(h),p])
 // Detrás de una valla deducida va sin tumbonas ni escalerilla, y más adentro.
 else{const tras=trasValla(p),a=acomoda(p,tras?.6:0);if(a){nuevas.push([tras?0:solado(holgura(a.q)),a.q,...tras?[1]:[]]);estimadas.push(['nueva',a.d.toFixed(1),a.k,...medio(a.q).map(Math.round)])}}}
const j=v=>JSON.stringify(v)
writeFileSync(new URL('../../src/laderas/piscinasDatos.js',import.meta.url),`// Generado por scripts/laderas/piscinas.mjs. No editar.
export const quitadas=${j(quitadas)}
// Piscina, lo que se mueve en X y en Z, y el solado que cabe a su alrededor.
export const movidas=${j(movidas)}
// Solado, contorno y un 1 si está detrás de una valla deducida, que no debe quitarla.
export const nuevas=${j(nuevas)}
`)
console.log('acomodadas',estimadas.length);for(const e of estimadas)console.log('  ',...e)
console.log(movidas.length,'movidas',nuevas.length,'nuevas')
