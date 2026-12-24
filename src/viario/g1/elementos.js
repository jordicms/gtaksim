import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,sign}){
 // Las sombras de las farolas se ven en la recta de Alfons XIII, cada 27 m. En las
 // demás calles se sigue esa separación.
 const farolas=(id,k,a,b,paso=27)=>row(run(id),k,'tapia','lamp',cada(a,b,paso))
 farolas(v.avenida,1,40,330);farolas(v.avenida,-1,362,860,29)
 farolas(v.alfons,1,20,120);farolas(v.alfons,1,151,232);farolas(v.rellano,-1,12,64,26);farolas(v.molinas,-1,20,190,28)
 const s=run(v.acceso1),d=run(v.desertSale)
 if(s)sign(s,3.4,-3.5,'triangle',true)
 if(d)sign(d,5.5,3,'triangle',true)
}
