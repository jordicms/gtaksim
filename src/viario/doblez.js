// En la ladera un paño de calzada de casi tres metros no sigue el suelo: donde la calle
// baja a un paso o se abre en un cruce, dos paños de calles distintas quedaban a veinte
// centímetros uno de otro. Aquí se parte el paño solo donde el suelo se dobla.
const ALTA=40
export const enLadera=(r,alto)=>alto(...r.at(r.length/2))>ALTA
// Cortes a lo largo: se añade el punto medio mientras el suelo se aparte de la recta.
export function dobla(cortes,r,alto,d,falta=.05){
 const y=s=>[-d,0,d].map(v=>alto(...r.at(s,v))),l=[]
 const mira=(a,b,p,q)=>{
   if(b-a>=1){
     const m=(a+b)/2,o=y(m)
     if(o.some((v,i)=>Math.abs(v-(p[i]+q[i])/2)>falta)){mira(a,m,p,o);mira(m,b,o,q);return}
   }
   l.push(b)
 }
 let antes=y(cortes[0]);l.push(cortes[0])
 for(let i=1;i<cortes.length;i++){const o=y(cortes[i]);mira(cortes[i-1],cortes[i],antes,o);antes=o}
 return l
}
// En cuántos trozos se parte la calzada de lado a lado en una sección.
export function trozos(r,alto,s,d){
 const [a,b,c]=[-d,0,d].map(v=>alto(...r.at(s,v))),e=Math.abs(b-(a+c)/2)
 return e<=.03?1:e<=.1?2:4
}
