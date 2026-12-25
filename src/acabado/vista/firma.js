// Nombre corto y estable de una pieza fija: su sitio, su tamaño y cuánto
// dibuja. Si la pieza cambia, cambia el nombre, deja de estar en las listas de
// `oculto.js` y se vuelve a dibujar.
import {Sphere,DynamicDrawUsage} from 'three'

const esfera=new Sphere()
// Lo que se anima, se reparte por instancias o lleva su propio recorte.
export const vale=o=>o.isMesh&&!o.isBatchedMesh&&!o.isSkinnedMesh&&!o.morphTargetInfluences&&o.frustumCulled&&!!o.geometry.attributes.position&&o.instanceMatrix?.usage!==DynamicDrawUsage
export function firma(o){
 const g=o.geometry
 if(o.isInstancedMesh?!o.boundingSphere:!g.boundingSphere)o.isInstancedMesh?o.computeBoundingSphere():g.computeBoundingSphere()
 esfera.copy(o.isInstancedMesh?o.boundingSphere:g.boundingSphere).applyMatrix4(o.matrixWorld)
 const {center:c,radius:r}=esfera,n=g.userData.puntos??(g.index?g.index.count:g.attributes.position.count)
 // De un reparto por instancias cuentan también la primera y la última.
 const m=o.instanceMatrix?.array,u=o.count*16-4,puntas=m&&o.count?[m[12],m[13],m[14],m[u],m[u+1],m[u+2]].map(v=>Math.round(v*10)):[]
 let h=0x811c9dc5
 for(const v of [...puntas,Math.round(c.x*10),Math.round(c.y*10),Math.round(c.z*10),Math.round(r*10),n,o.isInstancedMesh?o.count:0]){h^=v&0xffff;h=Math.imul(h,0x01000193);h^=v>>16;h=Math.imul(h,0x01000193)}
 return (h>>>0).toString(36)
}
// Qué la haría distinta de como estaba.
export const estado=o=>(o.instanceMatrix?.version??0)+o.geometry.id*4096+(o.count??0)*7
