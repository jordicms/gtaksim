import {pinarOpera} from '../../costuras/cierres.js'
import {terrers,terrersOeste,vallet,faro,jaumeNorte,jaume,jaumeSur,vives,albaceteFin,ferro} from './secciones.js'

// Palmeras y farolas leídas por copa y sombra en la ortofoto de 2024-07.
const norte=[14,20,29,36,42,50,57,64,71,78,86,92,99,107,114,120,128,134,141,148,156,164,170,177,185,192,200,213,226,233,248]
const sur=[13,20,29,36,64,71,80,92,99,112,120,128,134,142,149,156,163,169,176,191,198,206,212,219,235,240,249]
export function elementos({run,row,place,sign,add}){
 const v=run(vallet)
 // La hilera sur va 22 cm hacia el eje: deja 1,34 m libres ante las verjas.
 for(const [k,lista,d] of [[-1,sur,-2.53],[1,norte,2.95]])
   for(const s of lista)place(v,v.at(s)[0],d,'palm',7.4+1.1*Math.sin(s*k))
 // Pinos del Faro, a los dos lados: se ven en las vistas de 2022 y su
 // posición a lo largo de la calle es estimada.
 const f=run(faro)
 for(let s=16;s<244;s+=12.5)place(f,f.at(s)[0],-2.75,'pine',8+Math.sin(s))
 for(let s=24;s<240;s+=14.5)place(f,f.at(s)[0],2.35,'pine',8+Math.cos(s))
 for(const s of [60,108,132,160,187,211])place(f,f.at(s)[0],2.75,'lamp')
 const t=run(terrers)
 row(t,1,'tapia','lamp',[40,72,84,113,146,178,216].map(s=>t.at(s)[0]))
 row(run(terrersOeste),1,.5,'lamp',[-437,-420])
 // Gran Avinguda: farolas al tresbolillo y contenedores junto a la cebra.
 row(run(jaumeNorte),1,.62,'lamp',[1086])
 row(run(jaume),1,.62,'lamp',[1112,1138,1172,1198]);row(run(jaume),-1,.62,'lamp',[1101,1127,1176,1203])
 row(run(jaume),-1,.62,'tree',[1107,1118,1134,1185,1194],'small')
 row(run(jaume),1,.62,'tree',[1104,1121,1130,1184,1191],'small')
 row(run(jaumeSur),-1,.6,'lamp',[1246]);row(run(jaumeSur),1,.6,'lamp',[1233,1255])
 for(const z of [1228.5,1231,1233.5])place(run(jaumeSur),z,-4.05,'container')
 for(const k of [-1,1])sign(run(jaumeSur),1222.6+k*3.1,-k*3.75,'cross',k>0)
 row(run(albaceteFin),1,'tapia','lamp',[1123,1146])
 // Ferrocarril: farolas en el borde de levante.
 for(const z of [1182,1137])place(run(ferro),z,4.95,'lamp')
 for(const z of [1160,1114,1092])place(run(ferro),z,5.05,'lamp')
 for(const z of [1254,1235])place(run(ferro),z,z>1245?3.3:3.75,'lamp')
 // Valla de madera entre la senda y la calzada, junto al campo de fútbol.
 for(let z=1084;z<1112;z+=1.6)place(run(ferro),z,-1.35,'rail','madera')
 row(run(vives),-1,'tapia','lamp',[1100])
 // Pinar de la CP 4810, detrás del jardín de palmeras de la Òpera.
 pinarOpera.forEach((p,i)=>add('pine',p,i*1.9,7.6+1.1*Math.sin(i*2.3)))
}
