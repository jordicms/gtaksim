import {ferro,matilde,xarq,jordi,tarrega,eivissa,eivissaMar,cid,felip,jaumeNorte,jaumeGiro,jaumeSur} from './secciones.js'

export function elementos({run,row,place,sign}){
 // Pinos y farolas de El Cid, vistos en agosto de 2022. El paso entre
 // pinos es estimado bajo las copas; la fila acaba en X −262.
 const c=run(cid),n=s=>c.at(s)[0]
 for(const s of [8,17,31,44,56,67,79,92,104,118,131,144])place(c,n(s),2.6,'pine',8+Math.sin(s))
 for(const s of [37,52,63,77,88,101,112])place(c,n(s),-2.7,'pine',8+Math.cos(s))
 for(const s of [23,47,72,96,121,142,167,193,217,237])place(c,n(s),-2.7,'lamp')
 for(const s of [84,107])place(c,n(s),-3.35,'bench')
 // Matilde Salvador: arbolado joven ante el hotel y farolas.
 row(run(matilde),-1,.6,'tree',[-546,-540,-533,-527,-520.5,-515.5,-509,-491,-485,-479,-473,-463,-456,-448,-443,-436],'small')
 row(run(matilde),-1,.6,'lamp',[-536,-505.5,-476,-446])
 row(run(matilde),-1,'tapia','lamp',[-694,-672,-630,-590,-564])
 row(run(xarq),-1,.5,'lamp',[1424,1395,1366,1338,1312])
 row(run(jordi),-1,.45,'lamp',[1424,1396])
 // Ante los jardines, junto al bordillo: deja libre el paso ante la tapia.
 row(run(jordi),-1,.24,'lamp',[1368,1333])
 row(run(tarrega),1,'tapia','lamp',[1401,1383,1365,1347])
 row(run(eivissa),-1,.5,'lamp',[-440,-470,-500])
 for(const x of [-434.5,-450,-456,-459.5,-470])place(run(eivissa),x,5,'palm',3.4+.4*Math.sin(x))
 row(run(eivissaMar),-1,'tapia','lamp',[-396.5,-357,-322,-226,-201])
 row(run(felip),-1,'tapia','lamp',[-215,-248,-281,-314,-347,-380])
 // Ferrocarril: farolas en la acera de levante.
 row(run(ferro),1,'tapia','lamp',[1254,1275,1303,1323,1343,1362,1382,1402,1420])
 const a=run(jaumeNorte)
 row(a,-1,.62,'lamp',[1318,1282,1262]);row(a,1,.62,'lamp',[1338,1303,1270])
 row(a,-1,.62,'tree',[1340,1325,1284.5],'small')
 for(const z of [1315,1312.6,1310.2,1307.8,1305.4])place(a,z,-4.05,'container')
 row(run(jaumeGiro),-1,.62,'lamp',[1410,1386]);row(run(jaumeGiro),1,.62,'lamp',[1403])
 for(const k of [-1,1])sign(run(jaumeSur),1431+k*3.6,-k*5.6,'cross',k>0)
 sign(run(matilde),-428,3.1,'cross');sign(run(matilde),-419,3.1,'stop')
 sign(run(cid),-170.5,3.2,'stop');sign(run(eivissaMar),-187,4.1,'stop')
}
