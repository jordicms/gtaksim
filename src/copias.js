// Al subir una malla a la gráfica, la página se queda su copia, y en el teléfono eso
// pesa. Las de los edificios la sueltan en dos pasos: los colores, las normales y las
// texturas, nada más subir; los puntos, cuando las fachadas y los locales ya los han
// mirado para saber qué trozos tapan. La lista en la que se esconden esos trozos se
// queda, porque se reescribe al acercarse y alejarse. Si se pierde la gráfica, los
// sectores se vuelven a levantar (`rehace` en stream.js).
// `copias=si` en la dirección las deja todas, para comparar.
export const FACHADAS=1,LOCALES=2
const leidas=new WeakMap(),escritas=new WeakSet()
let bytes=0
export const leida=(o,quien)=>{leidas.set(o,leidas.get(o)|quien)}
export const escrita=o=>{escritas.add(o)}
export const soltado=()=>bytes
let todas
const quitado=()=>todas??=new URLSearchParams(globalThis.location?.search).get('copias')==='si'

const deEdificio=o=>o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&!!o.parent?.name.startsWith('Sector ')

// Hay que llamarla con la malla ya subida. Devuelve lo que ha podido soltar.
export const NADA=0,PARTE=1,TODO=2
export function suelta(o){
 if(!deEdificio(o)||quitado())return NADA
 const g=o.geometry,{position}=g.attributes,mirada=leidas.get(o)===(FACHADAS|LOCALES),fijas=new Set()
 if(!mirada){fijas.add(position.data??position);if(g.index)fijas.add(g.index)}
 else if(escritas.has(o))fijas.add(g.index??position.data??position)
 // Con la lista vacía ya no habría de dónde sacarla.
 if(!g.boundingSphere)g.computeBoundingSphere()
 for(const a of [...Object.values(g.attributes),...g.index?[g.index]:[]]){
   const dato=a.data??a,l=dato.array
   if(fijas.has(dato)||!l.length)continue
   dato.array=new l.constructor(0);bytes+=l.byteLength
   // Se devuelve en el acto, sin esperar a que Safari recoja. Si es un trozo de una
   // memoria mayor, la usan otras.
   if(l.byteLength===l.buffer.byteLength)l.buffer.transfer?.(0)
 }
 return mirada?TODO:PARTE
}
