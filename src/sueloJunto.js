import * as T from 'three'
import {Surface,tono} from './art.js'

// Un Surface para juntar mucho suelo. Las calzadas y aceras de la ciudad son casi
// 1,7 millones de triángulos que esperan juntos hasta el final del montaje: en listas
// de números pedían más de 300 MB al abrir, justo cuando el teléfono va más apurado.
// Aquí cada cuadrilátero son 16 números de 4 bytes y sale la misma geometría.
// Ficha: color, puntos y textura. Un triángulo suelto lleva el color en negativo.
const LARGO=16,TANDA=128
const paleta=[],sitios=new Map()
function color(shade){
 const t=typeof shade==='string'?null:tono(shade),k=t?t.r+'/'+t.g+'/'+t.b:shade
 let i=sitios.get(k)
 if(i===undefined){i=paleta.length;const {r,g,b}=t||tono(shade);paleta.push([r,g,b]);sitios.set(k,i)}
 return i+1
}
export class Losas extends Surface{
 tandas=[];fichas=0;triangulos=0
 ficha(){
   const i=this.fichas++%TANDA
   if(!i)this.tandas.push(new Float32Array(TANDA*LARGO))
   return i*LARGO
 }
 tri(a,b,c,shade,uv){
   const k=color(shade);let i=this.ficha();const t=this.tandas.at(-1)
   this.triangulos++
   t[i++]=-k
   t[i++]=a[0];t[i++]=a[1];t[i++]=a[2];t[i++]=b[0];t[i++]=b[1];t[i++]=b[2];t[i++]=c[0];t[i++]=c[1];t[i++]=c[2]
   if(uv){t[i++]=uv[0][0];t[i++]=uv[0][1];t[i++]=uv[1][0];t[i++]=uv[1][1];t[i++]=uv[2][0];t[i]=uv[2][1]}
   else{t[i++]=0;t[i++]=0;t[i++]=1;t[i++]=0;t[i++]=1;t[i]=1}
 }
 quad(a,b,c,d,shade,w=1,h=1,v=0){
   const k=color(shade);let i=this.ficha();const t=this.tandas.at(-1)
   this.triangulos+=2
   t[i++]=k
   t[i++]=a[0];t[i++]=a[1];t[i++]=a[2];t[i++]=b[0];t[i++]=b[1];t[i++]=b[2]
   t[i++]=c[0];t[i++]=c[1];t[i++]=c[2];t[i++]=d[0];t[i++]=d[1];t[i++]=d[2]
   t[i++]=w;t[i++]=v;t[i]=v+h
 }
 geometry(){
   const n=this.triangulos*3,p=new Float32Array(n*3),uv=new Float32Array(n*2),c=new Float32Array(n*3)
   let j=0,q=0
   const punto=(t,i)=>{p[j++]=t[i];p[j++]=t[i+1];p[j++]=t[i+2]},plano=(x,y)=>{uv[q++]=x;uv[q++]=y}
   for(let f=0;f<this.fichas;f++){
     const m=f%TANDA,t=this.tandas[(f-m)/TANDA],i=m*LARGO,suelto=t[i]<0,[r,g,b]=paleta[Math.abs(t[i])-1]
     for(let k=j,fin=j+(suelto?9:18);k<fin;k+=3){c[k]=r;c[k+1]=g;c[k+2]=b}
     if(suelto){
       for(let k=1;k<10;k+=3)punto(t,i+k)
       for(let k=10;k<16;k+=2)plano(t[i+k],t[i+k+1])
     }else{
       const w=t[i+13],v=t[i+14],h=t[i+15]
       punto(t,i+1);punto(t,i+4);punto(t,i+7);plano(0,v);plano(w,v);plano(w,h)
       punto(t,i+1);punto(t,i+7);punto(t,i+10);plano(0,v);plano(w,h);plano(0,h)
     }
   }
   this.tandas=[];this.fichas=this.triangulos=0
   const geometria=new T.BufferGeometry()
   for(const [name,arr,size] of [['position',p,3],['uv',uv,2],['color',c,3]])geometria.setAttribute(name,new T.BufferAttribute(arr,size))
   geometria.computeVertexNormals();return geometria
 }
 get vacia(){return !this.fichas}
}
