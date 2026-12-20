import {abreBocas} from '../lote.js'
import {perfiles as c7} from '../c7/secciones.js'
import {viaVerde} from '../viaVerde.js'
import {juan,guarner,avenida,cierre} from './trazas.js'

export const limites=[[-720,180,-1620,-1440]]
export const enC8=(x,z)=>x>=-720&&x<180&&z>=-1620&&z< -1440
const compartidas=[24031273,24031274,71810130,24031305,avenida]
export const perfiles=new Map([
 ...compartidas.map(id=>[id,c7.get(id)]),
 [24031275,[3.02,4.21,2.52,'b1']],
 [586081310,[3.95,3.54,2.79,'b1']],
 [juan,[5.64,6.52,0,'b1-eje']],
 [guarner,[5.64,6.47,6.11,'b1']],
 [525637952,[2.62,0,0,'b1-adoquin']]
])
export const acceso=new Set([586081310,525637952])
export const guiadas=new Set(perfiles.keys())
export const sustituidas=new Set([...viaVerde,1217387222,71810110,586081066,839714410,1188118352])
export const pasos=[[guarner,-456.6],[guarner,-296.8],[guarner,-211.8],[586081310,-1487]]
// Tangencias entre la esquina interior de Holanda y l’Alger, y a
// ambos lados de la entrada a Guarner desde Barcelona. V1, V17–20.
export const chaflanes=[
 [[71810130,-485.72,1],[24031275,-475.74,1],[-481.17,-1491.61],[-481.4,-1493.9]],
 [[guarner,-206.81,1],[avenida,-1468.81,-1],[-201.97,-1475.76],[-196.6,-1476.7]],
 [[guarner,-208.1,-1],[avenida,-1484.51,-1],[-198.13,-1480.56],[-196.6,-1476.7]]
]
const abre=abreBocas(perfiles,enC8)
export function bocas(runs,map,borde,fondo){
 abre(runs,map,borde,fondo)
 const v=runs.get(586081310),s=v.chain(cierre[1]),a=runs.get(avenida)
 v.openings.push({k:0,lo:s-.55,hi:s+.55})
 const u=runs.get(guarner)
 // Ceñir las aceras a las dos embocaduras oblicuas.
 u.openings.push({k:1,lo:u.chain(-309.76),hi:u.chain(-303.11)},
   {k:0,lo:u.chain(-205.25),hi:u.length})
 a.openings.push({k:-1,lo:a.chain(-1468.81),hi:a.chain(-1484.51)})
 for(const [[id,n,k],[via,z,lado]] of chaflanes){
   const r=runs.get(id),q=runs.get(via)
   r.openings.push({k,lo:r.chain(n),hi:r.length})
   if(via!==avenida)q.openings.push({k:lado,lo:0,hi:q.chain(z)})
 }
 // V21 y pasaje entre Holanda y Dinamarca.
 for(const [id,n,k,width] of [[avenida,-1530.8,-1,4.89],[71810130,-522.7,1,2.16]]){
   const r=runs.get(id)
   r.cuts.push({s:r.chain(n),k,width})
 }
}
const fila=(id,k,a,b,w=1.89)=>[id,k,a,b,w,'unpainted']
const raya=(k,a,b)=>[guarner,k,a,b,1.98,'parallel']
export const aparcamiento=[
 fila(71810130,-1,-534.8,-488.81,1.91),fila(24031273,-1,-478.9,-450.42,1.93),
 // En Suècia la última hilera termina antes del pasaje. La foto aérea
 // de 2024 deja el pequeño tramo hacia l’Alger libre de aparcamiento.
 fila(24031275,-1,-475.3,-450.62),fila(24031275,-1,-438.4,-411.4),
 fila(24031275,1,-397.27,-334.56),
 [juan,-1,-394.1,-452.68,2.07,'parallel'],[juan,-1,-452.68,-461.02,2.07,'existing'],
 raya(-1,-447.4,-318.5),raya(1,-437.38,-319.4),
 raya(-1,-288.13,-219.6),raya(1,-290.26,-223.74),
 [guarner,1,-223.74,-216.88,1.99,'existing']
]
// Frente del pequeño anexo junto al acceso del 105 (V21).
// El sondeo de la huella da 5,95 m al eje en el punto más estrecho.
// La transición afecta solo al trasdós, sin mover el vado ni la puerta.
function villas(r,s){
 if(s<4.2)return 6.18
 if(s>=138)return 6.62
 const encuentro=Math.max(0,Math.min(1,(s-106)/5,(123-s)/5))
 return 6.36-.55*encuentro
}
export const aceras=[
 [24031275,-1,(r,s)=>r.at(s)[0]< -407?4.21:2.66],
 [24031275,1,(r,s)=>r.at(s)[0]< -406?2.52:4.19],
 [586081310,1,(r,s)=>s<12.54?3.53:2.79],
 [24031274,-1,(r,s)=>4.23-Math.min(s/6.1,1)*1.23],
 [avenida,-1,villas],
 [avenida,1,(r,s)=>s<48?6.41:s<87?6.19:6.47],
 [guarner,1,(r,s)=>s<14?4.87:6.11]
]
