// Montemolino, V109–117. La ortofoto permite situar los dos descansos
// y el desembarco. Reparto estimado de la altura entre las dos rasantes
// del juego. Las contrahuellas comparten definición con la pisada.
export const escala=[[-1607.44,606.7],[-1602.94,604.65],[-1603.34,609.43],
 [-1599.827,609.192],[-1599.14,609.862]]
export const semiancho=.79
const tramos=[[.71,3.43,7],[1.51,3.68,6],[1.11,2.95,4],[0,.96,0]]
const salto=(46.485-43.747)/17
const ejes=escala.slice(1).map(([x,z],i)=>{
 const a=escala[i],l=Math.hypot(x-a[0],z-a[1])
 return {a,l,u:(x-a[0])/l,v:(z-a[1])/l}
})
// La bisectriz prolonga el rellano exterior y recorta el interior.
// Así se unen los contornos sin duplicar suelo ni cerrar la vuelta.
export const vuelos=ejes.map(({a,l,u,v},i)=>{
 const [desde,hasta,n]=tramos[i]
 const giro=q=>q?(u*q.v-v*q.u)/(1+q.u*u+q.v*v):0
 const inicio=-giro(ejes[i-1]),fin=-giro(ejes[i+1])
 const peldaños=tramos.slice(0,i).reduce((s,t)=>s+t[2],0)
 const cota=j=>43.747+(peldaños+j)*salto
 const huella=(hasta-desde)/Math.max(n,1)
 const cortes=[0,...Array.from({length:n},(_,j)=>desde+j*huella),l]
 const pie=(s,d=0)=>{
   const t=s+(s===0?inicio:s===l?fin:0)*d
   return [a[0]+u*t-v*d,a[1]+v*t+u*d]
 }
 return {a,l,u,v,inicio,fin,n,desde,hasta,huella,cortes,cota,pie}
})

function perfil(x,z){
 if(x< -1608.2||x> -1597.9||z<602.8||z>610.9)return
 for(const t of vuelos){
   const a=x-t.a[0],b=z-t.a[1],s=t.u*a+t.v*b,d=t.u*b-t.v*a
   const margen=semiancho-Math.abs(d)
   if(margen<-.29||s<t.inicio*d-1e-8||s>t.l+t.fin*d+1e-8)continue
   const j=Math.max(0,Math.min(t.n,1+Math.floor((s-t.desde)/t.huella)))
   // Ocultar el terreno bajo la losa. En los extremos la cota
   // del firme empalma con la de la acera inferior y la superior.
   const fondo=.023+.41*Math.max(0,Math.min(1,t===vuelos[0]?s/.66:t.n?1:(t.l-s)/.52))
   return {y:t.cota(j),margen,fondo}
 }
}
export function taludEscala(x,z,h){
 const q=perfil(x,z)
 if(!q)return h
 const f=Math.min(1,1+q.margen/.29)
 return h+(q.y-q.fondo-h)*f
}
export function pisoEscala(x,z){
 const p=perfil(x,z)
 return p&&p.margen>=0?p.fondo:0
}
