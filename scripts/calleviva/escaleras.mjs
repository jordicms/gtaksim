// Escaleras y rampas para las puertas que quedan en alto en las urbanizaciones.
// Mide cada puerta tal como se dibuja, busca por dónde bajan los peldaños sin
// pisar casas, vasos, cierres, calles ni llegadas, y escribe el resultado.
import {writeFileSync} from 'node:fs'
import {map,height,edificios,aAgua,aCierre,aPuerta,aCoche,aLlegada,aCalle,enAcera,ajeno,reja} from '../laderas/ciudad.mjs'
import {zonas,casilla} from '../laderas/zonas.mjs'
import {laderas} from '../../src/laderas/plan.js'
import {cityBlocks} from '../../src/cityBlocks.js'
import {recipe} from '../../src/blocks.js'
import {arbolado,casillasMedidas} from '../../src/flora/arbolado.js'
import {outer} from '../../src/viario/curbs.js'
import {HUELLA,TABICA,FONDO,sueloVisto} from '../../src/calleviva/peldanos.js'

const suya=new Map(Object.entries(zonas).flatMap(([n,z])=>z.casillas.map(c=>[c,n])))
const caja=(x0,x1,z0,z1,n)=>{for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++)if(!suya.has(i+','+j))suya.set(i+','+j,n)}
caja(-20,-16,13,19,'montornes');caja(-7,-1,11,14,'heliopolis')
const {fronts,buildings}=cityBlocks(map)
const visto=sueloVisto(height)
const aCuerpo=reja([...edificios,...buildings].map(b=>b.p),3),aBancal=reja(laderas(map).solidos.map(b=>b.p),3)
const aArbol=reja(casillasMedidas().flatMap(k=>{const [i,j]=k.split(',').map(Number);return arbolado(i*180,j*180)}).map(a=>[[a.x,a.z]]),3)
// La acera entera de cada calle medida, hasta su fondo: puntos cada medio metro.
const fondos=new Map()
for(const l of map.street.viario.lots)for(const r of l.runs.values())for(let s=.25;s<r.length;s+=.5)for(const k of [-1,1]){
 const w=outer(r,s,k),p=r.at(s,k*w/2),c=Math.floor(p[0]/12)+','+Math.floor(p[1]/12)
 if(!fondos.has(c))fondos.set(c,[]);fondos.get(c).push([...p,r.angle(s),w/2+.15])
}
// Dentro de una franja si está a menos de un cuarto de metro a lo largo y de medio ancho a través.
const enVia=(x,z)=>{
 const i=Math.floor(x/12),j=Math.floor(z/12)
 for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)for(const [u,v,g,w]of fondos.get(a+','+b)??[]){
   const X=x-u,Z=z-v;if(Math.abs(X)+Math.abs(Z)>12)continue
   const d=X*Math.cos(g)+Z*Math.sin(g);if(Math.abs(d)<w&&X*X+Z*Z-d*d<.08)return true
 }
 return false
}
const GARAJE=new Set(['seccional','chapa']),VENTANA=new Set(['reja','ojo'])
const area=p=>p.reduce((t,a,i)=>{const b=p[(i+1)%p.length];return t+a[0]*b[1]-a[1]*b[0]},0)

const altas=[]
let miradas=0
for(const b of buildings){
 const c=[0,1].map(k=>b.p.reduce((t,q)=>t+q[k],0)/b.p.length),z=suya.get(casilla(...c));if(!z)continue
 const t=recipe([b],0,0,height,()=>40,fronts).group[0];if(!t?.elevations)continue
 const g=Math.sign(area(t.p))
 for(const [k,e] of Object.entries(t.elevations)){
   const a=t.p[k],q=t.p[(+k+1)%t.p.length],l=Math.hypot(q[0]-a[0],q[1]-a[1]);if(l<.8)continue
   const u=[(q[0]-a[0])/l,(q[1]-a[1])/l],n=[u[1]*g,-u[0]*g],cara=[]
   for(const [j,o] of (e.ground??[]).entries()){
     if((o[3]??1)>.25||VENTANA.has(o[2]))continue
     // La posición se mide mirando la casa desde la calle: del final del lado al principio.
     const s=((t.fronts?.[k]?.side??-1)<0?1-o[0]:o[0])*l,umbral=(e.floors?.[j]??t.base)+o[3];miradas++
     cara.push({z,a,u,n,l,s,w:o[1],umbral,garaje:GARAJE.has(o[2])})
   }
   cara.sort((p,q)=>p.s-q.s)
   // Dos puertas casi juntas y al mismo nivel comparten rellano.
   const juntas=[]
   for(const p of cara){
     const v=juntas.at(-1),lo=p.s-p.w/2,hi=p.s+p.w/2,h=visto(...[0,1].map(i=>a[i]+u[i]*p.s+n[i]*.7))
     const salto=p.umbral-h
     if(v&&!p.garaje&&!v.garaje&&lo-v.hi<.9&&Math.abs(v.umbral-p.umbral)<.2&&(salto>.1||v.salto>.28)){v.hi=hi;v.umbral=Math.min(v.umbral,p.umbral);v.salto=Math.max(v.salto,salto)}
     else juntas.push({...p,lo,hi,salto})
   }
   for(const p of juntas)if(p.salto>(p.garaje?.12:.28))altas.push({...p,otras:cara.filter(o=>o.s<p.lo||o.s>p.hi)})
 }
}
const puestas=[],libreDeOtras=(x,z)=>puestas.every(q=>{const d=(x-q.x)*q.n[0]+(z-q.z)*q.n[1],s=(x-q.x)*q.u[0]+(z-q.z)*q.u[1];return d<-.1||d>q.D+.1||s<q.S0-.1||s>q.S1+.1})
const motivos={}
const estorba=(x,z)=>aCuerpo(x,z)<.04?'casa':aAgua(x,z)<.45?'agua':aBancal(x,z)<.1?'bancal':aCierre(x,z)<.3?'cierre':aPuerta(x,z)<.1?'cancela':
 aCalle(x,z)<.35||enAcera(x,z,.1)?'calle':aCoche(x,z)<2.6?'coche':aArbol(x,z)<.4?'árbol':aLlegada(x,z)<1.3?'llegada':ajeno(x,z)?'ajeno':!libreDeOtras(x,z)?'otra':enVia(x,z)?'calle':null
const libre=(t,s0,s1,d0,d1)=>{
 for(let s=s0;s<=s1+1e-6;s+=Math.max(.05,(s1-s0)/Math.ceil((s1-s0)/.35)))for(let d=d0;d<=d1+1e-6;d+=Math.max(.05,(d1-d0)/Math.ceil((d1-d0)/.3))){
   const m=estorba(t.a[0]+t.u[0]*s+t.n[0]*d,t.a[1]+t.u[1]*s+t.n[1]*d);if(m)return m
 }
}
const suelo=(t,s,d)=>visto(t.a[0]+t.u[0]*s+t.n[0]*d,t.a[1]+t.u[1]*s+t.n[1]*d)
let rampas=0
for(const t of altas.sort((p,q)=>q.salto-p.salto)){
 const m=.14,lo=t.lo-m,hi=t.hi+m,y=t.umbral-.02
 let mejor=null,porque
 const prueba=(modo,n,S0,S1,D)=>{
   const p=libre(t,S0,S1,.14,D);if(p){porque??=p;return}
   const coste=n+(modo?1.5:0);if(!mejor||coste<mejor.coste)mejor={modo,n,S0,S1,D,coste}
 }
 if(t.garaje){
   const L=Math.max(.8,Math.min(4,t.salto/.17));prueba(9,L,lo,hi,L)
 }else for(const modo of [0,1,-1]){
   let n=0
   // Cuántos peldaños hacen falta hasta que el terreno alcanza al último.
   for(;n<16;n++){
     const q=modo?suelo(t,(modo>0?hi:lo)+modo*n*HUELLA+modo*.12,FONDO/2):suelo(t,(lo+hi)/2,FONDO+n*HUELLA+.12)
     if(y-n*TABICA-q<TABICA+.03)break
   }
   if(n>15){porque??='alta';continue}
   const S0=modo<0?lo-n*HUELLA:lo,S1=modo>0?hi+n*HUELLA:hi
   if(modo&&t.otras.some(o=>o.s+o.w/2>S0&&o.s-o.w/2<S1)){porque??='tapa otra puerta';continue}
   prueba(modo,n,S0,S1,modo?FONDO:FONDO+n*HUELLA)
 }
 if(!mejor){motivos[porque]=(motivos[porque]??0)+1;continue}
 if(mejor.modo===9)rampas++
 const c=(lo+hi)/2,x=t.a[0]+t.u[0]*c,z=t.a[1]+t.u[1]*c
 puestas.push({x,z,n:t.n,u:t.u,S0:mejor.S0-c,S1:mejor.S1-c,D:mejor.D,z0:t.z,
   fila:[x*100,z*100,Math.atan2(t.n[1],t.n[0])*1e4,(hi-lo)*50*(t.u[0]*-t.n[1]+t.u[1]*t.n[0]>0?1:-1),y*100,mejor.modo,mejor.modo===9?mejor.n*100:mejor.n].map(Math.round)})
}
puestas.sort((p,q)=>p.x-q.x||p.z-q.z)
writeFileSync(new URL('../../src/calleviva/escalerasDatos.js',import.meta.url),
 '// Generado por scripts/calleviva/escaleras.mjs. No editar.\n// Centro del umbral en X y Z (cm), hacia dónde sale (diezmilésimas de radián), medio\n// ancho con el signo del lado, altura del rellano (cm), modo y peldaños.\n// Modo: 0 de frente, 1 y -1 a lo largo de la fachada, 9 rampa (largo en cm).\nexport const escaleras=`'+puestas.map(p=>p.fila.join(' ')).join('\n')+'`\n')
const zona={};for(const p of puestas)zona[p.z0]=(zona[p.z0]??0)+1
console.log(miradas,'puertas miradas;',altas.length,'en alto;',puestas.length,'con acceso, de ellas',rampas,'rampas;',puestas.reduce((s,p)=>s+(p.fila[5]===9?0:p.fila[6]),0),'peldaños')
console.log(zona,'sin sitio:',motivos)
