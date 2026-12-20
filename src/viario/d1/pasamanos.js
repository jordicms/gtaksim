import {box} from '../../art.js'
import {dist,move,yaw} from '../../geo.js'
import {ferrocarril as cv} from './rasante.js'
import {vuelos,semiancho} from './escalera.js'

const puente=(s,d)=>cv.at(s-cv.l/2,d)
const barandas=[]
// El pasamanos comparte extremos con el contorno físico, también
// donde cada rellano se ensancha en el exterior de la vuelta.
for(const t of vuelos)for(const d of [-semiancho,semiancho]){
 const p=t.pie(0,d),q=t.pie(t.l,d)
 barandas.push({p,q,w:.102,t,d})
}
const defensa=-3.58,muro=-5.42
barandas.push({p:puente(-18.5,muro),q:puente(-2.31,muro),w:.23,muro:true},
 {p:puente(-17.7,defensa),q:puente(-2.92,defensa),w:.144,defensa:true})
export const bordesEscala=barandas.map(({p,q,w})=>{
 const a=yaw(p,q)
 return [move(p,a,0,w/2),move(q,a,0,w/2),move(q,a,0,-w/2),move(p,a,0,-w/2)]
})

export function accesoEscala({batch,paint,paving,strip,height,viario}){
 const verde='#357265',gris='#b1b7b6',caliza='#d3c8b3'
 const punto=([x,z],h)=>[x,h,z]
 function viga(p,q,y,h,ancho,alto,color){
   const l=dist(p,q)
   batch.add(box,color,(p[0]+q[0])/2,(y+h)/2,(p[1]+q[1])/2,ancho,alto,
     Math.hypot(l,h-y)+.01,-yaw(p,q),Math.atan2(h-y,l))
 }
 function poste([x,z],y,h,w,c){
   batch.add(box,c,x,y+h/2,z,w,h,w)
 }
 function verja(p,q,y,h,n){
   const a=yaw(p,q)
   for(const v of [.41,1.02])viga(p,q,y+v,h+v,.062,.054,verde)
   for(let j=0;j<n;j++){
     const u=j/n
     poste(move(p,a,u*dist(p,q)),y+(h-y)*u,1.03,.057,verde)
   }
 }
 // Huellas y tabicas. El último corte de cada tramo coincide
 // con la primera arista del siguiente.
 for(const t of vuelos){
   for(let j=0;j<=t.n;j++){
     const a=t.cortes[j],b=t.cortes[j+1],y=t.cota(j)
     const p=t.pie(a,-semiancho),q=t.pie(b,-semiancho)
     const r=t.pie(b,semiancho),s=t.pie(a,semiancho)
     paving.quad(punto(p,y),punto(q,y),punto(r,y),punto(s,y),caliza)
     if(j){
       const h=t.cota(j-1)
       viga(p,s,(y+h)/2,(y+h)/2,.048,y-h,'#b2a58d')
       viga(p,s,y,y,.06,.012,'#eee4ce')
     }
     for(const [u,v] of [[p,q],[r,s]]){
       viga(u,v,(y+42.71)/2,(y+42.71)/2,.108,y-42.71,'#c3b9a2')
       viga(u,v,y+.06,y+.06,.106,.13,'#c7beab')
     }
   }
 }
 for(const {p,q,t,d,defensa,muro} of barandas){
   if(t){
     const y=t.cota(0),h=t.cota(t.n)
     if(!t.n){verja(p,q,y,h,1);continue}
     const a=t.pie(t.desde,d),b=t.pie(t.hasta,d)
     verja(p,a,y,y,Math.ceil(dist(p,a)/1.31))
     verja(a,b,y,h,Math.ceil(t.n/3))
     verja(b,q,h,h,Math.ceil(dist(b,q)/1.31))
     continue
   }
   const a=yaw(p,q),l=dist(p,q),n=Math.ceil(l/1.94)
   for(let j=0;j<n;j++){
     const A=move(p,a,l*j/n),B=move(p,a,l*(j+1)/n)
     const y=height(...A),h=height(...B)
     if(muro){
       viga(A,B,y-1.42,h-1.42,.217,3.39,'#c8bca7')
       viga(A,B,y+.25,h+.25,.267,.089,'#e1d8c6')
       verja(A,B,y+.18,h+.18,2)
     }
     if(defensa){
       poste(A,y,.73,.11,gris)
       viga(A,B,y+.63,h+.63,.118,.282,gris)
     }
   }
 }
 // La acera del acceso llega a la cara del pretil verde. La
 // defensa metálica termina antes de la salida de la escalera.
 for(let i=0;i<22;i++){
   const a=-18.5+18.5*i/22,b=-18.5+18.5*(i+1)/22
   const q=(s,d)=>{const p=puente(s,d);return punto(p,height(...p)+.025)}
   paving.quad(q(a,muro),q(b,muro),q(b,defensa),q(a,defensa),'#d0c8b8')
 }
 // V111. Loseta de espera en la acera, a la cota del vado.
 const r=viario.runs.get(1150499669)
 strip(paint,r.at(r.length-3.24,3.43),r.at(r.length-1.97,3.43),.78,0,.048,'#c2826f')
}
