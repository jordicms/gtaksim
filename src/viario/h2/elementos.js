import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row}){
 // Farolas en una sola acera, contra la tapia, como se ve por sus sombras en Xúquer.
 const farolas=(id,k,a,b,paso=30)=>{const r=run(id);if(r)row(r,k,'tapia','lamp',cada(a,Math.min(b,r.length-9),paso))}
 for(const [id,k,a=14]of [[v.guadiana,-1],[v.ferradura,-1],[v.andromeda,-1],[v.piGros,-1,70],[v.segura,1],[v.xuquer,1],[v.turia,-1],[v.molta,-1],
   [v.lactia,1],[v.garbi,-1],[v.menut,-1],[v.sil,1],[v.perdius,-1,20],[v.gavines,-1],[v.guatla,-1],[v.sirioC,1],[v.mola,-1],[v.cassim,1],
   [v.teuladins,1],[v.mimosas,-1,20],[v.melodia,1],[v.amunt,-1],[v.quinta,-1,24]])farolas(id,k,a,999)
 farolas(v.timonet,1,14,90);farolas(v.timonet,-1,118,999)
}
