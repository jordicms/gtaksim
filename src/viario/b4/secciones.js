import {abreBocas} from '../lote.js'
import {profileA} from '../sections.js'

// Lote B4 · de Castelló a la Corte. Ocho casillas de 180 m: X = −5 a −2
// con Z = 0 y 1. Datos propios del lote. La maquinaria es la común
// (../lote.js) y el reparto de cada eje entre lotes se decide por posición
// en ../lots.js.
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Son estimaciones sobre PNOA (IGN, vuelo 2024-07,
// consultado el 18-12-2026) leídas en tiras enderezadas a lo largo del
// eje, con error de ±0,5 m. No son medidas de campo.
// Ver docs/fidelidad/viario-b4.
export const limites=[[-900,-180,0,360]]
export const sustituidas=new Set()
export function enB4(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return (j===0||j===1)&&i>=-5&&i<=-2
}

// Ejes que llegan de A. Conservan sus medidas al cruzar Z = 0. El tipo
// pasa a ser el común: los de A llevan reglas ligadas a su propio tramo.
export const deA=[24011190,24806992,223025593,246433481,23957917,24003378,468909405,169409381]
const comoA=(id,tipo='b1',origen=id)=>[id,[...profileA(origen).slice(0,3),tipo]]
// Gran Avinguda y la Corte cambian de identificador dentro del lote sin
// cambiar de sección: se reutiliza la del tramo de A.
const GRAN=467794289,CORTE=169409381

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 // Primera parte · columnas −5 y −4
 comoA(24011190),
 comoA(24806992),comoA(223025593),comoA(246433481),
 // Pasillo oeste del aparcamiento: comparte banda de asfalto con la
 // calzada oeste, como el pasillo este con la suya. Batería al oeste.
 [246433480,[3.2,0,7.6,'b1']],
 // Miquel Peris al norte de la glorieta: dos calzadas de un carril con
 // dos filas en línea a los lados de la mediana verde
 [223025596,[4,4.7,8.2,'b1']],
 [223025594,[4,4.7,7.6,'b1']],
 comoA(23957917,'b1-eje'),
 // Romerets: entre tapias, con acera solo al lado de las casas
 [223025597,[4.4,0,4.6,'b1']],
 [586081294,[3.6,0,3.5,'b1']],
 [586081293,[5,0,0,'b1']],
 // Ferrocarril: dos carriles con eje pintado. La pista roja queda fuera.
 [563917383,[6.6,5.6,5.2,'b1-eje']],
 // Cremaller: un carril y una fila en línea junto a la tapia
 [24035207,[4.2,4.7,4.2,'b1']],
 // Farja oeste: calzada con coches en línea sin marcar dentro. La acera
 // cambia de lado y falta donde la tapia da a la calzada.
 [24018422,[4.8,4.4,3.7,'b1']],
 // Segunda parte · columnas −3 y −2
 // Farja este: un carril y batería bajo los árboles al sur
 [1154856032,[3.6,7.6,3.2,'b1']],
 [24018449,[3.4,3.2,3.2,'b1']],
 // Mas Castell y Josep García: de tapia a tapia
 [24018474,[5,0,0,'b1']],
 [24018475,[5,0,0,'b1']],
 comoA(24003378),
 comoA(468909405),
 ...[169409386,169409385,1017310423,467794277,467794271].map(id=>comoA(id,'b1-eje',GRAN)),
 // Ensanche ante Farja, con carril de giro. Se pinta solo el eje.
 [467794275,[8,7,6.7,'b1-eje']],
 [467794274,[8,7,6.7,'b1-eje']],
 // Remolins: la tapia de Olímpia está a 3 m del eje. Con la calzada del
 // mapa queda entre ambas la acera estrecha que se ve en la ortofoto.
 [24019529,[4.4,3.25,0,'b1']],
 // Gregal: un carril, fila en línea sin marcar y paseo de palmeras
 [24019527,[3.4,3.2,4.3,'b1']],
 comoA(CORTE),comoA(169409383,'b1',CORTE),comoA(24842278,'b1',CORTE),
 // Calles de coexistencia de la plaza, entre Gregal y la Corte. La
 // primera y la tercera son de adoquín rosado a un solo nivel, con coches
 // en línea sin marcar. La segunda es un carril de asfalto con bandas de
 // adoquín a su misma cota.
 [1033556427,[3.4,6.9,0,'b1-adoquin']],
 [1033556428,[3.2,3.6,4.5,'b1-ras']],
 [1033556426,[3,4.8,4.1,'b1-adoquin']],
 // Callejones vecinales entre tapias o setos, sin aceras. Magnòlia es
 // de hormigón; Gladiol y el ramal, de asfalto.
 [1553629400,[3.4,0,0,'b1-hormigon']],
 [24884002,[3.3,0,0,'b1-hormigon']],
 [24884003,[3.3,0,0,'b1']],
 [24884004,[3.2,0,0,'b1']]
])

// Romerets, a los dos lados de Farja: el eje del mapa va pegado a las casas.
// La calzada real queda entre 0,5 y 0,8 m al norte, y junto a los setos hay
// una acera de 1,6 m. Los nudos no se mueven (PNOA 2024-07). El primer punto
// tras Farja queda a 14 m del nudo: más cerca, la ruta no redondea el giro.
export const ejes=new Map([
 [586081294,[[-689.8,225.5],[-680.9,236.58],[-651.85,275.79],[-647.2,283],[-643.1,288.5]]],
 [223025597,[[-751.3,165.3],[-745.5,177.5],[-741.3,184.4],[-731,195],[-726.4,199.7],[-721.82,201.96],[-714.72,205.68],[-709.49,208.59],[-703.5,213]]]
])

// Callejones de unos 3,3 m con doble sentido en el mapa: dos coches no se
// cruzan. Quedan como acceso vecinal, sin tráfico de paso, igual que los
// accesos laterales de A. El vial 563917379, entre Peris y Albéniz, es un
// patio sin salida con portón y placa de vado (pasaje.js).
export const acceso=new Set([1553629400,24884002,24884003,24884004,563917379])

// Glorietas: centro y radios leídos en la ortofoto, ±0,5 m. La de Mossén
// Elíes es una explanada de asfalto con solo la base de la farola central.
export const glorietas=[
 {c:[-806.8,113],isla:4.5,gorjal:6.7,fuera:11.5},
 {c:[-805.1,296.7],isla:5.3,gorjal:7.8,fuera:13.8,verde:true},
 {c:[-753.4,148],isla:1.2,gorjal:1.2,fuera:7.5}
]

// [vía, lado, desde, hasta, ancho, tipo]. La coordenada es X local en las
// vías transversales y Z en las longitudinales, como en los demás lotes.
// Las bocas las recorta la maquinaria común. Los pasos de cebra, aquí.
export const aparcamiento=[
 // Leopoldo Querol: sigue el cordón oeste de A. Sin plazas ante el
 // local de la esquina de Tárrega, cuya llegada a pie cae en esa banda.
 [24011190,1,2,10.4,1.97],[24011190,1,10.4,14.4,1.97,'existing'],[24011190,1,14.4,57,1.97],[24011190,1,57,64.6,1.97,'existing'],[24011190,1,64.6,72,1.97],[24011190,1,98,148,1.97],[24011190,1,172,204,1.97],
 [24011190,1,232,266,1.97],
 // El zigzag amarillo ante la puerta de Z 302 va sin coches.
 [24011190,1,298,305.2,1.97,'existing'],[24011190,1,305.9,320,1.97],
 // La fila este, en las fotos de noviembre de 2024. El eje del plano va pegado a ese
 // lado: la calzada se estrecha medio metro ahí para que la fila quepa hasta la acera.
 // Entre Z 5 y 21 las casas del plano salen un metro y no cabe. Frente a la cochera
 // del 34 se deja sitio para girar. Hasta Z 39 son el iglú y el contenedor; el corte de Z 60 es el vado del 25.
 [24011190,-1,24.5,39.2,1.86,'existing',-.45],[24011190,-1,39.8,60,1.86,'parallel',-.45],
 [24011190,-1,97,114,1.86,'parallel',-.45],[24011190,-1,168.5,185,1.86,'parallel',-.45],
 [24011190,-1,298,320,1.9,'parallel',-.4],
 // Miquel Peris sur: las mismas bandas de A hasta el paso de la glorieta
 [24806992,-1,3,88,2.02],[246433480,1,8,80,4.65,'angle'],
 [223025593,-1,3,88,2.02],
 [246433481,1,3,32,4.67,'angle'],[246433481,1,60,88,2.1],
 // Miquel Peris norte
 [223025596,-1,126,153,2],[223025596,-1,161,206,2],[223025596,-1,214,228,2],
 [223025596,1,128,153,4.5,'angle'],[223025596,1,161,206,4.5,'angle'],
 [223025594,-1,135,228,2],
 [223025594,1,172,216,2],[223025594,1,128,165,4.5,'angle'],
 // Mossén Elíes: sigue la batería oeste de A
 [23957917,-1,6,95,4.58,'across'],
 // Y la de levante, contra el muro del pabellón, partida por los árboles (ortofoto y foto de la calle).
 ...[4.1,11.5,18.6,27.4,34.9,43.6,50.3,59.2,65.7,74.5,82.1].flatMap((z,i,l)=>i?[[23957917,1,l[i-1],z,4.58,'across']]:[]),
 [24035207,-1,292,352,2,'unpainted'],
 [1154856032,-1,-424,-324,4.5,'angle'],
 // Gran Avinguda: cordones de A, con sus mismas anchuras
 [169409386,-1,36,70,2.17],[169409386,-1,78,106,2.17],[169409386,1,108,124,2.01],
 [467794277,-1,154,192,2.17],[467794277,1,154,192,2.01],
 [467794271,-1,264,344,2.17],[467794271,1,300,357,2.01],
 // Gregal: sin plazas frente a las dos calles de la plaza, donde gira el tráfico
 [1033556427,-1,97,135,2.3,'unpainted'],
 [1033556426,-1,104,157,2,'unpainted'],[1033556426,1,104,157,2,'unpainted'],
 [24019527,1,-440,-376,2,'unpainted'],[24019527,1,-362,-251,2,'unpainted'],[24019527,1,-231,-205,2,'unpainted']
]

// Trasdós por puntos: metros por la vía y metros desde el eje.
const fondo=(...q)=>(r,s)=>{
 let i=1
 while(i<q.length-1&&q[i][0]<s)i++
 const [a,u]=q[i-1],[b,v]=q[i]
 return u+(v-u)*Math.min(1,Math.max(0,(s-a)/(b-a)))
}

// Gregal: el paseo norte mide unos 6 m entre X ≈ −240 y −350.
// La calzada este de Miquel Peris y su pasillo forman una sola banda de
// asfalto: no hay acera entre ambos.
export const aceras=[
 // Elíes, a levante: hasta el muro, a 9,2 m del eje.
 [23957917,1,(r,s)=>r.at(s)[1]<84?9.16:6.45],
 [24019527,-1,(r,s)=>s>40&&s<150?8:3.2],[223025593,1,()=>0],[246433481,-1,()=>0],[24806992,1,()=>0],
 // Leopoldo Querol es más estrecha aquí que en A: las fachadas del este
 // quedan a 4 m del eje hasta Tárrega y a unos 3 m después.
 [24011190,-1,(r,s)=>s<22?3.1:s<86?4:s<104?3.85:s<124?4:s<187?3.9:s<216?2.55:s<265?3.3:s<277?2.4:4.85],
 [24011190,1,(r,s)=>s<104?4.35:4.85],
 // Miquel Peris norte: la acera oeste se cierra hacia la glorieta
 [223025596,1,(r,s)=>s<134?7.1:Math.max(3.2,7.1-(s-134)*.2)],
 // Fachadas que asoman sobre la sección de A o sobre la común
 [169409381,-1,(r,s)=>s>146?3.1:3.74],
 [24003378,1,(r,s)=>s>100&&s<109?3.7:3.86],
 [467794277,-1,()=>7.4],
 // Farja oeste: hasta la tapia de cada tramo, y nada donde no hay acera
 // ni ante la puerta de Farja 20, que sale hasta el bordillo
 [24018422,-1,fondo([0,4.4],[11,4.4],[33,3.65],[34.9,3.65],[35,0],[139.9,0],[140,3.3],[148,3.55],[176,3.5],[205,3.3],[244,3.3])],
 [24018422,1,fondo([0,3.4],[27,3.45],[47.9,3.65],[48,0],[96.9,0],[97,3.7],[120.8,3.15],[120.9,0],[126.2,0],[126.3,3.15],[171,3.2],[196,3.7],[204.9,3.7],[205,0])],
 // Remolins: la tapia se acerca 0,2 m en Olímpia
 [24019529,-1,fondo([100,3.05],[160,3.2],[262,3.25])],
 // Romerets: hasta el seto
 [223025597,1,fondo([50,4.6],[53,4.6],[57,3.95],[62,3.2],[70,2.5])],
 [586081294,1,fondo([0,3.5],[20,3.6],[62,3.25],[68,3.6])],
 [1154856032,1,()=>2.9]]

// La Corte: sigue el carril bici rojo de A, al este y a cota de calzada.
export const carriles=[[169409381,1,2.24],[169409383,1,2.24],[24842278,1,2.24]]

// Pasos mapeados sobre vías con perfil.
export const pasos=[
 [24011190,76.5],[24011190,91.6],[24011190,152.8],[24011190,165.7],[24011190,209.4],
 [24011190,271.4],[24011190,291.9],[24011190,324.1],[24011190,348.5],
 // El pasillo comparte el nodo de paso con la calzada este
 [24806992,93.1],[223025593,93.2],
 // El de Z = 276,6 cae en el extremo del tramo oeste: lo pinta el juego
 [223025596,157.2],[223025596,210.1],[223025594,277.4],
 [23957917,100.6],[563917383,346.5],[1154856032,-308.8],
 [169409386,73.5],[1017310423,145],[467794275,227],
 [1033556428,-358.8],[1033556428,-253.7],
 [169409381,31.7],[169409381,54.4],[169409381,111.7],[169409381,147.7]
]

export const bocas=abreBocas(perfiles,enB4)
