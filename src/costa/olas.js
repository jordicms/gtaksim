import * as T from 'three'
import {random} from '../geo.js'

// Una lámina para todo lo que lleva agua: rojo y verde son las dos pendientes de
// la ola, azul su altura y alfa el encaje de la espuma. Casa consigo misma.
const LADO=256
function encaje(salida){
 const capas=[[9,.62,8123],[21,.38,551]]
 const suma=new Float32Array(LADO*LADO)
 for(const [celdas,peso,semilla] of capas){
   const r=random(semilla),puntos=Array.from({length:celdas*celdas},()=>[r(),r()])
   const paso=celdas/LADO
   for(let y=0;y<LADO;y++)for(let x=0;x<LADO;x++){
     // Un vaivén que también se repite quita el aire de panal.
     const a=2*Math.PI*x/LADO,b=2*Math.PI*y/LADO
     const u=x*paso+.33*Math.sin(b*3+Math.sin(a*2)),v=y*paso+.33*Math.sin(a*4+Math.cos(b*3))
     const cu=Math.floor(u),cv=Math.floor(v)
     let d1=9,d2=9
     for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
       const [px,py]=puntos[((cv+j+celdas)%celdas)*celdas+(cu+i+celdas)%celdas]
       const d=(cu+i+px-u)**2+(cv+j+py-v)**2
       if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d
     }
     suma[y*LADO+x]+=peso*Math.max(0,1-(Math.sqrt(d2)-Math.sqrt(d1))*2.7)
   }
 }
 for(let i=0;i<suma.length;i++)salida[i*4+3]=Math.min(255,Math.round(suma[i]*255))
}
export function wavePixels(){
 const n=LADO
 const rng=random(6756),buf=new Float32Array(3*n*n)
 const out=new Uint8Array(4*n*n)
 let power=0
 for(let k=0;k<31;k++){
   const angle=(rng()-.5)*2.12,phase=2*Math.PI*rng(),size=3+Math.pow(rng(),1.72)*49
   const u=Math.round(Math.cos(angle)*size),v=Math.round(Math.sin(angle)*size)
   const f=.53+Math.pow(rng(),2),a=f*Math.cos(angle),b=f*Math.sin(angle)
   const wave=Float32Array.from({length:n},(_,i)=>Math.sin(2*Math.PI*i/n+phase))
   power+=f*f
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
     const j=(x*u+y*v+n*n*2)%n,i=3*(y*n+x),s=wave[j]
     buf[i]+=a*s;buf[i+1]+=b*s;buf[i+2]+=f*wave[(j+n/4)%n]
   }
 }
 const gain=91/Math.sqrt(power)
 for(let i=0;i<n*n;i++)for(let j=0;j<3;j++)out[i*4+j]=T.MathUtils.clamp(128+buf[i*3+j]*gain,0,255)
 encaje(out)
 return out
}
export function waveTexture(sencillo=false){
 const tex=new T.DataTexture(wavePixels(),LADO,LADO)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.anisotropy=sencillo?2:8;tex.userData.sencillo=sencillo;tex.needsUpdate=true
 return tex
}
// Hasta dónde sube el agua por la arena, en metros. La usan el mar y la arena,
// así que la línea de espuma y la arena recién mojada van juntas.
export const alcanceGLSL=`
 float alcance(float z,float t){
   return 1.06+.47*sin(t*.61+z*.21+1.3*sin(z*.037))+.3*sin(t*.34-z*.083)
     +.13*sin(z*.9+t*.47)+.05*sin(z*2.7-t*.38);
 }
`
