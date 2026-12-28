import {fila} from '../parcelasC/casco/cierres.js'
import {trazado} from '../viario/carretera/trazado.js'

// Cierres que se ven desde la calle y no tienen finca en el mapa: un camping, un solar o
// un huerto. Cada uno sigue el eje de su calle, así que sirve para cualquiera:
// [vía, lado (1 derecha, -1 izquierda, en el sentido del mapa), desde, hasta (metros),
//  del eje a la cara de la acera, estilo, puertas [[metro, ancho, ¿abierta?]]].
// El estilo es el de las fincas (parcelasC/casco/cierres.js). Medidos en la ortofoto PNOA
// y vistos en la vista pública; el alto es estimado.
const cal='#f1efe8',granate='#8f5650',verde='#a0a38c'
const seto=(alto,ancho=1,zocalo=.3)=>({muro:[zocalo,.18,cal],seto:[alto,ancho,verde]})
export const sueltos=[
 // Heliòpolis: el seto del camping, por sus dos calles.
 [24038526,1,155,262,3.5,seto(2.6,1.1)],
 [1510730112,1,10,128,5.4,seto(2.3)],
 // La Parreta: tapia granate calada con portón blanco, y los setos de Riu Tajo.
 [24272284,1,140,184,3.6,{muro:[.9,.2,granate],reja:[.75,'celosia',granate,1.65],pilar:[.34,2.1,granate,granate,undefined,4.6],hoja:['#e4e4e0','lisa',1.7]},[[154.8,6.6]]],
 [24270898,1,153.5,163,3.3,seto(2.4,1.1,.6)],
 [24270898,1,184.5,213,3.3,seto(2.4,1.1,.9)],
 // Penella: la malla del solar de enfrente de la hilera.
 [24870438,-1,50,150,3.1,{muro:[.1,.15,'#b9b4a8'],reja:[1.3,'alambre','#8d9193',1.4]}],
 // El Refugi: el seto del Camí Vell sobre su murete. Termalisme: la malla del naranjal.
 [24279579,1,222,262,3.2,{muro:[.35,.25,'#b9b2a4','mamposteria'],seto:[1.6,.9,verde]}],
 [32815604,-1,92,262,3.9,{muro:[.06,.1,'#a59a86'],reja:[1.5,'alambre','#a5aca8',1.55]}]
]
// Una fila por tramo recto. El cierre deja la calle a su derecha, como en las fincas.
export function filasSueltas(map,lista=sueltos){
 return lista.flatMap(([id,k,desde,hasta,d,st,puertas=[]],n)=>{
   const via=map.roads.find(r=>r.id===id)
   if(!via)return []
   const eje=trazado(via.p),cortes=[desde,...eje.tramos.map(t=>t.s).filter(s=>s>desde+.5&&s<hasta-.5),hasta]
   return cortes.slice(1).map((fin,j)=>{
     const de=cortes[j],[a,b]=k>0?[fin,de]:[de,fin]
     const gates=puertas.filter(([s])=>s>de&&s<fin).map(([s,...g])=>[j,Math.abs(s-a),...g])
     return {...fila(id,{source:'E',st},[eje.at(a,k*d),eje.at(b,k*d)],j,gates,undefined,'suelto-'+n),plot:undefined,source:'Ortofoto PNOA y vista pública · E'}
   })
 })
}
