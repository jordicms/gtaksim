import plano from './plano.js'
import {barrio} from '../../parcelasG/taller.js'
export {F,E,lados,ciego,vanos,casa} from '../../parcelasG/taller.js'
const zona=barrio(plano)
export const {lotes,filas,finca,marquesina}=zona
// La luz del juego enciende los ocres y granates: un color vivo se mezcla con crema.
const suave=c=>{
 if(!/^#[0-9a-f]{6}$/i.test(c??''))return c
 const v=[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)),viva=1-Math.min(...v)/Math.max(...v)
 return viva<.36?c:'#'+v.map((x,i)=>Math.round(x+([236,226,208][i]-x)*Math.min(.45,viva-.12)).toString(16).padStart(2,'0')).join('')
}
// En esta zona `tejas` nombra los cuerpos bajos con teja: los principales la llevan
// siempre que la casa la tenga, salvo los de `planas`.
export function villa(cp,fuente,{tejas=[],...s}){
 const vs=lotes.get(cp).filter(v=>!v.hecho),alto=Math.max(...vs.filter(v=>v.area>=20).map(v=>v.levels),1),sin=[s.planas,s.cocheras,s.ciegos].flat()
 const cuerpos=vs.filter(v=>(v.levels>=alto&&v.area>=22||v.levels>1&&v.area>=40)&&!sin.includes(v.bu)).map(v=>v.bu)
 zona.villa(cp,fuente,{...s,tone:suave(s.tone),tejas:[...new Set([...cuerpos,...tejas])]})
}
// Tonos que se repiten: teja envejecida, nueva, parda y gris; pinturas y forjas.
export const TEJA='#b98468',ROJA='#b9684c',PARDA='#9c8672',CLARA='#c7b49a',OSCURA='#6f655d',BLANCO='#f5f3ec',CREMA='#ecdfc2',AMARILLO='#ecdca0',OCRE='#dfb45e',
 NEGRO='#34383a',PARDO='#6b4a36',GRIS='#8d9193',PIEDRA='#b9a98c',LADRILLO='#b5694c'
// Zócalo de mampostería y puerta de garaje de madera, que salen en muchas casas.
export const roca=(h=1,c=PIEDRA)=>[c,h,'mamposteria']
