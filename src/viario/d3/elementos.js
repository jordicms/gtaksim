import {alumbra} from '../postes.js'
import {boniche,mar,cruce,romerets,norte,nou,tren,bateria,cremaller,farja,puente,
 ensanche,avenida,sur} from './secciones.js'

// Farolas leídas por su sombra en la ortofoto y en las vistas de 2024. Las
// que tapan los árboles siguen el mismo intervalo (estimadas).
export function elementos({add,run,row,place,sign}){
 alumbra({add,run},'d3')
 // En las aceras de un metro la farola va pegada al bordillo para dejar paso.
 // Ferrocarril: farolas en la mediana verde y en el arcén de la batería.
 for(const z of [480,447,413])place(run(tren),z,4.2,'lamp')
 for(const z of [534,507])place(run(bateria),z,-4.35,'lamp')
 sign(run(tren),406,4.2,'round')
 // Boniche: al norte hasta Jaume I y al sur después.
 row(run(boniche),-1,.12,'lamp',[-743,-664,-606,-545,-515,-482])
 row(run(boniche),1,.45,'lamp',[-640.8,-572.5])
 row(run(mar),1,.25,'lamp',[-411,-378,-345,-312,-279,-246,-216])
 for(const [id,x] of [[boniche,-637.7],[boniche,-563.4],[cruce,-444.6],[mar,-424.5],[mar,-203.7]])
   for(const k of [-1,1]){
     // En la esquina de Jaume I la señal se mete para no estorbar el giro.
     const esquina=x===-424.5&&k<0
     place(run(id),x-(esquina?1.5:2.7),k*(id===cruce?3.95:esquina?4.5:4.15),'sign','cross')
   }
 for(const x of [-727.3,-725.6])place(run(boniche),x,2.9,'container')
 place(run(mar),-208.4,2.85,'container')
 // Calles de casas: farolas en la acera más ancha.
 row(run(romerets),1,.45,'lamp',[371,399,430,457,493,521])
 row(run(norte),-1,.15,'lamp',[465,441,417,393,369])
 row(run(nou),1,.4,'lamp',[531,506,484])
 row(run(cremaller),1,.15,'lamp',[371,403,435,467])
 sign(run(romerets),464.4,2.5,'triangle')
 // Gran Avinguda, a los dos lados.
 row(run(avenida),1,.6,'lamp',[368,392])
 row(run(ensanche),1,.6,'lamp',[416,436])
 row(run(sur),1,.6,'lamp',[472,496,519])
 row(run(sur),-1,.12,'lamp',[484,508,532])
 for(const [z,k] of [[466.4,1],[459.4,-1]])sign(run(sur),z,k*5.6,'cross',k<0)
 // Querol y el paso del barranco.
 sign(run(farja),381.5,4.1,'cross')
 sign(run(puente),420.4,3.9,'cross')
}
