// Qué casillas de una lista de lo visible hay que volver a mirar cuando algo cambia.
// La lista guarda por casilla una huella de lo que tiene a menos de CERCA metros: las
// piezas, hasta su borde, y uno a uno los muebles, los árboles y demás cosas repetidas.
// Hay una por perfil, `ordenador.movil`. Si la huella
// es la misma, lo de alrededor no ha cambiado y la casilla se deja como estaba.
export const CERCA=40
// Las casillas del conjunto y las que quedan a `n` de distancia, si existen.
export function crece(cuales,todas,n){
 const s=new Set()
 for(const k of cuales){const [i,j]=k.split(',').map(Number);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const q=(i+a)+','+(j+b);if(todas.has(q))s.add(q)}}
 return s
}
// `antes` y `ahora`: huella por casilla. Una casilla cuenta lo que se ve desde sus
// vecinas, así que un cambio alcanza a las de al lado, y para rehacer esas hay que
// mirar también las siguientes.
export function plan(antes,ahora){
 const todas=new Set(ahora.keys()),cambian=[...todas].filter(k=>antes.get(k)!==ahora.get(k)),rehacer=crece(cambian,todas,1)
 return {cambian,rehacer,mirar:crece(rehacer,todas,1)}
}
export const parte=(huellas,i)=>new Map(Object.entries(huellas).map(([k,v])=>[k,v.split('.')[i]]))
