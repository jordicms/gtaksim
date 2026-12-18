import {abreBocas} from '../lote.js'
import {profileA} from '../sections.js'

// Lote B2 · de Mediterrània al casco. Seis casillas de 180 m: X = −7 con
// Z = −2 a 1 y X = −6 con Z = 0 o 1. Datos propios del lote. La
// maquinaria es la común (../lote.js) y el reparto de cada eje entre
// lotes se decide por posición en ../lots.js.
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Son estimaciones sobre PNOA (IGN, vuelo 2024-07,
// consultado el 18-12-2026) leídas en tiras enderezadas a lo largo del
// eje, con error de ±0,5 m. No son medidas de campo.
// Ver docs/fidelidad/viario-b2.
export const limites=[[-1260,-1080,-360,360],[-1080,-900,0,360]]
export const sustituidas=new Set()
export function enB2(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return i===-7&&j>=-2&&j<=1||i===-6&&(j===0||j===1)
}

// Ejes que llegan de A. Conservan su perfil al cruzar el límite.
export const deA=[23911143,23958106,23970225,23976870,23977033]

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 // Los cuatro ejes de B1, con su mismo perfil hasta su final
 [23970425,[4.4,4.8,9.5,'b1']],
 [25924247,[4.4,0,8.5,'b1']],
 [25924252,[7.6,8.6,8.8,'b1-eje']],
 [25924254,[3.9,5,6.6,'b1']],
 [170245641,[2.9,0,0,'concrete']],
 // Ausiàs March: dos calles de aparcamiento en batería al oeste, la
 // calzada este con aparcamiento en línea y el tramo norte sin aceras
 [455253325,[6.2,9.6,9.6,'b1']],
 [25924251,[6.2,9.6,9.6,'b1']],
 [455253324,[6.6,6.3,8.6,'b1-eje']],
 [23970656,[8.4,0,0,'b1-arcen']],
 ...deA.map(id=>[id,profileA(id)])
])

// La Granja es solo destino en todo su eje, como en B1. Dolors conserva
// aquí el tráfico general que ya tenía. Con el tramo de B2 también como
// solo destino, el GPS rodeaba por les Oliveres y entraba por Mestre
// Cubells con un giro que roza la esquina. Queda documentado.
export const acceso=new Set([170245641])

// [vía, lado, desde, hasta, ancho, tipo]. La coordenada es X local en las
// vías transversales y Z en las longitudinales, como en los lotes A y B1.
export const aparcamiento=[
 // La Comba: la calzada real va de −3,0 a +3,4 m del eje almacenado. Las
 // dos bandas la ensanchan sin coches fijos. La fila norte en línea queda
 // sin representar: el eje del juego pasa junto a ella.
 [23970425,-1,-1258,-1150,.8,'existing'],[23970425,1,-1244,-1162,1.2,'existing'],
 // Tárrega: la banda empieza tras la boca del vial de aparcamiento, que
 // queda en B1 justo al otro lado del límite.
 [25924247,1,-1259.2,-1234,2.9],
 [25924252,-1,-1260,-1222,2.2],
 [25924254,1,-180,-213,2.1],
 [455253325,-1,-39,-70,5,'across'],[455253325,1,-39,-70,5,'across'],
 [25924251,-1,-109.5,-209,5,'across'],[25924251,1,-109.5,-209,5,'across'],
 // La fila este se interrumpe frente a la boca de Muntaner. En la
 // ortofoto hay coches hasta Z ≈ −88. Con ellos, el coche del juego que
 // sale de Muntaner toca la fila al girar. Diferencia documentada.
 [455253324,-1,-165.5,-97,2.2],[455253324,-1,-70,-24,2.2],
 [455253324,1,-206.5,-126.5,2.2],[455253324,1,-68,-24,2.2],
 // Sant Tomàs: la bahía de A llega justo al límite. Aquí solo se remata
 // su abocinado, antes del paso de cebra.
 [23911143,-1,0,.05,2.08,'existing']
]

// La acera norte de la Comba llega a la línea de fachada del proyecto
// (a 4,9 m del eje como mínimo) desde X = −1234. Al oeste sigue el
// ancho de B1.
export const aceras=[[23970425,-1,(r,s)=>s<r.chain(-1234)?8:4.8],
 // Muntaner: la acera sur rodea la esquina de un edificio a 7,4 m del eje.
 [25924252,-1,(r,s)=>s>42&&s<58?7.2:8.6]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [23970425,-1157.1],
 [25924252,-1189.3],[25924252,-1215.3],
 [25924254,-221.1],
 [455253325,-32.8],[455253325,-76.5],
 [25924251,-214],
 [455253324,-76.2],[455253324,-208.2],
 [23911143,1.6]
]

export const bocas=abreBocas(perfiles,enB2)
