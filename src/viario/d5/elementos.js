import {vila,cervantesMar,cervantesPlaza,cervantes,ametlers,ametlersJaume,santes,albaceteNorte,
 albacete,vents,ferro,servicio,jaume,romeretsFin} from './secciones.js'

// Farolas leídas por su sombra en la ortofoto y en las vistas de 2024. Las
// que tapan los árboles siguen el mismo intervalo (estimadas).
export function elementos({run,row,place,sign}){
 // Ferrocarril: farolas de dos brazos entre las dos bandas de la senda.
 for(const z of [738,760,781,802,841])place(run(ferro),z,-4.15,'mast')
 for(const z of [849,868])place(run(servicio),z,-2.75,'lamp')
 for(const z of [846,852,858,864,870,876])place(run(ferro),z,2.35,'bollard')
 // Gran Avinguda, a los dos lados, con los plátanos de la plaza.
 row(run(jaume),1,.6,'lamp',[746.5,773,803,829,857,880])
 row(run(jaume),-1,.6,'lamp',[738.5,801,832,862,886])
 for(const z of [774,783,792,803,811])place(run(jaume),z,-7.95,'tree')
 for(const k of [-1,1])sign(run(jaume),760.8+(k<0?5.6:0),k*3.75,'cross',k<0)
 sign(run(jaume),801.5,-5.9,'bus')
 row(run(vila),1,'tapia','lamp',[-146]);row(run(vila),-1,'tapia','lamp',[-190,-230,-300,-345])
 for(const x of [-226,-235,-244,-253,-262,-271])place(run(vila),x,4.5,'tree')
 row(run(cervantesMar),-1,.32,'lamp',[-300,-325,-343])
 row(run(cervantesPlaza),-1,.5,'lamp',[-456])
 for(const x of [-440,-449,-465,-474,-483])place(run(cervantesPlaza),x,-7.1,'tree')
 // Entre tapias solo caben donde el muro se retira.
 for(const [x,d] of [[-508,4.4],[-617,2.88],[-658,2.72],[-693,2.88]])place(run(cervantes),x,d,'lamp')
 for(const x of [-690,-655,-615,-570,-540])place(run(ametlers),x,2.2,'lamp')
 row(run(ametlersJaume),1,.38,'tree',[-487,-476,-467])
 row(run(ametlersJaume),-1,.35,'tree',[-487,-476,-467])
 row(run(ametlersJaume),1,.4,'lamp',[-449,-436])
 row(run(santes),1,.35,'lamp',[769,780,795])
 row(run(albaceteNorte),1,.4,'lamp',[779,801])
 row(run(albacete),-1,'tapia','lamp',[822,846,870])
 row(run(vents),-1,.6,'tree',[-713,-706.6,-671.5,-656.5])
 row(run(vents),-1,.6,'lamp',[-722,-690,-664])
 row(run(romeretsFin),-1,.45,'lamp',[738])
}
