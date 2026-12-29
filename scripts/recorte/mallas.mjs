// Nivel «mallas»: las paredes, los tejados y las piezas ya hechas, con sus coordenadas de
// lámina. Es la ciudad tal como se ve en Brisa a media distancia.
import {readFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {Color} from 'three'
import {details,shell,STRIDE} from '../../src/blocks.js'
import {model} from '../../src/landmarks.js'
import {litoral} from '../../src/litoral.js'
import {thumbnailColumns,thumbnailRows} from '../../src/shopStyle.js'
import {casas} from './ciudad.mjs'

// Una cabecera JSON alineada a cuatro bytes y detrás todos los números, en Float32.
export function empaqueta(capas,mas={}){
 const lista=Object.entries(capas).map(([n,a])=>[n,a instanceof Float32Array?a:new Float32Array(a)])
 const texto=Buffer.from(JSON.stringify({...mas,capas:lista.map(([n,a])=>[n,a.length])}))
 const cabeza=Buffer.alloc(4+Math.ceil(texto.length/4)*4,32)
 cabeza.writeUInt32LE(cabeza.length-4);texto.copy(cabeza,4)
 return gzipSync(Buffer.concat([cabeza,...lista.map(([,a])=>Buffer.from(a.buffer,a.byteOffset,a.byteLength))]),{level:9})
}

// Los escaparates pequeños de toda la ciudad comparten lámina. Aquí se juntan solo los del
// recorte, y así caben más grandes. Devuelve la celda nueva de cada uno.
export class Escaparates{
 celdas=new Map();uvs=[]
 apunta(uv){
   for(let i=0;i<uv.length;i+=2){
     const u=(uv[i]-1)*thumbnailColumns,v=(1-uv[i+1])*thumbnailRows
     // El borde de una celda no es de la siguiente: se mira el centro del triángulo.
     const t=i-i%6,cu=((uv[t]+uv[t+2]+uv[t+4])/3-1)*thumbnailColumns,cv=(1-(uv[t+1]+uv[t+3]+uv[t+5])/3)*thumbnailRows
     const id=Math.floor(cv)*thumbnailColumns+Math.floor(cu)
     if(!this.celdas.has(id))this.celdas.set(id,this.celdas.size)
     this.uvs.push([uv,i,id,u-Math.floor(cu),v-Math.floor(cv)])
   }
 }
 // La celda más grande con la que todos entran en una lámina de 4096.
 cierra(){
   const n=Math.max(1,this.celdas.size)
   let alto=160
   while(Math.floor(4096/(alto*2))*Math.floor(4096/alto)<n)alto-=8
   const columnas=Math.min(n,Math.floor(4096/(alto*2))),filas=Math.ceil(n/columnas)
   for(const [uv,i,id,u,v] of this.uvs){
     const k=this.celdas.get(id)
     uv[i]=(k%columnas+u)/columnas
     uv[i+1]=1-(Math.floor(k/columnas)+v)/filas
   }
   this.uvs=[]
   return {alto,columnas,filas,celdas:[...this.celdas.keys()]}
 }
}

// En Brisa las dos láminas de comercios van en la misma malla y se distinguen por una U de
// uno o más. Aquí cada una es una capa, con su lámina.
function reparte(a){
 const capas={}
 for(const segunda of [false,true]){
   const suyos=[]
   for(let i=0;i<a.uv.length;i+=6)if(a.uv[i]+a.uv[i+2]+a.uv[i+4]>=3===segunda)suyos.push(i/6)
   if(!suyos.length)continue
   const capa=capas[segunda?'gallery':'shops']={}
   for(const k of ['position','normal','color','uv']){
     const n=k==='uv'?6:9,q=capa[k]=new Float32Array(suyos.length*n)
     suyos.forEach((t,j)=>q.set(a[k].subarray(t*n,t*n+n),j*n))
   }
 }
 return capas
}
export function mallas(c,i,j,{zona,llano},escaparates){
 const receta=casas(c,i,j,zona,llano)
 if(!receta)return
 const capas={},{shops,...resto}=shell(receta)
 if(shops)Object.assign(resto,reparte(shops))
 for(const [nombre,a] of Object.entries(resto)){
   if(!a)continue
   if(nombre==='gallery')escaparates.apunta(a.uv)
   for(const k of ['position','normal','color','uv'])capas[nombre+'.'+k]=a[k]
 }
 const detalle=details(receta)
 if(detalle.length)capas.detalle=detalle
 return Object.keys(capas).length?capas:undefined
}
export const PASO_DETALLE=STRIDE

// Los edificios singulares, en centímetros y con el color a la vista en ocho bits, girados
// y centrados en su sitio: nueve bytes por punto y detrás los índices.
export function singular(n,giro){
 const g=model(n).geometry.rotateY(giro),{position,color}=g.attributes,puntos=position.count
 const largo=puntos<65536,indices=g.index.array,bytes=Buffer.alloc(puntos*9+puntos%2+indices.length*(largo?2:4)),tinta=new Color()
 for(let i=0;i<puntos;i++){
   const rgb=tinta.fromBufferAttribute(color,i).convertLinearToSRGB().toArray()
   for(let k=0;k<3;k++){
     bytes.writeInt16LE(Math.round(position.array[i*3+k]*100),i*9+k*2)
     bytes[i*9+6+k]=Math.round(Math.min(1,Math.max(0,rgb[k]))*255)
   }
 }
 const desde=puntos*9+puntos%2
 for(let i=0;i<indices.length;i++)largo?bytes.writeUInt16LE(indices[i],desde+i*2):bytes.writeUInt32LE(indices[i],desde+i*4)
 return {bytes:gzipSync(bytes,{level:9}),puntos,indices:indices.length,bits:largo?16:32}
}
// Los dos modelos que se repiten: el banco, y el balcón al que llama la forma 1 del detalle.
export async function comunes(){
 const glb=async n=>new Uint8Array(await readFile(new URL('../../assets/'+n+'.glb',import.meta.url))).buffer
 const {props}=await litoral(await glb('Litoral'),await glb('Paseo')),capas={}
 for(const [nombre,g] of [['banco',props.Banco],['balcon',props.Balcon]]){
   const {attributes}=g.index?g.toNonIndexed():g
   for(const k of ['position','normal','color'])capas[nombre+'.'+k]=attributes[k].array
 }
 return capas
}
