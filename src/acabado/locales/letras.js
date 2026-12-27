import * as T from 'three'
import {recortar} from '../piloto/recorte.js'

// Todos los textos de los rótulos en un solo mapa de distancias: con poca
// letra dibujada salen bordes limpios a cualquier distancia, y de ahí también
// el canto, la sombra y el halo.
const ANCHO=2048,RADIO=7,INF=1e20
function edt1d(f,o,s,n,v,z,g){
 v[0]=0;z[0]=-INF;z[1]=INF;g[0]=f[o]
 for(let q=1,k=0,x=0;q<n;q++){
   g[q]=f[o+q*s]
   const q2=q*q
   do{const r=v[k];x=(g[q]-g[r]+q2-r*r)/(q-r)/2}while(x<=z[k]&&--k>-1)
   k++;v[k]=q;z[k]=x;z[k+1]=INF
 }
 for(let q=0,k=0;q<n;q++){while(z[k+1]<q)k++;const r=v[k],d=q-r;f[o+q*s]=g[r]+d*d}
}
function edt(a,w,h,b){
 for(let x=0;x<w;x++)edt1d(a,x,w,h,...b)
 for(let y=0;y<h;y++)edt1d(a,y*w,1,w,...b)
}
export function abecedario(small){
 const fichas=new Map(),alto=24
 const lienzo=document.createElement('canvas'),c=lienzo.getContext('2d',{willReadFrequently:true})
 const H=2048,px=new Uint8Array(ANCHO*H)
 // El mapa se reparte en estantes de lado a lado. En la ciudad hay más textos
 // de los que caben: cada estante sabe cuántos locales lo usan, y el que se
 // queda sin ninguno se vacía para los siguientes.
 const estantes=[],sucios=new Set()
 let y=0
 function sitio(w,h){
   const alto=Math.ceil(h/8)*8,cabe=e=>e.h>=h&&e.x+w<=ANCHO
   let e=estantes.find(e=>cabe(e)&&e.h<=alto+8)
   if(!e&&y+alto<=H){estantes.push(e={y,h:alto,x:0,usos:0,claves:[]});y+=alto}
   if(!e){
     e=estantes.filter(e=>!e.usos&&e.h>=h).sort((a,b)=>a.h-b.h)[0]
     if(e){for(const k of e.claves)fichas.delete(k);e.claves=[];e.x=0;px.fill(0,e.y*ANCHO,(e.y+e.h)*ANCHO)}
   }
   return e??estantes.find(cabe)
 }
 const textura=new T.DataTexture(px,ANCHO,H,T.RedFormat)
 Object.assign(textura,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,anisotropy:8,unpackAlignment:1})
 // Devuelve su sitio en el mapa y sus medidas en unidades de cuerpo de letra.
 function pide(s,fuente,cuerpo=1){
   const estilo=fuente.replace(/([\d.]+)px/,'%px'),clave=estilo+'|'+s
   let f=fichas.get(clave)
   if(f)return f
   const z=Math.round(alto*cuerpo),font=estilo.replace('%px',z+'px')
   c.font=font
   const m=c.measureText(s),sube=Math.ceil(m.actualBoundingBoxAscent),baja=Math.ceil(m.actualBoundingBoxDescent),iz=Math.ceil(m.actualBoundingBoxLeft)
   const w=Math.min(ANCHO-2,Math.ceil(m.actualBoundingBoxRight)+iz+2*RADIO+2),h=sube+baja+2*RADIO+2
   // Si no quedara sitio, el texto no se dibuja en vez de pisar a otro.
   const estante=sitio(w,h)
   if(!estante)return {x:0,y:0,w:0,h:0,z,ancho:1,alto:1,margen:0,centro:0}
   const x=estante.x,y=estante.y
   lienzo.width=w;lienzo.height=h
   c.font=font;c.fillStyle='#fff';c.fillText(s,RADIO+1+iz,RADIO+1+sube)
   const im=c.getImageData(0,0,w,h).data,n=w*h,fuera=new Float64Array(n),dentro=new Float64Array(n)
   for(let i=0;i<n;i++){
     const a=im[i*4+3]/255
     if(a===1){fuera[i]=0;dentro[i]=INF}
     else if(a===0){fuera[i]=INF;dentro[i]=0}
     else{const d=.5-a;fuera[i]=d>0?d*d:0;dentro[i]=d<0?d*d:0}
   }
   const k=Math.max(w,h),b=[new Uint16Array(k),new Float64Array(k+1),new Float64Array(k)]
   edt(fuera,w,h,b);edt(dentro,w,h,b)
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
     const d=Math.sqrt(fuera[j*w+i])-Math.sqrt(dentro[j*w+i])
     px[(y+j)*ANCHO+x+i]=Math.max(0,Math.min(255,Math.round(127.5-d/RADIO*127.5)))
   }
   f={x,y,w,h,z,estante,ancho:(w-2*RADIO-2)/z,alto:(h-2*RADIO-2)/z,margen:(RADIO+1)/z,
     // Centro de la caja respecto a la línea media con la que escribe el lienzo.
     centro:0}
   c.font=font;c.textBaseline='middle'
   const q=c.measureText(s);f.centro=(q.actualBoundingBoxAscent-q.actualBoundingBoxDescent)/2/z;c.textBaseline='alphabetic'
   fichas.set(clave,f);estante.x+=w;estante.claves.push(clave);sucios.add(estante)
   return f
 }
 // Sube solo las filas nuevas: el mapa entero son cuatro megas por rótulo.
 function subir(){
   if(!sucios.size)return
   // Los estantes seguidos se suben juntos.
   const l=[...sucios].sort((a,b)=>a.y-b.y);sucios.clear()
   for(let i=0;i<l.length;){
     const a=l[i].y;let b=a
     while(l[i]?.y===b)b+=l[i++].h
     recortar(textura,0,a,ANCHO,b-a,px.subarray(a*ANCHO,b*ANCHO))
   }
 }
 // Lo que ve un local: pide como siempre y queda apuntado qué estantes usa.
 // Al irse el local, `suelta` los libera.
 function cuaderno(){
   const usa=new Set()
   return {uv,
     pide(...q){const f=pide(...q),e=f.estante;if(e&&!usa.has(e)){usa.add(e);e.usos++}return f},
     suelta(){for(const e of usa)e.usos--;usa.clear()}}
 }
 const uv=f=>[f.x/ANCHO,f.y/H,(f.x+f.w)/ANCHO,(f.y+f.h)/H]
 return {pide,cuaderno,subir,textura,get alto(){return y},get cuantos(){return fichas.size},uv}
}
