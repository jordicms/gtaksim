import {dist,move,yaw} from '../../geo.js'

// Pista ciclista de Ferrocarril. Conserva sus nodos y suaviza el dibujo de
// los quiebros, con un radio distinto al del carril de coche.
export function redondea(p,radio=3.2){
 const q=[p[0]]
 for(let i=1;i<p.length-1;i++){
   const a=p[i-1],b=p[i],c=p[i+1],d=Math.min(radio,dist(a,b)*.46,dist(b,c)*.46)
   const u=move(b,yaw(b,a),d),v=move(b,yaw(b,c),d)
   for(let j=0;j<=4;j++){
     const t=j/4
     q.push(b.map((n,k)=>u[k]*(1-t)**2+2*t*(1-t)*n+v[k]*t*t))
   }
 }
 return [...q,p.at(-1)]
}
