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
const malla=(zocalo,ancho,tono,h,alambre='#a5aca8')=>({muro:[zocalo,ancho,tono],reja:[h,'alambre',alambre,zocalo+h]})
// La caliza irregular y clara, fuera de las urbanizaciones: allí la pone tipos.js.
const clara=(alto,tono='#c3baa8')=>({muro:[alto,.38,tono,'tosca']})
const rodeno='#b08a74',ocre='#cdb796'
const seto=(alto,ancho=1,zocalo=.3)=>({muro:[zocalo,.18,cal],seto:[alto,ancho,verde]})
const entrada={...seco(1.4,'#d2c6b0'),reja:[.8,'barras','#40604d',2.2]}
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
 [24031212,1,90.5,128.9,3.95,{muro:[.8,.2,cal],seto:[1.9,.8,'#a9c492']}],
 // Avinguda de Montemolino: el muro de la entrada con su barandilla verde, el murete del
 // barranco frente al corte de roca y la malla del pinar.
 [33181252,-1,42,52,3.99,entrada],[33181252,-1,52,60,3.71,entrada],[33181252,-1,60,70,3.44,entrada],
 [33181252,1,319.3,328.6,4.27,seco(.55,ocre)],[33181252,1,328.6,341,3.99,seco(.55,ocre)],[33181252,1,341.2,356.9,3.26,seco(.55,ocre)],
 [33181252,1,699.5,726.8,3.51,malla(.06,.1,'#a59a86',1.5,'#5d7f69')],
 // Camí Vell: murete de rodeno del lado del valle y muros del lado del monte.
 [24279579,1,6.8,84,2.81,seco(.55,rodeno)],[24279579,1,113.1,203.7,2.68,seco(.55,rodeno)],[24279579,1,204.7,219.6,3.07,seco(.55,rodeno)],
 [24279579,1,268.8,281.1,2.67,seco(.55,rodeno)],[24279579,-1,7,58.3,2.67,seco(.9,rodeno)],[24279579,-1,126.2,178.9,2.85,seco(1,'#ece3d8')],
 // Mas del Roig: murete del lado del valle y, arriba, muro con malla del lado del monte.
 [24279580,1,6.3,99,2.64,seco(.55)],[24279580,1,194.2,306.3,2.64,seco(.7)],[24279580,1,420.7,497.8,2.62,seco(.55)],
 [24279580,-1,424.3,477.6,2.62,{...seco(1,'#d8d2c6'),reja:[1.1,'alambre','#a5aca8',2.1]}],
 // Mas de Ferrer, hasta la primera casa. Cirerer de Pastor: piedra en seco y malla del pinar.
 [24279979,1,42.6,56.8,3.3,seco(.6)],
 [693718372,1,80.4,137,2.42,seco(.95,'#a9a296')],[693718372,1,139,159,2.42,seco(.95,'#a9a296')],[693718372,-1,6,101.7,2.48,malla(.25,.2,'#c4c0b4',1.35)],
 // Mas del Puro: sigue el murete de poniente y acaba en un bordillo de piedra.
 [24280035,-1,204.1,231,3.1,seco(.5,'#aaa497')],[24280035,-1,235.5,304.1,2.6,seco(.3,'#aaa497')],
 // Senda del Retor: bloque bajo con alambrada, murete del huerto, base del invernadero de
 // malla y piedra en seco a los dos lados al llegar al cruce.
 [97410873,-1,17.9,155.3,2.3,malla(.35,.2,'#c9c3b4',1.1)],[97410873,1,60,95,2.3,malla(.06,.1,'#a59a86',1.4,'#5d7f69')],
 [97410873,-1,300,395,2.3,{muro:[.5,.25,ocre]}],[97410873,-1,401,435.1,2.3,{muro:[.5,.25,ocre]}],
 [97410873,-1,590,659,2.3,{...clara(.8),reja:[1.4,'alambre','#c9cfca',2.2]}],
 [97410873,-1,661,739.7,2.3,clara(.45)],[97410873,1,661,739.2,2.3,clara(.45)],
 // La vuelta de Termalisme: bordillos blancos, con postes o con seto.
 [443035436,-1,4,29.8,2.15,malla(.3,.2,cal,.9)],[443035436,-1,33.4,53.2,2.15,malla(.3,.2,cal,.9)],[443035436,1,33.6,54.6,2.15,{...seto(1.4,.8),seto:[1.4,.8,'#5f7f4a']}]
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
