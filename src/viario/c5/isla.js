import {dist,move} from '../../geo.js'

// Corona de Jaume I. Un solo jardín, también en los 5,6 m que
// entran en C6. PNOA, vuelo 2024-07 y panorámicas V2 a V4.
const contorno=[
 [-502.4,-1048.1],[-501.7,-1044.4],[-500.1,-1041.1],[-497.2,-1038.1],
 [-493.5,-1036.3],[-489.5,-1035.5],[-481.6,-1034.8],[-477.7,-1035],
 [-473.5,-1036.5],[-470.1,-1039],[-467.8,-1042.8],[-467.3,-1046.4],
 [-466,-1067.5],[-466.2,-1077.9],[-468.1,-1081.2],[-471.5,-1083.9],
 [-475.6,-1085.1],[-479.5,-1083.4],[-483.1,-1079.5],[-498.5,-1057.7],
 [-501.4,-1052.8]]
const base=([x,z])=>[[x-.64,z-.54],[x-.4,z+.61],[x+.5,z+.69],[x+.64,z-.57]]
const este=[-472.15,-1028.1],oeste=[-507.35,-1038.15]
export const islas=[contorno,base(este),base(oeste)]

export function pinar({add}){
 // Agrupaciones de copas en planta. El tamaño y la posición del tronco
 // dentro de cada copa son estimaciones, incluida la abertura del sureste.
 for(const [x,z,h] of [
   [-476,-1076,9.7],[-472,-1067,8.8],[-481,-1069,10.8],[-485.6,-1063,8.2],
   [-474.5,-1057.5,10.2],[-484,-1055,10.4],[-492,-1056,8.9],[-495,-1046,10.7],
   [-487,-1043,9],[-478.5,-1044.8,8.8]])add('pine',[x,z],z*.72,h)
 add('sign',este,-.16,'closed')
 add('sign',oeste,.58,'closed')
 add('sign',[-469.6,-1041.6],-.23,'round')
}

// El bordillo alterno sigue la poligonal de colisión, con una hilada
// blanca continua a ras del asfalto. Los triángulos pintados se pisan.
export function corona({height,strip,paint,paving,gravel,asphalt}){
 const white='#fbfaf1'
 const at=([x,z],h)=>[x,height(x,z)+h,z]
 const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
 let stone=0
 for(const poly of islas){
   const garden=poly===contorno
   const c=garden?[-482.8,-1056.9]:lerp(poly[0],poly[2],.5)
   for(let i=0;i<poly.length;i++){
     const a=poly[i],b=poly[(i+1)%poly.length],n=Math.max(1,Math.round(dist(a,b)/1.07))
     for(let j=0;j<n;j++){
       const p=lerp(a,b,j/n),q=lerp(a,b,(j+1)/n)
       const curb=stone++%2?'#343939':white
       const to=(p,d)=>lerp(p,c,d/dist(p,c))
       const inner=x=>to(x,.28)
       const outer=x=>to(x,-.48)
       const quad=(layer,p,q,a,b,y,h,color)=>layer.quad(at(p,y),at(q,y),at(a,h),at(b,h),color)
       quad(paving,p,q,q,p,.009,.155,curb)
       quad(paving,p,q,inner(q),inner(p),.155,.155,curb)
       if(!garden){
         paving.tri(at(inner(p),.154),at(inner(q),.154),at(c,.154),'#b2b1ad')
         continue
       }
       const rim=dist(p,c),m=Math.ceil(rim/3.5)
       for(let k=0;k<m;k++){
         const pt=(x,t)=>lerp(inner(x),c,t/m)
         const u=pt(p,k),v=pt(q,k)
         if(k===m-1)gravel.tri(at(u,.151),at(v,.151),at(c,.151),'#7a8950')
         else quad(gravel,u,v,pt(q,k+1),pt(p,k+1),.151,.151,'#7a8950')
       }
       quad(asphalt,to(p,-2.36),to(q,-2.36),q,p,.008,.008,'#fff')
       strip(paint,outer(p),outer(q),.11,0,.026,white)
     }
   }
 }
 const line=(p,q,w=.13)=>strip(paint,p,q,w,0,.045,white)
 function split(p,q,t){
   // La superficie de separación es asfalto continuo, salvo los pequeños
   // soportes del disco de entrada prohibida.
   asphalt.tri(at(p,.011),at(q,.011),at(t,.011),'#fff')
   line(p,q);line(q,t);line(t,p)
   for(let j=1;j<5;j++)line(lerp(p,q,j/5),lerp(p,t,(j+.46)/5),.26)
 }
 split([-470.34,-1022.66],[-474.3,-1029.7],[-469.2,-1032.2])
 split([-511.9,-1035.16],[-506.68,-1042.65],[-502.69,-1035.55])
 for(const [p,a] of [[[-468.6,-1031.2],.145],[[-503.4,-1032.2],1.61]]){
   const u=move(p,a,-3.1)
   line(u,move(p,a,0,-.8),.16);line(u,move(p,a,0,.8),.16)
   line(move(p,a,0,-.8),move(p,a,0,.8),.16)
   for(let i=-1;i<=1;i++)line(move(p,a,1.22,i*1.04-.33),move(p,a,1.22,i*1.04+.33),.34)
 }
}
