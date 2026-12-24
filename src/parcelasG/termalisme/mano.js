// Lindes que lindes.mjs no puede medir: casas que dan a una senda o a un camino de
// tierra. Leídos sobre la ortofoto (±0,5 m), de izquierda a derecha desde fuera.
// Puertas: [frente, centro, ancho].
import {lindes as medidos} from './lindes.js'
const nave=medidos.get(1657)?.[0].filter(l=>l.every(([x,z])=>x<-745&&z>-1800)&&Math.hypot(l[1][0]-l[0][0],l[1][1]-l[0][1])>2)??[]
export const aMano=new Map([
 [1,[[[[-1235,-1851.6],[-1213.4,-1861.3]]],[[0,19.6,4.613]],{}]],
 [22,[[[[-1233.6,-1907.2],[-1254.3,-1905.3]]],[[0,4,2.613]],{}]],
 [502,[[[[-1200.8,-1919.3],[-1220.1,-1912.3]],[[-1220.12,-1912.3],[-1232.6,-1908.2]]],[[1,6.5,3.413]],{}]],
 // El camino de las dos casas del pinar.
 [13,[[[[-1037.4,-1872.7],[-1018.6,-1882.5]],[[-1018.58,-1882.5],[-1009.5,-1885.9]]],[[1,2.4,3.413]],{}]],
 [14,[[[[-998.9,-1885.9],[-1009.3,-1880.1]],[[-1009.32,-1880.1],[-1029.3,-1872.1]]],[[0,6,1.113],[1,12.9,3.413]],{}]],
 // Reja de forja de la 640, en lugar del muro liso del mapa.
 [640,[[[[-829.4,-1806.8],[-813.4,-1794]]],[[0,1.3,1.013],[0,9,3.413]],{}]],
 // Finca de 2,5 hectáreas: solo el lado del camino.
 [1657,[nave,nave.flatMap((l,i)=>l[0][1]<-1768&&l[1][1]>-1750?[[i,7.3,3.413]]:[]),{}]]
])
