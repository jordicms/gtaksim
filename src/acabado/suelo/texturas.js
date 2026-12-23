import * as T from 'three'
import {random} from '../../geo.js'

// Grano de calzada, acera y tierra, generado al arrancar. Cada capa lleva
//   R y G, inclinación · B, claridad (128 = la media) · A, hueco (oscuro y mate).
// Es el mismo reparto que usan las fotos de las paredes: para poner una foto de
// licencia libre basta con darle esta forma y llamar a `cambiarCapa`.
export const capas={
 calzada:{n:0,metros:1.45,tinte:'#6f6d69'},
 acera:{n:1,metros:1.7,tinte:'#ffffff'},
 tierra:{n:2,metros:3.1,tinte:'#96887a'}
}
// Ruido suave que se repite cada `lado` píxeles, con `n` celdas.
function malla(r,n,lado,peso,out){
 const v=Float32Array.from({length:n*n},()=>r()*2-1),paso=n/lado
 const f=new Float32Array(lado),i0=new Uint16Array(lado),i1=new Uint16Array(lado)
 for(let x=0;x<lado;x++){const u=x*paso,i=Math.floor(u),t=u-i;i0[x]=i;i1[x]=(i+1)%n;f[x]=t*t*(3-2*t)}
 for(let y=0,k=0;y<lado;y++){
   const a=i0[y]*n,b=i1[y]*n,g=f[y]
   for(let x=0;x<lado;x++,k++){
     const p=v[a+i0[x]],q=v[a+i1[x]],s=v[b+i0[x]],t=v[b+i1[x]],h=f[x]
     out[k]+=((p+(q-p)*h)*(1-g)+(s+(t-s)*h)*g)*peso
   }
 }
}
// Una piedra redondeada: sube la altura y cambia el tono de lo que tapa.
function piedra(h,t,lado,cx,cy,r,alto,tono){
 const x0=Math.floor(cx-r),x1=Math.ceil(cx+r),y0=Math.floor(cy-r),y1=Math.ceil(cy+r)
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const d=((x-cx)**2+(y-cy)**2)/(r*r)
   if(d>=1)continue
   const k=((y+lado)%lado)*lado+(x+lado)%lado,e=alto*Math.sqrt(1-d)
   if(e>h[k]){h[k]=e;t[k]=tono}
 }
}
const recetas={
 calzada(r,lado,h,t){
   const n=Math.round(lado*lado*.12)
   for(let i=0;i<n;i++){
     const s=r(),radio=.95+s*s*1.25
     piedra(h,t,lado,r()*lado,r()*lado,radio,.45+r()*.6,(r()-.5)*(r()<.12?1.5:.6))
   }
   malla(r,lado/2,lado,.1,t);malla(r,9,lado,.12,t)
   return {relieve:.75,hueco:v=>Math.max(0,.42-v)*1.7}
 },
 acera(r,lado,h,t){
   malla(r,lado/2,lado,.24,h);malla(r,lado/4,lado,.14,h);malla(r,23,lado,.12,h)
   malla(r,lado/2,lado,.13,t);malla(r,31,lado,.12,t);malla(r,8,lado,.1,t)
   for(let i=0;i<lado*lado*.006;i++){
     // Áridos vistos y poros del hormigón prensado.
     const poro=r()<.45
     const x=r()*lado,y=r()*lado,k=(y|0)*lado+(x|0)
     if(poro){h[k]-=.5;t[k]-=.45}else piedra(h,t,lado,x,y,.9+r()*1.1,.35+r()*.2,(r()-.62)*.75)
   }
   return {relieve:.5,hueco:v=>Math.max(0,-.12-v)*1.3}
 },
 tierra(r,lado,h,t){
   malla(r,7,lado,.4,h);malla(r,19,lado,.3,h);malla(r,51,lado,.2,h);malla(r,lado/2,lado,.13,h)
   malla(r,5,lado,.16,t);malla(r,17,lado,.16,t);malla(r,67,lado,.12,t);malla(r,lado/2,lado,.12,t)
   for(let i=0;i<lado*lado*.011;i++){
     const s=r()**5,radio=1+s*7
     piedra(h,t,lado,r()*lado,r()*lado,radio,.5+.75*r()+s*.7,.1+(r()-.4)*.75)
   }
   return {relieve:.8,hueco:v=>Math.max(0,-.2-v)*.9}
 }
}
export function pixelesCapa(nombre,lado=512){
 const r=random(5000+capas[nombre].n*733),h=new Float32Array(lado*lado),t=new Float32Array(lado*lado)
 const {relieve,hueco}=recetas[nombre](r,lado,h,t),datos=new Uint8Array(lado*lado*4)
 let media=0
 for(const v of t)media+=v/t.length
 for(let y=0,k=0;y<lado;y++)for(let x=0;x<lado;x++,k++){
   const a=h[y*lado+(x+1)%lado]-h[y*lado+(x+lado-1)%lado],b=h[(y+1)%lado*lado+x]-h[(y+lado-1)%lado*lado+x]
   const c=k*4
   datos[c]=Math.max(0,Math.min(255,127.5-a*relieve*90))
   datos[c+1]=Math.max(0,Math.min(255,127.5-b*relieve*90))
   datos[c+2]=Math.max(0,Math.min(255,128+(t[k]-media)*127))
   datos[c+3]=Math.min(255,hueco(h[k])*255)
 }
 return datos
}
export function texturasSuelo(small){
 const lado=small?256:512,trozo=lado*lado*4,datos=new Uint8Array(trozo*3)
 for(const n in capas)datos.set(pixelesCapa(n,lado),capas[n].n*trozo)
 const t=new T.DataArrayTexture(datos,lado,lado,3)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=small?2:8
 t.name='Suelo · capas';t.needsUpdate=true
 return t
}
export function cambiarCapa(textura,uniforms,nombre,pixeles,{metros,tinte}={}){
 const {n}=capas[nombre],{width,height,data}=textura.image
 if(pixeles.length!==width*height*4)throw Error(`La capa ${nombre} necesita ${width} × ${height} píxeles`)
 data.set(pixeles,n*width*height*4);textura.needsUpdate=true
 if(metros)uniforms.sueloMetros.value.setComponent(n,metros)
 if(tinte)uniforms.sueloTinte.value[n].set(tinte)
}
