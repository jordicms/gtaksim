import plano from './plano.js'
import {barrio} from '../../parcelasG/taller.js'
export {F,E,lados,ciego,vanos,casa} from '../../parcelasG/taller.js'
const zona=barrio(plano)
export const {lotes,filas,finca,marquesina}=zona
// Los tejados de `tejas` se suman a los de los cuerpos principales.
const principales=(cp,{planas=[],ciegos=[],cocheras=[]})=>{
 const vs=lotes.get(cp).filter(v=>!v.hecho),alto=Math.max(...vs.filter(v=>v.area>=20).map(v=>v.levels),1)
 return vs.filter(v=>(v.levels>=alto&&v.area>=22||v.levels>1&&v.area>=40)&&![...planas,...ciegos,...cocheras].includes(v.bu)).map(v=>v.bu)
}
export const villa=(cp,fuente,s)=>zona.villa(cp,fuente,s.teja&&s.tejas?{...s,tejas:[...new Set([...principales(cp,s),...s.tejas])]}:s)
// Tonos que se repiten: teja envejecida, teja nueva y teja parda; pinturas y forjas.
export const TEJA='#b98468',ROJA='#b0694f',PARDA='#96806f',OSCURA='#6f655d',BLANCO='#f5f3ec',CREMA='#ecdfc2',NEGRO='#34383a',PARDO='#6b4a36',GRIS='#8d9193',PIEDRA='#b9a98c'
