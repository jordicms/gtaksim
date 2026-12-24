import {abreBocas} from '../lote.js'
import {medidas,abreOblicuas} from '../g1/medidas.js'
import {linderos} from './linderos.js'

// La Parreta y Les Palmes, lado este: X −2700 a −1620 y Z 2340 a 3600. Lecturas
// sobre la ortofoto del PNOA (vuelo 2024-07, ±0,5 m) y linderos del Catastro. Ver
// docs/fidelidad/viario/h1. Las cotas van en metros desde el comienzo de cada vía
// dentro del ámbito. La Carrerassa hasta la autopista es del lote n340.
export const parreta=586081138,cruce=690922398,parretaO=23997106,palmes=23997153,palmesEntra=23997152,palmesSale=586081241,
 puente=32790520,rampa=586081108,carrerassa=23926841,autopista=24278432,autopistaN=116614659,
 huertos=317109199,sierra=232225057,sigalero=671904193,granja=25924429,lazo=219103142,
 barranquet=24272306,llimeres=24272284,tarongers=24272285,mirador=24272366,acacies=24272328,pobla=24272871,poblaE=586081141,poblaP=451565773,
 hayas=24272296,olivos=24881631,olivosO=24881632,xops=262436388,cerves=24272884,cervesE=24272885,cervesN=449571710,
 piteres=24881463,matissa=24881464,salzes=24881537,tomillar=24272329,romeral=24272342,arbocers=405903919,
 mino=24272162,coscoll=24273157,carrasca=24273017,esparreguera=24273294,parretaB=1221435222,parretaC=1221435223,
 bancales=1140718471,pinar1=1539451149,pinar2=1537138851,pinar3=24272163,finca1=329275905,finca2=329275906

export const limites=[[-2700,-1620,2340,3600]]
export const dentro=(x,z)=>x>=-2700&&x<-1620&&z>=2340&&z<3600
export const enH1=dentro
export const enteras=new Set()
export const metros=true
// En el quiebro cerrado del Romeral, dos puntos junto a la esquina: así la calzada
// solo se estrecha allí y no en toda la recta.
export const traza=(id,p)=>{
 if(id!==romeral)return
 const [a,b,c]=p,junto=(u,v,m)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1]);return u.map((q,i)=>+(q+(v[i]-q)*m/l).toFixed(2))}
 return [a,junto(b,a,3),b,junto(b,c,3),c]
}

// Izquierda: bordillo y acera; derecha: bordillo y acera. Un número o una tabla
// [[metros, valor], …]. Con acera 0 el asfalto acaba en la tierra.
const menor=t=>typeof t==='number'?t:Math.min(...t.map(q=>q[1]))
const via=(id,izq,ai,der,ad,tipo='b1')=>[id,[+(2*Math.min(menor(izq),menor(der))).toFixed(2),ai,ad,tipo,[izq,der]]]
// Hacia una calle que nadie ha medido, el ancho del mapa en los últimos metros.
const sale=(v,l,mapa,m=8)=>[[0,v],[l-m,v],[l,mapa]],llega=(v,mapa,m=8)=>[[0,mapa],[m,v]]
export const calles=new Map([
 // Avenidas de entrada.
 via(parreta,2.5,1,3.4,0),via(cruce,2.6,1,3.6,0),via(parretaO,[[0,2.5],[6,2],[113,2],[121.3,3.3]],1.3,3.3,0),
 via(palmes,sale(2.6,394.4,3.3),[[0,1.3],[230,1.3],[240,1.9]],3.3,[[0,1.3],[56,1.3],[62,.5]]),
 via(palmesEntra,2.6,0,4,1.5),via(palmesSale,2.6,0,[[0,3.3],[6,4.4],[18,4]],0),
 via(rampa,3.3,0,3.4,0),via(carrerassa,[[0,3.3],[2,4],[8,4],[16,2.6]],0,3.6,.5),via(puente,3.3,0,3.3,0),
 // La autopista: dos carriles, arcén de 1 m a la izquierda y de 2,5 a la derecha.
 via(autopista,[[0,3.3],[14,3.6],[1254,3.6],[1268.7,3.3]],0,[[0,3.3],[20,6.4],[1248,6.4],[1268.7,3.3]],0),
 via(autopistaN,[[0,3.3],[20,4.2],[1248,4.2],[1268.6,3.3]],0,[[0,3.3],[20,5.4],[1248,5.4],[1268.6,3.3]],0),
 // Caminos de los dos lados de la autopista y del llano.
 via(huertos,[[0,3.4],[26,3.4],[34,2],[470,2],[482,3.4],[575,4.2],[690,4.2],[702,2.2],[1008,2.2],[1017,3.5]],0,[[0,2.4],[560,2.4],[575,3],[690,3],[702,1.9],[1008,1.9],[1017,3.5]],0),
 via(sierra,[[0,3.5],[9,1.8],[380,1.8],[400,2.4]],0,[[0,3.5],[9,2.5]],0),via(sigalero,sale(2.1,949.5,2.2),0,2.1,0),
 via(granja,3,0,3.4,0,'b1-hormigon'),via(lazo,2,0,2.2,0),
 // Les Palmes.
 via(llimeres,2.6,.3,[[0,4],[90,4],[104,2.7]],.85),via(tarongers,2.2,.8,2.9,.8),via(hayas,1.8,.5,3,.7),
 via(olivos,2.5,.9,2.5,.3),via(olivosO,2.3,.5,3,.6),via(arbocers,2.5,.5,2,.4),via(tomillar,2.6,.8,3,.8),
 via(barranquet,[[0,3.2],[238,3.2],[250,4]],[[0,2.3],[226,2.3],[246,.5]],3.4,[[0,2.4],[240,2.4],[262,1.5]]),via(romeral,2.6,0,2.6,.5),
 via(xops,2.4,.9,2.3,.9),via(salzes,1.8,.8,3,.8),via(mirador,2.7,.5,2.8,.5),via(acacies,2.6,[[0,1.6],[105,1.6],[109,.3]],2.1,.6),
 // La Pobla y Cerves.
 via(pobla,llega(3.2,2.2),1,llega(4,2.2),.6),via(poblaE,2.5,0,3,.6),via(poblaP,3,0,3,0),
 via(cerves,2.6,.7,2.4,[[0,.12],[33,.12],[36,.7],[153,.7],[156,.5],[165,.5],[168,.7],[373,.7],[376,.5],[383,.5],[386,.7]]),via(cervesE,2.5,.5,2.5,.5),via(cervesN,2.4,0,2.4,0),
 via(piteres,2,.4,[[0,4.4],[78,4.4],[90,2.5]],.5),via(matissa,2,.3,2,.4),
 via(coscoll,2,.4,2,.4),via(carrasca,2.4,.6,2.6,.6),via(esparreguera,2.2,.4,2.2,.4),
 // Al oeste de la avenida y en el pinar.
 via(mino,sale(1.8,87.2,2.2),.8,sale(2.6,87.2,2.2),.8),via(parretaB,2.4,.5,2,.5),via(parretaC,2.3,.5,2,.5),
 via(bancales,1.6,0,1.6,0,'b1-hormigon'),via(pinar1,1.6,0,1.8,0,'b1-hormigon'),via(pinar2,1.7,0,1.7,0,'b1-hormigon'),
 via(pinar3,1.6,0,1.6,0,'b1-hormigon'),via(finca1,1.5,0,1.5,0,'b1-hormigon'),via(finca2,1.5,0,1.5,0,'b1-hormigon')
])
export const tierra=[bancales,pinar1,pinar2,pinar3,finca1,finca2]
export const caminos=[...tierra,granja,huertos,sierra,sigalero,lazo]

// Los lados sin finca cerca llevan un lindero lejano: manda la lectura.
const lejos=[[0,14],[1300,14]]
const linde=new Map([...calles.keys()].map(id=>[id,[0,1].map(k=>linderos.get(id)?.[k]?.length?linderos.get(id)[k]:lejos)]))
const m=medidas(calles,linde),{fila}=m
export const {perfiles,aceras,ensanches,bordillo,paso,fondo:trasdos}=m
export const guiadas=new Set([...perfiles.keys()].filter(id=>![autopista,autopistaN,puente].includes(id)))
export const acceso=new Set([lazo,bancales,pinar1,pinar2,pinar3,finca1,finca2])
export const sustituidas=new Set()
export const estrechas=[tarongers,hayas,matissa,arbocers,mino,coscoll,parretaB,parretaC,granja,sigalero,cervesN,esparreguera,...tierra]

// Isleta con palmitos de la plaça del Romeral y triángulo pintado de Les Palmes.
export const islas=[{p:[[-2413.4,2750.8],[-2411.8,2750.8],[-2404.6,2761.8],[-2404.8,2764.2],[-2407,2764.8],[-2419.6,2761],[-2421,2759]],
 relleno:'#a08463',capa:'gravel',plantas:[['palmera',-2413.2,2754.6,3.4],['mata',-2409.4,2758.4,1],['mata',-2416,2757.4,.7],['mata',-2411,2761.6,.8]]}]
export const isletas=[{p:[[-2402.8,3211.2],[-2405.2,3216.4],[-2395,3219]],alto:0,relleno:'#8fa894'}]
// Asfalto fuera de las cintas: los dos triángulos, la entrada de los caminos en la
// Carrerassa y la plaza donde se juntan La Pobla, Carrasca y Coscoll.
export const explanadas=[
 [[-2403,3199],[-2381,3223],[-2394,3222],[-2411,3217.4]],[[-2412.5,2747],[-2400,2768],[-2416,2766],[-2424,2759]],
 [[-2240,3262.8],[-2272,3260.4],[-2272,3267],[-2240,3269]],[[-2272,3260],[-2290,3256.6],[-2290,3260],[-2272,3267]],
 [[-2511,2571],[-2483,2561],[-2478,2577],[-2500,2587]]
]

export const pasos=[[parreta,172.5],[palmes,46],[palmes,241],[pobla,134.8]]
export const resaltos=[[parreta,107,.2,3],[parreta,131,.2,3]]
// Batería que empieza a `d` metros del eje, con plazas de 5 m.
const bateria=(id,k,a,b,d)=>[id,k,a,b,5,'across',+(d-calles.get(id)[0]/2).toFixed(2)]
const coche=(id,k,s,n=1)=>fila(id,k,s-2.95*n,s+2.95*n)
export const aparcamiento=[
 ...[[43.5,1],[103,1],[342,-1]].map(([s,k])=>coche(barranquet,k,s)),...[[209,1],[226,1]].map(([s,k])=>coche(llimeres,k,s)),
 ...[[97,-1],[139,-1],[157,-1],[256,1],[273,1]].map(([s,k])=>coche(tarongers,k,s)),coche(mirador,1,132),
 ...[12,68,76,95,104,111,120].map(s=>coche(pobla,1,s)),coche(olivos,-1,112),coche(olivosO,1,38),coche(cerves,1,135),coche(cerves,-1,389,2),
 coche(piteres,-1,20),coche(piteres,1,60),coche(salzes,1,26),coche(tomillar,1,43,1.8),coche(arbocers,-1,41),
 // Baterías: la explanada de Cerves y el final de la avenida.
 bateria(cerves,1,12,31,4),bateria(pobla,1,224,241,4)
]
const abre=abreBocas(perfiles,dentro)
export function bocas(runs,map,borde,fuera){
 abre(runs,map,borde,fuera)
 abreOblicuas(runs,perfiles,borde,trasdos)
 const libre=(id,k,lo=0,hi=1e4)=>{const r=runs.get(id);if(r)r.openings.push({k,lo,hi:Math.min(hi,r.length)})}
 libre(palmesSale,0);libre(romeral,-1);libre(romeral,1,26,38);libre(barranquet,-1,212,250);libre(poblaP,0)
 // La plaza del final de La Pobla no tiene bordillo.
 libre(pobla,0,157,220)
}
