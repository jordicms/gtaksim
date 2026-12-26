// Una imagen en bloques ASTC de 4×4 puntos: la gráfica del teléfono los lee tal
// cual y ocupan la cuarta parte. Cada bloque guarda dos colores, con sus ocho bits
// enteros, y en qué paso entre los dos cae cada punto: ocho pasos en lo opaco y
// cuatro donde hay transparencia. Lo hace el trabajador (worker.js).
const OPACO={modo:0x53,forma:8,n:3,pasos:8,bits:3,al:[0,9,18,27,37,46,55,64]}
const CALADO={modo:0x42,forma:12,n:4,pasos:4,bits:2,al:[0,21,43,64]}
const p=new Float64Array(64),A=new Float64Array(4),B=new Float64Array(4),eje=new Float64Array(4),media=new Float64Array(4),C=new Float64Array(16)
const byte=v=>v<0?0:v>255?255:Math.round(v)
const ea=new Uint8Array(4),eb=new Uint8Array(4),pesos=new Uint8Array(16),mejorP=new Uint8Array(16),mejorA=new Uint8Array(4),mejorB=new Uint8Array(4)

// Reparte los puntos entre los dos colores y dice cuánto se aparta el resultado.
function reparte(f){
 const n=f.n;let l=0,error=0
 for(let e=0;e<n;e++){ea[e]=byte(A[e]);eb[e]=byte(B[e]);l+=(eb[e]-ea[e])**2}
 for(let i=0;i<16;i++){
   let t=0
   for(let e=0;e<n;e++)t+=(p[i*4+e]-ea[e])*(eb[e]-ea[e])
   const k=l?Math.max(0,Math.min(f.pasos-1,Math.round(t/l*(f.pasos-1)))):0,w=f.al[k]/64
   pesos[i]=k
   for(let e=0;e<n;e++)error+=(ea[e]+(eb[e]-ea[e])*w-p[i*4+e])**2
 }
 return error
}
// Con el reparto hecho, los dos colores que mejor le van.
function ajusta(f){
 let aa=0,ab=0,bb=0;A.fill(0);B.fill(0)
 for(let i=0;i<16;i++){
   const w=f.al[mejorP[i]]/64,v=1-w;aa+=v*v;ab+=v*w;bb+=w*w
   for(let e=0;e<f.n;e++){A[e]+=v*p[i*4+e];B[e]+=w*p[i*4+e]}
 }
 const d=aa*bb-ab*ab
 if(Math.abs(d)<1e-6)return false
 for(let e=0;e<f.n;e++){const a=A[e],b=B[e];A[e]=(a*bb-b*ab)/d;B[e]=(b*aa-a*ab)/d}
 return true
}
function bloque(out,en){
 let claro=true
 for(let i=0;i<16;i++)if(p[i*4+3]!==255){claro=false;break}
 const f=claro?OPACO:CALADO,n=f.n
 media.fill(0);C.fill(0)
 for(let i=0;i<16;i++)for(let e=0;e<n;e++)media[e]+=p[i*4+e]/16
 for(let i=0;i<16;i++)for(let a=0;a<n;a++)for(let b=0;b<n;b++)C[a*4+b]+=(p[i*4+a]-media[a])*(p[i*4+b]-media[b])
 // La dirección en la que más cambian los colores del bloque.
 let mayor=0
 for(let e=1;e<n;e++)if(C[e*5]>C[mayor*5])mayor=e
 for(let e=0;e<n;e++)eje[e]=C[mayor*4+e]
 for(let k=0;k<4;k++){
   let l=0;for(let a=0;a<n;a++){A[a]=0;for(let b=0;b<n;b++)A[a]+=C[a*4+b]*eje[b];l=Math.max(l,Math.abs(A[a]))}
   if(!l)break
   for(let e=0;e<n;e++)eje[e]=A[e]/l
 }
 let l=0;for(let e=0;e<n;e++)l+=eje[e]*eje[e]
 let lo=0,hi=0
 if(l)for(let i=0;i<16;i++){let t=0;for(let e=0;e<n;e++)t+=(p[i*4+e]-media[e])*eje[e];t/=l;if(t<lo)lo=t;if(t>hi)hi=t}
 for(let e=0;e<n;e++){A[e]=media[e]+eje[e]*lo;B[e]=media[e]+eje[e]*hi}
 let error=reparte(f)
 mejorP.set(pesos);mejorA.set(ea);mejorB.set(eb)
 for(let k=0;k<2&&error>0&&ajusta(f);k++){
   const otro=reparte(f)
   if(otro>=error)break
   error=otro;mejorP.set(pesos);mejorA.set(ea);mejorB.set(eb)
 }
 // El segundo color no puede sumar menos: así se distingue de la otra forma de escribirlo.
 let vuelta=mejorB[0]+mejorB[1]+mejorB[2]<mejorA[0]+mejorA[1]+mejorA[2]
 const a=vuelta?mejorB:mejorA,b=vuelta?mejorA:mejorB
 out.fill(0,en,en+16)
 // Los colores empiezan en el bit 17: modo, un solo reparto y la forma.
 const cabeza=f.modo|f.forma<<13
 out[en]=cabeza&255;out[en+1]=cabeza>>8&255;out[en+2]=cabeza>>16&1
 for(let e=0;e<n;e++)for(let q=0;q<2;q++){
   const v=q?b[e]:a[e],k=en+2+e*2+q
   out[k]|=v<<1&255;out[k+1]|=v>>7
 }
 // Y los pasos, desde el final hacia atrás.
 for(let i=0,bit=127;i<16;i++){
   const w=vuelta?f.pasos-1-mejorP[i]:mejorP[i]
   for(let q=0;q<f.bits;q++,bit--)if(w>>q&1)out[en+(bit>>3)]|=1<<(bit&7)
 }
}
export const bloques=(w,h)=>Math.ceil(w/4)*Math.ceil(h/4)*16
// Entra una imagen en RGBA y salen sus bloques, por filas. Lo que falta para
// completar el último bloque repite el borde.
export function astc({px,w,h}){
 const out=new Uint8Array(bloques(w,h));let en=0
 for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4,en+=16){
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){
     const k=(Math.min(h-1,y+j)*w+Math.min(w-1,x+i))*4,q=(j*4+i)*4
     p[q]=px[k];p[q+1]=px[k+1];p[q+2]=px[k+2];p[q+3]=px[k+3]
   }
   bloque(out,en)
 }
 return out
}
