import {ejes} from './ejes.js'
import {anchos,camiVell,camiVellFondo,roig,xiva,cirerer,cirererSur,cirererAlto,creuetesAlta,ferrer,puro,safanoriero,cantereres,barranc,solsida,pinar} from './vias.js'

// Orden en que las calles toman su cota: la que llega se ajusta a la que pasa.
// `tope` es la pendiente máxima; las cuestas del Refugi pasan del 20 %, y el Barranc baja más de quince metros en los sesenta primeros.
const via=(ids,tope)=>({ids,ejes:ids.map(id=>ejes.get(id)),w:Math.max(...ids.map(id=>anchos.get(id))),tope})
export const rampas=[
 via([barranc],.27),via([camiVell],.17),via([cirerer,cirererSur],.17),via([cirererAlto],.17),via([roig],.2),via([xiva],.24),via([creuetesAlta],.12),
 via([cantereres],.17),via([safanoriero],.12),via([puro],.2),via([ferrer],.24),via([camiVellFondo],.16),via([solsida],.22),via([pinar],.2)
]
