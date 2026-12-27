import {box,tube} from '../art.js'

// Los dos tramos de vía del cruce de la Parreta van por encima del camino: el mapa los
// trae sueltos, y sin esto los carriles copiaban el fondo del paso inferior.
export function puentesVia(map,height){
 const puentes=[]
 for(const [k,p] of map.tracks||[]){
   if(k!=='rail'||p.length!==2)continue
   const [a,b]=p,l=Math.hypot(b[0]-a[0],b[1]-a[1]),ya=height(...a),yb=height(...b)
   if(l<20||l>90||(ya+yb)/2-height((a[0]+b[0])/2,(a[1]+b[1])/2)<2)continue
   puentes.push({a,b,l,ya,yb})
 }
 // Cota de los carriles en un punto del puente, o nada.
 return (x,z)=>{
   for(const {a,b,l,ya,yb} of puentes){
     const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v
     if(s>=-.05&&s<=l+.05&&Math.abs((x-a[0])*v-(z-a[1])*u)<.2)return ya+(yb-ya)*s/l
   }
 }
}

// La N-340 pasa por encima de la vía en Z 3750…3832 (vista pública de julio de 2025). El relieve
// no trae el desnivel, así que los carriles se cortan en el borde de la calzada en vez de cruzarla.
const cruces=[[-1455.3,3750,3814],[-1460.5,3770,3832]]
export const libraNacional=linea=>{
 const [k,a,b,...resto]=linea,[x,z]=[(a[0]+b[0])/2,(a[1]+b[1])/2]
 if(k!=='rail'||x>-1448||x<-1463||Math.max(a[1],b[1])<3750||Math.min(a[1],b[1])>3832)return [linea]
 const [,z0,z1]=cruces[x>cruces[0][0]?0:1],en=w=>[a[0]+(b[0]-a[0])*(w-a[1])/(b[1]-a[1]||1),w]
 const [p,q]=a[1]<b[1]?[a,b]:[b,a],o=[]
 if(p[1]<z0)o.push([k,p,q[1]>z0?en(z0):q,...resto])
 if(q[1]>z1)o.push([k,p[1]<z1?en(z1):p,q,...resto])
 return o
}

// Paso sobre el camino de la Parreta: dos filas de pilas con su cabezal, a los lados de la
// calzada, y la barandilla verde. Medidas a ojo sobre la vista pública de noviembre de 2024.
export const parreta=[-1479,3164.5]
const calle=[.891,-.454],vias=[[[-1476.4,3185],[-1477.2,3142]],[[-1480,3186],[-1481.6,3143]]]
export function pilasVia(batch,height,cota){
 const [x,z]=parreta,a=-Math.atan2(calle[1],calle[0]),en=(s,d)=>[x+calle[0]*s-calle[1]*d,z+calle[1]*s+calle[0]*d]
 const alto=Math.max(...vias.map(([p,q])=>cota((p[0]+q[0])/2,(p[1]+q[1])/2)??-1e9))
 if(alto<-1e8)return
 const bajo=alto-1.13
 for(const d of [-7.6,7.6]){
   const c=en(0,d);batch.add(box,'#b3aea2',c[0],bajo-.42,c[1],13.6,.86,1.15,a)
   for(const s of [-4.8,0,4.8]){const [u,v]=en(s,d),y=height(u,v)-.4,h=bajo-.8-y;if(h>.5)batch.add(tube,'#aaa599',u,y+h/2,v,.42,h,.42)}
 }
 // Barandilla por los dos lados de fuera.
 for(const [[p,q],k] of [[vias[0],1],[vias[1],-1]]){
   const l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=(q[0]-p[0])/l,v=(q[1]-p[1])/l,g=-Math.atan2(v,u),n=Math.round(l/1.8)
   const fuera=t=>[p[0]+u*t+k*2.44*-v,p[1]+v*t+k*2.44*u]
   for(const h of [.62,.95,1.3]){const [m,w]=fuera(l/2);batch.add(box,'#2f6b52',m,alto+h,w,l,.06,.06,g)}
   for(let i=0;i<=n;i++){const [m,w]=fuera(l*i/n);batch.add(box,'#2f6b52',m,alto+.78,w,.07,1.06,.07,g)}
 }
}
