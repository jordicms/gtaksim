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
export const SANT_TOMAS=[6.6,6.3,5.6,'b1']
export const MOSCATELL=[3,4,3.6,'b1']
export const MAR=[3,0,0,'b1']
// Ejes que siguen al este en C1 (Sant Tomàs, la Mar) o en C2 (Moscatell).
export const conC1=[772875464,43941624]
export const conC2=[23977351]

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 // Santa Àgueda: un carril, fila en línea sin marcar al oeste y acera
 // estrecha a cada lado
 [46581987,[3.6,5,3,'b1']],
 // Santa Àgueda al norte del casco: dos carriles y acera a cada lado
 [67497958,[6.6,5.2,0,'b1']],
 [586081329,[6.6,5.2,5,'b1']],
 // Enlaces de Santa Àgueda con Sant Tomàs
 [23912576,[6.6,0,0,'b1']],
 [23986201,[4.4,0,0,'b1']],
 // Sant Tomàs: dos carriles entre aceras arboladas. El abocinado del
 // extremo sur (468723579) asoma 1 m dentro de A y no se toca.
 [97410876,[6.6,0,0,'b1']],
 [46581986,SANT_TOMAS],
 [772875464,SANT_TOMAS],
 // La Vinya: unos 7,8 m de fachada a fachada, con coches en línea sin
 // marcar a los dos lados por tramos. El eje queda cerca de la fachada
 // sur: allí solo cabe una acera, y la fila se dibuja al norte.
 [23977315,[3.4,3.05,4.45,'b1']],
 // Sant Antoni: unos 6 m de asfalto descentrado respecto del eje
 [23912427,[5,4.3,0,'b1']],
 [468723581,[5,0,3.4,'b1']],
 // Moscatell: un carril y fila en línea sin marcar al oeste
 [23977351,MOSCATELL],
 // Santa Rita y el Raïm: de fachada a fachada
 [23977316,[5.2,0,0,'b1']],
 [67497964,[5,0,0,'b1']],
 [23977356,[4,0,0,'b1']],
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
 [46581987,-1,-435,-455,1.9,'unpainted'],[46581987,-1,-497,-544,1.9,'unpainted'],[46581987,-1,-574,-612,1.9,'unpainted'],
 [23977315,1,-942,-952,1.85,'unpainted'],[23977315,1,-984,-1016,1.85,'unpainted'],
 [23977351,-1,-586,-561,1.85,'unpainted']
]

// Las aceras se retiran donde otra calle entra en ángulo agudo y su
// calzada caería bajo ellas.
export const aceras=[
 // Santa Àgueda, la Vinya y Moscatell: el trasdós se ciñe a las fachadas.
 [46581987,-1,(r,s)=>s>5&&s<17?0:s<33?4.1:s<110?4.55:4.4],
 [23977315,-1,(r,s)=>s>r.length-7?0:s>75&&s<88?2.5:3.05],
 // Moscatell: junto a la fila no queda sitio para acera al oeste.
 [23977351,-1,(r,s)=>s<62?0:s<77?2.7:3.7],
 [46581986,-1,(r,s)=>s>58?0:6.3],
 [46581986,1,(r,s)=>s>58?0:5.6]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [46581987,-410.2],[46581987,-479.6],[23977316,-490.5],
 [46581986,-419.4],[46581986,-458.1],[772875464,-498.4],
 [23912427,-1045.5],[23912427,-943.8],[23977315,-927.4],[23977315,-1038.5],
 [23977351,-549]
]

export const bocas=abreBocas(perfiles,enC3)
