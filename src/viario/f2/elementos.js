import {edge,outer} from '../curbs.js'
import * as v from './secciones.js'
import {muebles} from './playa.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,sign,place}){
 const farolas=(id,k,a,b,paso=26,d='tapia')=>row(run(id),k,d,'lamp',cada(a,b,paso))
 muebles({run,row,place})
 farolas(v.ribaltaSur,1,2712,2828);farolas(v.ribalta,1,3206,2866,28)
 farolas(v.apostol,-1,-131.3,241.4);farolas(v.fleming,1,134,-172,27)
 farolas(v.pobla,-1,-150,-112,24);farolas(v.pobla,-1,-86,46,26);farolas(v.xert,1,166,14,28);farolas(v.xertMar,1,230,182,24)
 farolas(v.delicias,-1,3096,2974,24);farolas(v.benlliure,-1,-60,-176,26);farolas(v.ramon,-1,3190,3114,25);farolas(v.ramonSur,-1,3088,3000,26)
 farolas(v.forcall,1,2928,2970,24);farolas(v.toll,1,-134,-146,24)
 farolas(v.mohinoA,1,-44,-80,24,.6);farolas(v.mohinoE,1,-156,-178,22,.6);farolas(v.mohinoB,-1,-88,-108,20,.6)
 // Los árboles grandes de la acera ancha del sur y los del final, a los dos lados.
 row(run(v.mohinoE),-1,.8,'tree',[-354,-345,-278,-266,-257,-244,-236,-219,-188])
 row(run(v.mohinoE),1,.75,'tree',[-352.5,-343.5,-213,-204,-189])
 farolas(v.palmeral,-1,2706,2762,26);farolas(v.palmeral,-1,2796,2864,26);farolas(v.palmeral,-1,2942,3010,26)
 farolas(v.fleming,1,-200,-318,28);farolas(v.poblaO,1,-345,-262,27);farolas(v.pobla,-1,-248,-196,26);farolas(v.benlliureO,1,-240,-310,26)
 farolas(v.benlliure,-1,-206,-228,24);farolas(v.apostol,-1,-269.7,-175.4,20);farolas(v.moro,1,3206,3236,28,.6);farolas(v.nino,1,3184,3236,26,.6)
 farolas(v.polpis,-1,-352,-316,30);farolas(v.xivert,1,2782,2832,25,.6);farolas(v.traiguera,1,-350,-350,20,.6);farolas(v.mohinoE,1,-222,-346,28,.6)
 // Florida, l'Alcora, Viver y la Vilanova.
 farolas(v.mohinoF,-1,-445,-708,29,.5);farolas(v.poblaI,-1,-376,-710,27);farolas(v.traiguera,1,-392,-430,30);farolas(v.traiguera,1,-466,-704,28)
 farolas(v.florida,1,3040,2818,28);farolas(v.florida,-1,2794,2706,29);farolas(v.alcora,-1,2820,2750,28);farolas(v.polpis,-1,-380,-496,29)
 farolas(v.viver,-1,-548,-632,28);farolas(v.benlloch,-1,2734,2706,28);farolas(v.vilanova,-1,2724,2912,30);farolas(v.xivertN,-1,2890,2890)
 farolas(v.cervol,-1,-392,-496,26);farolas(v.palmeral,-1,3042,3068,26);farolas(v.palmeralN,-1,3092,3116,24);farolas(v.cami,-1,3200,3232,26,1.6)
 // Los plátanos jóvenes de Florida y la hilera del camí del Palmeral.
 row(run(v.florida),1,.55,'tree',[2792,2784,2775,2766,2758,2749,2741,2733,2724,2715,2706],'small')
 row(run(v.cami),-1,.55,'tree',[3195.6,3205.7,3218.5,3229],'small')
 // Gran Avinguda, Ferrocarril y las calles entre las dos.
 farolas(v.jaumeA,1,2758,2738,24,.5);farolas(v.jaumeB,1,2816,2784,30,.5);farolas(v.jaumeC,1,2844,2844,30,.5);farolas(v.jaumeF,1,2914,2914,30,.5);farolas(v.jaumeG,1,2936,2936,30,.5)
 farolas(v.ferroSur,-1,2712,2800,29,.5);farolas(v.ferroNorte,-1,2867,2938,26,1.4);farolas(v.elena,-1,-1034,-840,28);farolas(v.lledo,-1,-872,-1070,28)
 farolas(v.llucia,-1,-1052,-850,28);farolas(v.poblaI,-1,-833,-733,28);farolas(v.traiguera,1,-732,-792,28);farolas(v.benlloch,-1,2880,2776,27)
 farolas(v.mohinoG,-1,-750,-822,28,.5);farolas(v.alOeste,1,-918,-1018,27,.6);farolas(v.mohinoOeste,1,-1036,-1070,28,.5)
 farolas(v.ports,-1,-930,-886,24);farolas(v.portsNorte,-1,2952,2932,24)
 row(run(v.ferroNorte),-1,.6,'tree',[2863.5,2871.4,2880.5,2890,2909,2921,2936,2946],'small')
 row(run(v.alOeste),1,2.9,'tree',[-918,-925,-932,-940,-957,-965,-973,-992,-1000,-1008,-1016,-1023])
 // Señales junto a las cebras y en las esquinas con detención. En una acera
 // estrecha el poste va contra la tapia y deja el paso libre.
 const poste=(r,n)=>{const q=r.chain(n),b=edge(r,q,1),f=outer(r,q,1);return f-b<1.3?f+Math.max(-.05,.85-f+b):b+.24}
 for(const [id,n]of v.pasos){const r=run(id);if(!r)continue;const c=n+(r.at(1)[r.axis]>r.at(0)[r.axis]?-3:3);sign(r,c,poste(r,c),'cross')}
 for(const [id,n]of [[v.fleming,-66.5],[v.delicias,3016.6],[v.xertMar,179.5],[v.pobla,-107.5]])if(run(id))sign(run(id),n,poste(run(id),n),'stop')
}
