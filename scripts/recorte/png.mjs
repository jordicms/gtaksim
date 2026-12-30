// Un PNG con transparencia. El lienzo del navegador olvida el color de lo transparente, y en
// las hojas hace falta.
import {crc32,deflateSync} from 'node:zlib'
function trozo(nombre,datos){
 const b=Buffer.alloc(12+datos.length)
 b.writeUInt32BE(datos.length);b.write(nombre,4);datos.copy(b,8);b.writeUInt32BE(crc32(b.subarray(4,-4)),b.length-4)
 return b
}
export function png(ancho,alto,rgba){
 const cab=Buffer.alloc(13),lineas=Buffer.alloc(alto*(ancho*4+1))
 cab.writeUInt32BE(ancho);cab.writeUInt32BE(alto,4);cab[8]=8;cab[9]=6
 // Cada fila se guarda como la diferencia con el punto de la izquierda.
 for(let y=0;y<alto;y++){
   const f=y*(ancho*4+1);lineas[f]=1
   for(let x=0;x<ancho*4;x++){const k=y*ancho*4+x;lineas[f+1+x]=rgba[k]-(x<4?0:rgba[k-4])}
 }
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),trozo('IHDR',cab),trozo('IDAT',deflateSync(lineas,{level:9})),trozo('IEND',Buffer.alloc(0))])
}
