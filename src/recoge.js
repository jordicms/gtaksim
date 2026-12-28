// Safari cierra la página si pasa de 2.048 MB, y mientras el hilo está ocupado no
// tira la basura: se amontona hasta doblar lo que de verdad se usa. Aquí se le da pie
// entre etapas. Safari recoge según lo que se le ha pedido desde la última vez, así que
// se le piden bloques y se vacían en el acto: cuentan todos, pero en memoria solo hay
// uno. Nada de un bloque grande sin tocar: si reutiliza sitio lo pone entero a cero, y
// uno de 1 GB llevó el pico a 2.982 MB.
const MB=1<<20,BLOQUE=8*MB,VUELTA=32,TOPE=1500
const pausa=ms=>new Promise(sigue=>setTimeout(sigue,ms))
// Lo que ya sobrevivió a una recogida solo desaparece en una completa.
let testigo={}
// `cada`: bloques seguidos. Con el juego en marcha van pocos, para no comerse un cuadro.
export async function recoge(cada=VUELTA){
 if(!ArrayBuffer.prototype.transfer||typeof WeakRef!=='function')return pausa(50)
 const viejo=new WeakRef(testigo),empieza=performance.now();testigo={}
 while(performance.now()-empieza<TOPE){
   // Preguntar por el testigo lo mantiene vivo hasta que acaba el turno.
   await pausa(0)
   for(let j=0;j<cada;j++)new ArrayBuffer(BLOQUE).transfer(0)
   await pausa(16)
   if(!viejo.deref())break
 }
 // Lo que ha quedado libre se devuelve al sistema poco a poco.
 await pausa(100)
}
// Hace un trabajo que viene por partes. Tras cada una espera a `entre`, que recibe un
// nombre, para soltar basura, o una función, para hacer algo que solo toca en el teléfono.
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
