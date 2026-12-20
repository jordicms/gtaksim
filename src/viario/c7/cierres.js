import {box} from '../../art.js'
import {dist,move,yaw} from '../../geo.js'

// Cierre visto desde ambos lados en V2–V3 y de frente en V20.
// La pequeña abertura inferior lleva reja. No hay paso peatonal.
export const muro=[-506.6,-1352.6]
// El nudo del GPS no representa la cara física. La franja blanca
// se ve sesgada respecto del eje, de X −510,52 a −502,00. Se toma
// la base al norte del canto visible, frente a la parcela 1567.
const brida=.145,base=d=>move([-506.48,-1353.011],brida,0,d)
const origen=[-658.9,-1246.2],rumbo=yaw(origen,[-716.2,-1283.5])
const tramos=[[-2.79,25.29,53.42],[2.84,25.29,54.44]]
const vallas=[[-2.79,53.42,63.8],[2.84,54.44,64.22]]
const punto=(s,d)=>move(origen,rumbo,s,d)
const banda=(p,q,w)=>{
 const a=yaw(p,q)
 return [move(p,a,0,-w/2),move(q,a,0,-w/2),move(q,a,0,w/2),move(p,a,0,w/2)]
}
export const solidos=[
 banda(base(-4.09),base(4.53),.251),
 ...tramos.map(([d,a,b])=>banda(punto(a,d),punto(b,d),.32)),
 ...vallas.map(([d,a,b])=>banda(punto(a,d),punto(b,d),.073))
]
export function cierres({height,batch}){
 const pieza=(p,a,y,w,h,l,c,t=0)=>batch.add(box,c,p[0],height(...p)+y,p[1],w,h,l,-a,t,0)
 const cal='#bca382',borde='#827569',acero='#939da1'
 const paño=(u,v,centro,alto,c=cal)=>pieza(base((u+v)/2),brida,centro,v-u,alto,.25,c)
 paño(-4.09,1.58,.603,1.31)
 paño(3.08,4.53,.603,1.31)
 paño(1.58,3.08,.907,.701)
 paño(-4.1,4.54,1.28,.071,borde)
 for(let i=0;i<11;i++)pieza(base(1.61+.143*i),brida,.28,.031,.58,.04,'#61615e')
 paño(1.58,3.08,.31,.033,'#61615e')
 // Continuación exacta de los dos pretiles de C6 y tramo final de valla.
 for(const t of [...tramos,...vallas]){
   const [d,a,b]=t,final=vallas.includes(t)
   const n=Math.ceil((b-a)/(final?2.36:1.78)),l=(b-a)/n
   for(let j=0;j<n;j++){
     const s=a+j*l,p=punto(s+l/2,d)
     const ang=Math.atan2(height(...punto(s+l,d))-height(...punto(s,d)),l)
     if(!final)pieza(p,rumbo,.182,.32,.45,l+.02,'#ae9983',ang)
     for(const y of final?[.19,.67,1.19]:[.53,.79])pieza(p,rumbo,y,final?.035:.11,final?.036:.102,l+.02,acero,ang)
     pieza(p,rumbo,.591,final?.059:.085,final?1.26:.54,.081,acero)
   }
 }
}
