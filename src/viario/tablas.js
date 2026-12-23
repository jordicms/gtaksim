// Ayudas para las tablas de cada lote: anchos de acera leídos a lo largo de la
// calle y filas de coches junto a un bordillo medido.
const tabla=(p,n)=>{
 if(n<=p[0][0])return p[0][1]
 for(let i=1;i<p.length;i++)if(n<=p[i][0]){
   const [a,u]=p[i-1],[b,v]=p[i]
   return u+(v-u)*(n-a)/(b-a)
 }
 return p.at(-1)[1]
}
// [X o Z, ancho] de menor a mayor, según el eje largo de la calle.
export const fondo=(...p)=>(r,s)=>tabla(p,r.at(s)[r.axis])
export const solo=(a,b,f)=>(r,s)=>{const n=r.at(s)[r.axis];return n<a||n>b?0:f(r,s)}
export const cordon=(id,k,a,b,w=2.1)=>[id,k,a,b,w,'parallel',0]
export const filas=perfiles=>(id,k,a,b,borde,w=1.9,tipo='unpainted')=>[id,k,a,b,w,tipo,+(borde-perfiles.get(id)[0]/2-w).toFixed(2)]
