import {edge,outer} from '../curbs.js'
import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,sign}){
 const farolas=(id,k,a,b,paso=26,d='tapia')=>{if(run(id))row(run(id),k,d,'lamp',cada(a,b,paso))}
 // Fleming, Bassot, Tasio y Balaguer: báculos junto al bordillo.
 farolas(v.flemingC,-1,3726,3350,31,.5);farolas(v.flemingS,-1,3946,3846,33,.5)
 farolas(v.bassot,1,478,345,33,.5);farolas(v.tasio,-1,552,462,30,.5);farolas(v.balaguer,1,664,548,29,.5)
 farolas(v.hierro,1,300,185,38,.5);farolas(v.serradal,1,3438,3345,31,.5);farolas(v.mohinoB,1,240,196,22,.5)
 farolas(v.apostol,-1,3300,3480,30);farolas(v.apostol,-1,3520,3640,30);farolas(v.apostol,-1,3664,3782,30);farolas(v.apostol,-1,3812,3954,28)
 farolas(v.flemingS,1,4310,3975,48,.5);farolas(v.apostol,-1,3975,4040,28);farolas(v.curva,-1,815,705,28);farolas(v.senillar,1,855,712,29,.5)
 for(const id of [v.serrano,v.fortea,v.espla,v.iturbi])farolas(id,-1,440,id===v.espla?565:600,32)
 farolas(v.asensio,1,595,695,33);farolas(v.rodrigo,-1,598,700,34)
 for(const [id,k,a,b]of [[v.marjal,1,-30,-200],[v.jardi,-1,30,-200],[v.millars,-1,130,-150],[v.porcar,-1,-33.5,75],[v.porcarMar,-1,105,140],[v.bellido,1,-60,-135],[v.ribera,-1,-40,-135],[v.villahermosa,1,-60,-165],[v.delibes,-1,-355,-245]])farolas(id,k,a,b,34)
 farolas(v.mohinoC,1,80,-10,30,.5);farolas(v.mohinoD,1,128,100,28,.5)
 farolas(v.moro,-1,3245,3330,28,.5);farolas(v.machado,1,-245,-355,30,.5);farolas(v.nino,1,3248,3310,31,.5)
 const poste=(r,n)=>{const q=r.chain(n),b=edge(r,q,1),f=outer(r,q,1);return f-b<1.3?f+Math.max(-.05,.85-f+b):b+.24}
 // En las bocas del paseo la señal va del lado de tierra.
 for(const [id,n]of v.pasos){const r=run(id);if(!r)continue;const boca=id===v.bassot&&n>490||id===v.tasio&&n>560||id===v.curva,c=n+(boca||r.at(1)[r.axis]>r.at(0)[r.axis]?-3:3);sign(r,c,poste(r,c),'cross')}
}
