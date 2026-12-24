import {edge,outer} from '../curbs.js'
import * as v from './secciones.js'

const cada=(a,b,paso)=>{if(a===b)return [a];const n=Math.max(1,Math.round(Math.abs(b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,sign}){
 // Sombras de báculo en la ortofoto: cada 25 o 30 m en las avenidas y en Llimeres.
 // En las demás calles se sigue esa separación.
 const farolas=(id,k,a,b,paso=30,d='tapia')=>{if(run(id))row(run(id),k,d,'lamp',cada(a,b,paso))}
 farolas(v.parreta,-1,12,162,27,.45);farolas(v.parretaO,-1,14,110,30)
 farolas(v.palmes,-1,18,226,29);farolas(v.palmes,-1,252,386,27,1.2)
 farolas(v.barranquet,1,22,232,32,1.9);farolas(v.barranquet,1,270,398,32);farolas(v.barranquet,-1,40,215,35,1.9)
 farolas(v.llimeres,1,24,93,23);farolas(v.llimeres,1,130,285,31);farolas(v.tarongers,1,20,335,32)
 for(const [id,k,a,b]of [[v.hayas,1,12,130],[v.olivos,-1,46,185],[v.olivosO,1,10,40],[v.tomillar,1,12,85],[v.xops,1,20,190],[v.salzes,1,14,64],
  [v.mirador,1,14,198],[v.acacies,1,14,186],[v.pobla,-1,8,150],[v.cerves,1,40,372],[v.cervesE,1,6,34],[v.piteres,1,40,205],[v.matissa,1,14,104],
  [v.mino,1,10,78],[v.parretaB,1,12,56],[v.coscoll,1,12,90],[v.carrasca,1,10,66],[v.arbocers,1,12,46]])farolas(id,k,a,b)
 // Alcorques de l'avinguda del Barranquet, uno a uno.
 const b=run(v.barranquet)
 if(b){
   row(b,-1,.62,'tree',[17.5,26,34,44,54,66,78,103,111,122,137,147,157,168.5,189.5,201,210],'small')
   row(b,1,.62,'tree',[10,47,59,91,103,113,124.5,140,151,164,177,207,218.5,229.5],'small')
 }
 const poste=(r,s)=>{const q=edge(r,s,1),f=outer(r,s,1);return f-q<1.3?Math.max(f,q)+.35:q+.3}
 for(const [id,s]of v.pasos){const r=run(id);if(r)sign(r,s-3,poste(r,s-3),'cross')}
 // Ceda o alto de quien llega a una avenida.
 for(const [id,s,d]of [[v.palmesSale,13,5.2],[v.llimeres,8,4.4],[v.huertos,6,-4.2],[v.barranquet,9,-3.7]])if(run(id))sign(run(id),s,d,'triangle',true)
}
