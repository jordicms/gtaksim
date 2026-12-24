import * as T from 'three'
import {ball,gable,PI} from '../../art.js'
import {cotas} from './cotas.js'

// Lo que asoma por encima de las casas de La Bartola y no cabe en un volumen del
// Catastro: la iglesia del convento, con su cimborrio y su espadaña, la de la capilla
// del centro, los pilares de las verjas y los árboles que se ven en las fotos. Las
// medidas salen de comparar la foto con el largo de la fachada (54 m), a ±0,5 m.
const ocho=new T.CylinderGeometry(1,1,1,8).rotateY(PI/8),punta=new T.ConeGeometry(1,1,8).rotateY(PI/8)
const medio=new T.CylinderGeometry(1,1,1,14,1,false,0,PI).rotateY(-PI/2).rotateX(-PI/2)
const cal='#f3ebdc',crema='#ecd9ab',teja='#b5704f',ladrillo='#a9785a',rodeno='#8d5a50'

export function remates({batch,height,props}){
 // u: hacia la derecha mirando la cara; v: hacia arriba; d: hacia fuera de ella.
 const marco=(x,z,y,yaw)=>{
   const [s,c]=[Math.sin(yaw),Math.cos(yaw)]
   const en=(f,color,u,v,d,w,h,l,ry=0,rx=0,rz=0)=>batch.add(f,color,x+u*c+d*s,y+v,z-u*s+d*c,w,h,l,yaw+ry,rx,rz)
   return {pieza:en,bloque:(color,u,v,d,w,h,l,rz=0)=>batch.block(color,x+u*c+d*s,y+v,z-u*s+d*c,w,h,l,yaw,0,rz)}
 }
 // Cuerpo con tejado a dos aguas a lo largo de d.
 const nave=({pieza,bloque},[u,d],w,l,h,sube,c)=>{
   const a=Math.atan2(sube,w/2),n=Math.hypot(w/2,sube)+.35
   bloque(c,u,h/2-1,d,w,h+2,l)
   for(const k of [-1,1]){
     bloque(teja,u+k*(w/4+.12),h+sube/2+.06,d,n,.16,l+.5,-k*a)
     pieza(gable,c,u,h,d+k*l/2-(k>0?.05:0),w,sube,1)
   }
 }
 // Arcos de una espadaña: machones a los lados de cada hueco y dintel encima.
 const arcos=({bloque,pieza},c,v,huecos,hueco,machon,h,l)=>{
   const w=huecos*hueco+(huecos+1)*machon
   for(let i=0;i<=huecos;i++)bloque(c,-w/2+machon/2+i*(hueco+machon),v+h/2,0,machon,h,l)
   bloque(c,0,v+h+.24,0,w,.48,l)
   for(let i=0;i<huecos;i++){
     const u=-w/2+machon+hueco/2+i*(hueco+machon)
     for(const k of [-1,1])bloque(c,u+k*hueco*.41,v+h-.17,0,hueco*.3,.36,l,k*.6)
     pieza(ball,'#5c5648',u,v+h*.55,0,hueco*.27,hueco*.36,hueco*.27)
     bloque('#5b4632',u,v+h*.82,0,hueco,.12,.14)
   }
   return w
 }

 // Convento. Los ejes siguen la fachada de levante (mira al sureste del juego).
 const alero=height(...cotas.get(3465))+7.2,yaw=Math.atan2(.909,.417),E=marco(-4612.5,721.9,alero,yaw)
 const iglesia=marco(-4616.4,723.4,alero,yaw+PI/2)
 nave(iglesia,[0,0],7.4,11.5,3.4,1.7,cal)
 E.bloque(cal,0,3.6,0,4.7,8.8,1.5)
 E.bloque(rodeno,0,8.1,0,5,.24,1.8)
 arcos(E,ladrillo,8.2,2,1.15,.72,2.5,1.2)
 E.bloque(ladrillo,0,11.3,0,4.9,.22,1.6)
 arcos({bloque:(c,u,v,...r)=>E.bloque(c,u,v,...r),pieza:E.pieza},ladrillo,11.4,1,.8,.5,1.1,.9)
 E.pieza(gable,ladrillo,0,12.95,0,2,.6,16)
 for(const k of [-1,1])E.pieza(ball,ladrillo,k*2.15,11.75,0,.27,.42,.27)
 const C=marco(-4613.4,714.4,alero,yaw)
 C.pieza(ocho,cal,0,2.6,0,4.7,7.4,4.7)
 C.pieza(ocho,'#dccfb8',0,6.2,0,4.95,.26,4.95)
 C.pieza(punta,teja,0,7.55,0,5.15,2.6,5.15)
 C.pieza(ocho,cal,0,9.05,0,.34,.7,.34)
 C.pieza(ball,'#c9b27c',0,9.6,0,.24,.34,.24)

 // Capilla del centro: espadaña blanca de un arco, óculo y cornisa del hastial.
 const K=marco(-4578.6,1192.7,height(...cotas.get(3460)),Math.atan2(-.469,.883))
 K.bloque('#8a5b45',0,5.1,.05,1.15,1.15,.12)
 K.bloque(cal,0,5.1,.09,.75,.75,.12);K.bloque('#4b3a30',0,5.1,.13,.55,.55,.1)
 K.bloque(cal,0,3.25,.12,3.4,.2,.36)
 for(const k of [-1,1])K.bloque(cal,k*1.45,1.5,.1,.42,3.4,.28)
 const alto=marco(-4576.2,1194,height(...cotas.get(3460)),Math.atan2(-.469,.883))
 alto.bloque(cal,0,5.6,-.5,2.1,1.6,.7)
 arcos({bloque:(c,u,v,d,...r)=>alto.bloque(c,u,v,-.5,...r),pieza:(f,c,u,v,d,...r)=>alto.pieza(f,c,u,v,-.5,...r)},cal,6.4,1,.8,.5,1.2,.6)
 alto.bloque('#4b4b48',0,9,-.5,.07,1.1,.07);alto.bloque('#4b4b48',0,9.15,-.5,.5,.07,.07)

 // Arcos acristalados de La Bartola, con dovelas de rodeno; el último es el del porche.
 const B=marco(-4668.2,1227.3,height(...cotas.get(3432)),-.165)
 const arco=(u,w,h,porche)=>{
   const r=w/2
   B.bloque(porche?'#4a3a32':'#6f8790',u,h/2,.02,w,h,.08)
   B.pieza(medio,porche?'#4a3a32':'#6f8790',u,h,.02,r,r,.08)
   if(!porche)for(const [x,y,a,b]of [[0,(h+r)/2,.07,h+r],[-r*.45,h/2,.07,h],[r*.45,h/2,.07,h],[0,h,w,.08],[0,.08,w,.16]])B.bloque('#f7f5ee',u+x,y,.075,a,b,.05)
   if(!porche)for(const k of [-.6,.6])B.bloque('#f7f5ee',u+k*r*.42,h+r*.44,.075,.07,r*.86,.05,-k*1.05)
   for(const k of [-1,1])for(let j=0;j<5;j++)B.bloque(j%2?rodeno:'#9a6860',u+k*(r+.17),h*(j+.5)/5,.06,.34,h/5+.01,.16)
   for(let j=0;j<11;j++){const t=PI*(j+.5)/11;B.bloque(j%2?rodeno:'#9a6860',u+Math.cos(t)*(r+.17),h+Math.sin(t)*(r+.17),.06,.42*r/1.1,.34,.16,t-PI/2)}
 }
 for(const u of [-3.4,-.1,3.2])arco(u,2.3,1.5)
 arco(-9,2.1,1.5);arco(6.9,1.7,1.5,true)

 // Pilares de rodeno con farol amarillo a los lados de la entrada de la casa 181.
 for(const [x,z,h]of [[-4643.9,828.2,2.3],[-4643.8,834.4,2.3],[-4643.7,835.9,1.8]]){
   const y=height(x,z)
   for(let j=0;j<6;j++)batch.block(j%2?'#8f7468':'#7d6358',x,y-.4+(h+.4)*(j+.5)/6,z,.84+.03*(j%2),(h+.4)/6+.01,.84+.03*(j%2))
   if(h>2){batch.block('#e9c63f',x,y+h+.24,z,.72,.46,.72);batch.block('#3a3d3f',x,y+h+.52,z,1.05,.1,1.05)}
 }

 // Cipreses junto al camino del huerto, palmeras ante el convento y a la entrada del
 // centro. El sitio sale de la ortofoto.
 const planta=(x,z,s)=>batch.add(props.Cipres,0xffffff,x,height(x,z)-.05,z,s,s,s,x*1.7+z)
 for(let i=0;i<9;i++)planta(-4569.5+i*3.3,731.4+i*1.35,1.35+.25*Math.sin(i*2.3))
 for(let i=0;i<4;i++)planta(-4629-i*1.6,752+i*4.2,1.2)
 for(const [x,z,h]of [[-4585,726,8.6],[-4588.5,733,7.8],[-4594,741,5.4],[-4503.8,1236.5,6.5],[-4497.5,1229.5,7.4],[-4508.5,1240,6]])
   props.palmeral.planta({x,y:height(x,z),z,h,grueso:.2,talla:.9,giro:x*1.7+z})
 // Torre de luz de ladrillo, al borde del huerto.
 const y=height(-4526,762)
 batch.block('#b98a78',-4526,y+3,762,2.9,8,2.9,yaw);batch.block('#c9b3a2',-4526,y+7.1,762,3.4,.26,3.4,yaw)
}
