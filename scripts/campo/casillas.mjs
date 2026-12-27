// Casillas de 180 m sin árboles medidos junto a la N-340, la AP-7, la vía y la carretera
// del Desert, y los bloques de ortofoto de 540 m que las cubren.
import {readFileSync} from 'node:fs'
import {casillasMedidas} from '../../src/flora/arbolado.js'
const d=JSON.parse(readFileSync('data/benicassim.json')),med=new Set(casillasMedidas())
const ls=[...d.roads.filter(r=>r.kind==='trunk'||r.kind==='motorway'||/Carretera del Desert/.test(r.name||'')).map(r=>r.p),...[...d.tracks,...d.walls,...d.borders].filter(q=>q[0]==='rail').map(q=>q[1])]
const c=new Set()
for(const p of ls)for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[e,f]=p[i],l=Math.hypot(e-a,f-b)||1;for(let s=0;s<=l;s+=15){const x=a+(e-a)*s/l,z=b+(f-b)*s/l;if(z>4900)continue;for(const [u,v] of [[0,0],[75,0],[-75,0],[0,75],[0,-75]])c.add(Math.floor((x+u)/180)+','+Math.floor((z+v)/180))}}
// el campo entre el casco, Montornés y Heliòpolis
for(let i=-14;i<=-6;i++)for(let j=3;j<=26;j++)c.add(i+','+j)
const L=[...c].filter(k=>!med.has(k)),B=new Set(L.map(k=>k.split(',').map(v=>Math.floor(v/3)).join()))
console.log(JSON.stringify({casillas:L,bloques:[...B]}))
