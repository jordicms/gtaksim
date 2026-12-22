import {abreBocas} from '../lote.js'
import {perfiles as enD8} from '../d8/secciones.js'
import {perfiles as enE2} from '../e2/secciones.js'

// La N-340 con su salida a Gimeno Tomás, el recinto de conciertos y el camino
// de la Pastora. Lecturas sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m).
// Ver docs/fidelidad/viario/e5.
export const nacional=469675235,nacionalSalida=844839753,nacionalTres=469675234,nacionalCierre=1201351794,nacionalSur=214434089,
 salida=878922983,enlace=1536899604,gimeno=586081262,aquarama=23945576,parque=558248506,entrada=1389111950,
 caserio=24057760,perimetro=26182692,recinto=844839754,norte=1389111977,levante=1389111969,medio=1225036937,medioNorte=1225036936,
 medioSur=1225037609,porton=1225037614,cruceSur=1389111978,cruceMedio=1389111979,cruceNorte=1389111980,lateral=1030950886,bordeSur=1224562102
// Pasillos del aparcamiento de Aquarama: los dibuja aquaticView.js, como en D8.
export const sustituidas=new Set([26209637,26209640,558248502,558248503,558248504,558248505,558288213])
export const enteras=new Set([26209637,26209640])

export const limites=[[-1620,-900,1260,1620]]
export const enE5=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const deD8=[nacional,aquarama,caserio,recinto,lateral,perimetro,bordeSur,parque]
export const deE2=[gimeno]
const rural=(w,tipo='b1-hormigon')=>[w,0,0,tipo]
export const internas=[perimetro,recinto,norte,levante,medio,medioNorte,medioSur,porton,cruceSur,cruceMedio,cruceNorte,lateral]
export const perfiles=new Map([
 ...internas.map(id=>[id,rural(4.4)]),
 ...deD8.map(id=>[id,enD8.get(id)||rural(4.4)]),[gimeno,enE2.get(gimeno)],
 // Dos carriles de 3,6 m con arcén de 2,2 m. De Z 1370 a 1545, un tercero a levante.
 [nacionalSalida,rural(12,'b1')],[nacionalTres,rural(12,'b1')],[nacionalCierre,rural(12,'b1')],[nacionalSur,rural(12,'b1')],
 [salida,rural(4.6,'b1')],[enlace,rural(4,'b1')],[entrada,rural(5,'b1')]
])
export const ensanches=[
 [aquarama,-1,1259,1345,.4],[bordeSur,-1,1258,1322,.9],[bordeSur,1,1258,1322,.9],
 [nacionalSalida,-1,1372,1378,1],[nacionalSalida,-1,1378.05,1385,2],[nacionalSalida,-1,1385.05,1452,2.8],
 [nacionalTres,-1,1450,1492,2.8],[nacionalCierre,-1,1490,1530,2.8],[nacionalCierre,-1,1530.05,1539,1.6],[nacionalCierre,-1,1539.05,1546,.6],
 [salida,1,1441,1376,.9]
]
export const guiadas=new Set(perfiles.keys())
// El recinto de conciertos está cerrado al tráfico de paso.
export const acceso=new Set([...internas,bordeSur,parque,entrada])
export const pasos=[]
export const aparcamiento=[]
export const aceras=[[aquarama,1,()=>0]]
const abre=abreBocas(perfiles,enE5)
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 const g=runs.get(gimeno)
 g.openings.push({k:0,lo:0,hi:g.chain(-1111)})
 // Al otro lado de X −900 sigue la misma calle en E2.
 g.openings=g.openings.filter(o=>o.k||o.hi<g.length-.01)
}
