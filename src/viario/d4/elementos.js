import {joanot,joanotEste,argentina,alcala,romerets,romeretsSur,romeretsFin,nou,
 bateria,enlace,ferro,jaume,jaumeNorte,jaumeCruce} from './secciones.js'

// Farolas leídas por su sombra en la ortofoto y en las vistas de 2024. Las
// que tapan los árboles siguen el mismo intervalo (estimadas).
export function elementos({run,row,place,sign}){
 // Ferrocarril: farolas de dos brazos entre las dos bandas de la senda.
 for(const z of [715,694,672,650])place(run(ferro),z,-4.15,'mast')
 place(run(enlace),630,-5.2,'mast')
 for(const z of [588,561])place(run(bateria),z,-4.35,'lamp')
 sign(run(enlace),634,2.4,'closed',true)
 for(const k of [-1,1])sign(run(ferro),653.2,k*2.75,'cross')
 // Joanot: al sur en el tramo alto y al norte junto a Jaume I.
 row(run(joanot),-1,'tapia','lamp',[-572,-597,-622,-648,-697,-722])
 row(run(joanotEste),1,'tapia','lamp',[-460,-485,-510,-535])
 for(const k of [-1,1])sign(run(joanotEste),-432.4,k*(k<0?2.5:3.05),'cross')
 // Contenedores de Argentina, en la calzada y junto a la nave del norte.
 for(const x of [-281.5,-283.2])place(run(argentina),x,2.35,'container')
 row(run(argentina),1,.35,'lamp',[-316,-346,-376,-403])
 // Romerets, solo a levante.
 row(run(romerets),-1,.45,'lamp',[552,580,617,645])
 row(run(romeretsSur),-1,.35,'lamp',[682])
 row(run(romeretsFin),-1,.45,'lamp',[715])
 row(run(nou),1,'tapia','lamp',[556,581,602])
 place(run(alcala),-548,-2.05,'lamp')
 // Gran Avinguda, a los dos lados.
 row(run(jaume),1,.6,'lamp',[628,656,690,714])
 row(run(jaume),-1,.6,'lamp',[642,670,698])
 row(run(jaumeCruce),1,.6,'lamp',[603])
 for(const z of [598,595.6,593.2])place(run(jaumeCruce),z,4.3,'container')
 row(run(jaumeNorte),1,.6,'lamp',[552,570])
 row(run(jaumeNorte),-1,.6,'lamp',[556,574])
}
