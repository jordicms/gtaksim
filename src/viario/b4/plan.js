import {alumbra,losaFerrocarril} from '../postes.js'
import {planLote,despeja} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {dibujaGlorietas} from '../glorieta.js'
import {move} from '../../geo.js'
import {cierre,verja} from './pasaje.js'
import {plaza,mobiliarioPlaza,juegosPlaza} from './plaza.js'
import {puente,barandas,pisaPuente} from './puente.js'
import {perfiles,acceso,sustituidas,limites,enB4,aparcamiento,pasos,bocas,aceras,carriles,glorietas,ejes} from './secciones.js'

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
 frente(-875.826,119.961,1.67,2.24,1.97,2.694), // querol-19706
 // B4.5. Cocheras de Querol 46 y 52. En 2024 no había nadie delante.
 frente(-883.794,195.905,1.673,2.52,1.97,2.978), // querol-46
 frente(-888.223,241.332,1.665,2.52,1.97,2.613), // querol-52
 // B4.3. Portones de Jaume I. En el 112, el 114 y el 23 la fila pintada
 // se interrumpe en 2024. En el 108 y la torre no hay plaza marcada.
 frente(-460.015,47.65,1.53,2.04,2.17,3.401), // jaume-108
 frente(-458.78,84.725,1.536,2.15,2.17,2.551), // jaume-112
 frente(-458.618,88.3,1.536,2.12,2.17,2.001), // jaume-114
 frente(-443.077,110.175,-1.606,1.87,2.01,2.652), // jaume-23
 frente(-440.539,180.1,-1.594,2.36,2.01,3.6), // jaume-torre
 // Salida del paso peatonal 24883923, de Z = 67,5 a 70,3.
 frente(-459.2,68.95,1.536,1.93,2.17,2.75), // paso-69
 // B4.4. Gregal. La tapia da directamente a la fila de coches.
 frente(-304.4,90.69,-3.071,0,1.41,2), // gregal-14
 frente(-300.474,90.914,-3.071,0,1.46,2.755), // gregal-12
 frente(-296.59,91.14,-3.071,0,1.51,.8), // gregal-12-pie
 // B4.7. Portones de Jaume I entre Farja y Boniche.
 frente(-452.412,267.699,1.523,1.74,2.17,3.1), // jaume-134
 frente(-452.2,272.8,1.523,1.77,2.17,3), // jaume-136
 frente(-450.947,292.997,1.523,1.48,2.17,2.7), // jaume-140
 frente(-450.424,302.601,1.523,1.42,2.17,3), // jaume-142
 frente(-449.282,323.999,1.51,1.57,2.17,2.9), // jaume-146
 frente(-448.469,339.001,1.509,1.67,2.17,2.8), // jaume-148
 frente(-433.734,340.981,-1.633,2.13,2.01,3.4), // jaume-este
 // B4.7 y B4.8. Hilera de Farja: una puerta de 1 m por vivienda, con la
 // batería enfrente. Se deja libre el ancho de cada puerta.
 frente(-418.655,221.822,3.096,3.08,4.5,1), // farja-esquina
 frente(-380.572,220.21,3.096,2.95,4.5,1), // farja-centro
 frente(-369.146,219.763,3.096,2.88,4.5,1), // farja-1
 frente(-363.229,219.513,3.096,2.86,4.5,1), // farja-2
 frente(-357.312,219.262,3.096,2.84,4.5,1), // farja-3
 frente(-351.396,219.012,3.096,2.82,4.5,1), // farja-4
 frente(-345.479,218.762,3.096,2.8,4.5,1), // farja-5
 frente(-339.562,218.512,3.096,2.78,4.5,1), // farja-6
 frente(-329.84,218.301,3.096,2.55,4.5,1) // farja-7
]

// Colón se dibuja en ../../town.js. Sus cuatro bocas del 7 y el 9, entre
// X = −853 y −838, no dejan entre ellas sitio para un coche. Se retiran
// los dos que las tapaban ya colocados: así la serie que da la pintura
// al resto de la ciudad conserva su orden.
// Tárrega es del mismo módulo. En el juego la acera norte mide unos 0,6 m y
// no se llegaba a los portales 13 y 15. Al sur, al este de X = −837, las
// fotos de 2024 muestran bordillo amarillo, bolardos y placas ante las
// persianas, y la ortofoto no recoge ningún coche.
export const despejadas=[[-849.098,157.909],[-841.508,158.294],
 [-868.44,214.03],[-861.53,214.05],[-833.27,219.32],[-827.11,219.33],[-815.11,219.37]]

// El lote B4 es un plan aparte con la misma forma que los anteriores.
export const loteB4={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB4,
 parking:aparcamiento,fronts:portones,crossings:pasos,mouths:bocas,walks:aceras,cycles:carriles,rings:glorietas,traces:ejes,
 draw(vista){
   marcasLote(vista)
   dibujaGlorietas(glorietas,vista)
   verja(vista)
   plaza(vista)
   puente(vista)
 },islands:[cierre,...juegosPlaza,...barandas],configure(plan,map){
   pisaPuente(plan,map)
   // Leopoldo Querol: loseta crema con paños rojos de lado a lado de la acera.
   const querol=plan.runs.get(24011190),ferro=plan.runs.get(563917383)
   if(ferro)ferro.tiles=losaFerrocarril
   if(querol)querol.tiles={color:'#ddd3bd',ink:'#b26a5b',step:4.8,tramo:.9}
 },fittings:f=>{mobiliarioPlaza(f);alumbra(f,'b4');f.row(f.run(23957917),1,'tapia','lamp',[8.5,37,65.8],'alta')},mapped:true}

export const planB4=(map,setbacks,obstacles,parked)=>{
 despeja(despejadas,obstacles,parked)
 return planLote(loteB4,'b4',map,setbacks,obstacles,parked)
}
