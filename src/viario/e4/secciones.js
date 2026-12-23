import {abreBocas} from '../lote.js'
import {fondo,filas} from '../tablas.js'
import {perfiles as enE3} from '../e3/secciones.js'

// La Punta, Columbretes, Almenara y las calles de villas hasta Z 1980, límite
// sur de las casillas del encargo. Lecturas sobre la ortofoto del PNOA (vuelo
// 2024-07, ±0,5 m). Ver docs/fidelidad/viario/e4.
export const senda=827671953,pista=878923039,sagunt=24884221,ferro=24036748,jaumeNorte=702847781,jaume=467797009,
 punta=250576292,puntaMar=150238439,columbretes=24036629,columbretesMedio=1553629401,columbretesMar=24036630,columbretesFondo=250576289,
 roig=24036948,vicent=24037083,xivert=24037059,almenara=586081260,almenaraSur=586081258,almenaraFin=24038482,almenaraNorte=917849626,
 alfondeguilla=24884254,algimia=24884253,torreblanca=24884255,gimenoMar=224867481,gimenoSur=224867480,gimenoNorte=23945545

export const limites=[[-900,-180,1800,1980]]
export const enteras=new Set()
export const enE4=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)

export const deE3=[ferro,jaumeNorte,punta,almenaraNorte,gimenoMar]
export const perfiles=new Map([
 ...deE3.map(id=>[id,enE3.get(id)]),
 [jaume,[10.8,7,7,'b1']],
 [puntaMar,[3.9,2.75,2.45,'b1']],[columbretes,[4.8,3.5,4,'b1']],[columbretesMedio,[3.4,2.5,2.1,'b1']],
 [columbretesMar,[3.6,2.8,5.4,'b1']],[vicent,[4.8,3.3,4.2,'b1']],[xivert,[4.8,3.5,3.8,'b1']],
 [almenara,[4.2,2.7,3.35,'b1']],[almenaraSur,[5.4,3.5,6,'b1']],[almenaraFin,[4.6,3,3.1,'b1']],
 [torreblanca,[3.4,4.5,2,'b1']],
 // Ramales de entrada a Gimeno Tomás, a los dos lados de la isleta.
 [gimenoSur,[4.4,4.8,0,'b1']],[gimenoNorte,[3.6,0,3.4,'b1']],
 // Fondos de saco entre tapias, sin bordillo.
 [roig,[4,2.65,2.65,'b1-ras']],[columbretesFondo,[4,2.7,2.6,'b1-ras']],
 [alfondeguilla,[3,2.1,1.6,'b1-ras']],[algimia,[2.7,1.5,1.6,'b1-ras']]
])
export const ensanches=[
 [ferro,-1,1981,1799,.9],[jaumeNorte,-1,1808,1799,.9],[punta,1,-514,-748,.5],[gimenoMar,-1,-242,-378,1.1],
 [almenaraNorte,1,1811,1716,1.2],[columbretes,1,-823,-552,.6],[columbretesMar,1,-440,-483,2.9],
 [vicent,1,1981,1855,.7],[xivert,1,1981,1885,.6],[almenara,1,1911,1809,.95],[almenaraSur,1,1967,1915.3,2.6],
 [torreblanca,-1,1981,1932,1.1],[puntaMar,1,-369,-341,2.4],[gimenoSur,-1,1862.5,1838,.9]
]
export const guiadas=new Set(perfiles.keys())
// Fondos de saco: solo entra quien va a una de sus casas.
export const acceso=new Set([roig,columbretesFondo,alfondeguilla,algimia,torreblanca])
export const sustituidas=new Set([senda,pista,sagunt])

export const pasos=[[jaume,1829.6],[jaume,1926.4],[gimenoMar,-240],[torreblanca,1938.6],[puntaMar,-215.5]]
const fila=filas(perfiles)
export const aparcamiento=[
 fila(ferro,1,1977,1965,1.65),fila(ferro,1,1963.5,1957.5,1.65),fila(ferro,1,1953,1942,1.65),fila(ferro,1,1933,1927,1.65),
 fila(ferro,1,1912.5,1906.5,1.65),fila(ferro,1,1894.5,1888.5,1.65),
 fila(jaume,-1,1967,1960.5,5.4),fila(jaume,-1,1953,1947.5,5.4),fila(jaume,-1,1909,1903.5,5.4),fila(jaume,1,1878.5,1872.5,5.4),
 fila(columbretes,1,-809,-798.5,3),fila(columbretes,1,-792,-782.5,3),fila(columbretes,1,-773,-759,3),fila(columbretes,1,-751,-738,3),
 fila(columbretes,1,-724,-718.5,3),fila(columbretes,1,-715,-709,3),fila(columbretes,1,-704,-698,3),fila(columbretes,1,-685.5,-679.5,3),
 fila(columbretes,1,-628.5,-622.5,3),fila(columbretes,1,-596.5,-590.5,3),fila(columbretes,1,-583.5,-577.5,3),fila(columbretes,1,-569,-563,3),
 fila(columbretesMar,1,-456,-462.5,4.7),fila(columbretesMar,1,-464,-470,4.7),
 fila(vicent,1,1973.5,1968,3.1),fila(vicent,1,1966,1957,3.1),fila(vicent,1,1952,1941,3.1),fila(vicent,1,1940,1934,3.1),
 fila(vicent,1,1929,1923,3.1),fila(vicent,1,1919,1913.5,3.1),fila(vicent,1,1904,1898.5,3.1),fila(vicent,1,1896.5,1891,3.1),
 fila(xivert,1,1979.5,1974,3),fila(xivert,1,1966.5,1961,3),fila(xivert,1,1950,1944.5,3),fila(xivert,1,1938,1932.5,3),fila(xivert,1,1925,1919.4,3),fila(xivert,1,1919.2,1913.4,3,1.9,'libre'),
 fila(almenara,1,1904,1898.5,3.05),fila(almenara,1,1872,1866.5,3.05),fila(almenara,1,1845,1832,3.05),
 fila(almenara,1,1831,1825.5,3.05),fila(almenara,1,1824.5,1819,3.05),
 fila(almenaraSur,1,1953,1944.5,5.3),fila(almenaraSur,1,1940,1925,5.3),fila(almenaraSur,1,1921.5,1916,5.3),
 fila(puntaMar,1,-363,-343,4.35),
 fila(gimenoMar,-1,-246,-251.5,4.55),fila(gimenoMar,-1,-257,-270.5,4.55),fila(gimenoMar,-1,-274,-304,4.55)
]
export const aceras=[
 // La Punta: entre X −435 y −374 y de −326 a −314 el muro da a la calzada.
 [jaumeNorte,-1,fondo([1787,7.95],[1816,7.7])],[jaumeNorte,1,fondo([1787,6.35],[1804,6.35],[1816,6.4])],
 [puntaMar,1,fondo([-512,2.45],[-436,2.45],[-435,1.95],[-374,1.95],[-373,2.45],[-370,2.45],[-369,5.3],[-341,5.3],[-340,2.45],[-327,2.45],[-326,1.95],[-314,1.95],[-312,2.45],[-204,2.45])],
 [almenaraNorte,-1,()=>4.55],
 [gimenoMar,-1,()=>6.6],[gimenoMar,1,fondo([-300,4.8],[-237,4.75])],
 [columbretesMar,-1,fondo([-481,2.8],[-479,2.8],[-478.3,2.3],[-473.6,2.3],[-472.9,2.8],[-440,2.8])]
]
const abre=abreBocas(perfiles,enE4)
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 // Columbretes nace en Ferrocarril, que no tiene acera a este lado.
 const c=runs.get(columbretes);c.openings.push({k:0,lo:0,hi:c.chain(-818.4)})
 // La Punta corta Almenara al sesgo.
 const m=runs.get(almenara);m.openings.push({k:0,lo:60.8,hi:66.4})
 // Almenara cambia de identificador sin que haya cruce.
 const seguida=(id,n)=>{const r=runs.get(id),s=r.chain(n)<r.length/2?0:r.length;r.openings=r.openings.filter(o=>o.k||(s?o.hi<r.length-.01:o.lo>.01))}
 seguida(almenaraSur,1911);seguida(almenara,1911);seguida(almenara,1810.4);seguida(almenaraNorte,1810.4)
}
