import plano from './plano.js'
import {barrio} from '../../parcelasG/taller.js'
export {F,E,lados,ciego,vanos,casa} from '../../parcelasG/taller.js'
const zona=barrio(plano)
export const {lotes,filas,finca,marquesina}=zona
// Los cuerpos principales llevan siempre teja; `tejas` añade los bajos que también la tienen.
export const villa=(cp,fuente,{tejas=[],...s})=>{
 const vs=lotes.get(cp),alto=Math.max(...vs.filter(v=>v.area>=20).map(v=>v.levels),1),fuera=new Set([...s.planas??[],...s.ciegos??[],...s.cocheras??[]])
 const suyos=vs.filter(v=>!fuera.has(v.bu)&&!s.vol?.[v.bu]?.azotea&&(v.levels>=alto&&v.area>=22||v.levels>1&&v.area>=40)).map(v=>v.bu)
 return zona.villa(cp,fuente,s.teja?{...s,tejas:[...new Set([...suyos,...tejas])]}:s)
}
// Tonos que se repiten: teja envejecida, teja nueva y teja parda; pinturas, forja y piedra.
export const TEJA='#b98468',NUEVA='#c98a5e',ROJA='#b0694f',PARDA='#96806f',OSCURA='#6f655d',BLANCO='#f5f3ec',CREMA='#ecdfc2',OCRE='#e2b868',NEGRO='#34383a',PARDO='#6b4a36',MIEL='#a8703a',GRANATE='#6f2f30',GRIS='#8d9193',PIEDRA='#b9a08c'
// Bajo de piedra de la sierra, en las casas que apoyan en la ladera.
export const roca=(h=1)=>[PIEDRA,h,'mamposteria']
// Cabaña de madera: tablas en toda la fachada.
export const madera=(c,s={})=>({tone:c,trim:'#e9e2d2',obra:'liston',...s})
