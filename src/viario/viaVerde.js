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

export function dibujaSendas({viario,strip,paving,asphalt,gravel,paint}){
 for(const {p,w,arena,bisbe,via} of viario.links)for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],l=dist(a,b),n=Math.ceil(l/2.2),ang=yaw(a,b)
   for(let j=0;j<n;j++){
     const desde=move(a,ang,l*j/n),hasta=move(a,ang,l*(j+1)/n)
     const color=arena?'#bea987':bisbe?'#b46b57':j%4?'#d2cabe':'#c6b59b'
     if(via&&!arena){
       // Bordes claros, sin inventar una línea central o preferencias.
       strip(asphalt,desde,hasta,w,0,.02,'#dedede',.034)
       for(const k of [-1,1])strip(paint,desde,hasta,.106,k*(w/2-.06),.033,'#e1ddc7',.01)
     }else strip(arena?gravel:paving,desde,hasta,w,0,.02,color,via?.046:.006)
   }
 }
}
