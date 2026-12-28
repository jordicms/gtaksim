import {abreBocas} from '../lote.js'
import {medidas,abreOblicuas} from './medidas.js'
import {linderos} from './linderos.js'
import {centrados} from './ejes.js'

// Montemolino, X −1980 a −1620 y Z 0 a 720. Lecturas sobre la ortofoto del PNOA
// (±0,5 m) y linderos del Catastro. Ver docs/fidelidad/viario/g1. La avenida da la
// vuelta y repite la X y la Z: todas las cotas van en metros desde el comienzo de
// cada vía dentro del ámbito.
export const avenida=33181252,alfons=24276874,rellano=24882903,molinas=24276931,cami=24277288,
 subida=1150499669,acceso1=1148255212,sale=33181253,entra=441710375,
 desert=24277651,desertSale=24277656,desertEntra=443250648,anilloOeste=1267171049,anilloEste=23889345,
 oesteSale=24276877,oesteEntra=441637291,oeste=23986136,lateral=33181240

export const limites=[[-1980,-1620,0,720]]
export const dentro=(x,z)=>x>=-1980&&x<-1620&&z>=0&&z<720
export const enG1=dentro
// El Molinàs entra entero: B1 no lo perfila y su boca cae 24 m más allá.
export const enteras=new Set([molinas])
// Calles que se recentran entre las fincas, y metros que tardan en apartarse de un
// cruce, que no se mueve.
export const centradas=new Set([avenida,alfons,rellano,molinas]),arranque=9,media=3.7
export const traza=id=>id===molinas?undefined:centrados.get(id)
// El Molinàs acaba dos metros antes de la caseta del transformador que lo cierra.
const recorrido=centrados.get(molinas)
export const ejes=new Map(recorrido?[[molinas,[...recorrido.slice(0,-1),[-1752.6,204]]]]:[])
export const metros=true

export const calles=new Map([
 // La avenida: asfalto de tapia a tapia y un escalón de hormigón a cada lado.
 [avenida,[5.76,[[0,0],[8,0],[14,.4]],[[0,0],[8,0],[14,.4]],'b1',[[[874,3.7],[882,5.2]],[[868,3.7],[876,4.9]]]]],
 [alfons,[5,.45,.45,'b1',[3.8,3.8]]],[rellano,[5,.4,.4,'b1',[3.6,[[5,5],[9,3.6]]]]],
 [molinas,[5.2,.5,.6,'b1-ras',[3.8,3.8]]],
 [cami,[4.4,0,0,'b1']],
 // Acceso desde la carretera del Desert. La subida es la sección de D1.
 [subida,[5.76,0,1.1,'b1']],[acceso1,[5.76,0,0,'b1']],[sale,[4,0,0,'b1']],[entra,[4,0,0,'b1']],
 [desert,[9.38,0,0,'b1']],[desertSale,[4.6,0,0,'b1']],[desertEntra,[4.6,0,0,'b1']],
 [oesteSale,[4.6,0,0,'b1']],[oesteEntra,[4.6,0,0,'b1']],[oeste,[8,0,0,'b1']],[lateral,[4.6,0,0,'b1']]
])
// En el límite, la sección de D1: vía, desde, hasta, bordillo y trasdós de cada lado.
const m=medidas(calles,linderos,[[avenida,0,8,2.88,0,2.88,0]]),{fila}=m
export const {perfiles,aceras,ensanches,bordillo,paso,fondo:trasdos}=m
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set()
export const sustituidas=new Set()

// Rotonda de la carretera del Desert: bordillo blanco, césped, una palmera grande
// y otra tumbada hacia el norte.
export const glorietas=[{c:[-1660.4,675.4],isla:5.2,gorjal:5.2,fuera:12.4,bordillo:'#f2efe5',relleno:'#6f8f4a',loma:.35,
 plantas:[['palmera',-1662.6,675.8,5.2],['palmera',-1659.4,677.6,3.6],['mata',-1658.6,673,.7,1]]}]
// Mediana entre la avenida y la carretera: murete blanco, tierra y adelfas.
export const islas=[{p:[[-1649.6,658.6],[-1648.6,659.8],[-1646.8,659.2],[-1636,648],[-1623.9,635.2],[-1622.4,633.2],[-1624.2,630.4],[-1634.2,642.4]],
 alto:.3,relleno:'#a08463',bordillo:'#f0ede4',capa:'gravel',plantas:[['adelfa',-1640.4,650.4,1.1,0],['adelfa',-1630.2,639.2,1.9,1],['mata',-1645.2,656,.6,0],['mata',-1626,634,.7,1]]}]
// Isleta pintada del ramal que sale hacia el Desert.
export const isletas=[[[-1669.6,682.8],[-1670.4,683],[-1676,690],[-1674.6,690.2],[-1665.4,687.2]]].map(p=>({p,alto:0,relleno:'#a9a9a4'}))

// Asfalto fuera de las cintas: los tres encuentros de la rotonda y la explanada
// donde la avenida da la vuelta, abierta hacia el monte.
export const explanadas=[[[-1927,176.2],[-1957,177.4],[-1957,185.8],[-1927,187.6]],
 [[-1650.8,661.5],[-1637,646],[-1631.5,651.5],[-1646,667]],[[-1657.5,662],[-1650,660.5],[-1647.5,667],[-1656,667.5]],[[-1672,676.5],[-1690,697],[-1681.5,699.5],[-1660,686.8]]]

// Resalto delante de la casa moderna, junto a la curva alta: dos rayas blancas de
// tapia a tapia. No es un paso de peatones: no hay acera a la que llegar.
// Paseo del parque, de firme gris: se abre junto al rellano y luego lleva unos cuatro metros.
export const paseo=[[7,[[-1700.4,215.8],[-1686.7,224.1],[-1674,232.2]]],[4.2,[[-1674,232.2],[-1666,237.2],[-1612.5,243.6]]]]
export const pasos=[],resaltos=[[avenida,253.3]]
const coche=(id,k,s,n=1)=>fila(id,k,s-2.2*n,s+2.2*n)
export const aparcamiento=[
 ...[[208.8,1],[347.7,-1],[379.5,1],[392.3,1],[400.9,1],[413.1,1],[425.5,1],[450.4,1],[485.7,-1],[499.6,-1],[508.4,-1,2],[516.6,-1],[530,-1,2.1],[616.1,-1],[670.4,1],[855.9,1],[884.1,-1],[892.2,1]].map(([s,k,n])=>coche(avenida,k,s,n)),
 ...[[55.7,1],[84.5,1,2.1],[116.1,1],[145.3,-1],[177.9,1]].map(([s,k,n])=>coche(alfons,k,s,n)),
 coche(rellano,-1,38.7,2.6),coche(rellano,1,19.1),coche(molinas,1,65,1.8)
]
export const ramales=[subida,acceso1,sale,entra,desert,desertSale,desertEntra,oesteSale,oesteEntra,oeste,lateral]
const abre=abreBocas(perfiles,dentro)
export function bocas(runs,map,borde,fuera){
 abre(runs,map,borde,fuera)
 abreOblicuas(runs,perfiles,borde,trasdos)
 runs.get(avenida).openings.push({k:0,lo:703,hi:739})
 // Entre los ramales y el anillo todo es asfalto: ningún bordillo por medio.
 for(const id of ramales){
   const r=runs.get(id)
   if(r&&id!==subida)r.openings.push({k:0,lo:0,hi:r.length})
 }
}
