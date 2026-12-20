// Desde la raíz. DIR opcional guarda los CSV en un directorio ya creado.
// --pie recorre líneas de referencia a paso fijo. Ante un árbol o un
// banco buscamos un camino continuo con el radio del personaje a cada
// lado. Los extremos de cada desvío se recorren también, a pie.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {dist,yaw} from '../../src/geo.js'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {jump} from '../../src/trips.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario:{d1}}=map.street=survey(map)
const s=simulation(map)
const f=(n,d=2)=>Number(n.toFixed(d)),fp=p=>p.map(x=>f(x))
function csv(archivo,cabecera,filas){
 if(process.env.DIR)writeFileSync(join(process.env.DIR,archivo),
   cabecera+'\n'+filas.map(f=>f.join(',')).join('\n')+'\n')
}

const puntos=[]
for(const r of d1.runs.values())for(const k of [-1,1]){
 if(!(k<0?r.left:r.right))continue
 for(let t=1;t<r.length-1;t+=.5){
   const d=edge(r,t,k),out=outer(r,t,k)
   if(opening(r,t,k)||out-d<1.2)continue
   const c=d+Math.min(1,(out-d)/2)
   const p=r.at(t,k*c)
   if(s.walkable(p,.32))continue
   // El ajuste mínimo posible en esta sección (2,5 cm de resolución)
   // puede diferir del movimiento que permite pasar todo el grupo.
   let x,num=0
   for(let j=0;j<=2*Math.ceil((out-d)/.025);j++){
     const a=c+Math.ceil(j/2)*.025*(j%2?1:-1)
     if(a<d+.32||a>out-.32||!s.walkable(r.at(t,k*a),.32))continue
     x??=a
     num++
   }
   assert.notEqual(x,undefined,'Falta paso en '+r.id+' '+k+' '+t)
   puntos.push([r.id,k,t,...fp(p),...fp(r.at(t,k*x)),f(x-c,3),f(out-d),f(num*.025)])
 }
}
csv('desvios-acera.csv','via,lado,s_m,x_ocupado,z_ocupado,x_libre,z_libre,cambio_desde_eje_m,ancho_acera_m,ancho_centro_avatar_acumulado_aprox_m',puntos)
console.log(puntos.length,'puntos, ajuste puntual máximo',Math.max(0,...puntos.map(t=>Math.abs(t[7]))),'m')

// Unir las interrupciones a dos metros o menos y comprobar un metro
// a cada extremo. Muestreo 10 cm longitudinal por 5 cm transversal.
const grupos=[]
for(const [id,k,t] of puntos){
  let g=grupos.at(-1)
  if(!g||id!==g.id||k!==g.k||t-g.ts.at(-1)>2)grupos.push(g={id,k,ts:[]})
  g.ts.push(t)
}
let metros=0,cubiertos=0
const resumen=[]
for(const {id,k,ts} of grupos){
 const r=d1.runs.get(id),lo=Math.max(0,ts[0]-1),hi=Math.min(r.length,ts.at(-1)+1)
 const n=Math.ceil((hi-lo)/.1)
 let prev=new Map()
 for(let j=0;j<=n;j++){
   const t=lo+(hi-lo)*j/n
   const e=edge(r,t,k),b=outer(r,t,k),c=e+Math.min(1,(b-e)/2),next=new Map()
   const punto=d=>r.at(t,d*k)
   for(let i=Math.ceil((e+.32)/.05);i*.05<=b-.32;i++){
     const d=i*.05,q=punto(d)
     if(!s.walkable(q,.32))continue
     let mejor=j?Infinity:0,antes
     for(const z of [0,1,-1,2,-2,3,-3,4,-4]){
       if(!j)break
       const a=prev.get(i+z)
       if(!a)continue
       const coste=a.coste+.48*Math.abs(z)
       if(coste>=mejor)continue
       let ok=true
       for(let m=1;m<=Math.abs(z);m++){
        const d0=m/(Math.abs(z)+1),p=a.p.map((x,l)=>x+(q[l]-x)*d0)
        if(!s.walkable(p,.32)){ok=false;break}
       }
       if(ok){mejor=coste;antes=a}
     }
     if(Number.isFinite(mejor))next.set(i,{p:q,d,t,antes,coste:mejor+Math.abs(d-c)})
   }
   prev=next
   assert.ok(next.size,'Sin paso en '+id+' '+k+' a '+f(t)+' m')
 }
 const ruta=[]
 for(let a=[...prev.values()].sort((a,b)=>a.coste-b.coste)[0];a;a=a.antes)ruta.push(a.p)
 ruta.reverse()
 s.resetTrafficClock()
 jump(s,{point:[-272,938],walk:ruta[0],look:yaw(ruta[0],ruta[1]),time:943})
 assert.ok(s.foot&&dist(s.foot,ruta[0])<.01)
 let l=0
 for(const q of ruta){
   for(let j=0;dist(s.foot,q)>.005;j++){
     assert.ok(j<5,'Atasco en '+id+' '+k+' hacia '+q)
     const prev=s.foot.slice()
     s.angle=yaw(s.foot,q)
     s.tick(.05,{up:true,pace:Math.min(2,dist(s.foot,q)/.05)})
     assert.ok(s.foot&&s.walkable(s.foot,.32)&&dist(prev,s.foot)<.101)
     l+=dist(prev,s.foot)
   }
 }
 metros+=l
 cubiertos+=ts.length
 resumen.push([id,k,lo,hi,ts.length,f(l,3),...fp(ruta[0]),...fp(ruta.at(-1))])
}
assert.equal(cubiertos,puntos.length)
assert.equal(resumen.length,grupos.length)
csv('pasillos.csv','via,lado,desde_m,hasta_m,puntos_afectados,m_recorridos,x_inicio,z_inicio,x_fin,z_fin',resumen)
console.log(resumen.length,'desvíos,',cubiertos,'puntos superados en',f(metros,3),'m')
