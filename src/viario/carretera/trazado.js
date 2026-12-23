// Sin importar geo.js: el relieve usa estos ejes al cargarse.
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])

// Eje de una pieza de carretera: puntos [x, z] o [x, z, cota]. `at(s, d)` da el
// punto a `s` metros del inicio y `d` a la derecha. En los quiebros la normal
// gira poco a poco, así dos bordes paralelos no se cortan ni dejan hueco.
export function trazado(puntos){
 const p=puntos.filter((q,i)=>!i||dist(q,puntos[i-1])>.01),t=[]
 let length=0
 for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=dist(a,b)
   t.push({a,b,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l,s:length})
   length+=l
 }
 const tramo=s=>{let i=0;while(i<t.length-1&&t[i+1].s<=s)i++;return i}
 function rumbo(s){
   const i=tramo(s),{l,u,v,s:o}=t[i],e=s-o,m=l/2,j=e<m?i-1:i+1,q=t[j]
   if(!q)return [u,v]
   const n=Math.hypot(u+q.u,v+q.v)||1,f=Math.min(1,(e<m?e:l-e)/Math.min(m,5))
   const x=(u+q.u)/n,z=(v+q.v)/n,a=x+(u-x)*f,b=z+(v-z)*f,h=Math.hypot(a,b)||1
   return [a/h,b/h]
 }
 const at=(s,d=0)=>{
   const {a,u,v,s:o}=t[tramo(s)],[x,z]=rumbo(s)
   return [a[0]+u*(s-o)-z*d,a[1]+v*(s-o)+x*d]
 }
 const angle=s=>{const [x,z]=rumbo(s);return Math.atan2(x,-z)}
 function project(x,z){
   let m
   for(const {a,l,u,v,s} of t){
     const p=x-a[0],q=z-a[1],e=Math.max(0,Math.min(l,p*u+q*v)),d=Math.hypot(p-e*u,q-e*v)
     if(!m||d<m.d)m={d,s:s+e,lado:q*u-p*v<0?-1:1}
   }
   return m
 }
 return {p,length,at,angle,project,tramos:t}
}

// Suaviza una poligonal sin mover sus extremos ni los puntos de `fijos`
// (nudos de los que sale otra vía). Cada vuelta recorta las esquinas.
export function suaviza(p,{vueltas=2,fijos=[],minimo=2.6}={}){
 const fijo=q=>fijos.some(f=>dist(f,q)<.02)
 let r=p
 for(let k=0;k<vueltas;k++){
   const o=[r[0]]
   for(let i=1;i<r.length-1;i++){
     const [a,b,c]=[r[i-1],r[i],r[i+1]]
     if(fijo(b)||dist(a,b)<minimo||dist(b,c)<minimo){o.push(b);continue}
     o.push(b.map((v,j)=>v+(a[j]-v)*.25),b.map((v,j)=>v+(c[j]-v)*.25))
   }
   r=[...o,r.at(-1)]
 }
 return r
}

// Valor interpolado sin quiebros en una tabla [[n, valor], …] creciente.
export function perfil(filas){
 const g=filas.map((c,i)=>{
   const a=filas[Math.max(0,i-1)],b=filas[Math.min(filas.length-1,i+1)]
   return (b[1]-a[1])/((b[0]-a[0])||1)
 })
 return n=>{
   if(n<=filas[0][0])return filas[0][1]
   if(n>=filas.at(-1)[0])return filas.at(-1)[1]
   let i=1
   while(n>filas[i][0])i++
   const [a,u]=filas[i-1],[b,v]=filas[i],l=b-a,t=(n-a)/l,k=t*t*(3-2*t)
   return u+(v-u)*k+l*t*(1-t)*((1-t)*g[i-1]-t*g[i])
 }
}
