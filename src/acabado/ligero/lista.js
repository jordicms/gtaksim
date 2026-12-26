// La lista de caras de una urbanización son decenas de miles: va en decímetros,
// cada número como diferencia con el anterior y en base 36, separados por comas.
// Cinco por cara y sus plantas: x, z, x, z, plantas, altura desde la que se ve.
// Con toFixed tardaba diez veces más.
const f=v=>{const a=v<0?-v:v;return (v<0?'-':'')+(a/10|0)+'.'+a%10}
const clave=(x,z,u,w,n)=>f(x)+','+f(z)+'/'+f(u)+','+f(w)+'/'+n
export function lee(texto){
 const caras={}
 if(!texto)return caras
 let x=0,z=0
 const q=texto.split(',')
 for(let i=0;i<q.length;i+=6){
   const a=x+parseInt(q[i],36),b=z+parseInt(q[i+1],36)
   x=a+parseInt(q[i+2],36);z=b+parseInt(q[i+3],36)
   caras[clave(a,b,x,z,q[i+4])]=parseInt(q[i+5],36)
 }
 return caras
}
export function escribe(caras){
 let x=0,z=0;const out=[],n=v=>Math.round(v*10)
 for(const [k,desde] of Object.entries(caras)){
   const [A,B,p]=k.split('/'),[a,b]=A.split(',').map(n),[c,d]=B.split(',').map(n)
   // Una cara en la misma raya del cero no se puede guardar así: se queda como estaba.
   if(clave(a,b,c,d,p)!==k)continue
   out.push(...[a-x,b-z,c-a,d-b].map(v=>v.toString(36)),p,desde.toString(36));x=c;z=d
 }
 return out.join()
}
// Cada cuadro se lee la primera vez que se pregunta por una de sus caras.
export function buscador(listas,cuadro){
 const leidos=new Map(),de=n=>{if(!leidos.has(n))leidos.set(n,lee(listas[n]));return leidos.get(n)}
 return {desde:k=>de(cuadro(k))[k],todas:()=>Object.assign({},...Object.keys(listas).map(de))}
}
