import {fila} from '../parcelasC/casco/cierres.js'
import {trazado} from '../viario/carretera/trazado.js'

// Cierres que se ven desde la calle y no tienen finca en el mapa: un camping, un solar o
// un huerto. Cada uno sigue el eje de su calle, así que sirve para cualquiera:
// [vía, lado (1 derecha, -1 izquierda, en el sentido del mapa), desde, hasta (metros),
//  del eje a la cara de la acera, estilo, puertas [[metro, ancho, ¿abierta?]]].
// El estilo es el de las fincas (parcelasC/casco/cierres.js). Medidos en la ortofoto PNOA
// y vistos en la vista pública; el alto es estimado.
const cal='#f1efe8',granate='#8f5650',verde='#a0a38c'
const seco=(alto,tono='#b3a896')=>({muro:[alto,.38,tono,'mamposteria']})
const seto=(alto,ancho=1,zocalo=.3)=>({muro:[zocalo,.18,cal],seto:[alto,ancho,verde]})
export const sueltos=[
 // Heliòpolis: el seto del camping, por sus dos calles.
 [24038526,1,155,262,3.5,seto(2.6,1.1)],
 [1510730112,1,10,128,5.4,seto(2.3)],
 // La Parreta: tapia granate calada con portón blanco.
 [24272284,1,142,172.5,3.6,{muro:[.9,.2,granate],reja:[.75,'celosia',granate,1.65],pilar:[.34,2.1,granate,granate,undefined,4.6],hoja:['#e4e4e0','lisa',1.7]},[[154.8,6.6]]],
 // Penella: la malla del solar de enfrente de la hilera.
 [24870438,-1,50,150,3.1,{muro:[.1,.15,'#b9b4a8'],reja:[1.3,'alambre','#8d9193',1.4]}],
 // El Refugi: el seto del Camí Vell sobre su murete. Termalisme: la malla del naranjal.
 [24279579,1,222,262,3.2,{muro:[.35,.25,'#b9b2a4','mamposteria'],seto:[1.6,.9,verde]}],
 [32815604,-1,92,262,3.9,{muro:[.06,.1,'#a59a86'],reja:[1.5,'alambre','#a5aca8',1.55]}],
 // Montornés: el murete granate del pinar de Terrerola. Les Palmes: piedra en seco de Geranis.
 [24270829,-1,43,52.6,4.95,{muro:[.5,.22,'#8c5b51']}],[24270829,-1,55.6,153,4.95,{muro:[.5,.22,'#8c5b51']}],
 [24272998,1,122,168,4.35,seco(.5)],
 // Montemolino: el muro viejo del solar de Alfons XIII.
 [24882903,1,22,38.6,3.1,seco(.95,'#a9a296')],
 // El Refugi: los muretes de piedra en seco de Mas de Ferrer y Mas del Puro.
 [24279979,1,58,89,3.3,seco(.6)],
 [24280035,1,150,202,3.1,seco(.5,'#aaa497')],[24280035,-1,150,202,3.1,seco(.5,'#aaa497')],
 // Termalisme: el murete y la malla del camino del pinar, y la piedra de Senda del Retor.
 [586081065,1,62,120,3.1,{muro:[.25,.2,'#c4c0b4'],reja:[1.1,'alambre','#a5aca8',1.35]}],
 [920420000,1,30,64,3.6,seco(.6)],
 // Ràdio Castelló: murete blanco bajo, y con el seto crecido en la mitad de poniente.
 [24031212,1,51.4,90.5,3.95,{muro:[.8,.2,cal],hoja:[cal,'lisa',1.2]},[[81.4,1.8,1]]],
 [24031212,1,90.5,128.9,3.95,{muro:[.8,.2,cal],seto:[1.9,.8,'#a9c492']}]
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
