import {trazado,perfil} from '../carretera/trazado.js'
import {explanacion} from '../carretera/explanacion.js'
import {tramo} from '../d1/rasante.js'

// El Carrer de Santa Àgueda pasa bajo la N-340 junto al hospital. La planta es la
// del mapa. Las cotas son estimadas: el relieve general no distingue los dos
// niveles, así que la nacional sube medio metro y la calle baja en trinchera.
export const puenteHospital=263078638,rampasHospital=[214434101,263078641],bajoHospital=586081326,
 calleHospital=[586081327,586081326,23977521]
// Por el sur sigue hasta las gasolineras: el relieve natural cruza la nacional en
// diagonal, con lomos que asomaban por encima de la calzada y la dejaban volcada.
export const ejeNacional=trazado([[-1107.9,-866],[-1107.4,-849.1],[-1106.7,-819.9],[-1105.7,-793.9],[-1104.1,-757.1],[-1102.6,-735],[-1096,-636],[-1093.9,-610.8],[-1090.3,-567],[-1086.8,-520]])
export const cotaNacional=perfil([[-866,29.1],[-850,29.85],[-835,30.8],[-820,31.85],[-808,32.7],[-794,33.6],[-775,34.55],[-757,35.6],[-745,36.5],[-735,37.13],[-726,37.69],[-717,38.2],[-708,38.42],[-690,38.49],[-650,38.64],[-625,38.74],[-610,38.7],[-600,38.5],[-590,38.1],[-580,37.6],[-570,36.98],[-560,36.25],[-550,35.6],[-540,35.1],[-520,34.35]])
export const calle=trazado([[-1075.1,-792.7],[-1096.5,-802.6],[-1115.4,-813.2],[-1122.7,-819.5],[-1131.5,-832.9],[-1139.5,-862.7],[-1140.5,-893.2]])
export const cotaCalle=perfil([[0,29.55],[10,29.05],[22,28.25],[34,27.7],[43,27.8],[55,28.6],[71,29.72],[86,30.75],[102,31.85],[132,31.66]])
// Boca de la gasolinera del mar: baja desde la nacional hasta su terreno.
const gasolinera=trazado([[-1093.9,-610.8],[-1086.1,-620.3],[-1084.8,-633.4],[-1081.7,-640],[-1076.8,-645.3],[-1070.3,-648.3]])
const cotaGasolinera=perfil([[0,38.72],[9.5,38.74],[13,38.6],[18,38.2],[24,37.72],[32,37.24],[40,36.31]])
// La vía de servicio sale de esa boca pegada a la nacional: su mitad de levante caía por el talud.
const servicio=trazado([[-1086.1,-620.3],[-1080.2,-546]])
const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}

// Vano perpendicular a la calle: 9,4 m entre estribos, en esviaje con la nacional.
const [a,b]=[[-1096.5,-802.6],[-1115.4,-813.2]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
export const portal=(x,z)=>(z-a[1])*-u+(x-a[0])*v
export const semi=6.75,vano=4.7
export const paso=(()=>{
 const p=tramo(-1106.7,-819.9,-1105.7,-793.9,semi,-vano,vano,portal)
 return {...p,ancho:semi+.2}
})()
export const cotaPuente=s=>cotaNacional(paso.at(s,0)[1])
export const enVano=(x,z)=>Math.abs(portal(x,z))<vano&&Math.abs(paso.d(x,z))<semi+3

const norte=suave(-852,-836),sur=suave(-524,-542),sale=suave(-6,5),llega=suave(130,104)
export const obra=explanacion([
 {nombre:'N-340 hospital',eje:ejeNacional,semi:[semi,semi],talud:.5,manda:true,
   cota:s=>cotaNacional(ejeNacional.at(s)[1]),fuerza:s=>{const z=ejeNacional.at(s)[1];return norte(z)*sur(z)},
   vale:(x,z)=>!enVano(x,z),
   muro:(x,z)=>Math.max(0,Math.min(5.5,(vano+11-Math.abs(portal(x,z)))*.55))},
 {nombre:'gasolinera',eje:gasolinera,semi:[2.7,2.7],talud:.5,cota:cotaGasolinera,fuerza:suave(41,30)},
 // Va a la cota de la nacional y se funde con el terreno donde acaba.
 {nombre:'servicio',eje:servicio,semi:[2.3,2.3],talud:1.1,cota:s=>cotaNacional(servicio.at(s)[1]),fuerza:suave(servicio.length,servicio.length-16)},
 {nombre:'Santa Àgueda',eje:calle,semi:[4.35,4.35],talud:.62,cota:cotaCalle,fuerza:s=>sale(s)*llega(s)}
])
export const cercaHospital=(x,z,r=0)=>x> -1185-r&&x< -1055+r&&z> -915-r&&z< -520+r
