import * as T from 'three'
import {cabecera} from './modelos.js'
import {pieza} from '../pieza.js'
import {materialCoches} from './pintura.js'

export async function geometria(){
 const crudo=await pieza('coches')
 const {vertices:n,indices:m,ancho}=cabecera;let o=0
 // Columnas con diferencias: se suman y se intercalan.
 function columnas(Tipo,total,cols){
   const e=new Tipo(crudo.slice(o,o+total*cols*Tipo.BYTES_PER_ELEMENT)),r=new Tipo(total*cols);o+=e.byteLength
   for(let c=0,a=0;c<cols;c++,a=0)for(let i=0;i<total;i++)r[i*cols+c]=a=a+e[c*total+i]|0
   return r
 }
 const pos=columnas(Int16Array,n,4),uv=columnas(Uint16Array,n,2),tri=columnas(ancho===2?Uint16Array:Uint32Array,m,1),nor=columnas(Int8Array,n,4)
 const g=new T.BufferGeometry(),p=new Float32Array(n*3),clase=new Uint8Array(n*2)
 for(let i=0;i<n;i++){for(let k=0;k<3;k++)p[i*3+k]=pos[i*4+k]/1e4;clase[i*2]=pos[i*4+3];clase[i*2+1]=nor[i*4+3]*2}
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(nor,4),3,0,true))
 g.setAttribute('uv',new T.BufferAttribute(uv,2,true));g.setAttribute('claseCoche',new T.BufferAttribute(clase,2))
 g.setIndex(new T.BufferAttribute(tri,1));g.boundingSphere=new T.Sphere(new T.Vector3(),1e6)
 return g
}
async function lamina(textura,small){
 const b=await createImageBitmap(new Blob([await pieza('lamina-coches')],{type:'image/webp'}),{premultiplyAlpha:'none',colorSpaceConversion:'none',...(small?{resizeWidth:1024,resizeHeight:512,resizeQuality:'high'}:{})})
 textura.image=b;textura.needsUpdate=true
}
const tabla=(a,w,h,f,t,i)=>{const x=new T.DataTexture(a,w,h,f,t);if(i)x.internalFormat=i;x.generateMipmaps=false;x.minFilter=x.magFilter=T.NearestFilter;x.needsUpdate=true;return x}
export const TEXELES=8

// Todos los coches en dos llamadas de dibujo: carrocerías con ruedas, y lunas.
class Tanda extends T.Mesh{
 constructor(flota,mat,fondo){
   super(new T.BufferGeometry(),mat)
   this.flota=flota;this.frustumCulled=false;this.visible=false;if(fondo)this.customDepthMaterial=fondo
   Object.assign(this,{isBatchedMesh:true,_multiDrawInstances:null,_colorsTexture:null,colorTexture:null,_matricesTexture:flota.tabla})
   const n=flota.maximo
   this.listas=[0,1].map(()=>{const id=new Uint32Array(32*Math.ceil(n/32));return {id,textura:tabla(id,32,id.length/32,T.RedIntegerFormat,T.UnsignedIntType,'R32UI'),starts:new Int32Array(n),counts:new Int32Array(n),n:0}})
   this.usa(0);this.sinMio=new Int32Array(n)
 }
 usa(i){const l=this.listas[i];this._indirectTexture=l.textura;this._multiDrawStarts=l.starts;this._multiDrawCounts=l.counts;this._multiDrawCount=l.n}
 mete(k,i,[a,c]){const l=this.listas[k],b=this.flota.ancho;l.id[l.n]=i;l.starts[l.n]=a*b;l.counts[l.n++]=c}
 onBeforeRender(r,s,camera){this.usa(this.flota.principal&&camera!==this.flota.principal?1:0)}
 // En la sombra de lejos no va el coche del jugador, que son las primeras piezas.
 onBeforeShadow(r,o,camera,luz){
   this.usa(1);if(!(luz.right>60&&this.mias))return
   this.sinMio.set(this._multiDrawCounts);this.sinMio.fill(0,0,this.mias);this._multiDrawCounts=this.sinMio
 }
}
export class Flota{
 constructor(scene,uniforms,{piezas=640,small=false}={}){
   this.maximo=piezas;const lado=64,alto=Math.ceil(piezas*TEXELES/lado)
   this.fichas=new Float32Array(lado*alto*4);this.tabla=tabla(this.fichas,lado,alto,T.RGBAFormat,T.FloatType)
   const lam=new T.Texture();lam.flipY=false;lam.anisotropy=small?2:8;lam.minFilter=T.LinearMipmapLinearFilter
   const {chapa,luna,fondo}=materialCoches({...uniforms,laminaCoches:{value:lam}})
   this.chapa=new Tanda(this,chapa,fondo);this.lunas=new Tanda(this,luna)
   this.chapa.name='Coches';this.lunas.name='Lunas de coche';this.chapa.castShadow=this.chapa.receiveShadow=this.lunas.receiveShadow=true;this.lunas.renderOrder=2
   scene.add(this.chapa,this.lunas);this.usadas=0;this.listo=false
   if(typeof createImageBitmap!=='undefined')Promise.all([geometria(),lamina(lam,small)]).then(([g])=>{this.chapa.geometry=this.lunas.geometry=g;this.ancho=g.index.array.BYTES_PER_ELEMENT;this.listo=true;this.alListo?.()}).catch(()=>{})
 }
 set capa(n){this.chapa.layers.enable(n);this.lunas.layers.enable(n)}
 empieza(){this.usadas=this.chapa.mias=0;for(const t of [this.chapa,this.lunas])for(const l of t.listas)l.n=0}
 // Reserva una ficha con su matriz y devuelve dónde empieza, o −1 si no caben más.
 ficha(m){
   if(this.usadas>=this.maximo)return -1
   const i=this.usadas++,f=this.fichas,o=i*TEXELES*4,e=m.elements
   for(let r=0;r<3;r++)for(let c=0;c<4;c++)f[o+r*4+c]=e[c*4+r]
   return i
 }
 acaba(){
   const si=this.listo&&this.usadas>0;this.chapa.visible=si;this.lunas.visible=si&&this.lunas.listas[0].n>0
   if(!si)return
   this.tabla.needsUpdate=true
   for(const t of [this.chapa,this.lunas])for(const l of t.listas)l.textura.needsUpdate=true
 }
 set visible(v){if(!v)this.chapa.visible=this.lunas.visible=false}
 get triangulos(){return [0,1].map(k=>[this.chapa,this.lunas].reduce((t,m)=>t+m.listas[k].counts.subarray(0,m.listas[k].n).reduce((a,b)=>a+b,0)/3,0))}
}
