import {BufferAttribute,Frustum,Matrix4,Sphere,Vector3} from 'three'

// Hay mallas de kilómetros (los montes, la arena de toda la costa) que se
// dibujaban enteras desde cualquier calle. Aquí se ordenan sus triángulos por
// losas del terreno y, al dibujar, se mandan solo las losas que caen en la vista.
// Lo que se ve es lo mismo: solo se ahorra lo que queda fuera de la pantalla.
// `losas=no` en la dirección lo quita, para comparar.
const GRANDE=3e4,ANCHA=3000,JUNTAR=300
const quitado=()=>new URLSearchParams(globalThis.location?.search).get('losas')==='no'
const sirve=o=>o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&!o.geometry.index
 &&!o.geometry.groups.length&&o.geometry.drawRange.count===Infinity&&o.geometry.attributes.position?.count>=GRANDE*3
 &&!Object.values(o.geometry.attributes).some(a=>a.isInterleavedBufferAttribute||a.isInstancedBufferAttribute)

// Cambia el orden de los triángulos y devuelve las losas: [desde, cuántos, esfera].
export function partir(g,cuantas=16){
 const p=g.attributes.position,n=p.count/3,a=p.array,k=p.itemSize
 g.computeBoundingBox()
 const {min,max}=g.boundingBox,lado=Math.max(max.x-min.x,max.z-min.z)/cuantas,ancho=Math.floor((max.x-min.x)/lado)+1
 const cual=new Uint32Array(n),total=new Map()
 for(let i=0;i<n;i++){
   const j=i*3*k,x=(a[j]+a[j+k]+a[j+2*k])/3,z=(a[j+2]+a[j+k+2]+a[j+2*k+2])/3
   const c=cual[i]=Math.floor((x-min.x)/lado)+Math.floor((z-min.z)/lado)*ancho
   total.set(c,(total.get(c)||0)+1)
 }
 const losas=[],sitio=new Map();let va=0
 for(const c of [...total.keys()].sort((x,y)=>x-y)){sitio.set(c,va);losas.push([va*3,total.get(c)*3,new Sphere()]);va+=total.get(c)}
 // Dentro de cada losa se respeta el orden que había.
 const destino=new Uint32Array(n);for(let i=0;i<n;i++){const c=cual[i],d=sitio.get(c);destino[i]=d;sitio.set(c,d+1)}
 for(const [nombre,b] of Object.entries(g.attributes)){
   const w=b.itemSize*3,nuevo=new b.array.constructor(b.array.length)
   for(let i=0;i<n;i++){const d=destino[i]*w,o=i*w;for(let e=0;e<w;e++)nuevo[d+e]=b.array[o+e]}
   const c=new BufferAttribute(nuevo,b.itemSize,b.normalized);c.name=b.name;c.usage=b.usage;c.gpuType=b.gpuType;c.onUploadCallback=b.onUploadCallback
   g.setAttribute(nombre,c)
 }
 const q=g.attributes.position.array,lo=new Vector3(),hi=new Vector3(),v=new Vector3()
 for(const [desde,m,s] of losas){
   lo.setScalar(Infinity);hi.setScalar(-Infinity)
   for(let i=desde;i<desde+m;i++){v.fromArray(q,i*k);lo.min(v);hi.max(v)}
   s.center.addVectors(lo,hi).multiplyScalar(.5);s.radius=lo.distanceTo(hi)/2
 }
 return losas
}

export function losas(scene){
 const de=new WeakMap(),vista=new Frustum(),m=new Matrix4()
 if(!quitado())for(const o of scene.children)if(sirve(o)){
   o.geometry.computeBoundingSphere()
   if(o.geometry.boundingSphere.radius>ANCHA)de.set(o,partir(o.geometry))
 }
 // Los trozos seguidos que hay que dibujar; null si la malla va entera.
 return (o,camera)=>{
   const l=de.get(o)
   if(!l||camera.isArrayCamera)return null
   vista.setFromProjectionMatrix(m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(o.matrixWorld),camera.coordinateSystem,camera.reversedDepth)
   const trozos=[]
   for(const [desde,n,s] of l){
     if(!vista.intersectsSphere(s))continue
     const u=trozos.at(-1)
     if(u&&desde-u[0]-u[1]<=JUNTAR)u[1]=desde+n-u[0];else trozos.push([desde,n])
   }
   return trozos
 }
}
