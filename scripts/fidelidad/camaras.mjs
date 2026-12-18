// Desde la raíz: node scripts/fidelidad/camaras.mjs <lote>   (b3, b5…)
// Lee scripts/viario-<lote>/camaras.json, con filas [nombre, vía, eje (0 = X,
// 1 = Z), valor], y escribe docs/fidelidad/viario-<lote>/camaras.csv. Cada
// cámara mira a lo largo de su vía en el sentido almacenado, a 1,2 m y a
// las 15:43. Una fila [nombre, [x, z], [x, z]] fija el punto y la mira.
import {readFileSync,writeFileSync} from 'node:fs'
import {yaw} from '../../src/geo.js'
const lote=process.argv[2]
const map=JSON.parse(readFileSync('data/benicassim.json'))
const lista=JSON.parse(readFileSync(`scripts/viario-${lote}/camaras.json`))
const filas=['clave,nombre,via,x,z,rumbo,altura,hora']
for(const [nombre,id,eje,valor] of lista){
 // [nombre, [x, z], [x, z]]: cámara libre en un punto, mirando a otro.
 if(Array.isArray(id)){
   filas.push(`"${Math.floor(id[0]/180)},${Math.floor(id[1]/180)}",${nombre},,${id[0].toFixed(1)},${id[1].toFixed(1)},${yaw(id,eje).toFixed(3)},1.2,943`)
   continue
 }
 const r=map.roads.find(t=>t.id===id)
 if(!r)throw new Error('Sin vía '+id)
 let hecho=false
 for(let i=1;i<r.p.length&&!hecho;i++){
   const a=r.p[i-1],b=r.p[i],t=(valor-a[eje])/(b[eje]-a[eje])
   if(!(t>=0&&t<=1))continue
   const p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
   filas.push(`"${Math.floor(p[0]/180)},${Math.floor(p[1]/180)}",${nombre},${id},${p[0].toFixed(1)},${p[1].toFixed(1)},${yaw(a,b).toFixed(3)},1.2,943`)
   hecho=true
 }
 if(!hecho)throw new Error('Sin punto para '+nombre)
}
writeFileSync(`docs/fidelidad/viario-${lote}/camaras.csv`,filas.join('\n')+'\n')
console.log(filas.length-1,'cámaras')
