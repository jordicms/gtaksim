import {abreBocas} from '../lote.js'
import {medidas} from '../g1/medidas.js'

// Termalisme, X −1260 a −720 y Z −1980 a −1620. Caminos de asfalto viejo entre
// huertos, sin acera. Lecturas sobre la ortofoto del PNOA (±0,3 m). Ver
// docs/fidelidad/viario/g2. Las cotas van en metros desde el comienzo de cada vía.
export const senda=97410873,cruce=135012897,este=871703520,bajoTren=871703519,vuelta=443035436,norte=32815604,
 pinar=586081065,autopista=25014057,privado=422235255,vilaroig=1108967650,vilaroigSur=443035435

// Sin la franja de la N-340, que es de su lote.
export const limites=[[-1260,-1090,-1980,-1620],[-1090,-1030,-1980,-1645],[-1030,-920,-1980,-1905],[-890,-720,-1890,-1620],[-820,-720,-1980,-1890]]
export const dentro=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
export const enG2=dentro
// Bajo los pinos el eje del mapa roza la casa de la finca 640. El camino pasa
// un metro largo más al suroeste.
const codo=[-839.1,-1809.5]
export const ejes=new Map([
 [este,[[-914.8,-1869.8],[-907.3,-1864.1],[-858.1,-1825.5],[-850,-1818.9],codo]],
 [bajoTren,[codo,[-831.6,-1803.4],[-823.6,-1797.2],[-817.6,-1793.3],[-814.1,-1791.6]]]
])
export const metros=true

export const calles=new Map([
 [senda,[4,0,0,'b1']],[cruce,[3.8,0,0,'b1']],[este,[3.6,0,0,'b1']],[bajoTren,[3.6,0,0,'b1']],
 [vuelta,[3.8,0,0,'b1']],[norte,[3.6,0,0,'b1']],[pinar,[3.2,0,0,'b1']],[autopista,[3.4,0,0,'b1']],
 [privado,[3.2,0,0,'b1']],[vilaroig,[4,0,0,'b1']],[vilaroigSur,[3.8,0,0,'b1']]
])
// Entran enteros los que nadie más perfila: no cambian de ancho en la raya. Los
// primeros metros de Vila-roig los llevan C6 y C7.
export const enteras=new Set([...calles.keys()].filter(id=>id!==vilaroigSur))
const m=medidas(calles,new Map()),raya=3.5
export const {perfiles,aceras,paso}=m
// Al sur de la raya Vila-roig sigue con los 7 m del mapa: se abre en los seis
// primeros metros para que el borde no dé un salto.
export const ensanches=[-1,1].flatMap(k=>[0,1,2,3,4,5].map(i=>[vilaroigSur,k,i,i+1,+((raya-calles.get(vilaroigSur)[0]/2)*(1-i/6)).toFixed(2)]))
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([privado])
export const sustituidas=new Set()
export const glorietas=[],islas=[],aparcamiento=[],pasos=[],bocas=abreBocas(perfiles,dentro)

// Firme que no es de ninguna vía: el camino de las dos casas del pinar, que en el
// mapa es una senda, y los ensanches de los cruces.
export const firme=[[2.9,[[-943.6,-1893],[-950,-1901.6],[-957,-1905.6],[-962.5,-1905.4],[-981,-1897],[-992,-1892.5],[-1000,-1889],[-1010,-1883.9],[-1020.2,-1878.4],[-1029.3,-1874.1],[-1038.4,-1870],[-1042.9,-1868]]]]
export const explanadas=[[[-917.5,-1871.5],[-905.4,-1871.5],[-903.6,-1863.4],[-908.6,-1862.4]],
 [[-944,-1892.5],[-936.6,-1887.4],[-938.3,-1880.6],[-943.4,-1880.2]]]
// Vado de hormigón claro donde el barranco cruza la Senda.
export const vado=[senda,-1697.5,-1680.5]
