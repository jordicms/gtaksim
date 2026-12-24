import * as v from './secciones.js'

const cada=(a,b,paso)=>{const n=Math.max(1,Math.round((b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row}){
 // El camino del centro lleva farolas bajas de globo; el del monasterio, columnas.
 // Se ven en las fotos; la separación es estimada.
 row(run(v.centro),1,'tapia','lamp',cada(86,164,26),-1)
 row(run(v.explanada),-1,'tapia','lamp',cada(12,56,22),1)
}
