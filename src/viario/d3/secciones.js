import {abreBocas} from '../lote.js'
import {perfiles as enB4} from '../b4/secciones.js'
import {perfiles as enD1} from '../d1/secciones.js'

// Del puente de Farja a la playa por Boniche. Lecturas sobre la ortofoto del
// PNOA (vuelo 2024-07, ±0,5 m) y vistas de calle de noviembre de 2024. El
// trasdós cede ante las vallas que ya dibuja el juego. Ver
// docs/fidelidad/viario/d3.
export const boniche=24035206,cruce=844249013,mar=24018350,enlace=844249014,
 romerets=52099244,norte=364305072,nou=24035208,cremaller=24035207,
 tren=563917394,servicio=563917387,bateria=971135155,tapia=563917383,
 martos=24884038,anna=406759120,gladiol=24884003,vecinal=24884067,josep=24018475,
 avenida=467794271,ensanche=467794269,sur=845714684,
 farja=24011190,plaza=40850414,puente=40850413,barranco=173660886,rampa=173660887,
 solar=1008964550,bici=827671956

export const limites=[[-900,180,360,540]]
export const enD3=(x,z)=>x>=-900&&x<180&&z>=360&&z<540

// Vías que entran desde B4 y D1. Conservan sus medidas al cruzar el límite.
export const deB4=[farja,tapia,cremaller,josep,gladiol,avenida]
export const deD1=[rampa,173660888,40850412,23920893]
const callejon=w=>[w,0,0,'b1']
export const perfiles=new Map([
 ...deB4.map(id=>[id,enB4.get(id)]),...deD1.map(id=>[id,enD1.get(id)]),
 // Querol entre Farja y el barranco. Dos sentidos y acera a cada lado.
 [plaza,[6.6,4.6,5.2,'b1']],[puente,[6.6,4.7,5,'b1']],[barranco,[6.6,4.6,4,'b1']],
 // Ferrocarril: dos carriles, mediana verde y vía de servicio junto a las casas.
 // La mediana mide 1,1 m y no es un paso para peatones.
 [tren,[6.6,5,4.4,'b1']],[servicio,[3.6,0,0,'b1']],
 [bateria,[4.2,0,6,'b1']],[enlace,[4.4,0,4.4,'b1']],
 // Boniche: un carril entre dos cordones.
 [boniche,[3.6,4.8,4.9,'b1']],[cruce,[7,4.9,4.7,'b1']],[mar,[3.6,4.9,4.9,'b1']],
 // Romerets y Nou d'Octubre: un carril y una fila sin marcar.
 [romerets,[4,4.4,4.2,'b1']],[norte,[3.8,3.3,3.7,'b1']],[nou,[4.6,3.2,4.5,'b1']],
 // Asfalto con encintado bajo en Martos, losa a un solo nivel en Riu Anna.
 [martos,callejon(4.2)],[anna,[3.4,0,3.3,'b1-adoquin']],
 [vecinal,callejon(3.3)],
 // El camino del solar es de tierra compacta y no tiene aceras.
 [solar,[3.6,0,0,'b1-hormigon']],
 // Gran Avinguda: carril de giro ante el cruce y cordón al este.
 [ensanche,[9.9,6.7,7.6,'b1']],[sur,[6.6,6.9,7.5,'b1']]
])
// Los ensanches no mueven el eje. [vía, lado, desde, hasta, metros].
export const ensanches=[
 [avenida,-1,372,410.6,1.65],[sur,1,540,466,1.5],[nou,1,540,478,1],
 [servicio,-1,489,404,.4],[bateria,-1,540,496,1.9],
 // Boniche este: el cordón va recto y los vados no sacan la acera.
 [mar,1,-420,-406,1.95],[mar,1,-406,-213,1.85],[mar,-1,-420,-406,1.3],[mar,-1,-406,-262,1.75]
]
// B4 no guía el tráfico de sus vías. Aquí tampoco, para que el coche no
// cambie de carril al pasar de un lote a otro.
export const guiadas=new Set([...perfiles.keys()].filter(id=>!deB4.includes(id)))
export const acceso=new Set([martos,anna,gladiol,vecinal,solar,173660888])
export const sustituidas=new Set([bici,24806487,443035123,443035124,586081311])

export const pasos=[
 [farja,384.3],[puente,423.3],[boniche,-637.7],[boniche,-563.4],[cruce,-444.6],
 [sur,462.9],[mar,-424.5],[mar,-203.7]
]
const cordon=(id,k,a,b,w=1.95,tipo='parallel',inset=0)=>[id,k,a,b,w,tipo,inset]
const fila=(id,k,a,b,w=1.85,inset=0)=>cordon(id,k,a,b,w,'unpainted',inset)
export const aparcamiento=[
 cordon(farja,1,361,379,1.97),cordon(farja,-1,362,379),
 fila(cremaller,-1,372.5,424,1.85,-.25),fila(cremaller,-1,446,463,1.85,-.25),
 // La valla del juego deja sitio para aparcar solo en la mitad norte.
 fila(servicio,1,426,408,1.6,-.35),
 [bateria,1,540,506,4.9,'angle',-.9],
 cordon(boniche,1,-752,-728),
 // Sin coche frente a Cremaller: el que gira hacia el mar abre la curva.
 cordon(boniche,1,-714,-706.5),cordon(boniche,1,-696.5,-690),cordon(boniche,1,-678,-650),
 cordon(boniche,1,-632,-577),cordon(boniche,1,-556,-468),
 cordon(boniche,-1,-718,-707),cordon(boniche,-1,-695,-652),cordon(boniche,-1,-624,-592),
 cordon(boniche,-1,-560,-554.5,1.95,'pmr'),cordon(boniche,-1,-554.5,-470),
 fila(romerets,-1,362,369),fila(romerets,-1,378,407),fila(romerets,-1,416,438),
 fila(romerets,-1,478,538),
 fila(norte,1,414,393,1.9,-.25),fila(norte,1,389,383,1.9,-.25),fila(norte,1,378,363,1.9,-.25),
 cordon(avenida,1,364,404,2.01),cordon(sur,-1,538,472,2),
 fila(mar,1,-404,-385),fila(mar,1,-372,-327),fila(mar,1,-306,-213),
 // Al este de X = −260 la valla deja medio metro de acera. No se aparca.
 fila(mar,-1,-404,-371,1.75),fila(mar,-1,-363,-342,1.75),fila(mar,-1,-290,-264,1.75)
]
// Trasdós por la coordenada larga de la vía.
const fondo=(...p)=>(r,s)=>{
 const n=r.at(s)[r.axis],q=p[0][0]>p.at(-1)[0]?p.slice().reverse():p
 if(n<=q[0][0])return q[0][1]
 for(let i=1;i<q.length;i++)if(n<=q[i][0]){
   const [a,u]=q[i-1],[b,v]=q[i]
   return u+(v-u)*(n-a)/(b-a)
 }
 return q.at(-1)[1]
}
export const aceras=[
 // B4 llega con 4,85 m. La fachada del bloque queda a 7,2 m.
 [farja,-1,fondo([360,4.85],[362,7.05],[399,7.05])],[farja,1,()=>4.85],
 // D1 termina Camp de Farja con la acera sur a 6,99 m.
 [23920893,1,()=>6.99],
 [cremaller,-1,fondo([360,4.7],[372,4.35],[424,3.95],[440,3.75],[484,3.7])],
 [cremaller,1,fondo([360,4.2],[362,3.15],[372,3.4],[384,3.7],[484,3.7])],
 [servicio,1,fondo([404,3.65],[414,3.5],[430,3.1],[434,0])],
 [bateria,1,fondo([540,6.45],[506,6.1],[496,5.8])],
 [boniche,-1,fondo([-759,4.4],[-750,3.95],[-740,4.1],[-722,4.4],[-690,4.6],[-640,4.65],[-600,4.85],
   [-550,4.65],[-528,4.5],[-512,4.65],[-490,4.9],[-458,4.9])],
 [mar,-1,fondo([-434,4.3],[-421,4.3],[-405,4.8],[-389,4.9],[-275,4.8],[-259,4.5],[-235,4.2],[-211,3.9],[-204,3.9])],
 [romerets,-1,fondo([354,4],[383,4.45],[400,4.3],[460,4.5],[498,4.3],[540,4.1])],
 [romerets,1,fondo([354,4.2],[376,3.9],[390,3.4],[407,3.3],[417,3],[425,3.7],[453,3.7],[461,4.2],
   [505,4.4],[521,4.4],[529,3.5],[540,3.5])],
 [norte,-1,fondo([362,2.8],[386,2.9],[410,3.2],[434,3.4],[478,3.3])],
 [norte,1,fondo([362,3.6],[394,3.75],[430,3.7],[466,3.55],[478,3.55])],
 [nou,-1,fondo([540,2.8],[526,3],[502,3.2],[478,3.3])],[nou,1,()=>4.5],
 [avenida,-1,fondo([360,7.66],[364,6.8],[410.6,7])],
 [ensanche,-1,fondo([410.6,7],[437,6.7],[455,6.7])],
 [sur,-1,fondo([540,7],[517,7.2],[501,6.7],[485,6.2],[455,6.1])]
]

const abre=abreBocas(perfiles,enD3)
export function bocas(runs,map,borde,fondo){
 abre(runs,map,borde,fondo)
 const abrir=(id,k,a,b)=>{
   const r=runs.get(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   r.openings.push({k,lo,hi})
 }
 // La sección de Ferrandis (survey.js) pavimenta su propia acera.
 abrir(mar,0,-202.6,-195)
 // Rampas de los dos garajes y calles interiores de los apartamentos.
 abrir(mar,-1,-391,-383)
 abrir(mar,-1,-296.6,-292.4)
 abrir(mar,1,-324.4,-319.2)
}
