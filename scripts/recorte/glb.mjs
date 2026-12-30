// Escribe archivos GLB (glTF 2.0) sin nada fuera de la norma básica, para que los abra
// cualquier motor. Con `ligero`, las medidas van en dos bytes (KHR_mesh_quantization): pesan
// la mitad, y las copias en un solo nodo (EXT_mesh_gpu_instancing): los lee three.js.

// Junta los puntos iguales. Devuelve una malla con índices.
export function suelda({pos,nor,col,uv,ind}){
 const n=pos.length/3,total=ind?.length??n,mapa=new Map(),orden=[],salida=new Uint32Array(total)
 const nuevo=new Int32Array(n).fill(-1)
 for(let k=0;k<total;k++){
   const v=ind?ind[k]:k
   if(nuevo[v]<0){
     const a=v*3,clave=Math.round(pos[a]*500)+','+Math.round(pos[a+1]*500)+','+Math.round(pos[a+2]*500)+','+Math.round(nor[a]*60)+','+Math.round(nor[a+1]*60)+','+Math.round(nor[a+2]*60)+','+Math.round(col[a]*255)+','+Math.round(col[a+1]*255)+','+Math.round(col[a+2]*255)+(uv?','+Math.round(uv[v*2]*4096)+','+Math.round(uv[v*2+1]*4096):'')
     let j=mapa.get(clave)
     if(j===undefined){j=orden.length;mapa.set(clave,j);orden.push(v)}
     nuevo[v]=j
   }
   salida[k]=nuevo[v]
 }
 // Fuera los triángulos que se han quedado en una línea.
 let largo=0
 for(let k=0;k<total;k+=3){const a=salida[k],b=salida[k+1],c=salida[k+2];if(a===b||b===c||a===c)continue;salida[largo++]=a;salida[largo++]=b;salida[largo++]=c}
 const toma=(q,w)=>{if(!q)return null;const r=new Float32Array(orden.length*w);orden.forEach((v,i)=>{for(let k=0;k<w;k++)r[i*w+k]=q[v*w+k]});return r}
 return {pos:toma(pos,3),nor:toma(nor,3),col:toma(col,3),uv:toma(uv,2),ind:salida.subarray(0,largo)}
}
export function junta(mallas){
 const n=mallas.reduce((t,m)=>t+m.pos.length/3,0),conUv=!!mallas[0].uv
 const r={pos:new Float32Array(n*3),nor:new Float32Array(n*3),col:new Float32Array(n*3),uv:conUv?new Float32Array(n*2):null,ind:new Uint32Array(mallas.reduce((t,m)=>t+(m.ind?.length??m.pos.length/3),0))}
 let v=0,k=0
 for(const m of mallas){
   r.pos.set(m.pos,v*3);r.nor.set(m.nor,v*3);r.col.set(m.col,v*3);if(conUv)r.uv.set(m.uv,v*2)
   const l=m.ind?.length??m.pos.length/3
   for(let i=0;i<l;i++)r.ind[k++]=v+(m.ind?m.ind[i]:i)
   v+=m.pos.length/3
 }
 return r
}

export class Glb{
 constructor({ligero=false,creditos='',extras}={}){
   this.ligero=ligero;this.trozos=[];this.largo=0
   this.j={asset:{version:'2.0',generator:'Brisa · paquetes',copyright:creditos,...extras&&{extras}},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]}
   this.mats=new Map();this.imagenes=new Map()
 }
 vista(datos,destino){
   if(!ArrayBuffer.isView(datos))throw Error('Una lista suelta no sabe cuánto ocupa cada número')
   const b=Buffer.from(datos.buffer??datos,datos.byteOffset??0,datos.byteLength),hueco=(4-this.largo%4)%4
   if(hueco){this.trozos.push(Buffer.alloc(hueco));this.largo+=hueco}
   this.j.bufferViews.push({buffer:0,byteOffset:this.largo,byteLength:b.length,...destino&&{target:destino}})
   this.trozos.push(b);this.largo+=b.length
   return this.j.bufferViews.length-1
 }
 acceso(datos,componente,tipo,ancho,{normalizado,min,max,destino=34962,paso}={}){
   const v=this.vista(datos,destino);if(paso)this.j.bufferViews[v].byteStride=paso
   this.j.accessors.push({bufferView:v,componentType:componente,count:datos.length/ancho,type:tipo,...normalizado&&{normalized:true},...min&&{min,max}})
   return this.j.accessors.length-1
 }
 imagen(id,{bytes,tipo,uri}){
   if(!this.imagenes.has(id)){
     this.j.images??=[];this.j.textures??=[];this.j.samplers??=[{magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497}]
     this.j.images.push(uri?{uri,name:id}:{bufferView:this.vista(bytes),mimeType:tipo,name:id})
     this.j.textures.push({sampler:0,source:this.j.images.length-1});this.imagenes.set(id,this.j.textures.length-1)
   }
   return this.imagenes.get(id)
 }
 material(nombre,{lamina,calada,luz,unaCara}={}){
   if(!this.mats.has(nombre)){
     this.j.materials.push({name:nombre,...!unaCara&&{doubleSided:true},pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.9,...lamina&&{baseColorTexture:{index:this.imagen(lamina.id,lamina)}}},
       ...calada&&{alphaMode:'MASK',alphaCutoff:.4},...luz&&{emissiveFactor:[1,.86,.55]}})
     this.mats.set(nombre,this.j.materials.length-1)
   }
   return this.mats.get(nombre)
 }
 // partes: [{malla,material}]. Devuelve la malla y, si se ha encogido, dónde y a qué escala va su nodo.
 malla(nombre,partes){
   const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity]
   for(const {malla:{pos}} of partes)for(let i=0;i<pos.length;i++){const k=i%3;if(pos[i]<min[k])min[k]=pos[i];if(pos[i]>max[k])max[k]=pos[i]}
   const centro=min.map((v,k)=>(v+max[k])/2),escala=Math.max(...max.map((v,k)=>v-min[k]),.01)/2/32767
   const primitives=partes.map(({malla:{pos,nor,col,uv,ind},material})=>{
     pos=Float32Array.from(pos);nor=Float32Array.from(nor)
     const n=pos.length/3,attributes={},topes=(q)=>{const a=[Infinity,Infinity,Infinity],b=[-Infinity,-Infinity,-Infinity];for(let i=0;i<q.length;i+=q.paso??3)for(let k=0;k<3;k++){a[k]=Math.min(a[k],q[i+k]);b[k]=Math.max(b[k],q[i+k])}return {min:a,max:b}}
     if(this.ligero){
       const p=new Int16Array(n*4),m=new Int8Array(n*4);p.paso=4
       for(let i=0;i<n;i++)for(let k=0;k<3;k++){p[i*4+k]=Math.round((pos[i*3+k]-centro[k])/escala);m[i*4+k]=Math.round(nor[i*3+k]*127)}
       attributes.POSITION=this.acceso(p,5122,'VEC3',4,{...topes(p),paso:8});attributes.NORMAL=this.acceso(m,5120,'VEC3',4,{normalizado:true,paso:4})
     }else{
       attributes.POSITION=this.acceso(pos,5126,'VEC3',3,topes(pos));attributes.NORMAL=this.acceso(nor,5126,'VEC3',3)
     }
     const c=new Uint8Array(n*4).fill(255)
     for(let i=0;i<n;i++)for(let k=0;k<3;k++)c[i*4+k]=Math.round(Math.min(1,Math.max(0,col[i*3+k]))*255)
     attributes.COLOR_0=this.acceso(c,5121,'VEC4',4,{normalizado:true})
     if(uv)attributes.TEXCOORD_0=this.acceso(Float32Array.from(uv),5126,'VEC2',2)
     const indices=n<65535?this.acceso(Uint16Array.from(ind),5123,'SCALAR',1,{destino:34963}):this.acceso(Uint32Array.from(ind),5125,'SCALAR',1,{destino:34963})
     return {attributes,indices,material}
   })
   this.j.meshes.push({name:nombre,primitives})
   return {mesh:this.j.meshes.length-1,...this.ligero&&{translation:centro,scale:[escala,escala,escala]}}
 }
 // Muchas copias de una malla en un solo nodo (EXT_mesh_gpu_instancing). Solo en los ligeros.
 copias(mesh,posturas){
   const n=posturas.length,t=new Float32Array(n*3),q=new Float32Array(n*4),e=new Float32Array(n*3)
   posturas.forEach((p,i)=>{t.set(p.translation,i*3);q.set(p.rotation,i*4);e.set(p.scale,i*3)})
   this.repite=true
   const pon=(a,tipo,w)=>this.acceso(a,5126,tipo,w,{destino:undefined})
   return {mesh,extensions:{EXT_mesh_gpu_instancing:{attributes:{TRANSLATION:pon(t,'VEC3',3),ROTATION:pon(q,'VEC4',4),SCALE:pon(e,'VEC3',3)}}}}
 }
 nodo(datos,padre){
   this.j.nodes.push(datos);const i=this.j.nodes.length-1
   if(padre===undefined)this.j.scenes[0].nodes.push(i);else (this.j.nodes[padre].children??=[]).push(i)
   return i
 }
 bytes(){
   if(this.ligero)this.j.extensionsUsed=this.j.extensionsRequired=['KHR_mesh_quantization',...this.repite?['EXT_mesh_gpu_instancing']:[]]
   const bin=Buffer.concat([...this.trozos,Buffer.alloc((4-this.largo%4)%4)])
   this.j.buffers=[{byteLength:bin.length}]
   for(const k of ['materials','accessors','bufferViews','meshes'])if(!this.j[k].length)delete this.j[k]
   const texto=Buffer.from(JSON.stringify(this.j)),json=Buffer.concat([texto,Buffer.alloc((4-texto.length%4)%4,32)])
   const cab=Buffer.alloc(20),cab2=Buffer.alloc(8)
   cab.write('glTF');cab.writeUInt32LE(2,4);cab.writeUInt32LE(28+json.length+bin.length,8);cab.writeUInt32LE(json.length,12);cab.write('JSON',16)
   cab2.writeUInt32LE(bin.length);cab2.write('BIN\0',4)
   return Buffer.concat([cab,json,cab2,bin])
 }
}
// Sitio, giro y escala de una matriz de 4×4 por columnas.
export function parte(e){
 const s=[0,4,8].map(k=>Math.hypot(e[k],e[k+1],e[k+2]))
 if(e[0]*(e[5]*e[10]-e[6]*e[9])-e[4]*(e[1]*e[10]-e[2]*e[9])+e[8]*(e[1]*e[6]-e[2]*e[5])<0)s[0]*=-1
 const m=(f,c)=>e[c*4+f]/(s[c]||1),t=m(0,0)+m(1,1)+m(2,2);let q
 if(t>0){const r=Math.sqrt(t+1)*2;q=[(m(2,1)-m(1,2))/r,(m(0,2)-m(2,0))/r,(m(1,0)-m(0,1))/r,r/4]}
 else if(m(0,0)>m(1,1)&&m(0,0)>m(2,2)){const r=Math.sqrt(1+m(0,0)-m(1,1)-m(2,2))*2;q=[r/4,(m(0,1)+m(1,0))/r,(m(0,2)+m(2,0))/r,(m(2,1)-m(1,2))/r]}
 else if(m(1,1)>m(2,2)){const r=Math.sqrt(1+m(1,1)-m(0,0)-m(2,2))*2;q=[(m(0,1)+m(1,0))/r,r/4,(m(1,2)+m(2,1))/r,(m(0,2)-m(2,0))/r]}
 else{const r=Math.sqrt(1+m(2,2)-m(0,0)-m(1,1))*2;q=[(m(0,2)+m(2,0))/r,(m(1,2)+m(2,1))/r,r/4,(m(1,0)-m(0,1))/r]}
 const l=Math.hypot(...q)||1,r5=v=>Math.round(v*1e5)/1e5
 return {translation:[e[12],e[13],e[14]].map(v=>Math.round(v*1e3)/1e3),rotation:q.map(v=>v/l),scale:s.map(r5)}
}
