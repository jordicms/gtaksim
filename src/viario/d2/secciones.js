import {abreBocas} from '../lote.js'

// Del lateral del recinto a Els Terrers por Frares. Los anchos salen de los
// 69 cortes de docs/fidelidad/viario/d2/secciones.csv. El trasdós cede ante
// las vallas y los muros que ya dibuja el juego (vallas.csv).
export const lateral=586083763,aquarama=23945576,frares=224867479,urbana=586081270,
 mar=24018662,tren=145411797,salida=24035564,ramal=1050525545,bici=827671953,
 vents=24844159,albacete=586081278,vuelta=37524407,ida=515062904,
 pasqual=586081273,torres=24018654,sufera=24018719,vives=24018718,
 explanada=297971756,pasillo=34437794
export const nacional=[24004567,469217222,214434074,1201351792,469675235]
export const jaume=[32791124,1017310422,545878489,545878488]
export const ramales=[23910343,511552764,511552765,37524408]

// La N-340 sale 1,3 m de −6,4 entre Z 869,56 y 900 y vuelve a entrar por
// −7,5. Una franja sin otra vía evita partirla en dos trozos.
export const limites=[[-1080,-900,720,900],[-1260,0,900,1080],[-1081.4,-1080,869,900]]
export const enD2=(x,z)=>limites.some(([x0,x1,z0,z1])=>x>=x0&&x<x1&&z>=z0&&z<z1)

const rural=w=>[w,0,0,'b1']
export const perfiles=new Map([
 // V1–11. Empalme con D1, T de Tauro y lateral de Aquarama.
 [lateral,[6.94,6.27,7.53,'b1-ras']],[aquarama,[5.3,0,4.12,'b1']],
 [26209633,rural(7.6)],[explanada,rural(4.2)],
 // V14–16. Dos carriles de 3,6 m y arcenes de 2 a 2,2 m.
 [24004567,rural(11.7)],[469217222,rural(11.7)],[214434074,rural(11.6)],
 [1201351792,rural(11.2)],[469675235,rural(11.2)],
 // V24–29. Acera de hormigón del lado de los locales.
 [frares,[6.6,0,5.17,'b1']],
 // V29–34. Carril de coche pegado a la bici y dos salidas a poniente.
 [tren,rural(3.7)],[salida,[4.1,0,4.02,'b1']],[ramal,rural(3.9)],
 // V35–43. Frares urbano, Quatre Vents y Albacete.
 [urbana,[6.1,6.65,7.12,'b1']],[vents,[3.2,2.3,3.3,'b1-ras']],
 [albacete,[3.5,4.25,2.6,'b1']],[1551509162,[3.1,3.85,3.1,'b1']],
 [vuelta,[3.6,2.92,5.5,'b1']],[ida,[3.7,2.92,5.5,'b1']],
 // V47–49. Gran Avinguda Jaume I y los cuatro ramales del anillo.
 [32791124,[6.2,6.95,7.02,'b1']],[1017310422,[6.2,6.95,7.02,'b1']],
 [545878489,[6.4,7.02,7.12,'b1']],[545878488,[6.2,6.95,7.02,'b1']],
 ...ramales.map(id=>[id,[4,0,4.4,'b1']]),
 // V50–58. Sant Pasqual, Sufera y Vives.
 [pasqual,rural(4.5)],[torres,[4,5.48,3.2,'b1']],
 [sufera,[3.8,2.75,2.75,'b1']],[vives,[3.1,2.7,2.95,'b1']],
 // V52–65. Carril de 3,4 m entre dos cordones. El eje del mapa queda
 // 25 cm al norte del centro. El medio metro que falta va en `ensanches`.
 [mar,[2.9,5,4.95,'b1']]
])
export const ensanches=[
 [mar,1,-402.7,-133.1,.5],
 // V24–29. La calzada mide 7,3 m. La red conserva los 6,6 m del mapa, con
 // los que se fijaron las llegadas a pie de los locales.
 [frares,-1,-1062.1,-699.9,.35],[frares,1,-1062.1,-699.9,.35],
 // V30–32. La línea discontinua deja 1,8 m más hasta el muro del campo.
 [tren,1,1080,978,3],[tren,1,978,972,1.5],[tren,1,972,944.7,.25],
 // Carril de acceso a la gasolinera, a poniente de la Nacional.
 [469217222,1,911.5,930.8,1.75],
 // Los cuatro carriles de D7 llegan a la gasolinera. A levante se cierran en Z 945.
 [24004567,1,860,870,2.2],[24004567,1,870.05,912,1.75],
 [24004567,-1,860,895,2.35],[24004567,-1,895.05,912,1.9],
 [469217222,-1,911.4,921,1.9],[469217222,-1,921.05,931,1.4],[214434074,-1,930.7,943,.7],
 // Quatre Vents y Albacete entran desde D5 sin que cambie el ancho del asfalto.
 [vents,1,899,929,1.05],[vents,1,946.5,962,1.05],[vents,-1,899,962,.6],[albacete,-1,899,905,1.75],
 // Acera de poniente de Albacete, hasta el muro.
 [albacete,1,900.4,1008,0,3.05],
 // De 5,9 m junto al lateral a 4,2 m al acercarse a Frares.
 [explanada,-1,-1073.5,-1017,.85],[explanada,1,-1073.5,-1017,.85]
]
export const guiadas=new Set(perfiles.keys())
// 26181776 es la entrada de servicio sin salida junto a la bolera. No recibe
// tráfico de paso, que se atascaba al dar la vuelta y ocupaba Frares.
export const acceso=new Set([26209633,explanada,26181776])
export const sustituidas=new Set([bici,pasillo])

export const pasos=[
 [frares,-1058],[frares,-713.4],[salida,935.7],
 [urbana,-684.4],[urbana,-601.8],[urbana,-488.7],
 [1551509162,1036.9],[vuelta,-447.1],[ida,-446.5],
 [545878489,988.8],[545878488,1054],[mar,-386],[mar,-229.2]
]
const cordon=(id,k,a,b,w=2.05,tipo='parallel')=>[id,k,a,b,w,tipo]
export const aparcamiento=[
 // La banda de D1 llega entera al límite y acaba en la entrada siguiente.
 cordon(lateral,1,744.5,720,3.01,'unpainted'),
 // Explanada de Kristal y El Barko: las 15 plazas son de ocio.js.
 cordon(urbana,1,-498,-521),cordon(urbana,1,-540,-594),cordon(urbana,1,-620,-672),
 cordon(urbana,-1,-506,-526),cordon(urbana,-1,-541,-592),
 cordon(vents,1,929.5,946,1.95,'unpainted'),
 cordon(albacete,-1,905,984,1.95,'unpainted'),
 // Al sur de Frares el muro queda a 2,3 m del eje: no se aparca (PNOA 2024-07).
 cordon(vuelta,1,-431,-441),cordon(vuelta,1,-453,-469),
 cordon(ida,1,-430,-440.5),cordon(ida,1,-452.5,-464),
 ...[-1,1].flatMap(k=>[cordon(32791124,k,902,919),cordon(1017310422,k,927,943),
   cordon(545878489,k,954,979),cordon(545878488,k,1060.5,1078.5)]),
 cordon(torres,-1,943,902,1.95,'unpainted'),
 cordon(vives,1,1047,1072,1.95,'unpainted'),
 // V52–64. Cortes en las bocas, los vados y la cebra del horno. Entre
 // −350 y −313 el muro de los chalés llega a 4 m del eje y no se aparca.
 cordon(mar,-1,-380,-364,1.95),cordon(mar,-1,-351,-309,1.95),
 cordon(mar,-1,-295,-245,1.95),cordon(mar,-1,-215,-157,1.95),
 [mar,1,-380,-366,1.95,'parallel',.5],[mar,1,-296,-236,1.95,'parallel',.5],
 [mar,1,-214,-157,1.95,'parallel',.5]
]
// Trasdós por la coordenada larga de la vía, no por metros recorridos.
const fondo=(...p)=>(r,s)=>{
 const n=r.at(s)[r.axis]
 const q=p[0][0]>p.at(-1)[0]?p.slice().reverse():p
 if(n<=q[0][0])return q[0][1]
 for(let i=1;i<q.length;i++)if(n<=q[i][0]){
   const [a,u]=q[i-1],[b,v]=q[i]
   return u+(v-u)*(n-a)/(b-a)
 }
 return q.at(-1)[1]
}
const solo=(a,b,d)=>(r,s)=>{const n=r.at(s)[r.axis];return n>=a&&n<=b?typeof d==='function'?d(r,s):d:0}
export const aceras=[
 // Las dos bandas de D1 se estrechan sin escalón al pasar de lote.
 [lateral,-1,solo(720,736,fondo([720,6.27],[728,4.4],[736,4.2]))],
 [lateral,1,fondo([720,7.53],[746,7.53],[750,4.92],[873.6,4.92])],
 // V7. El tramo de loseta acaba en un poste, antes de la tapia.
 [aquarama,1,solo(979.6,992.4,4.12)],
 // La explanada de los dos locales ya tiene su pavimento en ocioView.js.
 [frares,1,(r,s)=>{const x=r.at(s)[0];return x>-849.4&&x< -782.6||x>-706?0:5.17}],
 // V34. La isleta se abre en cuña hasta el borde del ramal corto.
 [salida,1,solo(903,941,fondo([903,3.89],[905.05,3.8],[908.3,2.16],[909.5,2.16],[911,4.02]))],
 // Al otro lado de las pistas hay campo. Acera arbolada sin cordón.
 [urbana,-1,fondo([-476,6.65],[-596,6.65],[-606,5.05],[-700,5.05])],
 [vents,1,fondo([900,3.3],[917,3.2],[928,3.3],[929.5,3.62],[946,3.62],[950,3.35],[972,3.35])],
 [albacete,-1,fondo([900,5.05],[935,4.95],[984,4.2],[1022,4.3])],
 [albacete,1,solo(900.4,1022,fondo([900.4,3.05],[1008,3.05],[1022,2.6]))],
 // El muro de la CP 4913 va recto a 3,1 m del eje (en la ortofoto, a 2,3).
 [1551509162,-1,fondo([1028,3.1],[1076,3.1],[1080,2.587])],
 [vives,1,fondo([1031,2.95],[1045,2.95],[1047,4.1],[1072,4.1],[1074,2.95],[1080,2.95])],
 [mar,-1,fondo([-402.7,5],[-306,5],[-301,4.3],[-228,4.3],[-224,4.08],[-151,4.08],[-148.8,3.3],[-133,3.3])],
 [mar,1,fondo([-402.7,4.95],[-352,4.95],[-350,3.88],[-312,3.88],[-309,4.95],[-151,4.95],[-148.8,3.3],[-133,3.3])]
]
// Isleta elevada, borde y calzada anular de la rotonda de Jaume I.
// En la foto (noviembre de 2024): bordillo blanco y negro, orla gris y césped.
export const glorietas=[{c:[-412.3,1020.2],isla:9.1,gorjal:9.75,fuera:17.2,verde:true,bordillo:'bicolor',orla:1.5,orlaColor:'#a9a59c',relleno:'#55713a'}]

const abre=abreBocas(perfiles,enD2)
export function bocas(runs,map,borde,fondo){
 abre(runs,map,borde,fondo)
 const abrir=(id,k,a,b)=>{
   const r=runs.get(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   r.openings.push({k,lo,hi})
 }
 // La sección de Ferrandis (survey.js) pavimenta su propia acera.
 abrir(mar,0,-140.6,-133.1)
 // Salida del taller de Tauro y acceso a la exposición, sin bordillo.
 abrir(frares,1,-1057,-1046.5)
 // V41. Albacete sur sale en diagonal desde el ramal de ida.
 abrir(ida,1,-467.5,-460.4)
 // V34. La cuña entre los dos ramales es pintura, no una acera.
 abrir(salida,1,908.5,944.7)
}
