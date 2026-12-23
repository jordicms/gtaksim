import {abreBocas} from '../lote.js'
import {perfiles as enD2} from '../d2/secciones.js'
import {perfiles as enD4} from '../d4/secciones.js'

// De Quatre Vents al mar por Cervantes, Ametlers, Albacete y Vila-real.
// Lecturas sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m) y vistas de
// calle de noviembre de 2024. El trasdós cede ante las vallas que ya dibuja el
// juego. Ver docs/fidelidad/viario/d5.
export const vila=24018653,cervantesMar=586081028,cervantesPlaza=224867483,cervantes=563917380,
 ametlers=24035425,ametlersJaume=586081280,santes=24035428,albaceteNorte=24035426,
 albacete=586081277,albaceteSur=586081278,vents=24844159,servicio=224867482,
 ferro=24035564,salida=1050525545,jaume=32791124,romeretsFin=586081291,pasqual=24018654,
 senda=827671955

export const limites=[[-900,180,720,900]]
export const enD5=(x,z)=>x>=-900&&x<180&&z>=720&&z<900

export const deD4=[ferro,jaume,romeretsFin]
export const deD2=[ferro,salida,jaume,vents,albaceteSur,pasqual]
export const perfiles=new Map([
 // El carril de Ferrocarril sigue a D2, donde nace la acera de levante.
 [ferro,enD2.get(ferro)??[4.1,0,4.02,'b1']],[salida,enD2.get(salida)],[jaume,enD2.get(jaume)],
 [albaceteSur,enD2.get(albaceteSur)],[pasqual,enD2.get(pasqual)],
 [romeretsFin,enD4.get(romeretsFin)],
 // En D2 la calle va a ras. Aquí hay bordillo y banda de aparcamiento.
 [vents,[...enD2.get(vents).slice(0,3),'b1']],[servicio,[4.4,0,0,'b1']],
 // Cervantes: tapia a tapia al oeste, plaza en medio y un sentido hacia el mar.
 [cervantes,[5.2,0,0,'b1']],[cervantesPlaza,[5.1,8,0,'b1']],[cervantesMar,[4,2.6,0,'b1']],
 // Ametlers: sin aceras hasta Albacete y arbolada hasta la avenida.
 [ametlers,[2.2,0,0,'b1']],[ametlersJaume,[3.4,3.6,3.8,'b1']],
 [santes,[2,0,3.8,'b1']],[albaceteNorte,[4.4,0,4.2,'b1']],[albacete,[3.5,4.25,2.6,'b1']],
 [vila,[4.7,2.9,3.6,'b1']]
])
// Los ensanches no mueven el eje. [vía, lado, desde, hasta, metros].
export const ensanches=[
 [vila,1,-139,-216,.35],
 // Cervantes hacia el mar: el borde sigue la tapia norte.
 [cervantesMar,1,-150,-205,.9],[cervantesMar,1,-205.05,-270,.42],[cervantesMar,1,-270.05,-318,.24],
 [cervantesMar,1,-318.05,-345,.12],[cervantesMar,1,-345.05,-406,.2],[cervantesMar,1,-406.05,-416,.9],
 [cervantesPlaza,1,-421,-428,.75],[cervantesPlaza,1,-428.05,-438,.05],[cervantesPlaza,1,-438.05,-500,.6],
 [cervantes,1,-502,-524,1.6],
 [santes,-1,756,808,1.2],[albaceteNorte,-1,759,808,.6],
 // El borde de levante sigue recto hasta la fila de coches de D2 (PNOA 2024-07).
 [albacete,-1,811,897,1.75],[albaceteSur,-1,896,900,1.75],[albacete,1,811,896,.85],
 [romeretsFin,1,721.5,757,.4],
 // El medio metro que D4 da al bordillo de poniente llega a Cervantes.
 [jaume,-1,720,751,.4]
]
// Ametlers y Quatre Vents doblan la esquina: se miden a lo largo del eje.
const ensanchesS=[
 [ametlers,1,1,50,.85],[ametlers,1,54.5,275,.9],[ametlers,-1,54.5,113,1.4],[ametlers,-1,113.05,237,1],
 [ametlers,-1,237.05,274,.6],
 [vents,-1,1,88,.4],[vents,1,1,155,1.05],[vents,-1,113,155,.6]
]
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([servicio])
export const sustituidas=new Set([senda])

export const pasos=[[jaume,763.6]]
const cordon=(id,k,a,b,w=2.1,tipo='parallel',inset=0)=>[id,k,a,b,w,tipo,inset]
const fila=(id,k,a,b,borde,w=1.9)=>[id,k,a,b,w,'unpainted',+(borde-perfiles.get(id)[0]/2-w).toFixed(2)]
export const aparcamiento=[
 // Gran Avinguda. La dársena del autobús ocupa el frente de la plaza.
 cordon(jaume,-1,736.5,721.6),cordon(jaume,-1,828.5,815),cordon(jaume,-1,875.5,837.5),cordon(jaume,-1,898.2,888),
 cordon(jaume,-1,799,768,2.1,'bus'),
 cordon(jaume,1,744,721.6),cordon(jaume,1,788,768.5),cordon(jaume,1,800,791),cordon(jaume,1,842,814.5),
 cordon(jaume,1,861,844.5),cordon(jaume,1,897,882.5,2.1,'bus'),
 // Cervantes: batería a 90° frente a la plaza.
 [cervantesPlaza,-1,-434.6,-452.4,4.65,'across',-.45],[cervantesPlaza,-1,-459.4,-492.4,4.65,'across',-.45],
 fila(cervantesMar,1,-164,-206,2.85),fila(cervantesMar,1,-232,-238.2,2.4),fila(cervantesMar,1,-254.5,-260.7,2.4),
 fila(cervantesMar,1,-270.5,-291,2.23),fila(cervantesMar,1,-301,-307.2,2.2),fila(cervantesMar,1,-346.3,-352.5,2.12),
 fila(cervantesMar,1,-359,-368,2.15),fila(cervantesMar,1,-376,-396,2.15),
 fila(vila,1,-177,-196,3.05),fila(vila,1,-221.5,-271,3.2),fila(vila,1,-286,-311,2.4),fila(vila,1,-332,-342,2.7),
 fila(ametlersJaume,-1,-433,-450.8,3.6),
 fila(albaceteNorte,-1,777,783.5,2.8),fila(albacete,-1,817,828,3.6),
 fila(romeretsFin,-1,724.6,730.6,3.1),fila(romeretsFin,-1,745.5,752.5,3.1),
 // Quatre Vents: raya blanca y banda a la izquierda.
 fila(vents,-1,-714.5,-648.5,3.95),fila(vents,1,-644,-631,3.95)
]
const tabla=(p,n)=>{
 if(n<=p[0][0])return p[0][1]
 for(let i=1;i<p.length;i++)if(n<=p[i][0]){
   const [a,u]=p[i-1],[b,v]=p[i]
   return u+(v-u)*(n-a)/(b-a)
 }
 return p.at(-1)[1]
}
// Trasdós por la coordenada larga de la vía, o por la distancia recorrida.
const fondo=(...p)=>(r,s)=>tabla(p,r.at(s)[r.axis])
const tramo=(...p)=>(r,s)=>tabla(p,s)
const solo=(a,b,f)=>(r,s)=>{const n=r.at(s)[r.axis];return n<a||n>b?0:f(r,s)}
export const aceras=[
 [ferro,1,()=>0],
 [jaume,-1,fondo([720,7.55],[738,7.55],[750,7.35],[757,8.2],[760,9],[812,9],[816,7.7],[821,7.45],[838,7.45],[868,7.7],[888,7.3],[900,6.95])],
 [jaume,1,fondo([720,7.35],[742,7.5],[758,7.75],[786,7.7],[791,6.95],[794,7.6],[800,7.6],[803,6.95],[811,7.4],[814,7.03],[844,6.95],[850,7.25],[866,7.4],[880,7.1],[900,7.02])],
 [romeretsFin,-1,fondo([720,3.4],[722.2,3.4],[724.4,4.2],[753,4.7],[759,4.7])],
 [romeretsFin,1,solo(729,760,fondo([729,2.55],[753,3.1]))],
 [albacete,-1,fondo([811,4.1],[818,4.1],[840,4.8],[890,5.05])],[albacete,1,()=>0],
 [albaceteSur,-1,()=>5.05],[albaceteSur,1,()=>0],
 [albaceteNorte,1,fondo([758,4.15],[763,4.18],[784,4.45],[808,4.3])],
 [santes,1,fondo([756,3.6],[765,3.6],[770,2.95],[804,3.05])],
 [ametlersJaume,-1,fondo([-495,2.95],[-458,3.15],[-453,4.9],[-430,4.9])],
 [ametlersJaume,1,fondo([-495,3.8],[-438,3.8],[-431,4.3])],
 [cervantesMar,-1,fondo([-417,3.5],[-408,2.95],[-360,2.95],[-350,3.4],[-345,5.3],[-286,5.3],[-283,3.2],[-231,3.1],[-175,2.45],[-157,2.16],[-153,2.7])],
 [vila,-1,fondo([-414,4],[-407,3.55],[-365,3.5],[-287,3.35],[-284,2.76],[-273,2.4],[-222,2.46],[-220,2.66],[-217,3.3],[-160,2.95],[-148,2.87],[-145,3.6])],
 [vila,1,(r,s)=>{const x=r.at(s)[0];return x>-144?3.3:x>-150?3.6:x<-406.5?4.4:x>-284&&x<-219.5?5.6:0}],
 [vents,-1,tramo([0,6],[19,6.15],[49,5.8],[68,6.3],[80,6.3],[88,5.4],[91.9,5],[92,0],[111.5,0],[111.6,2.95],[136,2.8],[146,2.15],[153,2.3])],
 [vents,1,tramo([0,3.6],[12,3.55],[30,3.9],[86,4.3],[90,4.6],[101,4.6],[106,4],[119,3.2],[126,3.35],[140,3.2],[146,2.95],[153,3.3])]
]

const abre=abreBocas(perfiles,enD5)
export function bocas(runs,map,borde,trasdos){
 for(const [id,k,lo,hi,extra] of ensanchesS)(runs.get(id).wides??=[]).push({k,lo,hi,extra})
 abre(runs,map,borde,trasdos)
 // Sant Pasqual llega en oblicuo: su acera acaba un metro antes.
 for(const o of runs.get(pasqual).openings)if(o.lo>5)o.lo-=1
 // Albacete cambia de identificador sin que haya cruce.
 const [n,q]=[runs.get(albacete),runs.get(albaceteSur)]
 q.openings=q.openings.filter(o=>o.k||o.lo>.01)
 n.openings=n.openings.filter(o=>o.k||o.hi<n.length-.01)
}
