// Cierres de las casas sueltas: qué muro lleva cada finca, por dónde pasa y dónde abre.
// F: visto en la foto del Catastro. E: estimado por la ortofoto y las casas vecinas.
// `linea`: vértices leídos en la ortofoto o en el linde; `puertas`: [x, z, tipo], con
// C de coche, c estrecha, G ancha y p de persona. La medida sale de scripts/parcelas-h-este/sueltas-lindes.mjs.
// Las fincas que no están en la lista son campo abierto o pinar, sin muro en la ortofoto.
import {tipos} from '../../parcelasF/norte/vallas.js'
const cal='#f8f6f0',negro='#34383a',gris='#8d9193',verde='#a9c492',tapa='#e9e6dd',bloque='#b9b8b2',careada='#f7f3ea'
const {tapia,barras}=tipos
const con=(t,h=1.813)=>({...t,seto:[h,.613,verde]})
const malla=(c=bloque,h=.387,r='#4f6b57')=>({muro:[h,.213,c],reja:[1.313,'alambre',r,1.713],hoja:[r,'alambre',1.713]})
const ruina={muro:[1.513,.413,'#efcdb4','mamposteria'],hoja:[negro,'lisa',1.5]}
export const vallas=new Map([
 // ── Entre la Parreta y la nacional
 [31,{source:'E',st:malla(bloque,.387),linea:[[-2086,3283],[-2101.5,3313.5],[-2075,3328.2],[-2056.2,3297.6],[-2061.5,3283]],puertas:[[-2061,3305.5,'C']]}],
 [32,{source:'E',st:con(tapia(cal,1.213,[negro,'barras',1.713])),linea:[[-1716.4,3164.4],[-1742.2,3157.5],[-1748.8,3184.8],[-1724,3191]],puertas:[[-1729,3189.7,'C']]}],
 [33,{source:'E',st:tapia(cal,1.313,[negro,'barras',1.713]),linea:[[-1723.5,3189.6],[-1716.4,3164.4],[-1691.4,3171.1],[-1696.9,3196.4],[-1723.5,3189.6]],puertas:[[-1717,3191.3,'C'],[-1711.5,3192.7,'p']]}],
 [34,{source:'E',st:malla(cal,.613,gris),linea:[[-1703.1,3227.2],[-1729.3,3219.2],[-1724.7,3193],[-1697.9,3200.9]],puertas:[[-1711,3197,'C']]}],
 [860,{source:'E',st:tapia(cal,1.413,[cal,'barras',1.713]),linea:[[-1953.6,3068.4],[-1954,3065.9],[-1952.7,3033.6],[-2005.6,3031.1],[-2001.6,3066.7]],puertas:[[-1953,3044.5,'C'],[-1953.4,3053,'p']]}],
 [861,{source:'E',st:tapia(cal,1.513,[negro,'lamas',1.813]),linea:[[-1942.3,3069.4],[-1941.9,3065.6],[-1948.8,3064.2],[-1947.6,3032.4],[-1892.7,3033.6],[-1898.8,3071.3]],puertas:[[-1942.1,3067.5,'c']]}],
 [862,{source:'E',st:tapia(cal,1.413,[cal,'barras',1.713]),linea:[[-1903.1,3071.1],[-1910.9,3116.2],[-1950.3,3114.6],[-1949.3,3079.8]],puertas:[[-1949.5,3086,'C'],[-1950,3104.5,'p']]}],
 [1034,{source:'E',st:tapia('#e6dcc6',1.813,[negro,'lamas',2.013]),linea:[[-1665.1,3533.2],[-1652.7,3462.3],[-1759.4,3437],[-1772,3522]],puertas:[[-1770.4,3510,'G']]}],
 [1035,{source:'E',st:con(tapia('#e6dcc6',1.313,[negro,'lamas',2.013]),2.013),linea:[[-1709.3,3531.3],[-1718.7,3600.2],[-1722.6,3629.8],[-1783.7,3617.8],[-1774.6,3530.4]],puertas:[[-1778.9,3572,'G']]}],
 // ── La Ralla. En el 135, los pilares amarillos con su bola roja y la puerta de chapa.
 [135,{source:'F',st:{muro:[.913,.213,'#e3b852'],reja:[1.013,'alambre',gris,1.913],jamba:[.513,1.913,'#e3b852','#a63b32'],hoja:[gris,'lisa',1.713]},linea:[[-2397.1,4382],[-2374.6,4343.1]],puertas:[[-2394.2,4377,'C']]}],
 [136,{source:'F',st:{muro:[.913,.313,careada,'mamposteria'],reja:[.913,'alambre',gris,1.813],hoja:[gris,'alambre',1.713]},linea:[[-2426.7,4423.4],[-2397.1,4382]],puertas:[[-2400.3,4386.5,'C']]}],
 [887,{source:'F',st:barras(careada,negro),linea:[[-2079,4506.7],[-2070.9,4489.5],[-2065.7,4476.5],[-2084.5,4462.9],[-2113.4,4447.7]],puertas:[[-2072.6,4493.2,'C']]}],
 // ── El colegio de la Ralla: zócalo ajedrezado, pilares blancos y verja verde.
 [905,{source:'F',st:{muro:[.713,.213,'#dfe4e2'],reja:[1.013,'barras','#2f7a4d',1.713],pilar:[.413,1.813,cal,tapa,undefined,6],hoja:['#2f7a4d','barras',1.813]},linea:[[-1836.6,4356],[-1735.8,4425],[-1717.6,4446.5],[-1726,4468],[-1726.5,4473.6],[-1821.8,4408.3],[-1848.3,4388.8]],puertas:[[-1721.5,4456.6,'G']]}],
 // ── La Torre
 [1007,{source:'F',st:tapia('#efe4c6',1.813,[negro,'lamas',1.913]),linea:[[-1322.9,4957.7],[-1349.8,4940.9],[-1369,4967.3],[-1369.4,4975.7],[-1345,4987.4]],puertas:[[-1351.5,4984.3,'C']]}],
 [1009,{source:'E',st:con(malla(bloque,.387)),linea:[[-1262,4907],[-1303.8,4880.6],[-1307.4,4882.7],[-1319.7,4899.6]],puertas:[[-1313.5,4891,'C']]}],
 // ── La sierra
 [42,{source:'E',st:con(malla('#d9cbab',.413)),linea:[[-3727.9,-582.5],[-3734.2,-504.1]],puertas:[]}],
 [586,{source:'F',st:malla(bloque,.387),linea:[[-1709.9,-246.3],[-1659,-327.9]],puertas:[[-1671.8,-307.3,'G']]}],
 // ── Masías en ruina: quedan los muros, sin cubierta y con un hueco para entrar.
 [299,{source:'F',st:ruina,lineas:[[[-2774.6,558.3],[-2784.1,553.9],[-2776.3,537.9],[-2766.5,543.8],[-2774.6,558.3]],[[-2730.2,513.3],[-2742.4,509.4],[-2739.3,496.5],[-2726.5,500.5],[-2730.2,513.3]]],puertas:[[-2779.3,556.1,'C',true],[-2736.3,511.3,'C',true]]}],
 [11,{source:'E',st:ruina,lineas:[[[-3743.6,3642.5],[-3728.3,3663.3],[-3738.6,3670.6],[-3752.7,3650.2],[-3743.6,3642.5]]],puertas:[[-3745.6,3660.4,'C',true]]}]
])
export const fincas=[...vallas.keys()]
