import {abreBocas} from '../lote.js'
import {perfiles as enD2} from '../d2/secciones.js'
import {perfiles as enD7} from '../d7/secciones.js'

// Seixa a la Pastora, el recinto de conciertos, la N-340 y Aquarama. Lecturas
// sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m). Ver
// docs/fidelidad/viario/d8.
export const nacional=469675235,aquarama=23945576,tossalet=24260215,
 seixa=24260216,puente=23972586,poniente=671904213,caserio=24057760,sur=26182692,
 borde=46581980,bordeSur=1224562102,ramalBorde=1224562104,
 entrada=1030951889,lateral=1030950886,recinto=844839754,cruce=1224562121,cruceNorte=1389111976,
 parque=558248506,parqueOeste=558248508
// Pasillos del aparcamiento de Aquarama. aquaticView.js ya pone el pavimento, las
// plazas y los coches. El tráfico conserva su recorrido.
export const sustituidas=new Set([26209634,26209635,26209636,26209637,26209638,26209640,558248507])
export const enteras=new Set([26209637,26209640])

export const limites=[[-1620,-720,1080,1260]]
export const enD8=(x,z)=>x>=-1620&&x<-720&&z>=1080&&z<1260

export const deD2=[nacional,aquarama]
const rural=(w,tipo='b1-hormigon')=>[w,0,0,tipo]
export const perfiles=new Map([
 [nacional,enD2.get(nacional)],[aquarama,enD2.get(aquarama)],[tossalet,enD7.get(tossalet)],
 // Asfalto viejo y claro de Seixa y del recinto.
 [seixa,rural(4.8)],[puente,rural(6)],[poniente,rural(4.8)],[caserio,rural(4.4)],[sur,rural(4.4)],
 [entrada,rural(4.8)],[lateral,rural(4.4)],[recinto,rural(4.4)],[cruce,rural(4.4)],[cruceNorte,rural(4.4)],
 // Pistas de tierra junto a la Nacional.
 [borde,rural(4.8)],[bordeSur,rural(4.8)],[ramalBorde,rural(4.4)],
 [parque,rural(5.2,'b1')],[parqueOeste,rural(5.2,'b1')]
])
export const ensanches=[
 [aquarama,-1,1083,1261,.4],
 // Explanada entre el seto del parque y el del camping.
 [parque,-1,-1046,-962,2.2],[parque,1,-1062,-962,1.3],
 [borde,-1,1083,1147,.9],[borde,1,1083,1147,.9],[bordeSur,-1,1151,1261,.9],[bordeSur,1,1151,1261,.9]
]
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([parque,parqueOeste,borde,bordeSur,ramalBorde,entrada,lateral,recinto,cruce,cruceNorte,sur])
// La acera del frente de Aquarama ya acaba en D2.
export const aceras=[[aquarama,1,()=>0]]
export const bocas=abreBocas(perfiles,enD8)
