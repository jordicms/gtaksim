// Lo que se repite en las urbanizaciones, corregido por tipo con la vista pública de
// cuarenta calles (docs/fidelidad/calles-vivas): Heliòpolis, La Parreta, Montornés, Les
// Palmes, Montemolino y El Refugi. Los tonos y la altura de los setos son estimados.
export const urbanizacion=(x,z)=>x<-1500||z>1900
// La mampostería de la lámina tiene la junta marrón oscuro. Allí la piedra es ocre clara
// o gris, con la junta casi blanca: es la caliza irregular de la misma familia de láminas.
const OCRE=[.93,.905,.86],tintes=new Map()
export function piedraClara(c){
 let t=tintes.get(c)
 if(!t){
   // Solo se corrigen los tintes casi blancos: uno medido más oscuro ya dice su color.
   const n=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),claro=Math.min(...n)>150
   tintes.set(c,t='#'+n.map((v,i)=>Math.min(255,Math.round(claro?v*OCRE[i]:v*1.12)).toString(16).padStart(2,'0')).join(''))
 }
 return t
}
const VIEJO='mamposteria',NUEVO='tosca',vistos=new WeakSet()
// Setos: verde apagado, y los que llevan la altura por defecto suben hasta taparse de la calle.
export const SETO='#a0a38c',COPA='#aeb294'
const alto=h=>h>=1.6&&h<=1.95?Math.round((h+.3)*1000)/1000:h
export function afinaCierre(row){
 if(!row.b4||vistos.has(row)||!urbanizacion(...row.a))return row
 vistos.add(row)
 if(row.wall?.[3]===VIEJO)row.wall=row.wall.map((v,i)=>i===2?piedraClara(v):i===3?NUEVO:v)
 if(row.clipped){row.clipped=row.clipped.map(([l,r,d,h,w,lo])=>[l,r,d,alto(h),w,lo,SETO]);row.copaSeto=COPA}
 return row
}
