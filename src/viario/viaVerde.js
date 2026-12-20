import {ribbon} from '../ribbon.js'
import {dist,segment,yaw,move} from '../geo.js'

// Dos trazas de la antigua explanación. Caminantes y bicicletas conservan
// el desnivel del terreno. Ninguna de las dos se entrega al tráfico rodado.
export const viaVerde=[390463584,878923041]
export function sendas(plan){
 const links=[]
 for(const [i,id] of viaVerde.entries()){
   const p=plan.footpaths.get(id)
   if(p)links.push({id,p,w:i?3.58:2.55,via:true,arena:i===1})
 }
 return links
}

export function pisoSenda(plan,links){
 const previo=plan.pavement
 const indexed=links.map(({p,w})=>{
   const x=p.map(([x])=>x),z=p.map(([,z])=>z)
   return {p,d:w/2,lo:Math.min(...x)-w,hi:Math.max(...x)+w,sur:Math.max(...z)+w,norte:Math.min(...z)-w}
 })
 plan.links=links
 plan.pavement=(x,z)=>{
   const y=previo(x,z)
   if(y)return y
   for(const {p,d,lo,hi,sur,norte} of indexed){
     if(x<lo||x>hi||z<norte||z>sur)continue
     for(let i=1;i<p.length;i++)if(segment(x,z,p[i-1],p[i]).d<=d)return .02
   }
   return 0
 }
}

export function dibujaSendas({viario,strip,paving,asphalt,gravel,paint,height}){
 for(const {p,w,arena,bisbe,via} of viario.links){
   if(via&&!arena){
     // El mismo corte transversal cierra el asfalto y sus dos cantos.
     // Dos rectángulos independientes abrían cuñas de arena en curva.
     ribbon(p,w,2.18,q=>{
       const punto=(s,d,h)=>{
         const [x,z]=q(s,d)
         return [x,height(x,z)+h,z]
       }
       const banda=(layer,a,b,y,color)=>layer.quad(punto(0,a,y),punto(1,a,y),punto(1,b,y),punto(0,b,y),color,.36,1)
       banda(asphalt,-1,1,.02,'#dedede')
       for(const k of [-1,1])banda(paint,k*(1-.226/w),k*(1-.014/w),.033,'#e1ddc7')
     })
     continue
   }
   for(let i=1;i<p.length;i++){
     const a=p[i-1],b=p[i],l=dist(a,b),n=Math.ceil(l/2.2),ang=yaw(a,b)
     for(let j=0;j<n;j++){
       const desde=move(a,ang,l*j/n),hasta=move(a,ang,l*(j+1)/n)
       const color=arena?'#bea987':bisbe?'#b46b57':j%4?'#d2cabe':'#c6b59b'
       strip(arena?gravel:paving,desde,hasta,w,0,.02,color,via?.046:.006)
     }
   }
 }
}
