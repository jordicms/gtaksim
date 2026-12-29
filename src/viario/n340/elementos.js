export function elementos({sign,run,add}){
 // Bajada de Heliòpolis a la rotonda de la Paella: límite de 40 a los dos lados. Los avisos de
 // peligro que van antes están en `carteles.js`.
 const baja=run(999678160)
 for(const d of [-5.1,5.1])sign(baja,3491,d,'limit40')
 // Pilonas amarillas donde el carril bici cruza el brazo de levante de la Paella. Van a un lado del carril.
 for(const p of [[-1266.05,3558.72],[-1275.54,3555.74]])add('peg',p,-1.2,'amarillo')
}
