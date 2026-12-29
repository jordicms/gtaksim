import {box} from '../../art.js'
import {vista,cierraObra} from '../carretera/vista.js'
import {cuna,franja} from '../carretera/calzada.js'
import {linea,paralela,cebreado,flecha,ceda} from '../carretera/marcas.js'
import {bionda,barrera,barandilla,solidoLineal} from '../carretera/barreras.js'
import {encadena,calzadas,troncoCorriente} from '../carretera/tronco.js'
import {trazado} from '../carretera/trazado.js'
import {dibujaIsletas,cuerpos} from '../glorieta.js'
import * as s from './secciones.js'
import {calleHospital} from './hospital.js'
import {ejeNorte} from './trazas.js'
import {ejeRoca} from '../../campo/roca.js'
import {dibujaAquarama} from './aquarama.js'
import {dibujaVia,solidosVia} from './viaVista.js'
import {dibujaTren,solidosTren} from '../../campo/via/vista.js'
import {dibujaRotondas,solidosRotondas} from '../../singulares/rotondas.js'
import {baliza} from '../carretera/senales.js'
import {dibujaSenales} from './senales.js'
import {fustes} from './carteles.js'
import {alturaTramos,dibujaHospital,solidosHospital} from './hospitalView.js'

// Tronco entre enlaces y ramales menores: hospital (Z −994…−847), gasolineras
// (−649…−450), camino de la Costera (4170…4195) y polígono (4708…4892).
const PI=Math.PI,cesped='#66704a'
const isletas=[
 {p:[[-1117.6,-942],[-1117.2,-911],[-1122,-908.4],[-1131.6,-915],[-1123.6,-931]],relleno:cesped,capa:'gravel',loma:.15,bordillo:'#d8d2c0',
   plantas:[['palmera',-1120.4,-926,6.4],['palmera',-1120,-914.4,5.4],['palmera',-1126,-915.4,5.8]]},
 {p:[[-1101.2,-892],[-1101.6,-866],[-1096,-864.4],[-1088.6,-866],[-1087.4,-870.4],[-1092.6,-880]],relleno:cesped,capa:'gravel',loma:.15,bordillo:'#d8d2c0',
   plantas:[['palmera',-1096.4,-872,5.8],['palmera',-1097.4,-881,5]]},
 // Arriate del polígono, entre la nacional y el aparcamiento.
 {p:[[-1828.6,4786],[-1817,4784],[-1827,4801],[-1843.6,4834],[-1847.6,4834]],relleno:'#a9745a',capa:'gravel',bordillo:'#d8d2c0',
   plantas:[[-1824,4789],[-1828,4793],[-1830,4800],[-1833.6,4805],[-1836.6,4812],[-1839.6,4818],[-1842.4,4824],[-1845,4830]].map(([x,z],i)=>['mata',x,z,.7+.12*(i%3)])}
]
const arboles=[
 ['pino',-1122.6,-884,7.4],['pino',-1124,-868,6.6],['pino',-1123,-852,7],['pino',-1120.4,-838,7.4],['pino',-1090.6,-838,7.2],['pino',-1094.6,-818,7.6],['adelfa',-1094,-847.4,1.5],['adelfa',-1089.6,-846.4,1.4],
 ['pino',-1126.6,-962,6.4],['pino',-1127,-976,6]
]
// Biondas: Z inicial y final, y lado (−1 levante, 1 poniente). Vistas en las fotos de calle; dónde
// empieza y acaba cada una es estimado, siempre fuera de los cruces y de las entradas a fincas.
const defensas={
 troncoNorte:[[-2290,-2204,1],[-1676,-1500,-1],[-1300,-1012,-1],[-1300,-1040,1]],
 troncoSur:[[2126,2236,-1],[2126,2236,1],[1689,1744,-1],[1760,1880,-1],[1689,1810,1],[1828,1945,1],[1960,2118,-1],[1962,2118,1],[2244,2322,-1],[2340,2392,-1],[2522,2800,-1],[2522,2597,1],[2612,2800,1]],
 troncoFinal:[[3404,3766,-1],[3404,3736,1],[3858,3890,-1],[3794,3880,1],[3945,4075,-1],[3945,4075,1],[4080,4200,-1],[4208,4390,1],[4215,4270,-1],[4298,4400,-1],[4576,4684,1],[4580,4710,-1],[4825,4900,1]]
}
// Barrera de hormigón, vista en las fotos: la curva del corte de roca, el paso bajo la autopista
// y la entrada al enlace del centro. Los extremos son estimados.
const hormigon={
 troncoNorte:[[-2690,-2536,-1],[-2520,-2368,-1],[-2520,-2380,1],[-1958,-1878,-1],[-1864,-1792,-1],[-1958,-1882,1],[-1868,-1792,1],[-1480,-1322,-1]],
 entrada:[[60,205,-1],[60,205,1]],medio:[[240,395,-1],[245,498,1]],karts:[[806,903,-1]]
}
// La nacional entre los dos troncos es de otro lote: aquí va su eje, para las barreras.
const ejeKarts=trazado([[-1086,801.3],[-1081.6,832.3],[-1079.8,864.9],[-1081.8,911.5]])
const ejeMedio=trazado([[-1213.3,239.9],[-1214.7,271],[-1207.2,386.8],[-1199.2,438.5],[-1194.2,463.2],[-1183.5,513.8]])
// Murete de bloque con barandilla al pie del corte de roca (src/campo/roca.js), en metros del eje norte.
const murete=[136,282,7.45]
// Lo mismo en el corte del hospital (Z −742…−648).
const tapias=[[6,88,7.45,1.25,'#f6f3ec'],[10,88,-7.45,1.05,'#a08a6c']]
// Pretiles del paso sobre la vía y del puente del barranco (Z 3915): bloques de hormigón y pasamanos azul.
const pretiles=[[3768,3856,-1],[3738,3792,1],[3892,3940,-1],[3892,3940,1]]
const cadena=(ids,run)=>encadena(ids.map(run).filter(Boolean))
const enZ=(e,z)=>{let a=0,b=e.length;const sube=e.at(b)[1]>e.at(0)[1];for(let i=0;i<30;i++){const m=(a+b)/2;(e.at(m)[1]<z)===sube?a=m:b=m}return a}
const biondas=run=>{
 return Object.entries(defensas).flatMap(([nombre,l])=>{const e=cadena(s[nombre],run);return l.map(t=>tramo(e,t,nombre==='troncoNorte'?5.65:6.35))})
}
const tramo=(e,[a,b,k],q)=>{const [d,h]=[enZ(e,a),enZ(e,b)].sort((x,y)=>x-y);return [e,d,h,k*q,-k]}
const enPuente=run=>{const e=cadena(s.troncoFinal,run);return pretiles.map(t=>tramo(e,t,6.5))}
const barreras=run=>Object.entries(hormigon).flatMap(([n,l])=>{
 const e=n==='medio'?ejeMedio:n==='karts'?ejeKarts:cadena(n==='entrada'?[...s.troncoNorte,...s.empalmeD1]:s[n],run)
 return e.length?l.map(t=>tramo(e,t,n==='medio'?5.75:n==='karts'?6.35:5.95)):[]
})
// Muro bajo de piedra suelta, a poniente de los carriles laterales de Heliòpolis.
const piedra=[[-1372.6,3297],[-1370.4,3262],[-1368.2,3228]]
export const solidosTramos=plan=>[...fustes(),...cuerpos(isletas),...solidosHospital(),...solidosVia(),...solidosTren(),...solidosRotondas(),
 ...[...biondas(id=>plan.runs.get(id)),...enPuente(id=>plan.runs.get(id)),...barreras(id=>plan.runs.get(id)),[ejeNorte,...murete],...tapias.map(t=>[ejeRoca,...t])].flatMap(([e,desde,hasta,d])=>solidoLineal(e,{desde,hasta,d,ancho:.26}))]

export function dibujaTramos(base){
 const v=vista(base,alturaTramos(base.height)),run=id=>v.viario.runs.get(id)
 // Cualquier calzada que no sea el propio tronco abre su borde.
 const propias=new Set([...s.tronco,...calleHospital]),otras=[]
 for(const r of v.map.roads)if(!propias.has(r.id))otras.push({p:run(r.id)?.p||r.p,w:(run(r.id)?.w||r.w)+(r.kind==='track'?.6:0)})
 const pisa=calzadas(otras)
 const norte=cadena([...s.troncoNorte,...s.empalmeD1],run),sur=cadena(s.troncoSur,run),fin=cadena(s.troncoFinal,run)
 // No se adelanta cerca de un ramal, de un enlace ni dentro de la población.
 const solida=(e,tramos)=>t=>{const z=e.at(t)[1];return tramos.some(([a,b])=>z>a&&z<b)}
 troncoCorriente(v,norte,{semi:5.3,carril:3.55,berma:1.4,pisa,continua:solida(norte,[[-1080,-780],[-720,300],[-1700,-1450]])})
 troncoCorriente(v,sur,{semi:6,carril:3.6,berma:2,pisa,hasta:sur.length,continua:solida(sur,[[1600,1760],[2760,2900],[1930,1975]])})
 troncoCorriente(v,fin,{semi:6,carril:3.6,berma:2,pisa,continua:solida(fin,[[3390,3480],[4080,4260],[4640,4920]])})
 for(const [e,desde,hasta,d,mira] of biondas(run))bionda(v,e,{desde,hasta,d,mira,paso:6})
 for(const [e,desde,hasta,d] of barreras(run))barrera(v,e,{desde,hasta,d,paso:5,modulo:6})
 // Lamas verdes contra los faros sobre la barrera de los karts, hacia la ciudad.
 for(const [e,desde,hasta,d] of barreras(run).slice(-1))for(let t=desde+.8;t<hasta-.6;t+=1.05){
   const [x,y,z]=v.en(e.at(t,d));v.batch.add(box,'#3fa487',x,y+1.08,z,.3,.58,.05,-e.angle(t)+.4)
 }
 {
   const [desde,hasta,d]=murete
   barrera(v,ejeNorte,{desde,hasta,d,alto:.85,recto:true,paso:3,modulo:4,color:'#a59d8d'})
   barandilla(v,ejeNorte,{desde,hasta,d,color:'#d9d6cb',alto:.85,tubos:[.4,.8],base:.85,paso:2.6})
 }
 // Corte de roca junto al hospital: tapia blanca a poniente y de mampostería a levante, con barandilla.
 for(const [desde,hasta,d,alto,color] of tapias){
   barrera(v,ejeRoca,{desde,hasta,d,alto,recto:true,paso:4,modulo:4,color})
   barandilla(v,ejeRoca,{desde,hasta,d,color:'#d9d6cb',alto:.8,tubos:[.4,.75],base:alto,paso:2.6})
 }
 dibujaAquarama(v,pisa)
 dibujaVia(v,pisa)
 dibujaTren(base)
 dibujaRotondas(v)
 barrera(v,trazado(piedra),{alto:.55,recto:true,paso:4,modulo:2.4,color:'#a59a88'})
 // Cuneta de hormigón de la finca de naranjos y balizas en la nariz de la gasolinera del polígono.
 franja(v,v.paving,sur,{desde:enZ(sur,2522),hasta:enZ(sur,2597),de:6.9,a:8.5,y:.02,color:'#c9c1b2',paso:6})
 franja(v,v.paving,sur,{desde:enZ(sur,2612),hasta:enZ(sur,2800),de:6.9,a:8.5,y:.02,color:'#c9c1b2',paso:6})
 for(const p of [[-1851.2,4840.4],[-1849.6,4836.8],[-1847.9,4833]])baliza(v,p)
 dibujaSenales(v)
 for(const [e,desde,hasta,d] of enPuente(run)){
   barrera(v,e,{desde,hasta,d,alto:.62,recto:true,color:'#bdb9ae'})
   barandilla(v,e,{desde,hasta,d,color:'#3d6fa8',alto:.42,tubos:[.42],base:.6,paso:4})
 }

 // Hospital: cuñas de asfalto y cebreados de las dos divergencias.
 cuna(v,v.asphalt,[[-1114.4,-1001],[-1118.4,-984],[-1119,-955],[-1114.2,-955]])
 cuna(v,v.asphalt,[[-1114.2,-958],[-1118.2,-958],[-1117.4,-910],[-1114.2,-910]])
 cuna(v,v.asphalt,[[-1104.6,-904],[-1101,-894],[-1101.2,-862],[-1104.2,-862]])
 cebreado(v,[[-1113.6,-958],[-1113.6,-912]],[[-1114.4,-958],[-1116.8,-942],[-1116.8,-912]],{paso:3.2,ancho:.6,avance:1.5,espiga:false})
 cebreado(v,[[-1105.4,-902],[-1105,-863]],[[-1104.6,-902],[-1101.9,-890],[-1102,-863]],{paso:3.2,ancho:.6,avance:-1.5,espiga:false})
 linea(v,[[-1115,-1001],[-1118.6,-984],[-1118.6,-956],[-1123.4,-940]],{ancho:.13})
 ceda(v,[-1119.4,-899.4],[-1120.4,-904])
 // Gasolinera del mar: boca ancha sin bordillo.
 cuna(v,v.asphalt,[[-1090.4,-626],[-1086.4,-640],[-1081,-634],[-1083.6,-612],[-1089,-604]],{fino:1.5})
 // Camino de la Costera: carril de salida y triángulo pintado.
 cuna(v,v.asphalt,[[-1561,4110],[-1567,4119],[-1574.4,4135.6],[-1576.4,4151.6],[-1584.2,4171],[-1580,4176],[-1570,4150]])
 linea(v,[[-1562,4110],[-1567.2,4121],[-1573.8,4136],[-1575.8,4152],[-1583.6,4171],[-1590.8,4185],[-1597,4190]],{ancho:.13})
 cebreado(v,[[-1590.6,4192.6],[-1593.4,4199.4]],[[-1591.4,4192.8],[-1595.6,4196]],{paso:1.2,ancho:.4,avance:.4,espiga:false})
 // Polígono: carril de giro a la derecha e incorporación.
 cebreado(v,[[-1823.6,4759.4],[-1829.6,4772]],[[-1824.6,4759.4],[-1824.6,4770]],{paso:1.6,ancho:.45,avance:.5,espiga:false})
 cuna(v,v.asphalt,[[-1867,4868],[-1851,4834],[-1846,4835],[-1844.6,4846],[-1860,4858]])
 cebreado(v,[[-1851.6,4834],[-1864,4861]],[[-1848.4,4836],[-1854.6,4850.6],[-1863.2,4861]],{paso:3,ancho:.6,avance:1.4})

 dibujaHospital(base,v)

 for(const p of arboles)v.planta(...p)
 dibujaIsletas(isletas,v)
 cierraObra(base,v.obra)
}
