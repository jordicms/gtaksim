// Mesas de terraza de una calle del casco, sacadas de los planes del juego:
// las de los locales (src/bayer.js) y las del café de la placeta (src/evening.js).
// El color de los muebles es estimado.
const estilos={'#403b38':'tinta','#3c3b39':'tinta','#842937':'tostado','#3082b1':'metal','#92b9ac':'metal'}
const {PI}=Math
export const terraza=({x0,x1,z0,z1},placeta)=>{
 const dentro=([x,z])=>x>x0&&x<x1&&z>z0&&z<z1
 return {plan:'bayer',gente:'bayerGuests',otros:placeta?['guests']:[],muebles({bayer,evening}){
   const cafe=placeta?(evening?.items??[]).filter(t=>dentro(t.p)):[]
   return {
     dining:[...bayer.dining.filter(t=>dentro(t.q)).map(t=>({...t,estilo:estilos[t.palette[0]]})),
       ...cafe.filter(t=>t.type==='table').map(({p})=>({q:p,origin:p.slice(0,2),y:0,estilo:'tinta',sillas:[PI/2,-PI/2,PI,0]}))],
     shades:cafe.filter(t=>t.type==='shade').map(({p:[x,z]})=>({x,z}))
   }
 }}
}
