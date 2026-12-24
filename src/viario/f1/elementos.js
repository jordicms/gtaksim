import {edge,outer} from '../curbs.js'
import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,sign}){
 const farolas=(id,k,a,b,paso=26,d='tapia')=>row(run(id),k,d,'lamp',cada(a,b,paso))
 // La sombra de cada farola se ve en la ortofoto. Donde la tapan los árboles
 // se sigue la separación de la calle.
 farolas(v.ferro,1,2374,2216,19.75);farolas(v.ferro,1,2117.25,1979,19.75);farolas(v.ferroAncho,-1,2530,2576,46,.6)
 farolas(v.senia,-1,-586,-232,24);farolas(v.senia,-1,-180,-152,28);farolas(v.seniaOeste,-1,-627,-868,24)
 farolas(v.sigaleroMar,1,-60,-206,27);farolas(v.sigalero,-1,-266,-436,28);farolas(v.sigaleroAlto,1,-458,-698,24,.5);farolas(v.sigaleroOeste,-1,-742,-912,25)
 farolas(v.fondo,-1,-620,-222,25);farolas(v.fondo,1,-181,-104,27)
 farolas(v.palmeral,-1,2098,2196,28);farolas(v.palmeral,-1,2242,2366,28);farolas(v.palmeral,-1,2402,2536,27);farolas(v.palmeral,-1,2582,2694,28)
 farolas(v.florida,-1,2684,2508,20);farolas(v.floridaNorte,-1,2486,2194,29);farolas(v.enric,-1,-752,-540,26.5)
 farolas(v.andreus,-1,-740,-300,25);farolas(v.viver,-1,-652,-728,25);farolas(v.alcora,-1,2618,2540,26);farolas(v.vilanova,-1,2690,2690)
 farolas(v.culla,-1,2588,2488,20);farolas(v.cabanes,1,2483,2547,21);farolas(v.borriol,1,2456,2314,22);farolas(v.vinaros,1,-546,-486,24);farolas(v.vinarosMar,1,-458,-378,24)
 farolas(v.agustina,1,2494,2418,27);farolas(v.bailen,-1,-811,-820,30);farolas(v.bailen,-1,-846,-940,24)
 farolas(v.xivert,-1,2060,1990,24);farolas(v.vicent,-1,2036,1990,23);farolas(v.vicentSur,-1,2066,2384,29);farolas(v.pou,-1,2096,2390,26)
 farolas(v.quevedo,-1,-820,-664,26);farolas(v.espada,-1,2172,2108,24);farolas(v.mechain,1,-806,-1004,24)
 farolas(v.albors,1,2214,2140,25);farolas(v.alborsNorte,-1,2164,2212,24,.6);farolas(v.almenara,-1,2112,1988,25);farolas(v.serveiJaume,1,1994,2046,26)
 for(const [id,a,b]of [[v.jaumeA,2054,1986],[v.jaumeD,2319,2182],[v.jaumeE,2382,2342],[v.jaumeF,2546,2396],[v.jaumeH,2636,2606],[v.jaumeJ,2692,2664]])farolas(id,1,a,b,37,.5)
 // Plátanos jóvenes de Salines entre las plazas. Desde X −937 ya están en salines.js.
 row(run(v.salines),-1,.8,'tree',[-1005,-985,-968,-950],'small')
 row(run(v.salines),1,.8,'tree',[-1012,-991,-974,-961,-948],'small')
 row(run(v.florida),1,.8,'tree',[2683,2676,2664,2658,2648.5,2640],'small')
 row(run(v.sigaleroAlto),1,.45,'tree',[-470,-500,-530,-580,-612,-660],'small')
 // Señales junto a las cebras y en las esquinas con detención. En una acera
 // estrecha el poste va contra la tapia y deja el paso libre.
 const poste=(r,n)=>{const q=r.chain(n),b=edge(r,q,1),f=outer(r,q,1);return f-b<1.3?f+Math.max(-.05,.85-f+b):b+.24}
 for(const [id,n]of v.pasos){const r=run(id);if(!r)continue;const c=id===v.sigaleroMar&&n>-40?n-3:n+(r.at(1)[r.axis]>r.at(0)[r.axis]?-3:3);sign(r,c,poste(r,c),'cross')}
 for(const [id,n]of [[v.senia,-140.5],[v.fondo,-93],[v.quevedo,-655],[v.espada,2098],[v.xivert,2068]])if(run(id))sign(run(id),n,poste(run(id),n),'stop')
}
