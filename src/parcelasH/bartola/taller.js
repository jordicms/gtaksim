import plano from './plano.js'
import {barrio,teja} from '../../parcelasG/taller.js'
import {lienzos} from '../../parcelasC/casco/fachada.js'
export {F,E,lados,ciego,vanos,casa} from '../../parcelasG/taller.js'
const zona=barrio(plano)
export const {lotes,finca}=zona
// Los cuerpos principales llevan siempre teja; `tejas` añade los bajos que también.
export const villa=(cp,fuente,{tejas=[],...s})=>{
 const vs=lotes.get(cp),alto=Math.max(...vs.map(v=>v.levels))
 return zona.villa(cp,fuente,{...s,tejas:[...vs.filter(v=>v.levels>=alto&&v.area>=22&&!s.vol?.[v.bu]?.azotea).map(v=>v.bu),...tejas]})
}
export const TEJA='#b98468',NUEVA='#c98a5e',CLARA='#cbb093',BLANCO='#f5f3ec',PARDO='#6b4a36',NEGRO='#34383a',PIEDRA='#b9a08c',RODENO='#8d5a50'

// El Catastro da plantas y alturas que no son las de la foto: aquí van las vistas. El
// número de plantas del plano sigue en la clave, que es como se reconoce cada volumen.
const vistas=new Map()
export function alza(cp,cambios){
 for(const v of lotes.get(cp)){
   const c=cambios[v.bu]
   if(c){vistas.set(v.bu,{plano:v.levels,storeys:c});v.levels=c[0]}
 }
 // Lo que asomaba por encima de un cuerpo que ahora es igual de alto queda tapado.
 const subidos=lotes.get(cp).filter(v=>cambios[v.bu])
 for(const v of subidos)for(const r of lienzos(v))if(r.c==='t'){
   const [x,z]=r.mid,a=r.mira*Math.PI/180,p=[x+Math.sin(a)*.6,z-Math.cos(a)*.6]
   if(subidos.some(o=>o!==v&&o.levels>=v.levels&&dentro(o.ring,p)))for(const i of r.edges)v.kinds[i]={c:'m',from:0}
 }
}
const dentro=(ring,[x,z])=>{
 let c=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [a,b]=ring[i],[e,f]=ring[j];if(b>z!==f>z&&x<(e-a)*(z-b)/(f-b)+a)c=!c}
 return c
}
export const filas=()=>zona.filas().map(teja).map(([bu,i,clave,fuente,spec])=>{
 const v=vistas.get(bu)
 return v?[bu,i,clave.replace(/\/\d+$/,'/'+v.plano),fuente,{...spec,storeys:v.storeys}]:[bu,i,clave,fuente,spec]
})
