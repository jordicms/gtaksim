import {abreBocas} from '../lote.js'
import {fondo,filas} from '../tablas.js'
import {perfiles as enE2} from '../e2/secciones.js'

// Gimeno Tomás de Severo Ochoa a Ferrandis, la glorieta de la Gran Avinguda,
// la Punta, Almenara, Sant Roc y el final de les Barraques. Lecturas sobre la
// ortofoto del PNOA (vuelo 2024-07, ±0,5 m). Ver docs/fidelidad/viario/e3.
export const senda=827671953,pista=878923039,ferro=24036748,severo=24036331,puntaOeste=24036749,punta=250576292,
 gimeno=340598774,gimenoHotel=23972381,entrada=702038488,salida=702038487,llegaEste=467797008,saleEste=702038486,gimenoMar=224867481,
 jaume=467797010,jaumeNorte=702847780,jaumeSur=702847781,norteBaja=690922368,norteSube=690922369,surSube=690922370,surBaja=690922371,
 callejon=24884088,losa=1546318946,losaSur=1546495954,santRoc=24884197,almenara=917849626
export const ramales=[norteBaja,norteSube,surSube,surBaja,entrada,salida,llegaEste,saleEste]

export const limites=[[-462,-424,1608.4,1620],[-735,-600,1607.4,1620],[-900,-180,1620,1800]]
export const enteras=new Set()
export const enE3=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const deE2=[jaumeNorte,callejon]
export const perfiles=new Map([
 [callejon,enE2.get(callejon)],[jaumeNorte,enE2.get(jaume)],
 // La Gran Avinguda ensancha a poniente al sur de la glorieta.
 [jaumeSur,[10.4,7.9,6.4,'b1']],
 // Ramales de la glorieta: un carril y, fuera, la banda verde pintada.
 [norteBaja,[3.8,0,6.2,'b1']],[norteSube,[4,0,6,'b1']],[surSube,[4.2,0,5.7,'b1']],[surBaja,[4,0,7.1,'b1']],
 [entrada,[4,0,5.7,'b1']],[salida,[4,0,6,'b1']],[llegaEste,[3.9,0,4.3,'b1']],[saleEste,[3.9,0,3.7,'b1']],
 [gimeno,[6.8,0,4.25,'b1']],[gimenoHotel,[8,5.4,5.6,'b1']],[gimenoMar,[7,6.6,4.8,'b1']],
 [ferro,[5.4,0,0,'b1']],[severo,[3.2,2.45,3.7,'b1']],[puntaOeste,[4.8,0,3.25,'b1']],[punta,[4.4,2.95,3.25,'b1']],
 // Losa de hormigón a ras entre fincas.
 [losa,[5.2,3.1,4.25,'b1-ras']],[losaSur,[5.2,3,4.25,'b1-ras']],[santRoc,[3.4,2.15,2.3,'b1-ras']],
 [almenara,[4.2,4.55,3.4,'b1']]
])
export const ensanches=[
 [ferro,-1,1801,1722,.9],[severo,1,1727,1607,1.7],[punta,1,-514,-748,.5],
 [callejon,1,1619.5,1646,.95],[jaumeSur,-1,1801,1729,.9],
 [norteBaja,1,1665,1687,3.3],[norteSube,1,1665,1688,1.5],[surBaja,1,1709,1731,3.9],
 [gimenoMar,-1,-242,-338.8,1.1],[gimenoMar,-1,-349,-378,1.1],[almenara,1,1801,1716,1.2]
]
export const guiadas=new Set(perfiles.keys())
// Sant Roc es un fondo de saco: solo entra quien va a una de sus casas.
export const acceso=new Set([santRoc,562037962,562037963,562037964,562037965,562037966,562037967,340598786,702038485,887292877,887292879,
 887292881,971135159,971135160,1207121863,1207121864,1206043513,1218595108,1218080111])
// El lazo 971135160 es el pasillo del garaje, dentro del supermercado. El
// edificio es cerrado y el carril no puede atravesarlo: se da la vuelta en el
// patio, delante de las dos puertas.
export const garaje=971135160
export const sustituidas=new Set([senda,pista,garaje])
const puerta=[-423.6,1786.2],salidaGaraje=[-423.9,1788.6]
export const ejes=new Map([
 [1207121863,[[-416.9,1758.3],[-422.7,1782.7],puerta]],
 [garaje,[puerta,salidaGaraje]],
 [1207121864,[salidaGaraje,[-422.7,1788.2],[-421.7,1784.9],[-414.3,1759.9],[-410.4,1758.8]]]
])
export const glorietas=[{c:[-461.4,1699.4],isla:4.6,gorjal:6.4,fuera:12.3,verde:true,losa:'#cbb592',relleno:'#6a9445'}]

export const pasos=[[jaumeNorte,1663.6],[jaumeSur,1731.8],[gimenoHotel,-549.5],[gimenoHotel,-483],
 [llegaEste,-436.6,5.29,1.95,saleEste]]
const fila=filas(perfiles)
export const aparcamiento=[
 fila(severo,1,1682,1676.3,3.3),fila(severo,1,1654,1648,3.3),fila(severo,1,1638,1624.5,3.2),
 fila(gimeno,1,-703,-675,3.15),fila(gimeno,1,-669,-635,3.15),fila(gimeno,1,-633,-612,3.15),
 fila(gimenoHotel,1,-582,-560.5,4),fila(gimenoHotel,1,-557,-552,4),fila(gimenoHotel,1,-545,-529,4),
 fila(jaumeNorte,-1,1663,1636,5.3),fila(jaumeNorte,-1,1626,1614.5,5.3),
 fila(jaumeNorte,1,1653,1630,5.3),fila(jaumeNorte,1,1617,1609,5.3),
 fila(jaumeSur,-1,1775,1740.5,6.1),fila(jaumeSur,-1,1791.5,1785.5,6.1),
 fila(jaumeSur,1,1799,1793.5,5.2),fila(jaumeSur,1,1791,1777.5,5.2),
 fila(callejon,1,1634,1621,2.8),
 // Seis plazas en batería sobre la losa.
 [losa,-1,1652,1668,5.2,'across'],
 // Frente a los adosados, dos grupos de plazas en batería.
 fila(punta,1,-529,-536,2.85),fila(punta,1,-666,-673,2.85),
 [punta,-1,-683.85,-700.5,5.5,'across'],[punta,-1,-711,-728.5,5.5,'across'],
 fila(almenara,1,1781,1774.5,3.25),fila(almenara,1,1766,1758.5,3.25),fila(almenara,1,1749.5,1742.5,3.25),fila(almenara,1,1729.5,1722.5,3.25),
 fila(gimenoMar,-1,-243.5,-251,4.55),fila(gimenoMar,-1,-257,-270.5,4.55),fila(gimenoMar,-1,-274,-304,4.55),
 fila(gimenoMar,-1,-313,-323.5,4.55),fila(gimenoMar,-1,-326.5,-338,4.55),fila(gimenoMar,-1,-360,-377,4.55),
 fila(ferro,1,1774,1762,1.65)
]
export const aceras=[
 [gimenoHotel,-1,fondo([-600,5.4],[-582,5.1],[-565,5.35],[-526,5.35],[-522,6.05],[-483,6.05])],
 [gimenoHotel,1,fondo([-600,5.25],[-592,5.25],[-582,5.35],[-554,6.2],[-552,6.05],[-546,6.1],[-528,6.1],[-516,5.95],[-483,5.8])],
 [jaumeNorte,-1,()=>7.55],[jaumeNorte,1,()=>7.1],
 [jaumeSur,-1,fondo([1731,7.9],[1787,7.95],[1816,7.7])],
 [jaumeSur,1,fondo([1731,6.8],[1779,6.3],[1787,6.35],[1804,6.35],[1816,6.4])],
 [norteSube,1,fondo([1666,6.4],[1672,6],[1678,4.7],[1682,6.2],[1690,6.2])],
 [punta,-1,2.95],[losa,-1,3.1],[losa,1,()=>4.25],[callejon,1,()=>3.35],
 [llegaEste,1,fondo([-450,4.4],[-445,3.95],[-436,4.45],[-407,3.8])],
 // El patio de la torre baja llega a la calle entre X −345 y −340.
 [gimenoMar,-1,fondo([-404,6.6],[-350,6.6],[-348,6.35],[-346,5.45],[-343,4.5],[-340,4.5],[-338,6.6],[-237,6.6])],
 [gimenoMar,1,fondo([-404,3.9],[-400,4.8],[-300,4.8],[-237,4.75])],
 [almenara,-1,fondo([1715,4.55],[1806,4.55])],[severo,1,fondo([1610,3.7],[1613,3.7],[1616,3.35],[1619,3.7],[1725,3.7])]
]
const abre=abreBocas(perfiles,enE3)
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 const abrir=(id,k,a,b)=>{const r=runs.get(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y);r.openings.push({k,lo,hi})}
 // Los ramales entran en el anillo sin bordillo ni acera por medio.
 const [cx,cz]=glorietas[0].c
 for(const id of ramales){
   const r=runs.get(id)
   for(const s0 of [0,r.length]){
     const [x,z]=r.at(s0)
     if(Math.hypot(x-cx,z-cz)>11)continue
     let s=s0
     while(Math.hypot(r.at(s)[0]-cx,r.at(s)[1]-cz)<13.4)s+=s0?-.25:.25
     r.openings.push(s0?{k:0,lo:s,hi:r.length}:{k:0,lo:0,hi:s})
   }
 }
 // La avenida y Gimeno Tomás cambian de identificador sin que haya cruce.
 const seguida=(id,n)=>{const r=runs.get(id),s=r.chain(n)<r.length/2?0:r.length;r.openings=r.openings.filter(o=>o.k||(s?o.hi<r.length-.01:o.lo>.01))}
 seguida(callejon,1644);seguida(losa,1645);seguida(losaSur,1684);seguida(losa,1682)
 seguida(gimenoHotel,-481);seguida(jaumeNorte,1665.5);seguida(jaumeNorte,1609);seguida(jaumeSur,1730.5)
 // Vado del aparcamiento del hotel y de las cocheras de la Punta.
 abrir(punta,-1,-700.6,-710.8)
}
