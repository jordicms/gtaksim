import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,sign}){
 const farolas=(id,k,a,b,paso=26,d='tapia')=>row(run(id),k,d,'lamp',cada(a,b,paso))
 farolas(v.ribaltaSur,1,2712,2828);farolas(v.ribalta,1,3200,2866,28)
 farolas(v.apostol,-1,-131.3,241.4);farolas(v.fleming,1,150,-172,27)
 farolas(v.pobla,-1,-150,-112,24);farolas(v.pobla,-1,-86,46,26);farolas(v.xert,1,166,14,28);farolas(v.xertMar,1,230,182,24)
 farolas(v.delicias,-1,3096,2974,24);farolas(v.benlliure,-1,-60,-176,26);farolas(v.ramon,-1,3190,3114,25);farolas(v.ramonSur,-1,3088,3000,26)
 farolas(v.forcall,1,2928,2970,24);farolas(v.toll,1,-134,-146,24)
 farolas(v.mohinoA,1,-44,-80,24,.6);farolas(v.mohinoE,1,-156,-178,22,.6);farolas(v.mohinoB,-1,-88,-108,20,.6)
 farolas(v.palmeral,-1,2706,2762,26);farolas(v.palmeral,-1,2796,2864,26);farolas(v.palmeral,-1,2942,3010,26)
 farolas(v.fleming,1,-200,-318,28);farolas(v.poblaO,1,-345,-262,27);farolas(v.pobla,-1,-248,-196,26);farolas(v.benlliureO,1,-240,-310,26)
 farolas(v.benlliure,-1,-206,-228,24);farolas(v.apostol,-1,-269.7,-175.4,20);farolas(v.moro,1,3206,3236,28,.6);farolas(v.nino,1,3184,3236,26,.6)
 farolas(v.polpis,-1,-352,-316,30);farolas(v.xivert,1,2782,2832,25,.6);farolas(v.traiguera,1,-350,-350,20,.6);farolas(v.mohinoE,1,-222,-346,28,.6)
 // Señales junto a las cebras y en las esquinas con detención.
 for(const [id,n]of v.pasos){const r=run(id);if(r)sign(r,n+(r.at(1)[r.axis]>r.at(0)[r.axis]?-3:3),v.bordillo(id,1,n)+.24,'cross')}
 for(const [id,n]of [[v.fleming,-66.5],[v.delicias,3016.6],[v.xertMar,179.5],[v.pobla,-107.5]])if(run(id))sign(run(id),n,v.bordillo(id,1,n)+.24,'stop')
}
