import {ferro,jordi,xarq,tarregaSur,jaume,jaumeSur,gimeno,gimenoPuente,gimenoRecta,barraques,barraquesMar,callejon,
 azahar,astoria,astoriaMar,gimenoPinos} from './secciones.js'

export function elementos({run,row,place,sign}){
 // Gimeno Tomás: farolas sobre el muro del lado del mar y árboles del campo.
 const g=run(gimeno)
 for(const x of [-898,-893,-879.5,-873,-867,-861,-853,-848])place(g,x,-5.75,'tree','small')
 for(const x of [-821,-782])place(run(gimenoPuente),x,-3.18,'lamp')
 for(const z of [1471,1506,1545])place(run(gimenoRecta),z,-3.88,'lamp')
 for(const z of [1572,1578,1588])place(run(gimenoPinos),z,-3.4,'pine',8+Math.sin(z))
 // Farolas de la senda, cada veinte metros en la franja entre las dos bandas.
 const p=run(gimenoRecta)
 for(const [x,z] of [[-753.2,1455],[-756.4,1474],[-760.6,1493],[-765,1512.5],[-769.6,1532],[-774.2,1551.5],[-779,1571],[-784,1591],[-789,1611]]){
   const h=p.project(x,z);place(p,p.at(h.s)[p.axis],h.offset,'lamp')
 }
 row(run(ferro),1,'tapia','lamp',[1445])
 row(run(xarq),-1,.5,'lamp',[1452]);row(run(jordi),-1,.45,'lamp',[1462])
 // Les Barraques: farolas en la acera de la plaza y las villas.
 row(run(barraques),-1,'tapia','lamp',[-465,-498,-532.5,-557,-576,-620,-650,-680])
 row(run(barraquesMar),-1,'tapia','lamp',[-218,-242,-266,-292,-318,-341,-364,-392])
 row(run(callejon),1,'tapia','lamp',[1572,1603])
 row(run(azahar),1,'tapia','lamp',[-482,-458,-433])
 // Tárrega pasa bajo un pinar que ya dibuja el juego dentro de la parcela.
 row(run(tarregaSur),1,.2,'lamp',[1449]);row(run(tarregaSur),1,.4,'lamp',[1470]);row(run(tarregaSur),1,'tapia','lamp',[1492])
 // Astoria: un árbol en cada orejeta, entre los coches.
 for(const z of [1453.8,1464.5,1487.5])place(run(astoria),z,3.4,'tree','small')
 row(run(astoria),1,.4,'lamp',[1470])
 row(run(astoriaMar),-1,'tapia','lamp',[-262,-232,-207])
 const a=run(jaume)
 row(a,-1,.62,'lamp',[1589,1545,1497]);row(a,1,.62,'lamp',[1593,1543,1501,1474])
 row(run(jaumeSur),-1,.62,'lamp',[1452])
 place(a,1547.5,-4.6,'container');place(a,1546.8,4.7,'container')
 for(const k of [-1,1]){
   sign(a,1526.5+k*3.6,-k*5.8,'cross',k>0)
 }
 sign(run(astoriaMar),-192,3.62,'stop');sign(run(barraques),-433,3.68,'cross')
}
