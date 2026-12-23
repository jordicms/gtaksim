// Una lista por calle: `nombres`, las piezas que alguna vez quedan tapadas, y
// por cada casilla de `lado` metros un bit por pieza. 1: desde ahí no se ve.
export const clave=(x,z,lado)=>Math.floor(x/lado)+','+Math.floor(z/lado)
export function escribe(bits){
 let s=''
 for(const b of bits)s+=String.fromCharCode(b)
 return btoa(s)
}
export const lee=texto=>Uint8Array.from(atob(texto),c=>c.charCodeAt(0))
export function abre({lado,alto,nombres,casillas}){
 const orden=new Map(nombres.split(' ').map((n,i)=>[n,i])),leidas=new Map()
 return {lado,alto,
   // Nada, si desde esa casilla no se ha mirado.
   en(x,z){
     const k=clave(x,z,lado)
     if(!(k in casillas))return null
     if(!leidas.has(k))leidas.set(k,lee(casillas[k]))
     const bits=leidas.get(k)
     return {k,tapa(nombre){const i=orden.get(nombre);return i!==undefined&&!!(bits[i>>3]&1<<(i&7))}}
   }}
}
