// Las calles y aceras de toda la ciudad están siempre en la página, y desde un
// sitio solo se ve un trozo. En el móvil, lo que queda lejos se guarda comprimido,
// sin perder nada, y se saca mucho antes de que se pueda ver. Comprimir y sacar
// lo hace el trabajador: el juego no espera. Guardar no corre prisa, y copiar
// cada malla para el trabajador cuesta algo: va una cada pocos cuadros.
// `guardado=no` en la dirección lo deja todo puesto, para comparar.
//
// Y lo que está cerca se aligera: ya subido a la gráfica, la página no necesita su copia
// y se queda solo con la comprimida. Se sigue dibujando igual. La copia vuelve si se
// pierde la gráfica, si alguien tira la malla o si alguien quiere leerla (`aLeer`).
const ANTES=340,MARGEN=300,EMPIEZA=240,VUELTA=16,A_LA_VEZ=8,RESPIRO=8,MINIMO=16384,ASIENTA=90
const quitado=()=>new URLSearchParams(globalThis.location?.search).get('guardado')==='no'
const pasa=async(b,como)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(como)).arrayBuffer())

// Del lado del trabajador. Entran varias tablas y sale un solo paquete, y al revés.
export async function guarda(tablas){
 const largo=tablas.reduce((t,a)=>t+a.byteLength,0),junto=new Uint8Array(largo);let en=0
 for(const a of tablas){junto.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),en);en+=a.byteLength}
 return pasa(junto,new CompressionStream('deflate-raw'))
}
export async function saca({paquete,largos}){
 const todo=await pasa(paquete,new DecompressionStream('deflate-raw'));let en=0
 // Cada tabla en su propia memoria: así se alinea y se suelta por separado.
 return largos.map(n=>todo.slice(en,en+=n))
}

const tablas=g=>[...Object.values(g.attributes),...g.index?[g.index]:[]]
const sirve=o=>o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&!o.isSkinnedMesh&&!o.children.length&&!o.geometry.morphAttributes.position&&!!o.geometry.boundingSphere
 &&tablas(o.geometry).every(a=>!a.isInterleavedBufferAttribute&&!a.isInstancedBufferAttribute&&a.usage===35044)
// Las tablas que están ahora mismo en la gráfica. Three avisa al subir cada una.
let subidas=new WeakSet()
export const alSubir=a=>{a.onUpload(()=>subidas.add(a));return a}
const fichaDe=new WeakMap()
// Quien vaya a leer los vértices de una malla pregunta antes. Si es que no, ya se ha
// pedido: que lo intente más tarde. Si es que sí, no se toca hasta `leida`.
export function aLeer(g){
 const f=fichaDe.get(g)
 if(f&&!f.vuelve())return false
 return !!g.attributes.position?.array.length
}
export const leida=g=>{const f=fichaDe.get(g);if(f)f.leyendo=false}
// Durante la carga, el suelo lejano se guarda según sale, sin llegar a estar todo suelto a
// la vez. Aquí no hace falta el trabajador: el juego está parado. `AL_CARGAR` es lo más
// lejos que se ve en la llegada, con la cámara en lo alto.
const AL_CARGAR=450+15+1100,adelantadas=new WeakMap()
export async function adelanta(mallas,x,z){
 if(quitado()||typeof CompressionStream!=='function')return
 const una=async o=>{
   const g=o.geometry,t=tablas(g),llenas=t.map(a=>a.array),bytes=llenas.reduce((n,a)=>n+a.byteLength,0),{center,radius}=g.boundingSphere
   if(!sirve(o)||bytes<MINIMO||Math.hypot(center.x-x,center.z-z)-radius-AL_CARGAR<=ANTES+60)return
   // El suelo con acabado busca sus calles por la caja, y luego ya no hay de dónde sacarla.
   if(!g.boundingBox)g.computeBoundingBox()
   const paquete=await guarda(llenas)
   if(paquete.byteLength>bytes*.8)return
   const f={bytes,paquete,tablas:t,largos:llenas.map(a=>a.byteLength),tipos:llenas.map(a=>a.constructor)}
   t.forEach((a,k)=>{a.array=new f.tipos[k](0)})
   // Se devuelve en el acto, sin esperar a que Safari recoja.
   for(const a of llenas)a.buffer.transfer?.(0)
   o.visible=false;adelantadas.set(g,f)
 }
 const cola=[...mallas]
 await Promise.all([0,1,2,3].map(async()=>{while(cola.length)await una(cola.pop())}))
}
// `mallas` van en el orden de `falta`: 1 si esa no se puede dibujar todavía.
export function guardado(mallas,pide,{empieza=EMPIEZA,respiro=RESPIRO,asienta=ASIENTA,activo=!quitado()}={}){
 const falta=new Uint8Array(mallas.length),fichas=[]
 let cuadro=0,turno=0,guardando=0,sacando=0,ahorro=0,tarde=0,ultima=0
 if(activo&&pide){
   const veces=new Map()
   for(const o of mallas)if(o.geometry)for(const a of tablas(o.geometry))veces.set(a,(veces.get(a)||0)+1)
   mallas.forEach((o,i)=>{
     if(!sirve(o)||tablas(o.geometry).some(a=>veces.get(a)>1))return
     const ya=adelantadas.get(o.geometry),bytes=ya?.bytes??tablas(o.geometry).reduce((t,a)=>t+a.array.byteLength,0),{center,radius}=o.geometry.boundingSphere
     if(bytes<MINIMO)return
     const f={i,o,g:o.geometry,bytes,x:center.x,z:center.z,r:radius,estado:'puesta',paquete:null,d:0,desde:0,leyendo:false,fresco:null}
     if(ya){Object.assign(f,ya,{estado:'guardada'});falta[i]=1;ahorro+=bytes-ya.paquete.byteLength;adelantadas.delete(o.geometry)}
     // Para leerla: vuelve si está aligerada, y no se guarda mientras tanto.
     f.vuelve=()=>{
       if(f.estado==='ligera')sacar(f,true)
       else if(f.estado==='aligerando')f.estado='puesta'
       if(f.estado!=='puesta'&&f.estado!=='fija')return false
       return f.leyendo=true
     }
     fichaDe.set(f.g,f)
     for(const a of tablas(f.g))alSubir(a)
     // Fuera de la gráfica y sin copia no se puede dibujar: se esconde hasta que vuelva.
     f.g.addEventListener('dispose',()=>{for(const a of tablas(f.g))subidas.delete(a);sinCopia(f)})
     fichas.push(f)
   })
 }
 function sinCopia(f){
   if(f.estado!=='ligera'&&!(f.estado==='sacando'&&!falta[f.i]))return
   if(f.estado==='ligera')f.estado='guardada'
   falta[f.i]=1;f.o.visible=false
 }
 function deja(f,t,llenas,paquete){
   f.tablas=t;f.largos=llenas.map(a=>a.byteLength);f.tipos=llenas.map(a=>a.constructor);f.paquete=paquete;f.fresco=null
   t.forEach((a,k)=>{a.array=new f.tipos[k](0)})
   ahorro+=f.largos.reduce((n,x)=>n+x,0)-paquete.byteLength
 }
 function aligerar(f){
   const t=tablas(f.g).filter(a=>subidas.has(a)),llenas=t.map(a=>a.array)
   if(!t.includes(f.g.attributes.position)||f.g.index&&!t.includes(f.g.index))return
   // Recién sacada y sin cambios, vale el paquete de antes.
   const {fresco:v}=f
   if(v&&v.tablas.length===t.length&&v.tablas.every((a,k)=>a===t[k]&&a.array===v.llenas[k]&&a.version===v.versiones[k])){f.estado='ligera';deja(f,t,llenas,v.paquete);return}
   const versiones=t.map(a=>a.version)
   f.fresco=null;f.estado='aligerando';guardando++;ultima=cuadro
   pide('guarda',llenas,paquete=>{
     guardando--
     if(f.estado!=='aligerando')return
     // Mientras tanto ha cambiado, o ha salido de la gráfica.
     if(t.some((a,k)=>a.array!==llenas[k]||a.version!==versiones[k]||!subidas.has(a))){f.estado='puesta';return}
     if(!paquete||paquete.byteLength>llenas.reduce((n,a)=>n+a.byteLength,0)*.8){f.estado='fija';return}
     f.estado='ligera';deja(f,t,llenas,paquete)
   })
 }
 function guardar(f,hecho){
   f.estado='guardando';guardando++
   // Cada tabla con lo suyo, y no por su puesto: el suelo con acabado les pone y
   // les quita tablas a las calzadas, también mientras están guardadas.
   const t=tablas(f.g),llenas=t.map(a=>a.array)
   pide('guarda',llenas,paquete=>{
     guardando--;hecho?.()
     // Mientras tanto se ha vuelto a acercar, o no se ha podido.
     if(f.estado!=='guardando')return
     if(t.some((a,k)=>a.array!==llenas[k])){f.estado='puesta';return}
     if(!paquete||paquete.byteLength>f.bytes*.8){f.estado='fija';return}
     falta[f.i]=1;f.o.visible=false;f.g.dispose()
     f.estado='guardada';deja(f,t,llenas,paquete)
   })
 }
 function sacar(f,prisa,hecho){
   f.estado='sacando';sacando++
   const llega=l=>{
     // Si el trabajador falla, se saca aquí: es la única copia.
     if(!l)return saca(f).then(llega)
     sacando--
     f.tablas.forEach((a,k)=>{a.array=new f.tipos[k](l[k].buffer,l[k].byteOffset,l[k].byteLength/f.tipos[k].BYTES_PER_ELEMENT)})
     ahorro-=f.largos.reduce((n,x)=>n+x,0)-f.paquete.byteLength
     f.fresco={paquete:f.paquete,tablas:f.tablas,llenas:f.tablas.map(a=>a.array),versiones:f.tablas.map(a=>a.version)}
     f.paquete=f.tablas=null;falta[f.i]=0;f.estado='puesta';f.desde=cuadro;hecho?.()
   }
   pide('saca',{paquete:f.paquete,largos:f.largos},llega,prisa)
 }
 function mira(f,x,z,vista){
   f.d=Math.hypot(f.x-x,f.z-z)-f.r-vista
   if(f.d<ANTES){
     if(f.estado==='guardando')f.estado='puesta'
     else if(f.estado==='guardada'&&(f.d<120||sacando<A_LA_VEZ))sacar(f,f.d<120)
   }else if(f.d>ANTES+MARGEN){
     // Ya está comprimida: basta con sacarla de la gráfica.
     if(f.estado==='ligera'){f.estado='guardada';falta[f.i]=1;f.o.visible=false;f.g.dispose()}
     else if(f.estado==='puesta'&&!f.leyendo&&!guardando&&!sacando&&cuadro>empieza&&cuadro-ultima>=respiro){ultima=cuadro;guardar(f)}
     return
   }
   if(f.estado==='puesta'&&!f.leyendo&&!guardando&&!sacando&&cuadro>empieza&&cuadro-f.desde>=asienta&&cuadro-ultima>=respiro/2)aligerar(f)
 }
 return {
   falta,
   // `vista`: hasta dónde se dibuja ahora, en metros.
   paso(x,z,vista){
     cuadro++
     turno=(turno+1)%VUELTA
     for(let i=turno;i<fichas.length;i+=VUELTA){
       const f=fichas[i]
       mira(f,x,z,vista)
       if(f.d<0&&falta[f.i])tarde++
     }
   },
   // Al llegar de golpe: lo pide todo ya y dice si está lo que se va a ver.
   cerca(x,z,vista){
     let listo=true
     for(const f of fichas){mira(f,x,z,vista);if(f.d<0&&falta[f.i])listo=false}
     return listo
   },
   // Antes de empezar, con el juego parado: guarda seguido todo lo que no se verá al
   // llegar. Así no llega a coincidir con lo que se monta en la calle.
   async antesDeEmpezar(x,z,vista){
     for(const f of fichas){
       f.d=Math.hypot(f.x-x,f.z-z)-f.r-vista
       if(f.estado==='puesta'&&f.d>ANTES+60)await new Promise(hecho=>guardar(f,hecho))
       // Se empieza lejos de donde se contaba.
       else if(f.estado==='guardada'&&f.d<ANTES)await new Promise(hecho=>sacar(f,true,hecho))
     }
   },
   // Se ha perdido la gráfica: lo que no tenía copia no se dibuja hasta que vuelva.
   perdida(){subidas=new WeakSet();for(const f of fichas)sinCopia(f)},
   // `tarde`: cuántas veces ha tocado dibujar una que aún no estaba.
   get estado(){return {tarde,mallas:fichas.length,guardadas:fichas.filter(f=>f.estado==='guardada').length,ligeras:fichas.filter(f=>f.estado==='ligera').length,ahorro}}
 }
}
