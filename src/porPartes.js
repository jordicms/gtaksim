// Montar la ciudad ocupaba el hilo 20 s seguidos, y así el navegador no puede soltar nada.
// Entre etapas se le deja un respiro. Forzarle a recoger pidiendo memoria no mejora nada
// que se pueda medir: comparado en Safari el 28 de diciembre de 2026.
export const respiro=()=>new Promise(sigue=>setTimeout(sigue,0))
// Hace un trabajo que viene por partes. Tras cada una espera a `entre`, que recibe un
// nombre, para dar un respiro, o una función, para hacer algo que solo toca en el teléfono.
export async function porPartes(partes,entre){
 for(;;){
   const {done,value}=partes.next()
   if(done)return value
   await entre(value)
 }
}
export function deUna(partes){
 for(;;){const {done,value}=partes.next();if(done)return value}
}
