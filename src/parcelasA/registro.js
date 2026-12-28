// En el navegador, `surveyedFaces` es esto en vez de la lista de alzados.js (scripts/listas.mjs).
// Se recorre igual, pero cada cara se saca de la tabla al pasar y no se queda.
import {abre} from './tabla.js'

export const surveyedFaces={tabla:null,marcas:null,
 get length(){return this.marcas?.length??0},
 set length(n){if(n)throw Error('El registro de caras solo se vacía entero');this.marcas=null},
 // `marca(id,i)`: la de una cara que cuadra con el mapa no viaja en la tabla.
 pon(bytes,marca){
   const t=this.tabla=abre(bytes)
   this.marcas=Array.from({length:t.altas},(_,j)=>t.valor(j,2)??marca(t.valor(j,0),t.valor(j,1)))
 },
 *[Symbol.iterator](){
   const t=this.tabla
   for(let j=0;j<this.length;j++)yield [t.valor(j,0),t.valor(j,1),this.marcas[j],t.valor(j,3),t.ojea(j,4),j]
 }
}
