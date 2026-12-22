import {abreBocas} from '../lote.js'
import {perfiles as enD2} from '../d2/secciones.js'
import {perfiles as enD3,ensanches as anchosD3} from '../d3/secciones.js'

// De Ferrocarril al mar por Joanot Martorell, Argentina y Castell de Miravet.
// Lecturas sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m) y vistas de
// calle de noviembre de 2024. El trasdós cede ante las vallas que ya dibuja el
// juego. Ver docs/fidelidad/viario/d4.
export const joanot=24035422,joanotEste=428252174,villa=406759119,
 argentina=586081026,miravet=586081027,alcala=24035423,
 romerets=52099244,curva=586081292,romeretsSur=586081104,romeretsFin=586081291,
 martos=24884038,anna=406759120,nou=24035208,
 bateria=971135155,enlace=971135157,ramal=827671957,ferro=24035564,
 jaume=32791124,jaumeNorte=845714684,jaumeCruce=1017312892,jaumeNudo=1017312893,
 senda=827671955,bici=827671956

export const limites=[[-900,180,540,720]]
export const enD4=(x,z)=>x>=-900&&x<180&&z>=540&&z<720

// Vías que llegan de D3 y siguen hacia D2. Conservan sus medidas al cruzar.
export const deD3=[romerets,martos,anna,nou,bateria,jaumeNorte]
export const deD2=[ferro,jaume]
export const perfiles=new Map([
 ...deD3.map(id=>[id,enD3.get(id)]),
 // El carril de Ferrocarril mide lo mismo que en D2. A la derecha hay talud.
 [ferro,[enD2.get(ferro)[0],0,0,'b1']],[jaume,enD2.get(jaume)],
 [enlace,[3.8,0,0,'b1']],[ramal,[4,0,0,'b1']],
 [jaumeCruce,[6.6,7.6,8.1,'b1']],[jaumeNudo,[6.6,7.6,8.1,'b1']],
 // Joanot: un sentido. Al oeste aparca a la izquierda y al este a la derecha.
 [joanot,[5.4,4.5,3.6,'b1']],[joanotEste,[3.8,3.6,4.8,'b1']],
 // Vuelta a la villa: asfalto de tapia a tapia.
 [villa,[2.6,0,0,'b1']],
 // Argentina y Miravet: sin aceras.
 [argentina,[5,0,0,'b1']],[miravet,[2.8,0,0,'b1']],
 // Alcalà del Júcar es de tierra y gravilla.
 [alcala,[4.4,0,0,'b1-hormigon']],
 // Romerets baja con acera solo a levante.
 [curva,[4,2.9,3.2,'b1']],[romeretsSur,[3,3.7,0,'b1']],[romeretsFin,[3.8,4.5,3.1,'b1']]
])
// Los ensanches no mueven el eje. [vía, lado, desde, hasta, metros].
export const ensanches=[
 [nou,1,540,606,anchosD3.find(([id])=>id===nou)[4]],
 [bateria,-1,540,612,anchosD3.find(([id])=>id===bateria)[4]],
 [joanot,-1,-558,-653,.45],
 // El arcén de Argentina llega hasta la tapia de los apartamentos.
 [argentina,-1,-190,-412,.6],
 // Miravet: la calzada ocupa el pasillo entre tapias. En medio, las dos
 // puertas dejan fuera la mitad norte y solo queda un paso estrecho.
 [miravet,-1,-158.6,-268,1.5],[miravet,1,-158.6,-268,.5],
 [miravet,-1,-308,-416,1.5],[miravet,1,-308,-416,.45],
 [romeretsSur,-1,662,694.7,1],[jaume,-1,720,618,.4],
 [villa,1,-461.4,-459.6,.9],[villa,-1,-459,-425,.6],[villa,1,-459,-425,.7],
 // Dársena de la parada: el cordón retranqueado que D3 trae desde el cruce.
 [jaumeNorte,1,540,583,1.5]
]
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([martos,anna,villa,alcala,miravet])
export const sustituidas=new Set([senda,bici])

export const pasos=[[joanotEste,-435.4],[ferro,650.5]]
const cordon=(id,k,a,b,w=2,tipo='parallel',inset=0)=>[id,k,a,b,w,tipo,inset]
const fila=(id,k,a,b,w=1.85,inset=0)=>cordon(id,k,a,b,w,'unpainted',inset)
export const aparcamiento=[
 [bateria,1,540,592,4.9,'angle',-.9],
 // Joanot al oeste: raya discontinua a 1,1 m del eje y coches a la izquierda.
 fila(joanot,-1,-566,-631,2.1,-1.6),
 fila(joanotEste,1,-440,-451,1.9),fila(joanotEste,1,-468,-545,1.9),
 // Argentina: solo se aparca junto a la pista y los edificios del norte.
 fila(argentina,1,-228,-235,1.9,-1.85),fila(argentina,1,-254,-271,1.9,-1.85),
 fila(argentina,1,-288,-321,1.9,-1.85),fila(argentina,1,-329,-336,1.9,-1.85),
 fila(argentina,1,-364,-378,1.9,-1.85),
 fila(romerets,-1,541.5,547),fila(romerets,-1,620,628.5),fila(romerets,-1,638,652),
 // Gran Avinguda.
 cordon(jaumeNorte,1,562,545),
 cordon(jaume,-1,711,706,2.1),cordon(jaume,-1,704,681,2.1),cordon(jaume,-1,677,654,2.1),
 cordon(jaume,1,719,703,2.1),cordon(jaume,1,687,674,2.1),cordon(jaume,1,648,626,2.1)
]
// Trasdós por la coordenada larga de la vía.
const fondo=(...p)=>(r,s)=>{
 const n=r.at(s)[r.axis]
 if(n<=p[0][0])return p[0][1]
 for(let i=1;i<p.length;i++)if(n<=p[i][0]){
   const [a,u]=p[i-1],[b,v]=p[i]
   return u+(v-u)*(n-a)/(b-a)
 }
 return p.at(-1)[1]
}
export const aceras=[
 // La acera de la batería sigue el muro que ya venía de D3.
 [bateria,1,fondo([540,6.45],[583,6.9],[592,7])],
 [joanot,-1,fondo([-743,3.4],[-740,3.4],[-702,4.4],[-599,4.4],[-566,3.95],[-556,4])],
 [joanot,1,fondo([-742,3.5],[-736,3.1],[-716,3.05],[-705,3.5],[-679,3.4],[-674,2.95],[-644,3.35],[-634,3.3],[-628,2.7],[-620,2.72],[-596,3.3],[-557,3.5])],
 [joanotEste,-1,fondo([-555,3.3],[-496,3.55],[-487,3.55],[-458,3.25],[-427,3.25])],
 [joanotEste,1,fondo([-555,4.5],[-549,4.48],[-505,4.6],[-496,4.8],[-446,4.8],[-440,4.62],[-427,4.62])],
 [romerets,-1,fondo([540,4.1],[546,4.35],[563,4.65],[592,4.85],[604,4.95],[620,5.1],[628.5,5.1],[629.5,3.5],[636.5,3.5],[637.5,5.1],[655,5])],
 [romerets,1,fondo([540,3.5],[572,3.35],[592,2.86],[600,3.4],[613,3.4],[655,2.9])],
 [curva,-1,()=>2.6],[curva,1,()=>3.02],
 [romeretsFin,-1,fondo([695,4.2],[714.5,4.35],[715.5,3.4],[720,3.4])],
 // La valla de cañas deja el lado oeste sin acera hasta la primera casa.
 [romeretsFin,1,()=>0],
 [nou,-1,fondo([540,2.8],[560,3.3],[608,3.35])],[nou,1,fondo([540,4.5],[548,4.35],[566,4.5],[600,4.2],[608,4.4])],
 [anna,1,fondo([540,3.3],[613,3.3])],
 [jaumeNorte,-1,fondo([540,7],[554,6.7],[583,6.9])],
 [jaumeNorte,1,fondo([540,7.5],[553,7.45],[558,6.1],[565,6.5],[580,7.4])],
 [jaumeCruce,1,fondo([586,7.75],[593,8.05],[612,8.05])],
 [jaume,-1,fondo([614,7.3],[622,5.95],[632,6.35],[650,7.15],[664,7.45],[718,7.55])],
 [jaume,1,()=>7.35]
]

const abre=abreBocas(perfiles,enD4)
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 const abrir=(id,k,a,b)=>{
   const r=runs.get(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   r.openings.push({k,lo,hi})
 }
 // La batería empalma con el enlace en una explanada asfaltada.
 abrir(bateria,0,592,619.6)
}
