// Las piezas repetidas (macetas, bancos, hojas, tejas) guardan en la página dieciséis
// números de postura y tres de color por pieza, y casi todos se repiten: la mayoría solo
// gira sobre su pie y hay unos pocos colores. En el teléfono se quedan solo los que
// cambian. Quien pide `array` recibe la tabla de siempre, bit a bit, y cuando lleva un
// rato sin que nadie la pida se vuelve a apretar.
// `posturas=no` en la dirección las deja enteras, para comparar.
const MINIMO=1024,DESCANSO=240,LEIDA=30
let activas=false,cuadro=0
export function aprietaPosturas(v=true){activas=v&&new URLSearchParams(globalThis.location?.search).get('posturas')!=='no'}
const abiertas=new Set(),fichas=new WeakMap()
const bits=a=>new Uint32Array(a.buffer,a.byteOffset,a.length)

// Cada columna es fija (F), igual a otra (I), igual con el signo cambiado (S) o propia (P).
const F=0,I=1,S=2,P=3,SIGNO=0x80000000
function columnas(array,w){
 const b=bits(array),n=b.length/w,como=[],propias=[]
 for(let k=0;k<w;k++){
   let i=1
   while(i<n&&b[i*w+k]===b[k])i++
   if(i===n){como.push([F,b[k]]);continue}
   let q=null
   for(const [j,c] of propias.entries()){
     for(i=0;i<n&&b[i*w+k]===b[i*w+c];i++);
     if(i===n){q=[I,j];break}
     for(i=0;i<n&&(b[i*w+k]^b[i*w+c])>>>0===SIGNO;i++);
     if(i===n){q=[S,j];break}
   }
   if(!q){q=[P,propias.length];propias.push(k)}
   como.push(q)
 }
 const m=propias.length,datos=new Uint32Array(n*m)
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)datos[i*m+j]=b[i*w+propias[j]]
 return {bytes:datos.byteLength,
   rehace(){
     const a=new Float32Array(n*w),b=bits(a)
     for(let k=0;k<w;k++){
       const [t,v]=como[k]
       for(let i=0;i<n;i++)b[i*w+k]=t===F?v:t===S?datos[i*m+v]^SIGNO:datos[i*m+v]
     }
     return a
   },
   columna(k){
     const [t,v]=como[k],d=new Float32Array(datos.buffer)
     if(t===F){const x=new Float32Array(Uint32Array.of(v).buffer)[0];return ()=>x}
     return t===S?i=>-d[i*m+v]:i=>d[i*m+v]
   }}
}
function paleta(array){
 const b=bits(array),n=b.length/3,tonos=[],de=new Map(),cual=new Uint32Array(n)
 for(let i=0;i<n;i++){
   const r=b[i*3],g=b[i*3+1],z=b[i*3+2]
   let l=de.get(r);if(!l)de.set(r,l=[])
   let q=l.find(q=>tonos[q*3+1]===g&&tonos[q*3+2]===z)
   if(q===undefined){
     q=tonos.length/3;l.push(q);tonos.push(r,g,z)
     if(tonos.length>b.length/2)return null
   }
   cual[i]=q
 }
 const Tipo=tonos.length<=256*3?Uint8Array:Uint16Array
 if(tonos.length>65536*3)return null
 const lista=Uint32Array.from(tonos),orden=Tipo.from(cual)
 return {bytes:lista.byteLength+orden.byteLength,rehace(){
   const a=new Float32Array(n*3),b=bits(a)
   for(let i=0;i<n;i++)for(let k=0;k<3;k++)b[i*3+k]=lista[orden[i]*3+k]
   return a
 }}
}
const compacta=(array,w)=>{const c=w===3?paleta(array):columnas(array,w);return c&&c.bytes<array.byteLength*.8?c:null}

export function aprieta(atributo){
 const llena=atributo?.array
 if(!activas||!(llena instanceof Float32Array)||llena.byteLength<MINIMO||fichas.has(atributo))return false
 const c=compacta(llena,atributo.itemSize)
 if(!c)return false
 const f={atributo,c,llena:null,version:atributo.version,t:0}
 fichas.set(atributo,f)
 Object.defineProperty(atributo,'array',{configurable:true,enumerable:true,
   get(){
     if(!f.llena){f.llena=f.c.rehace();abiertas.add(f)}
     f.t=cuadro;return f.llena
   },
   set(v){f.llena=v;f.version=NaN;f.t=cuadro;abiertas.add(f)}})
 return true
}
// Las que solo se han leído (al subirlas o al medir sus bordes) se sueltan todas juntas
// enseguida: la forma apretada sigue valiendo. Las que alguien ha movido esperan más y van
// de una en una, porque hay que apretarlas otra vez.
export function repasaPosturas(){
 cuadro++
 let hecha=false
 for(const f of abiertas){
   const igual=f.version===f.atributo.version
   if(cuadro-f.t<(igual?LEIDA:DESCANSO)||!igual&&hecha)continue
   abiertas.delete(f)
   if(!igual){
     hecha=true
     f.c=compacta(f.llena,f.atributo.itemSize);f.version=f.atributo.version
     // Ya no compensa: se queda entera, como una tabla corriente.
     if(!f.c){Object.defineProperty(f.atributo,'array',{configurable:true,enumerable:true,writable:true,value:f.llena});fichas.delete(f.atributo);continue}
   }
   f.llena=null
 }
}
// Para mirar por dónde cae cada pieza sin abrir la tabla: x y z de la pieza i.
export function lugares(atributo){
 const f=fichas.get(atributo)
 if(f&&!f.llena)return {x:f.c.columna(12),z:f.c.columna(14)}
 const a=atributo.array
 return {x:i=>a[i*16+12],z:i=>a[i*16+14]}
}
