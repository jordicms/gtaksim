import {footprint} from './ratlla.js'

// Zonas de juegos públicas que el mapa solo trae como mancha de suelo. Sitio, giro y
// tipo de cada juego, leídos en la ortofoto PNOA de 2024: [tipo, X, Z, giro]. El modelo y
// los colores son estimados. Los de Castelló, la Corte, la estación, las salinas y el
// parque acuático ya tienen los suyos.
export const juegos=[
 // Heliòpolis
 // Los del Tobogán azul (−827, 2687) ya están en salines.js.
 ['slide',-1011.1,2621.9,.32],['spring',-1010.5,2628.9,.8],
 ['slide',-411,3091.9,-.9],['spring',-411.3,3098.5,-.5],['spring',-406.8,3100.5,-.5],
 ['slide',-327,2811.5,.6],['spring',-329,2820.7,.7],
 ['spring',-897.3,2955.5,.95],['spring',-903.4,2949.4,1.3],['spring',-904.8,2954.3,1.3],
 ['swing',-657.6,2150.4,1.2],
 ['swing',-158.4,3584,1.2],
 ['slide',510.7,4021.9,.1],['spring',518.3,4017.7,.1],
 // Jaume I y el casco
 ['slide',-446.9,772.2,1.5],['spring',-447.9,780.4,.2],
 ['spring',-396.3,987,0],['slide',-389.6,987.1,.9],
 ['spring',-1092.3,-207.7,.05],
 // Torreón y La Torre
 ['slide',-611.3,-97,-1.5],
 ['slide',-289.9,-817.3,-1.5],['swing',-293.3,-816.1,0],
 // Camp de Fútbol y Muntaner
 ['swing',-1400.7,-160.3,-.2],['slide',-1394.6,-159.7,1.3],
 ['slide',-1315.8,-90.7,.9],['spring',-1313.3,-91.6,.4],
 ['slide',-1209.2,-178,.3],['spring',-1204,-186,.4]
].map(([tipo,x,z,a])=>({tipo,x,z,a}))
const lado={slide:[3.1,1.04],swing:[4.3,1.1],spring:[2.2,.64]}
// Cada juego ocupa su huella: no se atraviesa en bici ni a pie.
export const solidosJuegos=()=>juegos.map(({tipo,x,z,a})=>({p:footprint([x,z,a],...lado[tipo])}))
