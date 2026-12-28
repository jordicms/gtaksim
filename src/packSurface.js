import {BufferAttribute,BufferGeometry,Material,Sphere,StaticDrawUsage,Vector3} from 'three'

// Static terrain only. Leave metre coordinates, texture coordinates,
// and road data at full precision. WebGL expands the normalised short
// attributes as floats before the vertex shader sees them.
function shorts(attribute,signed){
 if(attribute.normalized||!(attribute.array instanceof Float32Array))return attribute
 const values=attribute.array,output=signed?new Int16Array(values.length):new Uint16Array(values.length)
 const low=signed?-1:0,max=signed?32767:65535
 for(let i=0;i<values.length;i++){
   const x=values[i]
   if(!(x>=low&&x<=1))return attribute
   output[i]=Math.round(x*max)
 }
 return new BufferAttribute(output,attribute.itemSize,true)
}

// A Surface quad is emitted as ABC ACD. Share the diagonal only where
// every component agrees. Creases, colour changes and texture seams
// can require two different vertices at the very same position.
export function packSurface(geometry){
 const attrs=geometry.attributes
 if(attrs.normal)geometry.setAttribute('normal',shorts(attrs.normal,true))
 if(attrs.color)geometry.setAttribute('color',shorts(attrs.color,false))
 const n=attrs.position.count
 if(geometry.index||n<6)return
 const fields=Object.entries(attrs)
 const same=(a,b)=>{
   for(let j=0;j<fields.length;j++){
     const {array,itemSize:w}=fields[j][1]
     for(let k=0;k<w;k++)if(array[w*a+k]!==array[w*b+k])return false
   }
   return true
 }
 const index=n<=65535?new Uint16Array(n):new Uint32Array(n)
 let size=0
 for(let i=0;i<n;i++){
   const k=i%6
   if(k===3&&same(i,i-3))index[i]=index[i-3]
   else if(k===4&&same(i,i-2))index[i]=index[i-2]
   else index[i]=size++
 }
 const stride=fields.reduce((s,[,attr])=>s+attr.itemSize*attr.array.BYTES_PER_ELEMENT,0)
 if((n-size)*stride<=index.byteLength)return
 for(const [name,{array,itemSize:w,normalized}] of fields){
   const next=new array.constructor(w*size)
   let j=0
   for(let i=0;i<n;i++){
     if(index[i]!==j)continue
     for(let k=0;k<w;k++)next[j*w+k]=array[i*w+k]
     j++
   }
   geometry.setAttribute(name,new BufferAttribute(next,w,normalized))
 }
 geometry.setIndex(new BufferAttribute(index,1))
}

// Lo mismo para el trabajador: entran los números sueltos de una malla y salen
// ya juntos, con su índice y su esfera, listos para pasarlos sin copiarlos.
export function compacta(data){
 const g=new BufferGeometry()
 for(const [name,array] of Object.entries(data))g.setAttribute(name,new BufferAttribute(array,name==='uv'?2:3))
 packSurface(g);g.computeBoundingSphere()
 const {center:c,radius}=g.boundingSphere
 return {piezas:Object.entries(g.attributes).map(([name,a])=>[name,a.array,a.itemSize,a.normalized]),indice:g.index?.array,esfera:[c.x,c.y,c.z,radius]}
}
export function descompacta({piezas,indice,esfera}){
 const g=new BufferGeometry()
 for(const [name,array,n,normalized] of piezas)g.setAttribute(name,new BufferAttribute(array,n,normalized))
 if(indice)g.setIndex(new BufferAttribute(indice,1))
 g.boundingSphere=new Sphere(new Vector3(...esfera),esfera[3])
 return g
}

// Lo que no pasa por los sectores llega con cada número entero: colores y normales se
// guardan aquí en dos bytes, como los suyos, y lo que solo lleva colores suelta sus
// coordenadas de lámina. Los rótulos no: su lámina llega al acercarse. `lisas`: mallas
// con sombreador propio que tampoco las usan.
// `aprieta=no` en la dirección lo deja como estaba, para comparar.
const base=Material.prototype.onBeforeCompile
export function aprietaMallas(scene,...lisas){
 if(new URLSearchParams(globalThis.location?.search).get('aprieta')==='no')return 0
 const usos=new Map();let ahorro=0
 scene.traverse(o=>{if(o.geometry)usos.set(o.geometry,(usos.get(o.geometry)||0)+1)})
 const peso=g=>[...Object.values(g.attributes),...g.index?[g.index]:[]].reduce((t,a)=>t+a.array.byteLength,0)
 scene.traverse(o=>{
   const g=o.geometry,m=o.material
   if(!o.isMesh||o.isInstancedMesh||o.isBatchedMesh||o.isSkinnedMesh||usos.get(g)>1||Array.isArray(m)||g.groups.length||g.drawRange.count!==Infinity||Object.keys(g.morphAttributes).length)return
   if(!Object.values(g.attributes).every(a=>a.isBufferAttribute&&!a.isInstancedBufferAttribute&&a.usage===StaticDrawUsage))return
   const antes=peso(g)
   if(g.attributes.uv&&(lisas.includes(o)||m.isMeshLambertMaterial&&m.vertexColors&&m.onBeforeCompile===base&&!Object.keys(m).some(k=>/map$/i.test(k)&&m[k]?.isTexture)))g.deleteAttribute('uv')
   // Lo que ya está guardado (guardado.js) salió apretado, y ahora no tiene números.
   if(o.name!=='Mediterrani'&&g.attributes.position.array.length)packSurface(g)
   ahorro+=antes-peso(g)
 })
 return ahorro
}
