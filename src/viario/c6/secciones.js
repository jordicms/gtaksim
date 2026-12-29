import {move,yaw} from '../../geo.js'
import {abreBocas} from '../lote.js'
import {perfiles as c5} from '../c5/secciones.js'
import {viaVerde} from '../viaVerde.js'

// De Juan Carlos I a la bajada de València. PNOA, Catastro y las vistas
// numeradas en docs/fidelidad/viario/c6/calle.md. Medidas estimadas en m.
export const limites=[[-900,180,-1260,-1080]]
export const enC6=(x,z)=>x>=-900&&x<180&&z>=-1260&&z< -1080
const compartidas=[24030582,24030683,600436503,751103985,751103991]
const fuster=[3.51,3.98,7.53,'b1']
export const perfiles=new Map([
 ...compartidas.map(id=>[id,c5.get(id)]),
 // El extremo de Juan Carlos I regresa de la rotonda por el otro
 // lado del paseo de tierra. A partir del merendero se estrecha (V33).
 [1017019713,[6.06,0,9.52,'b1']],[71810126,[4.31,0,3.42,'b1']],
 [1017019714,[5.88,0,0,'b1']],
 [751103977,fuster],[839714414,fuster],[866472331,fuster],
 [839714413,[4.28,0,0,'b1']],
 [772875471,[3.19,4.07,3.83,'b1']],
 [24031178,[3.53,2.88,5.08,'b1']],
 [24031176,[5.38,4.04,4.21,'b1']],
 [329262092,[2.86,0,0,'b1-ras']],
 // Vila-roig alto. El paso central y los dos accesos laterales
 // convergen al acabar los pretiles. V35–V37.
 [1231576550,[3.02,0,2.64,'b1']],
 // 5,38 m aquí. El ancho base es el del tramo más estrecho, en ../puntas y ../g2.
 [443035435,[4,0,0,'b1']],
 [1553629396,[3.15,0,2.71,'b1']],
 // Salidas de la corona de Barcelona (V15, V30).
 [24030500,c5.get(751103985)],
 [751103984,[3.49,0,5.57,'b1']],
 [71810120,[6.55,0,0,'b1']],
 [751103978,[3.67,0,5.04,'b1']],
 [751103976,[3.63,0,5.12,'b1']],
 [751103982,[3.95,0,0,'b1']],
 [772875473,[3.84,0,0,'b1']],
 [772875475,[3.75,0,0,'b1']],
 [772875476,[4.47,0,0,'b1']],
 [772875477,[3.56,0,0,'b1']],
 [866472330,[6.55,6.18,6.41,'b1-eje']],
 [24883526,[3.96,2.25,2.25,'b1']],
 // Bisbe Serra en plataforma única. Cambia la disposición de las
 // plazas. Solo el último tramo de la acera roja cruza a C5.
 [597036556,[3.04,4.53,5.21,'b1-ras']],
 [24030673,[3.04,4.47,3.72,'b1-ras']],
 [24030818,[2.8,2.52,4.04,'b1']],
 [329262088,[3.17,2.62,4.5,'b1']],
 [329262090,[3.36,2.39,4.74,'b1']],
 [24883584,[3.12,0,0,'b1-ras']],
 [24883581,[3.24,0,0,'b1-ras']],
 [1122043821,[3.52,0,0,'b1-ras']],
 [24030819,[3.43,0,0,'b1-ras']],
 [1122043820,[3.65,0,3.68,'b1']],
 [222650001,[3.46,0,2.86,'b1']]
])
// Mantener las conexiones a las fincas. No se convierte la senda de
// València en un atajo para vehículos entre Albufera y Conde Bau.
// Destino y retorno en los fondos de saco (V38–39, V44–45 y muro
// transversal en C7, V2). Se puede llegar o salir en ambos sentidos.
export const acceso=new Set([1017019713,329262090,24031178,525637947,329262092,1553629396,24883526,
 24883581,24883584,1122043821,24030819,1122043820,222650001])
export const guiadas=new Set(perfiles.keys())
export const sustituidas=new Set([...viaVerde,24034434,1122043819,772875472,839714412,891004494])
export const pasos=[
 [24030582,-1183.9],
 [866472330,-1143.2],[866472330,-1240.3],
 [597036556,-441.8],[24030673,-349.4],[24030683,-1094.8],
 [600436503,-280.6],[600436503,-233.7],
 [839714414,-726.9],[751103977,-729.3],
 [839714414,-652.5],[751103977,-654.8],
 [866472331,-500.1],[751103977,-502.1],
 [772875471,-1159.8],[772875471,-1220]
]
export const glorietas=[{c:[-742.03,-1162.84],isla:2.07,gorjal:2.07,fuera:8.4}]
const abre=abreBocas(perfiles,enC6)
export function bocas(runs,map,borde,fondo){
 abre(runs,map,borde,fondo)
 // Bocas oblicuas. La salida tiene que quedar abierta también por
 // el trasdós, no solo en la perpendicular al nudo del eje.
 // Tras el último refugio de Fuster no hay otra acera por el
 // interior de la curva. El bordillo y el seto siguen la cuña verde.
 const bajada=runs.get(751103977)
 bajada.openings.push({k:-1,lo:bajada.chain(-491.28),hi:bajada.length})
 const av=runs.get(866472330),vila=runs.get(24031176)
 for(const [r,k,n,a,b] of [[av,-1,-1158.2,5.63,2.69],[av,-1,-1247.2,4.5,1.98],
   [av,1,-1192.4,1.59,5.93],[vila,-1,-531.2,1.43,8.73]]){
   const s=r.chain(n)
   r.openings.push({k,lo:s-a,hi:s+b})
 }
}
export const aparcamiento=[
 // En el lado interior se interrumpe el jardín en cada paso.
 ...[-1,1].flatMap(k=>[
   [751103977,k,-724.6,-659,2.04],
   [751103977,k,-635.5,k===1?-519:-507,2.04],
   [839714414,k,-657.1,-722.5,2.04],
   [866472331,k,k===1?-514:-505,-636,2.04]
 ]),
 [866472331,1,-506,-512.5,2.19,'pmr'],
 [751103977,1,-518.5,-506.4,2.04,'existing'],
 [1017019713,1,-793.3,-788.21,2.09,'existing'],
 [1017019713,1,-786,-755,2.14,'unpainted'],
 // Las plazas empiezan detrás del ensanche de 1,02 m de la curva.
 [71810126,1,-1173.5,-1196,2.08,'unpainted',1.02],
 [24031178,1,-1215,-1220,2.01,'existing'],
 [24031178,1,-1220,-1260,2.01,'unpainted'],
 // Maniobra libre frente a La Valu, Pinarlandia y La Clandestina.
 [597036556,-1,-434,-429.2,1.96,'existing'],
 [597036556,-1,-429.2,-401.2,1.96],
 [597036556,-1,-386,-364,1.96],
 [24030673,-1,-342.2,-314.5,1.97],
 [24030673,1,-317.7,-311.1,4.98,'angle'],
 [24030673,1,-311.1,-303.25,4.98,'existing'],
 // Tres coches de la fila pública ya se colocan en pinarlandia.js.
 [24030673,1,-303.25,-284.41,5.63,'existing'],
 [600436503,-1,-263,-254.1,1.98,'existing'],
 [600436503,-1,-254.1,-241,1.98],
 [600436503,-1,-240,-225.5,1.98],
 [600436503,1,-266.7,-238,4.98,'angle'],
 [600436503,1,-237.9,-230,4.98,'existing'],
 [600436503,1,-229.9,-222,4.98,'angle'],
 [24030818,1,-1110,-1159.6,1.98,'unpainted'],
 [329262088,1,-335.4,-359.1,1.99,'unpainted'],
 [329262088,1,-359.1,-365.6,1.99,'existing'],
 [329262088,1,-365.6,-387.3,1.99,'unpainted'],
 [329262090,1,-286.9,-321,1.97,'unpainted'],
 // Bolsa de estacionamiento de Espadilla y cordones de Conde Bau.
 [222650001,-1,-175,-148,5.03,'across'],
 [24030582,-1,-1091,-1124,1.93,'unpainted'],
 [24030582,1,-1087,-1131.4,1.93,'unpainted'],
 [24030582,-1,-1192,-1234,1.93,'unpainted'],
 [24030582,-1,-1238,-1250.5,1.93,'unpainted'],[24030582,-1,-1250.5,-1260,1.93,'existing'],
 [24030582,1,-1191,-1251.5,1.93,'unpainted'],[24030582,1,-1251.5,-1260,1.93,'existing']
]
export const aceras=[
 [71810126,1,(r,s)=>r.at(s)[1]>-1214?8.23:3.42],
 [24030818,-1,(r,s)=>s>8.6&&s<18.4?2.07:2.52],
 [24030818,1,(r,s)=>s>55&&s<77?3.38:4.04],
 [24030673,1,(r,s)=>{
   const x=r.at(s)[0]
   if(x< -320)return 3.72
   // El paso rodea la fila de Bierzo hasta la esquina de la cebra.
   return 7.57+.72*Math.max(0,Math.min(1,(x+307)/3,(-281-x)/3))
 }],
 [600436503,1,()=>7.57],
 [222650001,-1,()=>7.74]
]
export const ensanches=[
 [443035435,-1,-658,-681,.69],[443035435,1,-658,-681,.69],
 [24030582,-1,-1128.35,-1135.72,1.96],
 [24030582,-1,-1139.23,-1146.23,1.96],
 [71810126,-1,-1168,-1210,1.02],
 [71810126,1,-1168,-1210,1.02]
]

// El eje de Puig cae hacia el lindero al acercarse a C7. Se sigue el
// hueco entre las parcelas manteniendo los nudos de ambos extremos.
export function traza(id,p){
 if(id!==24883584)return
 const a=p[0],dir=yaw(a,p[1])
 return [a,...[[4.8,-.81],[16,-.6],[23,-.33],[39,-.07],[54,.03],
   [65,.34],[76,.31]].map(([s,d])=>move(a,dir,s,d)),p.at(-1)]
}

// Corredor de unos tres metros sin acera. Una fila de peatones
// junto al borde y el eje útil de los vehículos en el lado opuesto.
export function compartida(r){
 if(!r)return
 r.walkSide=1
 r.guide=r.lane=ida=>ida?-.36:.36
}

// V5–V7 de C7. Al pretil central de Vila-roig dan las calzadas,
// no los andenes. El peatón longitudinal usa las aceras exteriores.
// El cruce de la vía central queda a cargo del paso de la Vía Verde.
export function pretiles(runs){
 for(const id of [71810126,1231576550,1553629396,1231576551]){
   const r=runs.get(id)
   if(r)r.walkSide=1
 }
 const centro=runs.get(443035435)
 if(centro)centro.walkSide=0
}
