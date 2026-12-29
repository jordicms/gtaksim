import {lateral,aquarama,frares,urbana,mar,tren,salida,vents,albacete,vuelta,ida,
 torres,sufera,vives,jaume,ramales} from './secciones.js'
import {cedas,detenciones} from './calle.js'

export function elementos({run,row,place,sign,add}){
 // V1–11. Farolas del lateral en el margen interior.
 row(run(lateral),1,.9,'lamp',[738,764.5,791,817.5,844])
 sign(run(lateral),846,-4.3,'limit40',true)
 row(run(aquarama),1,.5,'lamp',[981.4])
 for(const z of [902,929,956,1004])place(run(aquarama),z,3.35,'lamp')
 // V24–27. Acera estrecha: las farolas quedan detrás, en la tierra.
 for(const x of [-737,-768,-862,-893,-924,-955,-986,-1017])place(run(frares),x,5.45,'lamp')
 sign(run(frares),-745,-4.4,'noRight',true)
 for(const x of [-716.6,-718.4])place(run(frares),x,-4.35,'peg')
 for(const x of [-704.3,-705.9])place(run(frares),x,4.4,'peg')
 // V29–34. Paso, límite de 30 y cuña de la bifurcación.
 for(const [x,z] of [[-733.1,903.6],[-734.4,902.3]])add('peg',[x,z])
 // Tren: farolas entre la fila de coches y el muro del campo, por su sombra.
 for(const z of [987.7,1003,1025,1047.2,1070])place(run(tren),z,5.12,'lamp')
 sign(run(frares),-716.2,4.35,'cross',true)
 sign(run(frares),-710.9,-4.5,'cross')
 // V33 y V35–40. Alcorques en la acera, detrás del cordón.
 row(run(urbana),-1,.55,'tree',[-512,-522.5,-546,-558,-570,-582,-618,-631,-644,-657,-670],'small')
 row(run(urbana),1,.6,'tree',[-505,-516,-557,-569,-581,-592,-626,-639,-652,-665],'small')
 row(run(urbana),-1,.55,'lamp',[-508,-552,-588,-624.5,-651,-677])
 row(run(urbana),1,.6,'lamp',[-532,-564,-600,-646])
 place(run(urbana),-535.6,-5.9,'litter')
 for(const x of [-614.6,-616.6])place(run(urbana),x,4.5,'container')
 for(const [x,k] of [[-686.8,1],[-682,-1],[-604.3,1],[-599.3,-1],[-491.1,1],[-486.3,-1]])
   sign(run(urbana),x,k*3.65,'cross',k<0)
 // V41–46. Mediana arbolada y cordones del desdoblamiento.
 for(const [x,z] of [[-438.5,1026.7],[-455.5,1026.6]])add('tree',[x,z],x,'small')
 row(run(vuelta),1,.6,'lamp',[-436.5,-461])
 row(run(ida),1,.6,'lamp',[-435,-458])
 sign(run(vuelta),-444.4,2.5,'cross')
 sign(run(ida),-449.3,2.6,'cross')
 row(run(albacete),1,.8,'lamp',[952,988])
 // V47–49. Árboles podados y farolas de la avenida.
 for(const [id,z] of [[32791124,[906,916]],[1017310422,[930,940]],[545878489,[957,966,975]],
   [545878488,[1064,1074]]])for(const k of [-1,1])row(run(id),k,.62,'tree',z,'small')
 for(const [id,z] of [[32791124,911],[545878489,961.5],[545878488,1069]])
   for(const k of [-1,1])row(run(id),k,.62,'lamp',[z])
 for(const id of ramales)sign(run(id),run(id).at(run(id).length*.42)[1],2.55,'round')
 // V50–58.
 row(run(torres),-1,.5,'lamp',[935,908])
 row(run(vives),-1,.98,'lamp',[1053,1075])
 // V52–64. Farolas en la fachada sur, contenedores y paso del horno.
 for(const x of [-372,-290,-262,-240,-206,-178])place(run(mar),x,4.84,'lamp')
 sign(run(mar),-389,2.35,'noRight')
 sign(run(mar),-231.7,2.35,'cross')
 for(const [id,n] of detenciones){
   const r=run(id)
   sign(r,n,id===frares?4.3:id===tren?2.9:id===mar?2.35:r.w/2+.95,'stop')
 }
 for(const [id,n] of cedas){
   const r=run(id)
   sign(r,n,r.w/2+.5,'triangle')
 }
}
