// Al subir una malla a la gráfica, la página se queda su copia, y en el teléfono eso
// pesa. Las mallas de los edificios la sueltan cuando ya no la va a leer nadie: las
// fachadas y los locales las miran una vez, para saber qué trozos tapan. La lista en
// la que esconden esos trozos se queda, porque se reescribe al acercarse y alejarse.
// Si se pierde la gráfica, sus sectores se vuelven a levantar (`rehace` en stream.js).
// `copias=si` en la dirección las deja todas, para comparar.
export const FACHADAS=1,LOCALES=2
const leidas=new WeakMap(),escritas=new WeakSet()
let bytes=0
export const leida=(o,quien)=>{leidas.set(o,leidas.get(o)|quien)}
export const escrita=o=>{escritas.add(o)}
export const soltado=()=>bytes
let todas
const quitado=()=>todas??=new URLSearchParams(globalThis.location?.search).get('copias')==='si'

// Hay que llamarla con la malla ya subida. Devuelve si la ha soltado.
export function suelta(o){
 if(leidas.get(o)!==(FACHADAS|LOCALES)||o.isInstancedMesh||o.isBatchedMesh||quitado())return false
 const g=o.geometry,fija=escritas.has(o)?g.index??g.attributes.position:null
 // Con la lista vacía ya no habría de dónde sacarlas.
 if(!g.boundingSphere)g.computeBoundingSphere()
 for(const a of [...Object.values(g.attributes),...g.index?[g.index]:[]]){
   const dato=a.data??a,l=dato.array
   if(a===fija||!l.length||fija?.data===dato)continue
   dato.array=new l.constructor(0);bytes+=l.byteLength
   // Se devuelve en el acto, sin esperar a que Safari recoja. Si es un trozo de una
   // memoria mayor, la usan otras.
   if(l.byteLength===l.buffer.byteLength)l.buffer.transfer?.(0)
 }
 return true
}
