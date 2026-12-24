import {abreBocas} from '../lote.js'
import {medidas,abreOblicuas} from '../g1/medidas.js'
import {linderos} from './linderos.js'
import {centrados} from './ejes.js'
import {coches} from './coches.js'

// Montornés y Les Palmes, lado oeste: X −3600 a −2880 y Z 2880 a 3600. Lecturas sobre
// la ortofoto del PNOA (±0,3 m) y linderos del Catastro. Ver docs/fidelidad/viario/h2.
// Varias calles dan la vuelta y repiten la X y la Z: las cotas van en metros desde
// el comienzo de cada vía dentro del ámbito.
export const guadiana=1379079315,ferraduraN=219103140,ferradura=24271366,andromeda=24271364,piGros=24271407,
 segura=24881179,xuquer=23997282,turia=23997281,molta=24271443,moltaN=355264386,lactia=24271444,garbi=24271445,menut=24271451,sil=24271446,
 perdius=24271365,gavines=586081135,guatla=24270899,sirioA=24272098,sirioB=219103136,sirioC=219103137,mola=24272095,cassim=24272096,
 teuladins=219103138,mimosas=24272132,melodia=24272133,timonet=24272135,timonetSur=355264389,amunt=355264390,quinta=24272134,
 pista=24272173,interior=219103144,entrada=1535466150,forestal=1539462624

// Ample, Terrerola, Riu Ebre, Riu Tajo y la Parreta tienen rasante y sección propias
// (desert.js y pass.js). La Costa de les Perdius, delante del club, es de montornes.js:
// este lote la toma donde acaba su patio, en X −3196.
export const limites=[[-3600,-2880,2880,3190],[-3600,-3269.75,3190,3240],[-3196,-2880,3190,3240],[-3600,-2880,3240,3600]]
export const dentro=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
export const enH2=dentro
// Entran enteras las que acaban a pocos metros del límite.
export const enteras=new Set([guadiana,ferraduraN,piGros,quinta])
export const privadas=[pista,interior,entrada,forestal]

// La esquina de la casa de la 1946 asoma a la acera de Andròmeda en el metro 50.
const estrecha=l=>new Map(l).set(andromeda,l.get(andromeda).map((t,k)=>k?t:t.map(([s,d])=>[s,s>48&&s<53?Math.min(d,3.85):d])))
const acera=1.15,calle=[5.4,acera,acera,'b1',[3.9,3.9]]
// Al salir del ámbito la calle toma poco a poco la sección del mapa: 2,2 m a cada
// lado del eje y 1,55 m de acera.
const funde=(l,m=16,t=3.7)=>[[4.4,[[l-m,acera],[l,1.55]],[[l-m,acera],[l,1.55]],'b1',[[[l-m,t],[l,2.2]],[[l-m,t],[l,2.2]]]]][0]
export const calles=new Map([
 [guadiana,[5.8,1.2,1.2,'b1',[3.4,3.4]]],[ferraduraN,[3.6,0,.9,'b1',[2.4,2.4]]],[ferradura,calle],[andromeda,calle],[piGros,calle],
 [segura,[5,1,1,'b1',[3.2,3.2]]],[xuquer,calle],[turia,calle],[molta,calle],[moltaN,calle],[lactia,calle],[garbi,calle],[menut,calle],
 [sil,[5.6,1.2,1.2,'b1',[3.6,3.6]]],[guatla,calle],[gavines,calle],
 // Delante del club la calzada mide 4,4 m y la acera 1,72.
 [perdius,[4.4,[[0,1.75],[14,1.1]],[[0,0],[2,0],[12,1.1]],'b1',[[[0,2.2],[14,3.3]],[[0,2.4],[14,3.3]]]]],
 [sirioA,calle],[sirioB,calle],[sirioC,calle],[mola,calle],[cassim,[5,1,1,'b1',[3.2,3.2]]],
 [teuladins,calle],[mimosas,funde(244.4)],[melodia,funde(173.8)],[timonet,calle],[timonetSur,[4.6,.6,1,'b1',[2.8,2.8]]],[amunt,calle],
 [quinta,[5,1,0,'b1',[3.2,2.9]]],
 // Accesos particulares: la pista de deporte, la calle interior de la 1823, la
 // entrada de la 1804 y el camino forestal del final de Ample, de tierra.
 [pista,[3,0,0,'b1-hormigon']],[interior,[5,0,0,'b1',[3,3]]],[entrada,[4.4,0,0,'b1-hormigon',[2.4,2.4]]],[forestal,[3.4,0,0,'b1-hormigon',[1.7,1.7]]]
])
export const centradas=new Set([...calles.keys()].filter(id=>!privadas.includes(id)&&id!==perdius)),arranque=9,media=5
export const traza=id=>centrados.get(id)
export const ejes=new Map()
export const publicas=new Set()

// En el límite con el lote vecino la acera es la del mapa, sin mirar la tapia.
const fijos=[[mimosas,241.5,999,2.2,3.75,2.2,3.75],[melodia,171,999,2.2,3.75,2.2,3.75]]
const m=medidas(calles,estrecha(linderos),fijos),{fila}=m
export const {perfiles,aceras,ensanches,bordillo,paso,fondo:trasdos}=m
export const guiadas=new Set([...perfiles.keys()].filter(id=>!privadas.includes(id)))
export const acceso=new Set()
export const sustituidas=new Set()
// Una fila por coche visto en la ortofoto; los que van seguidos comparten fila.
export const aparcamiento=coches.map(([id,k,s,n])=>fila(id,k,s-2.2*n,s+2.2*n))
export const pasos=[]
const abre=abreBocas(perfiles,dentro)
export function bocas(runs,map,borde,fuera){
 abre(runs,map,borde,fuera)
 abreOblicuas(runs,perfiles,borde,trasdos)
}
