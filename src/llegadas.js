import fijas from '../data/llegadas.json' with {type:'json'}

// Dónde aparece quien juega: ahí no se aparca. La lista sale de los viajes con
// `npm run llegadas`; así la ciudad no carga los viajes, que son del juego.
export const enCoche=fijas.coche,aPie=fijas.pie
// Las puertas de los tres interiores. Las usa también venues.js.
export const puertas={estacion:[-1552.8,-32.2],teatre:[-918.52,-269.81],moll:[-811.9,-108.14]}
