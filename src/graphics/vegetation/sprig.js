import {mapaRamo} from '../../flora/follaje.js'

// La misma ramilla que llevan las copas de lejos: al acercarse solo cambia
// cuántas hay, no el dibujo.
const tipos={pine:'Pino',olive:'Olivo',cypress:'Cipres',shrub:'Seto',hedge:'Seto'}
export const sprig=kind=>mapaRamo(tipos[kind],384)
