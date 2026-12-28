import {box,tube} from '../art.js'

// `b` es el lote de piezas de la casilla y `suelo`, la cota del terreno dibujado.
export function penya(b,piedra,q,suelo,mata){
 const y=suelo(q.x,q.z)
 b.add(piedra,q.color,q.x,y+q.y-.12,q.z,q.w,q.h+.1,q.f,q.giro,q.cae)
 if(q.mata)mata(q.x,y+q.y+q.h*.5,q.z,q.mata)
}
export function bordillo(b,{x,z,a,b:c,alto,ancho,alambre,tono},suelo){
 const l=Math.hypot(c[0]-a[0],c[1]-a[1]),g=-Math.atan2(c[1]-a[1],c[0]-a[0]),A=suelo(...a),C=suelo(...c),y=(A+C)/2,cae=Math.atan2(C-A,l)
 b.add(box,tono??'#c4c0b4',x,y+alto/2-.12,z,l+.02,alto+.24,ancho,g,0,cae)
 if(!alambre)return
 b.add(tube,tono?'#3f6b4c':'#8d9692',a[0],A+alto+.6,a[1],.025,1.3,.025)
 for(const h of [.35,.75,1.15])b.add(box,tono?'#4c7a58':'#a5aca8',x,y+alto+h,z,l,.014,.014,g,0,cae)
}
// Hoja de portón: marco, barrotes en parejas y los dos postes, uno pardo y otro a franjas.
export function porton(b,{a,b:c,cierra,largo,alto},suelo){
 const g=-Math.atan2(c[1]-a[1],c[0]-a[0]),A=suelo(...a),C=suelo(...c),cae=Math.atan2(C-A,largo),en=t=>[a[0]+(c[0]-a[0])*t,A+(C-A)*t,a[1]+(c[1]-a[1])*t]
 const verde='#2f6b4a',[x,y,z]=en(.5)
 for(const h of [.18,alto])b.add(box,verde,x,y+h,z,largo,.08,.05,g,0,cae)
 for(let i=0;i<=26;i++){const [u,v,w]=en(i/26);b.add(box,i%26&&i%4>1?'#e9ebe8':verde,u,v+(alto+.18)/2,w,i%26?.032:.08,alto-.18,.032,g)}
 b.add(box,'#7d5a44',a[0],A+.85,a[1],.13,1.75,.13,g)
 const P=suelo(...cierra)
 for(let i=0;i<8;i++)b.add(box,i%2?'#e9ebe8':verde,cierra[0],P+.1+i*.21,cierra[1],.13,.21,.13,g)
}
