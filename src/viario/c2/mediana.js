import {seto,box} from '../../art.js'
import {dist,move,yaw} from '../../geo.js'
import {bordillo} from '../glorieta.js'
import {setos} from './secciones.js'

// Mediana de Carles Sarthou. Al oeste de la glorieta, un seto corrido de un metro
// entre las dos calzadas, con farolas de doble brazo. Al este, un jardín con tres
// palmeras canarias. El seto se abre en las cebras y ante Torre d'en Doménec, la Font de la
// Bartola y la Font de la Parreta. Extremos y pies leídos en la ortofoto (PNOA), en X, ±0,5 m.
const mar=37524041,monte=23958842,este=24002474,oeste=24002475
const farolas=[-766.9,-731.8,-710.2,-647.8,-618,-580.8,-550.9]
const jardin=[-437,-405]
const canarias=[[-434.2,-609.5,4.6],[-428.7,-609.4,5.1],[-409.6,-607.7,4.4]]
const matas=[[-422,-608.5],[-418,-609.4],[-414.5,-610.6]]

// El centro entre las dos calzadas, que no van a la misma distancia en todo el tramo.
const medio=(run,x)=>{
 const a=run(mar),b=run(monte),p=a.at(a.chain(x)),q=b.at(b.chain(x))
 return [(p[0]+q[0])/2,(p[1]+q[1])/2]
}
const pasos=(a,b,paso)=>{const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
const banda=(p,q,w)=>{const a=yaw(p,q);return [move(p,a,0,-w/2),move(q,a,0,-w/2),move(q,a,0,w/2),move(p,a,0,w/2)]}
// Contorno del jardín, a 0,8 m del borde de cada calzada.
const orilla=(run,id,d)=>pasos(...jardin,4).map(x=>{const r=run(id);return r.at(r.chain(x),d)})
const lados=run=>[orilla(run,este,-2.9),orilla(run,oeste,-2.9)]

export function isletas({runs}){
 const run=id=>runs.get(id)
 if(!run(mar)||!run(este))return []
 const [n,s]=lados(run)
 return [...setos.flatMap(([a,b])=>pasos(a,b,12).map(x=>medio(run,x)).slice(1).map((q,i)=>banda(medio(run,pasos(a,b,12)[i]),q,1.1))),
   ...n.slice(1).map((q,i)=>[n[i],q,s[i+1],s[i]])]
}
export function farolasMediana({run,add}){
 if(!run(mar))return
 for(const x of farolas){const r=run(mar);add('mast',medio(run,x),r.angle(r.chain(x)))}
}
export function dibujaMediana({viario,height,batch,props,paving,gravel}){
 const run=id=>viario.runs.get(id)
 if(!batch||!run(mar)||!run(este))return
 const pieza=(g,c,p,a,y,w,h,l)=>batch.add(g,c,p[0],height(...p)+y,p[1],w,h,l,-a)
 // Bordillo claro y seto recortado, en paños que siguen la curva.
 for(const [a,b] of setos){
   const x=pasos(a,b,3)
   for(let i=1;i<x.length;i++){
     const p=medio(run,x[i-1]),q=medio(run,x[i]),l=dist(p,q),g=yaw(p,q),m=[(p[0]+q[0])/2,(p[1]+q[1])/2]
     pieza(box,'#d8d3c4',m,g,-.05,1.24,.5,l+.02)
     pieza(seto,i%3?'#6f8a45':'#68833f',m,g,.62+.02*(i%2),1,.94,l+.03)
   }
 }
 const [n,s]=lados(run),en=([x,z],h)=>[x,height(x,z)+h,z]
 for(let i=1;i<n.length;i++)gravel.quad(en(n[i-1],.14),en(n[i],.14),en(s[i],.14),en(s[i-1],.14),'#a08c66')
 bordillo({paving,height},[...n,...s.slice().reverse()],{cerrado:true,alto:.17,paso:4})
 // Seto bajo al borde y matas sueltas por dentro.
 for(const [f,k] of [[n,1],[s,-1]])for(let i=1;i<f.length;i++){
   const g=yaw(f[i-1],f[i]),m=move([(f[i-1][0]+f[i][0])/2,(f[i-1][1]+f[i][1])/2],g,0,(f[0][0]<f[1][0]?1:-1)*k*.75)
   pieza(seto,i%2?'#7b9450':'#728c49',m,g,.38,.62,.56,dist(f[i-1],f[i])-.1)
 }
 for(const [i,p] of matas.entries())pieza(seto,'#8a9a55',p,i*.8,.5,1.3,.8,1.2)
 for(const [x,z,h] of canarias)props?.palmeral?.planta({x,y:height(x,z)+.1,z,h,especie:'canaria',talla:.85,giro:x*1.7})
}
