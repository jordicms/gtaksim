import {box,tube} from '../art.js'

// `b` es el lote de piezas de la casilla y `suelo`, la cota del terreno dibujado.
export function penya(b,piedra,q,suelo,mata){
 const y=suelo(q.x,q.z)
 b.add(piedra,q.color,q.x,y+q.y-.12,q.z,q.w,q.h+.1,q.f,q.giro,q.cae)
 if(q.mata)mata(q.x,y+q.y+q.h*.5,q.z,q.mata)
}
// Anillo bajo de obra con tierra dentro y una mata.
export function alcorque(b,[x,z,r,alto],suelo,mata){
 const borde=[0,1,2,3,4,5,6,7].map(i=>suelo(x+r*Math.cos(i*.785),z+r*Math.sin(i*.785))),y=Math.max(...borde),hondo=y-Math.min(...borde)
 b.add(tube,'#e6e2d6',x,y+.02-hondo/2,z,r,.28+hondo,r)
 if(!alto)return
 b.add(tube,'#9a8468',x,y+.03,z,r-.3,.29,r-.3)
 mata(x,y+.12,z,alto)
}
export function bordillo(b,{x,z,a,b:c,alto,ancho,alambre,tono},suelo){
 const l=Math.hypot(c[0]-a[0],c[1]-a[1]),g=-Math.atan2(c[1]-a[1],c[0]-a[0]),A=suelo(...a),C=suelo(...c),y=(A+C)/2,cae=Math.atan2(C-A,l)
 b.add(box,tono??'#c4c0b4',x,y+alto/2-.12,z,l+.02,alto+.24,ancho,g,0,cae)
 if(!alambre)return
 b.add(tube,tono?'#3f6b4c':'#8d9692',a[0],A+alto+.6,a[1],.025,1.3,.025)
 for(const h of [.35,.75,1.15])b.add(box,tono?'#4c7a58':'#a5aca8',x,y+alto+h,z,l,.014,.014,g,0,cae)
}
