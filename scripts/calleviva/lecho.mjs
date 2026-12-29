// Busca dónde la malla del terreno, de seis metros, sale por encima de una calzada y apunta
// cuánto hay que bajar cada esquina. Escribe src/calleviva/lechoDatos.js.
// Las obras con malla propia (pasos, puentes, muros y la carretera del Desert) quedan fuera, salvo
// las tierras de la autopista: allí se bajan los vértices sueltos que tapan otra calle.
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
import {mallaFina,cercaObra,obraDe} from '../../src/viario/n340/nivel.js'
import {obraAP} from '../../src/viario/ap7/nivel.js'
import {sueloN340} from '../../src/viario/n340/terreno.js'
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
// Malla fina de la autopista: los triángulos de cada celda, con la cota sin rebajar.
const finas=new Map(),caras=(cx,cz)=>{
 const k=cx+','+cz;if(finas.has(k))return finas.get(k)
 const l=[],tri=(...p)=>l.push(p.slice(0,3).map(([x,y,z])=>[x,y+(x%1.5||z%1.5?0:bajoCalzada(x,z)),z]))
 sueloN340({tri,quad(){}},cx,cz,'#ffffff',height);finas.set(k,l);return l
}
const cara=([a,b,c],x,z)=>{const D=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(!D)return
 const l=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/D,m=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/D
 if(l>=0&&m>=0&&l+m<=1)return l*a[1]+m*b[1]+(1-l-m)*c[1]}
let sueltos=0
for(const r of map.roads){
 if(r.walk||r.rail||r.foot||r.bridge||r.tunnel)continue
 for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.1)continue
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,m=r.w/2+.1
   for(let s=0;s<=l;s+=.5)for(let k=-4;k<=4;k++){
     const x=a[0]+u*s-v*m*k/4,z=a[1]+v*s+u*m*k/4,cx=Math.floor(x/6)*6,cz=Math.floor(z/6)*6
     if(!cercaObra(x,z)||obraDe(cz+3,cx+3)!==obraAP||!mallaFina(cx+3,cz+3,height.natural)||obraAP.cerca(x,z)?.some(h=>h.e<.6))continue
     const y=height(x,z)
     for(const t of caras(cx,cz)){
       const c=cara(t,x,z);if(c===undefined)continue
       const q=c-y+HOLGURA;if(q<=0||q>TOPE)continue
       for(const [p,,o] of t)if(!(p%1.5)&&!(o%1.5)){const key=p+','+o;if(!baja.has(key))sueltos++;baja.set(key,Math.max(baja.get(key)??0,q))}
       vias.set(r.id,Math.max(vias.get(r.id)??0,q))
     }
   }
 }
}
console.log(sueltos,'vértices de la malla de la autopista')
// Junto a la carretera del Desert la malla es de tres metros, en abanico (src/region.js). Allí
// solo se baja lo que de verdad asoma.
const abanico=(x,z)=>{
 const k='a'+x+','+z;if(finas.has(k))return finas.get(k)
 const l=[],e=[[x,z],[x,z+6],[x+6,z+6],[x+6,z]],c=pt(x+3,z+3)
 e.forEach((a,j)=>{const b=e[(j+1)%4],m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   if(corridor.distance(...m)<11){const q=pt(...m);l.push([c,pt(...a),q],[c,q,pt(...b)])}else l.push([c,pt(...a),pt(...b)])})
 finas.set(k,l);return l
}
let cuestas=0
for(const r of map.roads){
 if(r.walk||r.rail||r.foot||r.bridge||r.tunnel)continue
 for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.1)continue
   const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,m=r.w/2
   for(let s=0;s<=l;s+=.5)for(let k=-4;k<=4;k++){
     const x=a[0]+u*s-v*m*k/4,z=a[1]+v*s+u*m*k/4,cx=Math.floor(x/6)*6,cz=Math.floor(z/6)*6
     if(corridor.distance(cx+3,cz+3)>=14||cercaObra(x,z))continue
     for(const t of abanico(cx,cz)){
       const c=cara(t,x,z),q=c-height(x,z);if(!(q>0&&q<TOPE))continue
       for(const [p,,o] of t){const key=p+','+o;if(!baja.has(key))cuestas++;baja.set(key,Math.max(baja.get(key)??0,q+.02))}
     }
   }
 }
}
console.log(cuestas,'vértices junto a la carretera del Desert')
const filas={};let n=0
for(const [k,q] of [...baja].map(([k,q])=>[k.split(',').map(Number),q]).sort((a,b)=>a[0][0]-b[0][0]||a[0][1]-b[0][1])){
 if(q>.3&&casa(k[0],k[1],2))casas++
 ;(filas[k[0]]??=[]).push(k[1],Math.ceil(q*100-1e-4));n++
}
writeFileSync('src/calleviva/lechoDatos.js','// Lo escribe scripts/calleviva/lecho.mjs. x: [z, centímetros, …]\nexport const nodos={\n'+Object.entries(filas).map(([x,l])=>` '${x}':[${l}]`).join(',\n')+'\n}\n')
console.log(n,'esquinas;',altos,'muestras de más de',TOPE,'m sin tocar;',casas,'junto a una casa')
console.log([...vias].sort((a,b)=>b[1]-a[1]).map(([id,q])=>id+' '+q.toFixed(2)).join(' · '))
