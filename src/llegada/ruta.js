// Recorrido de la llegada. x crece hacia el mar y z hacia el sur.
// El vuelo ligero y la bajada del juego comparten la misma espera sobre
// Sant Tomàs, así que el cambio de una imagen a otra no mueve la cámara.
export const spot=[-977.3,-169.9]          // la bici, en Carrer Sant Tomàs
export const fov=46
// La espera queda en el eje de la calle: la bajada no cruza tejados.
const eyes=[[980,300,1010],[330,268,770],[-800,186,460],[-991,112,34]]
const looks=[[-820,46,-330],[-860,36,-300],[-930,22,-260],[-977,16,-190]]
export const hover={eye:eyes[3],look:looks[3]}
const curve=(p,s)=>{
 const q=1-s,w=[q*q*q,3*q*q*s,3*q*s*s,s*s*s]
 return [0,1,2].map(i=>p.reduce((n,v,k)=>n+v[i]*w[k],0))
}
export const flight=s=>({eye:curve(eyes,s),look:curve(looks,s)})

// El avance depende de lo que ya ha cargado. Nunca se para del todo y no
// llega a la espera hasta que la calle se está construyendo.
export const stages=[.5,.8,1]
export function advance(state,dt,stage,landing){
 const goal=landing?1:stages[stage]
 // Entrada suave, velocidad limitada y frenada al acercarse.
 const pace=landing?.62:.105
 const wanted=Math.min(pace,(goal-state.s)*(landing?2.6:.62)+(landing?0:.004))
 state.v+=(wanted-state.v)*(1-Math.exp(-dt*(landing?5:1.7)))
 state.s=Math.min(1,state.s+Math.max(0,state.v)*dt)
 return state.s
}
export const arrived=state=>state.s>.9985

const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
// Bajada del juego: de la espera a los ojos del ciclista. Llega desde
// arriba para no atravesar al personaje.
export function descend(k,from,to){
 const e=smooth(0,1,k),side=smooth(0,.86,k)
 const over=to[1]+.2
 return {
   eye:[from[0]+(to[0]-from[0])*side,from[1]+(over-from[1])*(1-(1-e)**1.55)-.2*smooth(.8,1,k),from[2]+(to[2]-from[2])*side],
   turn:smooth(.12,.9,k)
 }
}
export {smooth}
// En vertical se abre el ángulo para no perder la costa a los lados.
export const lens=aspect=>aspect<1?Math.min(74,fov*1.42):fov
