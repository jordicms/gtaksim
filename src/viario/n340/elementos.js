export function elementos({sign,run}){
 // Bajada de Heliòpolis a la rotonda de la Paella: límite de 40 a los dos lados. Los avisos de
 // peligro que van antes están en `carteles.js`.
 const baja=run(999678160)
 for(const d of [-5.1,5.1])sign(baja,3491,d,'limit40')
}
