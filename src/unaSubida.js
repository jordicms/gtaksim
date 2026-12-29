// Una textura de datos que no cambia solo hace falta en la página hasta que se sube a la
// gráfica. Después se sueltan sus números. Si hay que volver a subirla (gráfica perdida),
// `fabrica` los repite: tiene que dar siempre lo mismo.
export function unaSubida(textura,fabrica){
 let datos=textura.image.data
 Object.defineProperty(textura.image,'data',{configurable:true,enumerable:true,get:()=>datos??=fabrica(),set(v){datos=v}})
 textura.onUpdate=()=>{datos=null}
 return textura
}
