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
 pista=24272173,interior=219103144,entrada=1535466150,forestal=1539462624,
 ample=24270808,terrerola=24270829,ebre=24270833,tajo=24270898,parreta=23997106

// Ample, Terrerola, Riu Ebre, Riu Tajo y la Parreta tienen rasante propia (desert.js):
// aquí llevan su ancho medido, sobre el eje del mapa, que es el de esa rasante. La Costa de les Perdius, delante del club, es de montornes.js:
// este lote la toma donde acaba su patio, en X −3196.
export const limites=[[-3600,-2880,2880,3190],[-3600,-3269.75,3190,3240],[-3196,-2880,3190,3240],[-3600,-2880,3240,3600]]
export const dentro=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
export const enH2=dentro
// Entran enteras las que acaban a pocos metros del límite.
export const enteras=new Set([guadiana,ferraduraN,piGros,quinta,ample])
export const avenidas=[ample,terrerola,ebre,tajo,parreta]
export const privadas=[pista,interior,entrada,forestal]

// La esquina de la casa de la 1946 asoma a la acera de Andròmeda en el metro 50
// y la tapia de la 1970, a la de Ferradura en el 110.
const recorta=(l,id,a,b,tope)=>l.set(id,l.get(id).map((t,k)=>k?t:t.map(([s,d])=>[s,s>a&&s<b?Math.min(d,tope):d])))
const estrecha=l=>recorta(recorta(new Map(l),andromeda,48,53,3.85),ferradura,109,111,4)
const acera=1.15,calle=[5.4,acera,acera,'b1',[3.9,3.9]]
export const calles=new Map([
 [guadiana,[5.8,1.2,1.2,'b1',[3.4,3.4]]],[ferraduraN,[3.6,0,.9,'b1',[2.4,2.4]]],[ferradura,calle],[andromeda,calle],[piGros,calle],
 [segura,[5,1,1,'b1',[3.2,3.2]]],[xuquer,calle],[turia,calle],[molta,calle],[moltaN,calle],[lactia,calle],[garbi,calle],[menut,calle],
 [sil,[5.6,1.2,1.2,'b1',[3.6,3.6]]],[guatla,calle],[gavines,calle],
 // Delante del club la calzada mide 4,4 m y la acera 1,72.
 [perdius,[4.4,[[0,1.75],[14,1.1]],[[0,0],[2,0],[12,1.1]],'b1',[[[0,2.2],[14,3.3]],[[0,2.4],[14,3.3]]]]],
 [sirioA,calle],[sirioB,calle],[sirioC,calle],[mola,calle],[cassim,[5,1,1,'b1',[3.2,3.2]]],
 [teuladins,calle],[mimosas,calle],[melodia,calle],[timonet,[5.4,acera,[[0,acera],[326,acera],[330,0]],'b1',[3.9,[[0,3.9],[326,3.9],[330,3.4]]]]],[timonetSur,[4.6,.6,1,'b1',[2.8,2.8]]],[amunt,calle],
 [quinta,[5,1,0,'b1',[3.2,2.9]]],
 [ample,[6.6,[[88,1.6],[91,1.9],[98,1.9],[101,1.6]],1.6,'b1',[3.9,3.9]]],[terrerola,[5.4,1.7,1.3,'b1',[3.2,3.7]]],[ebre,[5.4,1.2,.9,'b1',[3.6,4.2]]],
 [tajo,[3.8,.5,.7,'b1',[2.7,2.7]]],[parreta,[4,1.5,.6,'b1',[3,3]]],
 // Accesos particulares: la pista de deporte, la calle interior de la 1823, la
 // entrada de la 1804 y el camino forestal del final de Ample, de tierra.
 [pista,[3,0,0,'b1-hormigon']],[interior,[5,0,0,'b1',[3,3]]],[entrada,[4.4,0,0,'b1-hormigon',[2.4,2.4]]],[forestal,[3.4,0,0,'b1-hormigon',[1.7,1.7]]]
])
export const centradas=new Set([...calles.keys()].filter(id=>!privadas.includes(id)&&id!==perdius&&!avenidas.includes(id))),arranque=9,media=5
// Las que acaban en fondo de saco van en `ejes`, con el final ya recortado.
export const traza=id=>ejes.has(id)?undefined:centrados.get(id)
// Cinco fondos de saco: el eje acaba antes de la tapia del final, para que el coche
// dé la vuelta sin tocarla. El asfalto sigue hasta ella (suelo.js).
export const RESTO=1.8
const fin=(id,alPrincipio)=>{
 const p=centrados.get(id),q=alPrincipio?p.toReversed():p,[a,b]=[q.at(-2),q.at(-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 const r=[...q.slice(0,-1),a.map((v,k)=>+(b[k]-(b[k]-v)*RESTO/l).toFixed(2))]
 return [id,alPrincipio?r.reverse():r]
}
export const finales=[xuquer,menut,segura,amunt,moltaN]
export const ejes=new Map([fin(xuquer,true),fin(menut,true),fin(segura,true),fin(amunt,true),fin(moltaN)])
export const publicas=new Set()

// En X −2880 las Mimosas, la Melodia y Riu Tajo tienen la misma sección que en el lote H5.
const fijos=[[tajo,0,3,2,2.5,2.65,3.35],[mimosas,241.5,999,2.7,3.5,3.28,4.55],[melodia,171,999,2.7,3.55,3.45,4.85]]
const m=medidas(calles,estrecha(linderos),fijos,new Map([[parreta,2.7]])),{fila}=m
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
