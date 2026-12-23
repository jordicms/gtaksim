import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,sign}){
 const farolas=(id,k,a,b,paso=26,d='tapia')=>row(run(id),k,d,'lamp',cada(a,b,paso))
 farolas(v.ribaltaSur,1,2712,2828);for(const z of [3200,3173,3155,3127,3075,3032,3012,2886])farolas(v.ribalta,1,z,z)
 farolas(v.apostol,-1,2822,3230);farolas(v.fleming,1,150,-172,27)
 farolas(v.pobla,-1,-150,-112,24);farolas(v.pobla,-1,-86,46,26);farolas(v.xert,1,166,14,28);farolas(v.xertMar,1,230,182,24)
 farolas(v.delicias,-1,3096,2974,24);for(const x of [-60,-84,-110,-136,-166])farolas(v.benlliure,-1,x,x);for(const z of [3190,3136,3114])farolas(v.ramon,-1,z,z);farolas(v.ramonSur,-1,3088,3000,26)
 farolas(v.forcall,1,2928,2970,24);farolas(v.toll,1,-134,-146,24)
 farolas(v.mohinoA,1,-44,-80,24,.6);farolas(v.mohinoE,1,-156,-178,22,.6);farolas(v.mohinoB,-1,-88,-108,20,.6)
 // Señales junto a las cebras y en las esquinas con detención.
 for(const [id,n]of v.pasos){const r=run(id);if(r)sign(r,n+(r.at(1)[r.axis]>r.at(0)[r.axis]?-3:3),v.bordillo(id,1,n)+.24,'cross')}
 for(const [id,n]of [[v.fleming,-66.5],[v.delicias,3016.6],[v.xertMar,179.5],[v.pobla,-107.5]])if(run(id))sign(run(id),n,v.bordillo(id,1,n)+.24,'stop')
}
