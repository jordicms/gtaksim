import {abreBocas} from '../lote.js'
import {medidas,abreOblicuas} from '../g1/medidas.js'
import {linderos} from './linderos.js'
import {centrados} from './ejes.js'
import {coches} from './coches.js'

// Montornés y Les Palmes, la franja central: X −2880 a −2700 (Z 2340 a 3600) y
// X −3600 a −2880 (Z 2340 a 2880). Lecturas sobre la ortofoto del PNOA (±0,3 m) y
// linderos del Catastro. Ver docs/fidelidad/viario/h5. Las cotas van en metros desde
// el comienzo de cada vía dentro del ámbito.
export const parretaO=23997106,palmes=23997153,tajo=24270898,guadianaN=24271382,senia=24271383,seniaS=1553629386,jabalon=24271392,jabalonS=586081136,
 mimosas=24272132,melodia=24272133,melodiaS=586081133,duero=24272160,mino=24272162,minoO=586081134,pinar3=24272163,corta=1544070982,
 pobla=24272871,parretaC=1221435223,parretaD=1221435224,bosc=24272947,boscN=24273153,boscE=586081140,albers=24272948,geranis=24272998,
 garroferes=24272999,adelfas=24273000,eucaliptus=24273001,pins=24273016,pinsS=24881285,carrasca=24273017,margallons=24273034,margallonsC=24881284,
 margallonsN=219103135,margarides=24273035,esparregueraO=24273068,esparreguera=24273294,esparregueraC=219103134,coscoll=24273157,
 sureres=586081139,sureresC=802197728,sureresN=802197729,cami=24273293,entrada=219103145

export const limites=[[-2880,-2700,2340,3600],[-3600,-2880,2340,2880]]
export const dentro=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
export const enH5=dentro
// Entran enteras las que acaban a pocos metros del límite.
export const enteras=new Set([seniaS,jabalonS,melodiaS])
// Accesos a una sola finca: hormigón o tierra, sin aceras.
export const privadas=[cami,entrada,margallonsN,corta,pinar3]

const via=(w,izq,der,...tope)=>[w,izq,der,'b1',tope]
// Entre tapias a 6,4 m: 4,9 de calzada y 75 cm de acera a cada lado.
const calle=via(4.2,.75,.75,2.9,2.9),ancha=via(5.4,1.15,1.15,3.9,3.9)
export const calles=new Map([
 // Avenidas: acera ancha hacia el mar y estrecha, o ninguna, hacia el monte.
 // En X −2700 llegan con la sección de H1.
 [parretaO,via(4,[[0,1.2],[20,1.9],[150,1.9],[165,1.5]],[[0,0],[2,0],[9,.8],[107,.8],[110,.7],[180,.6]],[[0,2],[20,2.7],[150,2.7],[165,3]],[[0,3.3],[3,3.3],[10,3]])],
 [palmes,via(5.2,[[0,1.9],[25,1.5]],[[0,.5],[20,.4]],[[0,2.6],[25,2.7]],[[0,3.3],[2,3.3],[20,3.6]])],
 [tajo,via(3.8,.5,.7,2.7,2.7)],[pobla,via(6.4,1,.6,3.2,[[0,3.62],[15,3.7],[25,4]])],
 [guadianaN,via(4.6,.75,1.1,3,3)],[senia,via(4.4,.7,.7,2.9,2.9)],[seniaS,via(5,.9,.9,3.1,3.1)],[jabalon,calle],[jabalonS,via(4.6,.5,.9,2.6,3)],
 [mimosas,ancha],[melodia,ancha],[melodiaS,ancha],[duero,calle],[mino,via(3.6,.8,.8,[[0,2.9],[130,2.9],[148.5,1.8]],[[0,2.9],[130,2.9],[148.5,2.2]])],[minoO,via(4.2,.6,.6,2.6,2.6)],
 [parretaC,via(4,.5,.5,2.3,2)],[parretaD,calle],
 [bosc,calle],[boscN,via(5,.6,.6,2.7,2.7)],[boscE,via(5,.6,.6,2.7,2.7)],[albers,via(4.6,.75,.75,3,3)],[geranis,via(4.6,.5,.75,2.6,2.9)],
 [garroferes,calle],[adelfas,calle],[eucaliptus,calle],[pins,calle],[pinsS,via(3.6,.6,.6,2.4,2.4)],[carrasca,via(4.8,[[0,0],[118,0],[124,.6]],[[0,.5],[196,.5],[202,.75],[334,.75],[338,0],[450,0],[456,.7],[466,.6]],[[0,2.7],[452,2.7],[466,2.4]],[[0,2.9],[452,2.9],[466,2.6]])],
 [margallons,calle],[margallonsC,via(3.6,.6,.6,2.4,2.4)],[margarides,via(3.8,.6,.6,2.5,2.5)],
 [esparregueraO,calle],[esparreguera,via(4.8,.7,.7,[[0,2.9],[150,2.9],[166,2.5]],[[0,2.9],[150,2.9],[166,2.4]])],[esparregueraC,calle],[coscoll,via(4.8,.7,.7,2.5,2.4)],[sureres,calle],[sureresC,via(3.8,.7,.7,2.8,2.8)],[sureresN,via(4,.7,.7,2.8,2.8)],
 [cami,[2.9,0,0,'b1-hormigon',[1.45,1.45]]],[entrada,[3.2,0,0,'b1-hormigon',[1.6,1.6]]],[margallonsN,[3.4,0,0,'b1-hormigon',[1.7,1.7]]],
 [corta,[3.2,0,0,'b1-hormigon',[1.6,1.6]]],[pinar3,[3.2,0,0,'b1-hormigon',[1.6,1.6]]]
])
// Calles con el monte a un lado: ancho desde la tapia de enfrente.
export const abiertas=new Map([[carrasca,6.6],[geranis,6.4],[jabalonS,6.9],[esparregueraO,7],[sureres,7],[albers,7.2],[minoO,6]])
export const centradas=new Set([...calles.keys()].filter(id=>![...privadas,parretaO,palmes].includes(id))),arranque=9,media=3.9
export const publicas=new Set()
// Fondos de saco que no llegan a una glorieta: el eje acaba antes de la tapia, para que
// el coche dé la vuelta sin tocarla. [vía, metros que se recortan, por el principio].
const recortes=[[pinsS,1.8,true],[duero,8.6,true]]
const recorta=([id,resto,alPrincipio])=>{
 const p=centrados.get(id);if(!p)return [id,undefined]
 const q=alPrincipio?p.toReversed():[...p]
 while(q.length>2&&Math.hypot(q.at(-1)[0]-q.at(-2)[0],q.at(-1)[1]-q.at(-2)[1])<=resto)resto-=Math.hypot(q.at(-1)[0]-q.at(-2)[0],q.at(-1)[1]-q.at(-2)[1]),q.pop()
 const [a,b]=[q.at(-2),q.at(-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 q[q.length-1]=a.map((v,k)=>+(b[k]-(b[k]-v)*resto/l).toFixed(2))
 return [id,alPrincipio?q.reverse():q]
}
export const ejes=new Map(recortes.map(recorta).filter(e=>e[1]))
export const traza=id=>ejes.has(id)?undefined:centrados.get(id)
// Glorietas del final de siete calles: centro, radio y vía, medidos en el Catastro.
export const redondas=[[mino,-2789.2,3340.9,5.2],[duero,-2850.4,3316,5],[parretaD,-2752.2,3066.2,4.4],[margallons,-3056.4,2508.8,4.4],
 [margarides,-3202.6,2542,4.2],[margallonsC,-3132.2,2609.8,4.6]]

// En X −2880 las Mimosas y la Melodia tienen la misma sección que en el lote H2.
const fijos=[[parretaO,196,999,3,4.5,3,3.6],[mimosas,0,3,2.7,3.5,3.28,4.55],[melodia,0,3,2.7,3.55,3.45,4.85]]
const m=medidas(calles,linderos,fijos),{fila}=m
export const {perfiles,aceras,ensanches,bordillo,paso,fondo:trasdos}=m
export const guiadas=new Set([...perfiles.keys()].filter(id=>!privadas.includes(id)))
export const acceso=new Set(privadas)
export const sustituidas=new Set()
// Una fila por coche visto en la ortofoto; los que van seguidos comparten fila.
export const aparcamiento=coches.map(([id,k,s,n])=>fila(id,k,s-2.2*n,s+2.2*n))
export const pasos=[]
const abre=abreBocas(perfiles,dentro)
export function bocas(runs,map,borde,fuera){
 abre(runs,map,borde,fuera)
 abreOblicuas(runs,perfiles,borde,trasdos)
 // En la glorieta del final no hay bordillo: el asfalto llega a las tapias.
 for(const [id,x,z,r]of redondas){
   const t=runs.get(id)
   if(!t)continue
   const {s}=t.project(x,z)
   t.openings.push({k:0,lo:Math.max(0,s-r),hi:Math.min(t.length,s+r)})
 }
}
