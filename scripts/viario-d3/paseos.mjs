// Busca por acera los itinerarios a pie de D3 y los guarda en
// recorridos.json. Después se caminan con los mandos del juego:
// node scripts/fidelidad/recorridos.mjs d3 --paseo
import {readFileSync,writeFileSync} from 'node:fs'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {dist} from '../../src/geo.js'
const file='scripts/viario-d3/recorridos.json'
const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
map.street=survey(map)
const s=simulation(map),{d3}=map.street.viario
const en=([id,n,d])=>{const r=d3.runs.get(id);return r.at(r.chain(n),d)}
// [nombre, [vía, coordenada, desvío], …]. Desvío positivo a la derecha.
const lista=[
 ['QuerolHastaElBarranco',[24011190,368,4.3],[173660886,441,4]],
 ['AndenDelFerrocarril',[563917394,407,-4.2],[563917394,478,-4.2]],
 ['CremallerHastaBoniche',[24035207,366,2.8],[24035207,474,3]],
 ['BonicheHastaRomerets',[24035206,-744,-3.2],[24035206,-576,-3.6]],
 ['RomeretsHastaJaume',[24035206,-558,-4.2],[24035206,-462,-3.6]],
 ['CruceDeJaumeI',[844249013,-452,-4.2],[24018350,-412,4.5]],
 ['JaumeHastaLaPlaya',[24018350,-416,4.6],[24018350,-208,4.6]],
 ['RomeretsDeNorteASur',[52099244,372,2.9],[52099244,532,2.8]],
 ['NouDOctubreDeNorteASur',[364305072,392,3],[24035208,528,3.3]],
 ['GranAvingudaDeNorteASur',[467794271,368,-5.5],[845714684,530,5.5]]
]
const paso=.5,k=(i,j)=>i*100003+j
function camino(a,b){
 const libre=new Map(),pisa=(i,j)=>{
   const q=k(i,j);if(libre.has(q))return libre.get(q)
   const p=[i*paso,j*paso]
   let c=0
   if(s.walkable(p,.34)){
     const cebra=d3.marks.some(m=>dist(m.p,p)<6&&Math.abs((p[0]-m.p[0])*Math.sin(m.a)-(p[1]-m.p[1])*Math.cos(m.a))<1.3)
     c=cebra?1.1:d3.pavement(...p)>.03?1:[...d3.runs.values()].some(r=>{const h=r.project(...p);return h.d<r.w/2+.3})?6:2.2
   }
   libre.set(q,c);return c
 }
 // El extremo pedido se lleva al punto libre más cercano de la retícula.
 const nudo=p=>{
   const c=p.map(n=>Math.round(n/paso)),v=[]
   for(let i=-4;i<5;i++)for(let j=-4;j<5;j++)if(pisa(c[0]+i,c[1]+j))v.push([c[0]+i,c[1]+j])
   return v.sort((u,w)=>dist(u.map(n=>n*paso),p)-dist(w.map(n=>n*paso),p))[0]
 }
 const ini=nudo(a),fin=nudo(b)
 if(!ini||!fin)return
 const g=new Map([[k(...ini),0]]),de=new Map(),cola=[[0,...ini]]
 const h=(i,j)=>Math.hypot(i-fin[0],j-fin[1])
 const mete=e=>{let i=cola.push(e)-1;while(i){const q=i-1>>1;if(cola[q][0]<=e[0])break;cola[i]=cola[q];i=q}cola[i]=e}
 const saca=()=>{const t=cola[0],e=cola.pop();if(cola.length){let i=0;for(;;){let c=2*i+1;if(c>=cola.length)break;if(c+1<cola.length&&cola[c+1][0]<cola[c][0])c++;if(cola[c][0]>=e[0])break;cola[i]=cola[c];i=c}cola[i]=e}return t}
 for(let n=0;cola.length&&n<60000;n++){
   const [,i,j]=saca()
   if(i===fin[0]&&j===fin[1]){const r=[[i,j]];while(de.has(k(...r[0])))r.unshift(de.get(k(...r[0])));return r.map(([x,z])=>[x*paso,z*paso])}
   for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){
     if(!u&&!v)continue
     const c=pisa(i+u,j+v);if(!c||u&&v&&(!pisa(i+u,j)||!pisa(i,j+v)))continue
     const d=g.get(k(i,j))+c*Math.hypot(u,v),q=k(i+u,j+v)
     if(d<(g.get(q)??Infinity)){g.set(q,d);de.set(q,[i,j]);mete([d+h(i+u,j+v),i+u,j+v])}
   }
 }
}
const paseos=[]
for(const [nombre,o,d] of lista){
 const p=camino(en(o),en(d))
 if(!p){console.log(nombre,'sin camino',en(o),en(d));continue}
 // Solo los quiebros, y un punto cada 20 m como máximo.
 const r=[p[0]]
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],c=p[i+1]
   if(!c||Math.abs((b[0]-a[0])-(c[0]-b[0]))+Math.abs((b[1]-a[1])-(c[1]-b[1]))>1e-6||dist(r.at(-1),b)>=20)r.push(b)
 }
 paseos.push([nombre,...r])
 let en3=0;for(const q of p)if(d3.pavement(...q)>.03)en3++
 console.log(nombre,r.length,'puntos,',Math.round(en3/p.length*100)+' % por acera elevada')
}
const guion=readFileSync(file,'utf8').replace(/,\n "paseos":[\s\S]*$/,'\n}\n').trimEnd().replace(/\n\}$/,'')
writeFileSync(file,guion+',\n "paseos":[\n'+paseos.map(p=>'  '+JSON.stringify(p)).join(',\n')+'\n ]\n}\n')
