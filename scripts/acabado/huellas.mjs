// Qué casillas de una lista de lo visible hay que volver a mirar cuando algo cambia.
// La lista guarda por casilla una huella de lo que tiene a menos de CERCA metros: las
// piezas, hasta su borde, y uno a uno los muebles, los árboles y demás cosas repetidas.
// De las piezas grandes (el monte, las marcas viales, un sector) solo cuentan los
// triángulos que llegan hasta ahí: llegan a todas las casillas, y con su nombre
// bastaba mover un punto en la otra punta para rehacer la ciudad entera.
// Hay una por perfil, `ordenador.movil`. Si la huella
// es la misma, lo de alrededor no ha cambiado y la casilla se deja como estaba.
export const CERCA=40
// Metros de lado a partir de los que una pieza es grande.
export const GRANDE=60
// De cada triángulo, dónde cae, hasta dónde llega y un número que cambia si se mueve
// alguno de sus puntos diez centímetros. Se hace al poner la pieza en la escena, antes
// de que las fachadas nuevas borren de ella las antiguas. `null` si no es grande.
export function tabla(puntos,indice){
 if(!puntos.length)return null
 const min=[1e9,1e9,1e9],max=[-1e9,-1e9,-1e9]
 for(let i=0;i<puntos.length;i++){const v=puntos[i],e=i%3;if(v<min[e])min[e]=v;if(v>max[e])max[e]=v}
 if(Math.hypot(max[0]-min[0],max[1]-min[1],max[2]-min[2])<GRANDE)return null
 const n=(indice??puntos).length/(indice?3:9),sitio=new Float32Array(n*4),marca=new Int32Array(n)
 for(let i=0;i<n;i++){
   const v=[0,1,2].map(j=>(indice?indice[i*3+j]:i*3+j)*3),c=[0,1,2].map(e=>(puntos[v[0]+e]+puntos[v[1]+e]+puntos[v[2]+e])/3)
   let r=0,h=0x811c9dc5
   for(const j of v){r=Math.max(r,Math.hypot(puntos[j]-c[0],puntos[j+1]-c[1],puntos[j+2]-c[2]));for(let e=0;e<3;e++){h^=Math.round(puntos[j+e]*10);h=Math.imul(h,0x01000193);h^=h>>>15}}
   sitio.set([...c,r],i*4);marca[i]=h
 }
 return {sitio,marca}
}
// Lo que una pieza grande pone a menos de `radio` metros de (x,z): cuántos triángulos y
// la suma de sus números. No importa en qué orden vayan ni en qué pieza estén. `m`: su matriz.
export function cercanas({sitio,marca},m,x,z,radio){
 const escala=Math.max(Math.hypot(m[0],m[1],m[2]),Math.hypot(m[4],m[5],m[6]),Math.hypot(m[8],m[9],m[10]))
 let puesta=0;for(let e=0;e<16;e++)puesta=Math.imul(puesta^Math.round(m[e]*10),0x01000193)
 let n=0,suma=0
 for(let i=0,k=0;i<marca.length;i++,k+=4){
   const a=sitio[k],b=sitio[k+1],c=sitio[k+2],dx=m[0]*a+m[4]*b+m[8]*c+m[12]-x,dz=m[2]*a+m[6]*b+m[10]*c+m[14]-z,llega=radio+sitio[k+3]*escala
   if(dx*dx+dz*dz<llega*llega){n++;suma=suma+Math.imul(marca[i]^puesta,0x9e3779b1)|0}
 }
 return [n,suma]
}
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
