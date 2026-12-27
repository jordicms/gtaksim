import {Cuerpo,M} from '../esglesia/materia.js'

// Delante del Ajuntament: dos paños de césped con murete blanco de albardilla y
// barandilla azul marino hacia Metge Segarra, y la baranda clara de la terraza.
// En la foto es un talud de más de un metro; aquí el terreno es llano y solo
// sube un palmo. El paso hasta la puerta es estimado: queda libre y a ras.
const blanco='#e2dfd6',piedra='#c9bda6',hierro='#232c3d',verde='#476130'
// Cada paño, por su orilla de la calle y la del edificio, de oeste a este.
export const panos=[
 {calle:[[-1055.4,-273.6],[-1035.6,-272.9]],casa:[[-1045.6,-283.4],[-1037.4,-280]]},
 {calle:[[-1028,-272.7],[-1017,-272.3]],casa:[[-1029.4,-276.7],[-1023.6,-274.7]]}
]
export function* jardin(height,small){
 const o=new Cuerpo(),mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 for(const {calle:[a,b],casa:[c,d]} of panos){
   const n=small?6:12,m=small?2:4,en=(u,v)=>mezcla(mezcla(a,b,u),mezcla(c,d,u),v)
   const alto=v=>.1+.12*Math.sin(Math.PI*Math.min(1,v*1.25)*.5)
   const P=(u,v,h)=>{const [x,z]=en(u,v);return [x,height(x,z)+h,z]}
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
     const q=[[i/n,(j+1)/m],[(i+1)/n,(j+1)/m],[(i+1)/n,j/m],[i/n,j/m]].map(([u,v])=>P(u,v,alto(v)))
     o.cara([q[3],q[2],q[1],q[0]],M.cesped,verde,[q[3],q[2],q[1],q[0]].map(([x,,z])=>[x,z]))
   }
   yield
   // Murete de tres lados; hacia el edificio, solo un bordillo.
   const muro=(p,q,h,ancho,tono,tapa)=>{
     const l=Math.hypot(q[0]-p[0],q[1]-p[1]),k=Math.max(1,Math.round(l/2.4)),F=o.pano(p[0],p[1],Math.atan2(-(q[1]-p[1])/l,(q[0]-p[0])/l))
     for(let i=0;i<k;i++){
       const u0=l*i/k,u1=l*(i+1)/k,[x,z]=mezcla(p,q,(i+.5)/k),y=height(x,z)
       o.bulto(F,u0,u1,y-.3,y+h,-ancho/2,ancho/2,M.liso,tono,'st')
       if(tapa)o.bulto(F,u0,u1-.012,y+h,y+h+.06,-ancho/2-.04,ancho/2+.04,M.sillar,piedra)
       else o.bulto(F,u0,u1,y+h-.01,y+h,-ancho/2,ancho/2,M.liso,tono)
     }
     return F
   }
   const F=muro(a,b,.52,.24,blanco,true),l=Math.hypot(b[0]-a[0],b[1]-a[1])
   muro(b,d,.3,.2,blanco,true);muro(c,a,.3,.2,blanco,true);muro(d,c,.13,.14,piedra,false)
   // Barandilla por fuera del murete, sobre patillas.
   const k=Math.round(l/1.6)
   for(let i=0;i<k;i++){
     const [x,z]=mezcla(a,b,(i+.5)/k),y=height(x,z)+.44,u0=l*i/k,u1=l*(i+1)/k
     o.bulto(F,u0,u1,y,y+.045,.2,.245,M.hierro,hierro);o.bulto(F,(u0+u1)/2-.012,(u0+u1)/2+.012,y-.09,y,.11,.225,M.hierro,hierro)
   }
 }
 return o
}
