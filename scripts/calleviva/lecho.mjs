// Busca dónde la malla del terreno, de seis metros, sale por encima de una calzada y apunta
// cuánto hay que bajar cada esquina. Escribe src/calleviva/lechoDatos.js.
// Las obras con malla propia (pasos, puentes, muros y la carretera del Desert) quedan fuera.
import {readFileSync,writeFileSync} from 'node:fs'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {terrainBed} from '../../src/terrain.js'
import {buildingIndex} from '../../src/geo.js'
import {bajoCalzada} from '../../src/calleviva/lecho.js'
import {cercaDesnivel} from '../../src/viario/d1/rasante.js'
import {cercaPaso} from '../../src/viario/d8/rasante.js'
import {cercaMontornes} from '../../src/viario/h2/rasante.js'
import {cercaPretil} from '../../src/viario/c9/rasante.js'
import {cercaTalud} from '../../src/viario/c8/terraplen.js'
import {mallaFina} from '../../src/viario/n340/nivel.js'
const map=JSON.parse(readFileSync('data/benicassim.json'));linkAirport(map)
const height=survey(map).height,{corridor}=height,casa=buildingIndex(map.buildings)
const HOLGURA=.05,TOPE=1.3
const base=new Map(),pt=(x,z)=>{const k=x*100000+z;let p=base.get(k);if(!p)base.set(k,p=[x,height.lecho(x,z)+bajoCalzada(x,z)-.23,z]);return p}
const propia=(u,v)=>corridor.distance(u,v)<17||cercaTalud(u,v,9)||cercaPretil(u,v,9)||cercaDesnivel(u,v,9)||cercaPaso(u,v,9)||cercaMontornes(u,v)||mallaFina(u,v,height.natural)
const baja=new Map(),vias=new Map(),obra=new Map();let altos=0,casas=0
for(const r of map.roads){
 if(r.walk||r.rail||r.foot||r.bridge||r.tunnel)continue
 for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.1)continue
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,m=r.w/2+.2
   for(let s=0;s<=l;s+=.75)for(let k=-3;k<=3;k++){
     const x=a[0]+u*s-v*m*k/3,z=a[1]+v*s+u*m*k/3,q=terrainBed(x,z,pt)-height(x,z)+HOLGURA
     if(q<=0)continue
     const cx=Math.floor(x/6)*6,cz=Math.floor(z/6)*6,c=cx+','+cz
     if(!obra.has(c))obra.set(c,propia(cx+3,cz+3))
     if(obra.get(c))continue
     if(q>TOPE){altos++;continue}
     const lado=(x-cx)>(z-cz)?[cx+6,cz]:[cx,cz+6]
     for(const [n,o] of [[cx,cz],[cx+6,cz+6],lado]){const key=n+','+o;baja.set(key,Math.max(baja.get(key)??0,q))}
     vias.set(r.id,Math.max(vias.get(r.id)??0,q))
   }
 }
}
const filas={};let n=0
for(const [k,q] of [...baja].map(([k,q])=>[k.split(',').map(Number),q]).sort((a,b)=>a[0][0]-b[0][0]||a[0][1]-b[0][1])){
 if(q>.3&&casa(k[0],k[1],2))casas++
 ;(filas[k[0]]??=[]).push(k[1],Math.ceil(q*100));n++
}
writeFileSync('src/calleviva/lechoDatos.js','// Lo escribe scripts/calleviva/lecho.mjs. x: [z, centímetros, …]\nexport const nodos={\n'+Object.entries(filas).map(([x,l])=>` '${x}':[${l}]`).join(',\n')+'\n}\n')
console.log(n,'esquinas;',altos,'muestras de más de',TOPE,'m sin tocar;',casas,'junto a una casa')
console.log([...vias].sort((a,b)=>b[1]-a[1]).map(([id,q])=>id+' '+q.toFixed(2)).join(' · '))
