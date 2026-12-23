import * as T from 'three'
import {cabecera,datos} from './modelos.js'
import {materialGente} from './pintura.js'
import {HUESOS} from './figura.js'

// Todas las piezas de todas las personas en una sola llamada de dibujo.
async function abrir(){
 const s=atob(datos),b=new Uint8Array(s.length);for(let i=0;i<b.length;i++)b[i]=s.charCodeAt(i)
 const crudo=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()
 const {vertices:n,indices:m,ancho}=cabecera;let o=0
 // Columnas con diferencias: se suman y se intercalan.
 function columnas(Tipo,total,cols){
   const e=new Tipo(crudo.slice(o,o+total*cols*Tipo.BYTES_PER_ELEMENT)),r=new Tipo(total*cols);o+=e.byteLength
   for(let c=0;c<cols;c++)for(let i=0,a=0;i<total;i++)r[i*cols+c]=a=a+e[c*total+i]|0
   return r
 }
 const pos=columnas(Int16Array,n,4),tri=columnas(ancho===2?Uint16Array:Uint32Array,m,1),nor=columnas(Int8Array,n,4),ex=columnas(Uint8Array,n,4),ii=columnas(Uint8Array,n,4),ww=columnas(Uint8Array,n,4)
 const g=new T.BufferGeometry(),p=new Float32Array(n*3),mat=new Uint8Array(n)
 for(let i=0;i<n;i++){p[i*3]=pos[i*4]/16000;p[i*3+1]=pos[i*4+1]/16000;p[i*3+2]=pos[i*4+2]/16000;mat[i]=pos[i*4+3]}
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(nor,4),3,0,true))
 g.setAttribute('extra',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(ex,4),2,0,true))
 g.setAttribute('materia',new T.BufferAttribute(mat,1))
 g.setAttribute('huesoI',new T.BufferAttribute(ii,4));g.setAttribute('huesoP',new T.BufferAttribute(ww,4,true))
 g.setIndex(new T.BufferAttribute(tri,1));g.boundingSphere=new T.Sphere(new T.Vector3(),1e6)
 return g
}
export const juntas=cabecera.juntas,hayPieza=n=>n in cabecera.piezas
const textura=(a,w,h,f,t,i)=>{const x=new T.DataTexture(a,w,h,f,t);if(i)x.internalFormat=i;x.generateMipmaps=false;x.minFilter=x.magFilter=T.NearestFilter;x.needsUpdate=true;return x}

export class Lote extends T.Mesh{
 constructor(personas=112,piezas=640){
   const reloj={value:0},matrices=new Float32Array(64*4*personas),huesos=textura(matrices,64,personas,T.RGBAFormat,T.FloatType)
   const {mat,fondo}=materialGente({huesos:{value:huesos},relojGente:reloj})
   super(new T.BufferGeometry(),mat)
   this.name='Gente';this.customDepthMaterial=fondo;this.frustumCulled=false;this.castShadow=this.receiveShadow=true;this.visible=false
   const lado=64,alto=Math.ceil(piezas*4/lado)
   Object.assign(this,{isBatchedMesh:true,matrices,huesos,reloj,personas,maximo:piezas,fichas:new Float32Array(lado*alto*4),
     _multiDrawInstances:null,_colorsTexture:null,colorTexture:null,listo:false,filas:0,usadas:0})
   this._matricesTexture=textura(this.fichas,lado,alto,T.RGBAFormat,T.FloatType)
   this.listas=[0,1].map(()=>{const id=new Uint32Array(32*Math.ceil(piezas/32));return {id,textura:textura(id,32,id.length/32,T.RedIntegerFormat,T.UnsignedIntType,'R32UI'),starts:new Int32Array(piezas),counts:new Int32Array(piezas),n:0}})
   this.usa(0)
   abrir().then(g=>{this.geometry=g;this.bytes=g.index.array.BYTES_PER_ELEMENT;this.listo=true})
 }
 usa(i){const l=this.listas[i];this._indirectTexture=l.textura;this._multiDrawStarts=l.starts;this._multiDrawCounts=l.counts;this._multiDrawCount=l.n}
 empieza(){this.filas=this.usadas=0;for(const l of this.listas)l.n=0}
 // Devuelve dónde escribir los huesos de la siguiente persona.
 fila(){return this.filas<this.personas?this.filas++:-1}
 // ficha: 16 números. nivel y sombra: 0 a 2, o -1 si no se dibuja ahí.
 pieza(fila,nombre,ficha,nivel,sombra){
   const L=cabecera.piezas[nombre];if(!L||this.usadas>=this.maximo)return
   const i=this.usadas++;this.fichas.set(ficha,i*16);this.fichas[i*16]=fila
   for(let k=0;k<2;k++){
     const n=k?sombra:nivel;if(n<0)continue
     const l=this.listas[k],[a,c]=L[Math.min(n,L.length-1)];l.id[l.n]=i;l.starts[l.n]=a*this.bytes;l.counts[l.n++]=c
   }
 }
 acaba(t){
   this.visible=this.listo&&this.usadas>0;if(!this.visible)return
   this.reloj.value=t;this.huesos.needsUpdate=this._matricesTexture.needsUpdate=true
   for(const l of this.listas)l.textura.needsUpdate=true
 }
 onBeforeRender(r,s,camera){this.usa(this.principal&&camera!==this.principal?1:0)}
 onBeforeShadow(r,o,camera,luz){this.usa(1);if(luz.right>60)this._multiDrawCount=0}
}
export const triangulos=l=>l.listas.map(x=>x.counts.subarray(0,x.n).reduce((a,b)=>a+b,0)/3)
