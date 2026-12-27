import * as T from 'three'
import {paletaDe,acabado,carasDe} from './malla.js'

// Fachadas ya montadas: lo que da `compactar` para cada casa, hecho al compilar por
// scripts/montadas.mjs y guardado por casillas. Aquí están las dos mitades, guardar
// y leer, para que no puedan ir cada una por su lado.
// Un archivo lleva un índice y luego columnas: todas las x, todas las y… Cada número
// se guarda como lo que cambia desde el anterior de su pieza, con el byte bajo y el
// alto por separado: así se comprime a menos de la mitad.
export const CASILLA=48
export const casillaDe=(perfil,[x,z])=>'fachadas-'+perfil+'/'+Math.floor(x/CASILLA)+','+Math.floor(z/CASILLA)
const muro=n=>n==='revoco'||n==='ladrillo'
// Qué se guarda de cada vértice: atributo, cuántos números y de cuántos bytes.
const COLUMNAS=[['position',4,2],['uv',2,2],['tono',4,1]],NORMAL=['normal',4,1]
const total=COLUMNAS.reduce((t,[,n,b])=>t+n*b,0)
const zig=v=>v<<1^v>>31,zag=v=>v>>>1^-(v&1)

// casas: [{clave,niveles:{n:{piezas:[{nombre,geometria,centro,escala}],tablas:[s,t],huella}}}]
export function guardar(casas,paletas){
 const indice={paletas,casas:[]},reales=[],huellas=[];let vertices=0,normales=0,indices=0
 const piezas=[]
 for(const {clave,niveles} of casas){
   const fila={};indice.casas.push([clave,fila])
   for(const [n,{piezas:suyas,tablas,huella}] of Object.entries(niveles)){
     fila[n]={v:vertices,n:normales,i:indices,r:reales.length,t:tablas.map(t=>t.length),h:huella?[huellas.reduce((t,b)=>t+b.length,0),huella.byteLength]:null,p:[]}
     for(const {nombre,geometria,centro,escala} of suyas){
       const {position,normal}=geometria.attributes,nv=position.count,ind=geometria.index.array,norma=carasDe(Math.ceil(nv/4)*4).array
       const igual=nv%4===0&&ind.length===nv*1.5&&ind.every((v,j)=>v===norma[j])
       fila[n].p.push([nombre,nv,igual?0:ind.length]);reales.push(...centro,escala);piezas.push([geometria,igual])
       vertices+=nv;if(normal)normales+=nv;if(!igual)indices+=ind.length
     }
     reales.push(...tablas.flat())
     if(huella)huellas.push(new Uint8Array(huella.buffer,huella.byteOffset,huella.byteLength))
   }
 }
 indice.vertices=vertices;indice.normales=normales;indice.indices=indices;indice.reales=reales.length
 const largo=huellas.reduce((t,b)=>t+b.length,0),datos=new Uint8Array(reales.length*8+vertices*total+normales*4+indices*2+largo)
 new Uint8Array(datos.buffer,0,reales.length*8).set(new Uint8Array(new Float64Array(reales).buffer))
 let en=reales.length*8
 const columna=(lista,cuantos,ancho,k,bytes)=>{
   let v=0
   for(const a of lista){let antes=0;for(let j=k;j<a.length;j+=ancho,v++){
     const d=zig(bytes===2?(a[j]-antes)<<16>>16:(a[j]-antes)<<24>>24);antes=a[j];datos[en+v]=d;if(bytes===2)datos[en+cuantos+v]=d>>8
   }}
   en+=cuantos*bytes
 }
 for(const [nombre,ancho,bytes] of COLUMNAS)for(let k=0;k<ancho;k++)columna(piezas.map(([g])=>g.attributes[nombre].array),vertices,ancho,k,bytes)
 for(let k=0;k<4;k++)columna(piezas.filter(([g])=>g.attributes.normal).map(([g])=>g.attributes.normal.array),normales,4,k,1)
 columna(piezas.filter(q=>!q[1]).map(([g])=>g.index.array),indices,1,0,2)
 for(const b of huellas){datos.set(b,en);en+=b.length}
 let texto=JSON.stringify(indice);while((new TextEncoder().encode(texto).length+4)%8)texto+=' '
 const cabeza=new TextEncoder().encode(texto),out=new Uint8Array(4+cabeza.length+datos.length)
 new DataView(out.buffer).setUint32(0,cabeza.length,true);out.set(cabeza,4);out.set(datos,4+cabeza.length)
 return out
}

// Lee un archivo. No deshace nada hasta que se pide una casa.
export function leer(buffer){
 const n=new DataView(buffer).getUint32(0,true),q=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,n)))
 const reales=new Float64Array(buffer,4+n,q.reales),datos=new Uint8Array(buffer,4+n+q.reales*8),casas=new Map(q.casas),V=q.vertices
 const enNormales=V*total,enIndices=enNormales+q.normales*4,enHuellas=enIndices+q.indices*2
 // La paleta de rugosidad y metal se llena según se construye: la de aquí puede ir en otro orden.
 const parejas={}
 const paleta=nombre=>parejas[nombre]??=(q.paletas[nombre]??[]).map(([r,m])=>acabado(paletaDe(nombre),r,m))
 function suelta(out,ancho,k,en,cuantos,v,nv,bytes){
   let antes=0
   for(let i=0,j=k;i<nv;i++,j+=ancho){antes+=zag(bytes===2?datos[en+v+i]|datos[en+cuantos+v+i]<<8:datos[en+v+i]);out[j]=antes}
 }
 return {tiene:(clave,nivel)=>!!casas.get(clave)?.[nivel],
   // Por pasos, una pieza cada vez. `hoja`: su sitio en la lámina de huellas.
   *casa(clave,nivel,eje,hoja){
     const f=casas.get(clave)[nivel],piezas=[]
     let {v,n:nn,i:ii,r}=f
     const s=r+f.p.length*4,t=s+f.t[0]
     for(const [nombre,nv,ni] of f.p){
       const P=new Int16Array(nv*4),U=new Int16Array(nv*2),C=new Uint8Array(nv*4);let en=0
       for(const [a,ancho,bytes] of [[P,4,2],[U,2,2],[C,4,1]])for(let k=0;k<ancho;k++){suelta(a,ancho,k,en,V,v,nv,bytes);en+=V*bytes}
       const g=new T.BufferGeometry(),pos=new T.BufferAttribute(P,4),girada=nombre!=='hierro'
       g.setAttribute('position',pos);g.setAttribute('sitio',pos)
       if(girada){
         const ya=paleta(nombre)
         if(ya.some((x,j)=>x!==j))for(let j=3;j<P.length;j+=4)P[j]=P[j]+32768-(P[j]&15)+ya[P[j]&15]-32768
       }else{
         const N=new Int8Array(nv*4);for(let k=0;k<4;k++)suelta(N,4,k,enNormales+k*q.normales,q.normales,nn,nv,1)
         g.setAttribute('normal',new T.BufferAttribute(N,4,true));nn+=nv
       }
       // En los muros va el número de línea: su sitio depende de la hoja que toque aquí.
       if(muro(nombre))for(let j=0;j<U.length;j+=2)if(U[j]>=0){
         U[j]=hoja?Math.round(Math.fround(hoja.u+hoja.du*reales[s+U[j]])*32767):-32767
         U[j+1]=hoja?Math.round(Math.fround(hoja.v+hoja.dv*reales[t+U[j+1]])*32767):-32767
       }
       g.setAttribute('uv',new T.BufferAttribute(U,2));g.setAttribute('tono',new T.BufferAttribute(C,4,true))
       let ind
       if(ni){ind=new Uint16Array(ni);suelta(ind,1,0,enIndices,q.indices,ii,ni,2);ind=new Uint32Array(ind);ii+=ni}
       else ind=new Uint32Array(carasDe(nv).array)
       g.setIndex(new T.BufferAttribute(ind,1))
       const e=reales[r+3],matriz=new T.Matrix4().makeScale(e,e,e).setPosition(reales[r],reales[r+1],reales[r+2])
       if(girada)matriz.premultiply(new T.Matrix4().set(eje.x,0,-eje.z,0,0,1,0,0,eje.z,0,eje.x,0,0,0,0,1))
       piezas.push([nombre,g,matriz]);v+=nv;r+=4
       yield
     }
     return {piezas,huella:f.h&&datos.slice(enHuellas+f.h[0],enHuellas+f.h[0]+f.h[1])}
   }}
}
