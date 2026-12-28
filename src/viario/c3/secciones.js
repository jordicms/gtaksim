import {abreBocas} from '../lote.js'

// Lote C3 · casco norte. Dos casillas de 180 m: X = −6 con Z = −3 y −4,
// al oeste de C1 y C2 y al norte del lote A. Datos propios del lote. La
// maquinaria es la común (../lote.js).
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Estimaciones sobre PNOA (IGN, vuelo 2024-07,
// consultado el 18-12-2026) leídas en tiras enderezadas, ±0,5 m. Son
// calles estrechas entre fachadas y la sombra tapa buena parte del suelo:
// donde no se lee la acera, el perfil va de fachada a fachada, sin ella.
// No son medidas de campo. Ver docs/fidelidad/viario-c3.
export const limites=[[-1080,-900,-720,-360]]
export const sustituidas=new Set()
export function enC3(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return i===-6&&(j===-3||j===-4)
}

// Secciones que cruzan X = −900 y comparten C1 o C2.
export const MOSCATELL=[4.4,3.7,3.6,'b1']
export const MAR=[3,0,0,'b1']
// Ejes que siguen al este en C1 (la Mar) o en C2 (Moscatell).
export const conC1=[43941624]
export const conC2=[23977351]

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 // Santa Àgueda: 6,4 m de asfalto con la fila en línea sin marcar al
 // oeste. Se conserva el carril cartográfico y la fila de 1,99 m que ya
 // usaba el casco (src/town.js), con sus coches. El eje queda 0,6 m al
 // este del centro real: al oeste no cabe acera.
 // Al este las tapias quedan a más de 5 m: la acera llega a 3,3 m, detrás de
 // las farolas (estimado, a la sombra en la ortofoto).
 [46581987,[4.4,0,3.3,'b1']],
 // Santa Àgueda al norte del casco: dos carriles y acera a cada lado
 [67497958,[6.6,5.2,0,'b1']],
 [586081329,[6.6,5.2,5,'b1']],
 // Enlaces de Santa Àgueda con Sant Tomàs
 [23912576,[6.6,0,0,'b1']],
 [23986201,[4.4,0,0,'b1']],
 // Sant Tomàs (46581986, 772875464, 97410876 y 468723579) no entra en el
 // lote: el casco ya lo dibuja con su pavimento de bandas, arbolado, bancos
 // y eje pintado (src/town.js), y una sección genérica lo empeoraba.
 // La Vinya: unos 7,8 m de fachada a fachada, con coches en línea sin
 // marcar a los dos lados por tramos. El eje queda cerca de la fachada
 // sur: allí solo cabe una acera, y la fila se dibuja al norte.
 [23977315,[3.4,3.05,4.45,'b1']],
 // Sant Antoni: unos 6 m de asfalto descentrado respecto del eje
 [23912427,[5,4.3,0,'b1']],
 [468723581,[5,0,3.4,'b1']],
 // Moscatell: coches en línea sin marcar a los dos lados en las fotos de 2024.
 // Solo se dibujan a la derecha, donde caben sin quitar la acera.
 [23977351,MOSCATELL],
 // Santa Rita y el Raïm: de fachada a fachada
 [23977316,[5.2,0,0,'b1']],
 // Santa Rita sur: coches alternos a los dos lados, sin marcar.
 [67497964,[4.2,4.6,5.1,'b1']],
 [23977356,[4,4.2,3.8,'b1']],
 // La Sentinella: borde del casco, sin aceras
 [23977433,[4.4,0,0,'b1']],
 [586081106,[4,0,0,'b1']],
 [1535906774,[4.4,0,0,'b1']],
 [451752534,[4.4,0,0,'b1']],
 // Bayer y la Mar: callejones del casco
 [23946323,[4,0,0,'b1']],
 [43941624,MAR]
])

// Callejones de acceso vecinal, sin tráfico de paso.
export const acceso=new Set([23946323,43941624,23977356,586081106])

// [vía, lado, desde, hasta, ancho, tipo]. Coordenada X en las vías
// transversales y Z en las longitudinales, en el sentido almacenado.
export const aparcamiento=[
 // Santa Àgueda: la fila de siempre, cortada en los dos pasos
 [46581987,-1,-417,-473,1.99,'unpainted'],[46581987,-1,-486,-612,1.99,'unpainted'],
 [23977315,1,-942,-952,1.85,'unpainted'],[23977315,1,-984,-1016,1.85,'unpainted'],
 [23977351,1,-561.5,-556,1.9,'unpainted'],[23977351,1,-538,-522,1.9,'unpainted'],
 [67497964,1,-576.5,-591,1.9,'unpainted'],[67497964,-1,-592,-600.5,1.9,'unpainted']
]

// Las aceras se retiran donde otra calle entra en ángulo agudo y su
// calzada caería bajo ellas.
export const aceras=[
 // La Vinya y Moscatell: el trasdós se ciñe a las fachadas.
 [23977315,-1,(r,s)=>s>r.length-7?0:s>75&&s<88?2.5:3.05],
 [23977351,-1,(r,s)=>s>62&&s<77?0:3.7],
 // Detrás de los coches, la acera llega a la fachada.
 [23977351,1,(r,s)=>s>37&&s<47||s>65&&s<90?4.7:3.6]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [46581987,-410.2],[46581987,-479.6],[23977316,-490.5],
 [23912427,-1045.5],[23912427,-943.8],[23977315,-927.4],[23977315,-1038.5],
 [23977351,-549]
]

const abre=abreBocas(perfiles,enC3)
export function bocas(runs,...resto){
 abre(runs,...resto)
 // La acera este llegaba un metro y medio dentro de la calle que sale en −554.
 runs.get(46581987)?.openings.push({k:1,lo:161.9,hi:165})
}
