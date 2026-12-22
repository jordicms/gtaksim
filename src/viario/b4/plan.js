import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {dibujaGlorietas} from '../glorieta.js'
import {dist,move} from '../../geo.js'
import {perfiles,acceso,sustituidas,limites,enB4,aparcamiento,pasos,bocas,aceras,carriles,glorietas} from './secciones.js'

// Banda de estacionamiento frente a cada portón medido de B4.1, a lo
// ancho de la hoja: X, Z de la boca, giro hacia la calle, retiro del
// cordón, fondo de la banda y luz. Reservas de aparcamiento, como las de
// Jaume I en B3. No cambian el bordillo ni acreditan un vado. Quedan
// fuera el acceso de obra de Elíes 18 y el patio de Querol 24, cuyo uso
// por vehículos está sin confirmar. Ver docs/fidelidad/viario-b4.
const frente=(x,z,giro,retiro,fondo,luz)=>({p:[[retiro,-luz/2],[retiro+fondo,-luz/2],[retiro+fondo,luz/2],[retiro,luz/2]]
 .map(([u,v])=>move([x,z],giro,u,v))})
export const portones=[
 // Mossén Elíes, batería oeste. Las arcadas, el 12, el 14 y la villa.
 frente(-760.507,13.058,1.485,2.02,4.58,3.126), // elies-arcadas
 frente(-760.143,17.692,1.484,2.06,4.58,3.291), // elies-chapa
 frente(-759.019,30.987,1.484,2.1,4.58,3.949), // elies-festival
 frente(-757.973,44.255,1.484,2.21,4.58,2.411), // elies-azul
 frente(-757.385,51.54,1.484,2.26,4.58,1.024), // elies-azul-pie
 // Peris, espiga junto a las casas. Dos cocheras y el portón junto al 40.
 frente(-825.482,48.452,1.515,2.34,4.65,2.947), // peris-19608
 frente(-824.684,59.041,1.515,2.13,4.65,2.741), // peris-19610
 frente(-819.348,129.859,1.41,1.46,4.5,2.871), // peris-19639
 // Querol, la cochera del 34.
 frente(-875.826,119.961,1.67,2.24,1.97,2.694) // querol-19706
]

// Colón se dibuja en ../../town.js. Sus cuatro bocas del 7 y el 9, entre
// X = −853 y −838, no dejan entre ellas sitio para un coche. Se retiran
// los dos que las tapaban ya colocados: así la serie que da la pintura
// al resto de la ciudad conserva su orden.
export const despejadas=[[-849.098,157.909],[-841.508,158.294]]
function despeja(obstacles,parked){
 const centro=o=>[0,1].map(j=>o.p.reduce((v,q)=>v+q[j],0)/o.p.length)
 for(const p of despejadas){
   const coche=parked.findIndex(v=>dist(v.p,p)<.01)
   if(coche<0)continue
   parked.splice(coche,1)
   obstacles.splice(obstacles.findIndex(o=>o.parked&&dist(centro(o),p)<.01),1)
 }
}

// El lote B4 es un plan aparte con la misma forma que los anteriores.
export const loteB4={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB4,
 parking:aparcamiento,fronts:portones,crossings:pasos,mouths:bocas,walks:aceras,cycles:carriles,rings:glorietas,
 draw(vista){
   marcasLote(vista)
   dibujaGlorietas(glorietas,vista)
 },mapped:true}

export const planB4=(map,setbacks,obstacles,parked)=>{
 despeja(obstacles,parked)
 return planLote(loteB4,'b4',map,setbacks,obstacles,parked)
}
