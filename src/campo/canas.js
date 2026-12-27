import {random} from '../geo.js'
import {inside} from '../singulares/dentro.js'

// La rotonda del sur, camino de Castelló: bordillo blanco y negro, franja de césped y el
// cañaveral seco del centro. El contorno de las cañas es el de la zona húmeda del mapa.
export const rotondaSur={x:-1177,z:5039}
export const borde=[[-1184.8,5078.8],[-1170.3,5079],[-1156.6,5074.1],[-1150.5,5069.6],[-1145.9,5064.9],[-1138,5049.7],[-1137.1,5032.6],[-1139.2,5024.9],[-1147.5,5011.6],[-1159.3,5003],[-1180.5,4999.2],[-1200.7,5006.9],[-1210.8,5017.9],[-1216.3,5031.8],[-1217.1,5040.8],[-1215.7,5050],[-1207.4,5065.6],[-1193.1,5076.2]]
const zona=[[-1159.1,5037.8],[-1186.9,5036],[-1194.1,5038.3],[-1195.1,5040.9],[-1183.9,5050.4],[-1171.1,5048.2],[-1167.4,5059.3],[-1167.5,5064.3],[-1164.1,5063.2],[-1160.7,5050],[-1153.8,5044]]
export const canas=(()=>{
 const r=random(5040),lista=[]
 for(let x=-1195;x<-1153;x+=1.55)for(let z=5036;z<5065;z+=1.55){
   const u=x+r()*1.2,v=z+r()*1.2
   if(inside(zona,u,v))lista.push([u,v,2+r()*1.3,r()*6.28,Math.floor(r()*4)])
 }
 return lista
})()
