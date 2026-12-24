// Con el acabado nuevo, los coches y la gente los dibuja él. Mientras lo hace, lo
// anota aquí, y el juego deja de colocar los de siempre, que no se verían.
export const relevo={coches:false,gente:false,contacto:null}
// A la tarjeta solo suben las copias en uso, y no el lote entero cada cuadro.
export function sube(atributo,n){
 // Un tramo de cero copias se entiende como «todo».
 if(!n)return
 atributo.clearUpdateRanges();atributo.addUpdateRange(0,n*atributo.itemSize);atributo.needsUpdate=true
}
