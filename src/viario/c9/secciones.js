import {abreBocas} from '../lote.js'
import {perfiles as c8} from '../c8/secciones.js'
import {avenida,hotel,playa,pedrera,termal,bolsa,puente,bifurca,enlace,costa} from './trazas.js'

export const limites=[[-540,180,-1980,-1620]]
export const enC9=(x,z)=>x>=-540&&x<180&&z>=-1980&&z< -1620
export const perfiles=new Map([
 [avenida,c8.get(avenida)],[839714417,[6.55,5.62,4.92,'b1']],
 [24030997,[3.68,3.54,3.22,'b1']],[hotel,[3.52,4.84,4.94,'b1']],
 [playa,[5.03,8.48,6.11,'b1']],
 [costa[0],[6.55,4.89,4.59,'b1']],
 [costa[1],[6.55,0,4.68,'b1-arcen']],[costa[2],[6.55,0,4.68,'b1-arcen']],
 [puente,[5.82,4.14,4.46,'b1']],[bifurca,[5.82,4.66,4.68,'b1']],
 [enlace,[3.43,3.17,3.54,'b1']],
 [71810132,[5.74,4.15,4.28,'b1']],[71810141,[3.43,0,3.85,'b1']],
 [586081337,[3.41,0,3.62,'b1']],
 [termal,[4.34,3.75,5.73,'b1']],[bolsa,[4.96,0,0,'b1']],
 [pedrera,[5.32,3.94,4.17,'b1']],[586081336,[4.57,3.31,3.59,'b1']],
 [288598295,[3.91,2.77,3.06,'b1']],[288598296,[4.22,3.16,3.24,'b1']],
 [288598297,[4.42,3.35,3.54,'b1']]
])
// No generar tráfico de paso en el interior del camping ni de la
// urbanización privada. Sus edificios y calles se conservan.
export const acceso=new Set([
 24030997,hotel,playa,bolsa,288598295,288598296,288598297,586081336,24033475,24883717,24883718,
 288598298,288598299,288598300,375794470,375794472,375794474,375794476,375794478,
 375794479,375794481,375794483,375794485,375794486,375794490,375794492,375794494,
 375794496,375794498,375794500,375794501,375794515,375794517,1282019288,1282019289
])
export const guiadas=new Set(perfiles.keys())
export const pistas=[
 [1217387222,3.58],[297971760,3.13],[297971762,2.48],[878923040,3.45],
 [288597862,2.41],[288597864,2.64],[288597861,2.26],[1282019291,2.31],
 [288597866,2.22],[1282019305,2.48],[1282019299,1.52]
]
export const sustituidas=new Set([390463584,...pistas.map(([id])=>id),586081103,677424130])
export const pasos=[
 [avenida,-1646.2],[avenida,-1739.1],[hotel,-1734],
 [bifurca,-1772.2],[enlace,8.4],[71810132,10.9],[termal,20.5]
]
const abre=abreBocas(perfiles,enC9)
export function bocas(runs,map,borde,fondo){
 abre(runs,map,borde,fondo)
 const u=runs.get(bolsa)
 // Las dos ramas del aparcamiento comparten la misma abscisa.
 // Medir por longitud en cada lado del giro, nunca por coordenada Z.
 for(const [k,lo,hi] of [[-1,16.5,35.6],[1,11.67,36.98],[-1,56.9,82.04],[1,57.68,83.08]]){
   u.bays.push({lo,hi,k,width:4.77,type:'across'})
 }
 const abrePaso=(id,lo,hi,k=0)=>runs.get(id).openings.push({lo,hi,k})
 // El porche de las escalinatas aporta los ocho peldaños y la
 // plataforma de llegada. Los vados de sus dos ramales se detienen
 // en el pie de la escalera existente.
 abrePaso(playa,0,9.3,-1)
 abrePaso(hotel,0,4.41,1)
 abrePaso(839714417,0,.82)
 abrePaso(839714417,6.53,12.81,1)
 // Radios interiores de los encuentros muy agudos con la isleta.
 abrePaso(pedrera,109.96,119.13,1)
 abrePaso(586081336,0,6.42,1)
 abrePaso(pedrera,138.3,146.52,1)
 abrePaso(288598297,0,8.52,1)
 abrePaso(288598297,25.89,32.64,1)
 abrePaso(288598297,43.68,49.79,1)
 abrePaso(586081336,6.17,12.52,-1)
 abrePaso(586081336,24.81,32.99,-1)
 abrePaso(hotel,34.9,runs.get(hotel).length,-1)
 abrePaso(bifurca,18.55,runs.get(bifurca).length,-1)
 abrePaso(costa[0],14.44,runs.get(costa[0]).length,1)
 for(const [id,n,k,width] of [
   [avenida,-1633.6,-1,3.44],[avenida,-1666.58,-1,3.68],[avenida,-1688.08,1,3.75],
   [avenida,-1697.86,-1,4.08],[hotel,-1708.38,1,4.07],
   [termal,139.26,-1,4.54],[termal,130.75,1,4.71],[termal,88.12,-1,3.89],
   [pedrera,-75,-1,3.05],[pedrera,-94.5,-1,5.26]
 ]){
   const r=runs.get(id)
   r.cuts.push({s:r.chain(n),k,width})
 }
 runs.get(839714417).cuts.push({s:0,width:3.26})
 runs.get(586081337).cuts.push({s:0,width:4.24})
 runs.get(71810141).cuts.push({s:runs.get(71810141).length,width:4.32})
}
const fila=(id,k,a,b,width=1.94)=>[id,k,a,b,width,'unpainted']
export const aparcamiento=[
 [playa,-1,-1695.58,-1670.66,4.67,'across'],[playa,1,-1700.08,-1676.38,1.99,'parallel'],
 fila(hotel,-1,-1715.88,-1730.31),[hotel,1,-1718.12,-1723.94,1.94,'existing'],fila(hotel,1,-1723.94,-1730.26),
 fila(termal,1,175.42,134.76,1.85),fila(termal,1,127.51,96.34),fila(termal,1,85.88,62.76),
 fila(termal,1,56.01,49.29),fila(termal,1,36.16,23.91),
 fila(pedrera,1,-19.8,-37.88,1.87)
]
export const aceras=[
 [avenida,-1,(r,s)=>s<38?6.62:s<95?5.89:5.63],
 [avenida,1,(r,s)=>s<18?6.47:s<104?5.92:s<118?5.61:4.76],
 [hotel,-1,(r,s)=>s<9?3.29:5.27],
 [hotel,1,(r,s)=>s<11?4.44:4.94],
 [termal,1,(r,s)=>s<47?4.71:s>r.length-14?4.31:5.68],
 [pedrera,1,(r,s)=>s>=15&&s<40?5.82:s<96?4.15:3.73],
 [pedrera,-1,(r,s)=>s>=100?3.72:3.94]
]
