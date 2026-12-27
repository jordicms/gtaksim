export function elementos({sign,run}){
 // Bajada de Heliòpolis a la rotonda de la Paella: aviso de glorieta y límite de 40, a los dos
 // lados, vistos en la vista pública. La distancia exacta a la rotonda es estimada.
 const baja=run(999678160)
 for(const d of [-5.1,5.1]){sign(baja,3362,d,'triangle');sign(baja,3491,d,'limit40')}
}
