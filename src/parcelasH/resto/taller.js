import plano from './plano.js'
import {barrio} from '../../parcelasG/taller.js'
export {F,E,lados} from '../../parcelasG/taller.js'
const zona=barrio(plano)
export const {lotes,finca}=zona
// Casas enteras: `villa`, como en las demás zonas de H.
export const villa=zona.villa
// Hileras con diseño hecho a mano (porchRows.js, patioRows.js, salines.js y painterRows.js):
// su frente se queda. `resto` viste solo las caras que el juego rellenaba con ventanas de
// catálogo: {número de edificio: [caras]}.
const caras=new Map(),TODO=new Set(['whole','rest','domestic','align','ownRoof','roofTone','losa','cubierta','ridge','hip','lean','eave'])
export function resto(cp,fuente,cuales,s){
 const antes=zona.filas().length
 finca(cp,fuente,{cubierta:false,trim:'#efe8d8',v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',...s,salta:lotes.get(cp).map(v=>v.bu).filter(b=>!cuales[b])})
 for(const f of zona.filas().slice(antes))caras.set(f,cuales[f[0]])
}
export const filas=()=>zona.filas().filter(f=>!caras.has(f)||caras.get(f).includes(f[1])).map(f=>caras.has(f)?[...f.slice(0,4),Object.fromEntries(Object.entries(f[4]).filter(([k])=>!TODO.has(k)))]:f)
