// Con el acabado nuevo, los coches y la gente los dibuja él. Mientras lo hace, lo
// anota aquí, y el juego deja de colocar los de siempre, que no se verían.
export const relevo={coches:false,gente:false,contacto:null}
// A la tarjeta solo suben las copias en uso, y no el lote entero cada cuadro.
export function sube(atributo,n){
 // Un tramo de cero copias se entiende como «todo».
 if(!n)return
 atributo.clearUpdateRanges();atributo.addUpdateRange(0,n*atributo.itemSize);atributo.needsUpdate=true
}

// Lo que casi nunca cambia (colores, luces y golpes de quien se dibuja) se
// compara con lo último que se mandó, y si es lo mismo no vuelve a subir.
// `envios=no` en la dirección lo manda siempre, para comparar.
const mandado=new WeakMap(),siempre=new URLSearchParams(globalThis.location?.search).get('envios')==='no'
export function subeSiCambia(atributo,n){
 if(!n)return
 if(siempre)return sube(atributo,n)
 const a=atributo.array,m=n*atributo.itemSize;let c=mandado.get(atributo),i=0
 // La primera vez Three manda el lote entero.
 if(!c){mandado.set(atributo,a.slice());atributo.needsUpdate=true;return}
 while(i<m&&a[i]===c[i])i++
 if(i===m)return
 for(;i<m;i++)c[i]=a[i]
 // Si lo anterior no llegó a dibujarse, sigue pendiente: se manda lo más largo.
 const falta=atributo.updateRanges.reduce((t,r)=>Math.max(t,r.start+r.count),m)
 atributo.clearUpdateRanges();atributo.addUpdateRange(0,falta);atributo.needsUpdate=true
}
