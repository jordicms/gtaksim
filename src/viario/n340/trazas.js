import {trazado,suaviza,perfil} from '../carretera/trazado.js'

// Enlace de Heliòpolis. Los nudos son los del mapa; las curvas y los anchos
// salen de la ortofoto del PNOA (vuelo 2024-07, ±0,5 m) y las cotas del MDT05
// del IGN llevadas al relieve del juego. Ver docs/fidelidad/viario/n340.md.
export const puente=214434050,bajoPuente=1017018021,
 norteTronco=214434045,surTronco=214434057,
 salidaO1=1536899603,salidaO2=470381821,salidaO3=1536899599,salidaCentro=23920022,salidaOeste=23920023,
 entraOeste=23920030,entraCentro=23920168,entraFin=1536899593,
 salidaE1=1536899598,salidaE2=23920025,salidaE3=1536899594,entradaE=23920029,entradaFin=1536899602,
 parretaE0=24037514,parretaE=991415868,parretaE2=586081112,parretaO1=23951014,parretaO2=1017329975,parretaO=1017018022

const unir=(...l)=>l.flatMap((p,i)=>i?p.slice(1):p)
// Tronco entre Z 2888 y Z 3399, por el eje de sus líneas.
export const tronco=[[-1330.6,2887.6],[-1332.4,2907.6],[-1334.8,2934.3],[-1335.9,2947.4],[-1339.1,2978],[-1340.5,2993],[-1349.1,3090.6],[-1350.5,3107.5],[-1359.6,3207.1],[-1361.2,3224.9],[-1363.4,3248.6],[-1364.9,3264.8],[-1377,3398.7]]
export const cotaTronco=perfil([[2860,24.75],[2920,25],[2980,25.42],[3040,25.82],[3099,26],[3160,25.9],[3225,25.74],[3300,25.52],[3400,25.02]])
export const parreta=[[-1177.5,3010.6],[-1188.7,3014.6],[-1208.5,3023.6],[-1294.6,3068.7],[-1299.4,3071.2],[-1374,3109.9],[-1402,3124.1],[-1411.8,3129.1],[-1593.8,3221.6],[-1675.4,3259.5]]
// Por −X, que crece a lo largo de la calle.
const cotaP=perfil([[1177,20.6],[1210,20.55],[1255,20.3],[1300,20.05],[1350,19.95],[1362,20.2],[1374,20.85],[1392,21.9],[1412,22.8],[1450,23.75],[1488,24.4],[1510,25.4],[1541,28.6],[1573,31.4],[1594,32.55],[1676,34.6]])

export const ejes={
 [salidaO1]:[[-1339.1,2978],[-1342.6,2984.6],[-1346.1,2992]],
 [salidaO2]:suaviza([[-1346.1,2992],[-1348.4,3009.8],[-1354,3025.8],[-1369.2,3057.9]]),
 [salidaO3]:[[-1369.2,3057.9],[-1378.4,3076.4],[-1387.3,3094.7]],
 [salidaCentro]:suaviza([[-1387.3,3094.7],[-1383.4,3101.6],[-1374,3109.9]]),
 [salidaOeste]:suaviza([[-1387.3,3094.7],[-1396.8,3112.4],[-1402,3124.1]]),
 [entraCentro]:suaviza([[-1374,3109.9],[-1380.6,3117.6],[-1385.4,3130.6],[-1383,3144.4]]),
 [entraOeste]:suaviza([[-1411.8,3129.1],[-1396,3134],[-1383,3144.4],[-1368,3172.5],[-1364,3189.6],[-1366.3,3216.2]],{fijos:[[-1383,3144.4]]}),
 [entraFin]:[[-1366.3,3216.2],[-1361.2,3224.9]],
 [salidaE1]:[[-1359.6,3207.1],[-1355.6,3202.8],[-1352.9,3197.6]],
 [salidaE2]:suaviza([[-1352.9,3197.6],[-1351.8,3184],[-1346.8,3168.6],[-1338.3,3154],[-1321.4,3132.4]]),
 [salidaE3]:suaviza([[-1321.4,3132.4],[-1308.6,3117.2],[-1304,3105],[-1300,3083],[-1294.6,3068.7]]),
 [entradaE]:suaviza([[-1299.4,3071.2],[-1310.4,3067.8],[-1317.4,3062.6],[-1320.4,3054],[-1331.6,3006.6],[-1332.5,2972],[-1330.9,2953.4]],{fijos:[]}),
 [entradaFin]:[[-1330.9,2953.4],[-1332.8,2950.2],[-1335.9,2947.4]]
}
// Rasantes de los ramales: [Z del eje, cota]. En el tronco, la del tronco.
const eje=(p,filas)=>{const f=perfil([...filas].sort((a,b)=>a[0]-b[0]));return {eje:trazado(p),z:f}}
const salidaO=eje(unir(ejes[salidaO1],ejes[salidaO2],ejes[salidaO3]),[[2978,25.41],[3010,25.58],[3026,25.5],[3042,25.05],[3058,24.45],[3077,23.45],[3095,22.65]])
export const ramales=[
 {...salidaO,nombre:'salida oeste'},
 {...eje(ejes[salidaCentro],[[3094.7,22.65],[3098.6,22.3],[3102.7,21.7],[3106,21.25],[3109.9,20.85]]),nombre:'salida oeste, a Heliòpolis'},
 {...eje(ejes[salidaOeste],[[3094.7,22.65],[3100,22.4],[3110,22.35],[3124.1,22.35]]),nombre:'salida oeste, a la Parreta'},
 {...eje(ejes[entraCentro],[[3109.9,20.85],[3118,21.4],[3131,22.45],[3144.4,23.4]]),nombre:'entrada oeste, desde Heliòpolis'},
 {...eje(ejes[entraOeste],[[3129.1,22.8],[3134,22.95],[3144.4,23.4],[3160,24.4],[3176,25.3],[3190,25.75],[3216.2,25.76]]),nombre:'entrada oeste'},
 {...eje(unir(ejes[salidaE1],ejes[salidaE2],ejes[salidaE3]),[[3068.7,20.1],[3083,20.6],[3105,21.75],[3117,22.55],[3132.4,23.7],[3154,24.95],[3168.6,25.5],[3184,25.8],[3207.1,25.78]]),nombre:'salida este'},
 {...eje(ejes[entradaE],[[2953.4,25.23],[2985,25.4],[3003,25.45],[3020,24.3],[3040,22.3],[3054,21.05],[3062.6,20.45],[3067.8,20.15],[3071.2,20.05]]),nombre:'entrada este'}
]
// Camino que sale del ramal oeste hacia la vía de servicio.
export const camino=trazado([[-1383,3144.4],[-1395,3141],[-1406.7,3143.1],[-1428,3155],[-1450.9,3168.6],[-1462.5,3180.2]])
export const cotaCamino=perfil([[0,23.4],[12.5,23.25],[24,23.9],[48,25.5],[75,27.9],[91,29]])
// Brazo derecho de la entrada este, a poniente de la isleta verde.
export const boca=trazado([[-1320.4,3057],[-1321.6,3068],[-1322.6,3079]])
// Acceso de zahorra que entra en la nacional por el ramal este.
export const servicio=trazado([[-1331.7,3002.8],[-1317.1,3003.8],[-1306.8,3009.5],[-1300.9,3022.6],[-1301.1,3046.7]])
// N-340 en su extremo norte, con la rasante suavizada.
export const ejeNorte=trazado([[-493.2,-2713.9],[-512,-2682.6],[-535.8,-2654.5],[-567.7,-2623.2],[-602.1,-2600.4],[-646.1,-2580.2],[-721.5,-2559.9],[-762.9,-2544.4],[-798.6,-2525.1],[-828.1,-2501.8],[-856.2,-2471.5],[-877.7,-2440.8],[-899.2,-2390.7]])
export const ejeNorte2=trazado([[-899.2,-2390.7],[-908.9,-2345.4],[-909.2,-2310.7],[-900.3,-2243.9],[-882.9,-2151.8],[-880,-2106.7]])
// Pasa por debajo de la autopista (Z −2190) con seis metros y medio de desnivel.
export const cotaNorte2=perfil([[84,57.6],[100,56],[115,54.3],[130,52.9],[150,51.7],[185,50.4],[222,50],[250,49.4],[276,48.8],[290,48.2]])
export const cotaNorte=perfil([[0,50],[66,51.8],[108,53],[150,55.4],[200,59],[250,62.4],[290,63.8],[330,63.4],[372,61.2],[420,58.6],[480,56],[545,55.9]])
export const ejeTronco=trazado(tronco),ejeParreta=trazado(parreta)
export const cotaParreta=(x)=>cotaP(-x)
