// Distancia desde cada eje a las vallas, setos y tapias cartografiadas que
// dibuja region.js (no son sólidas) y a los sólidos, en metros por lado.
// node scripts/viario-d2/vallas.mjs [paso] [id…]
import {readFileSync} from 'node:fs'
import {buildingIndex,yaw} from '../../src/geo.js'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
map.street=survey(map)
const paso=Number(process.argv[2]??6),ids=process.argv.slice(3).map(Number)
const dentro=(x,z)=>x>=-1080&&x< -900&&z>=720&&z<900||x>=-1260&&x<0&&z>=900&&z<1080
const solido=buildingIndex([...map.buildings,...map.street.obstacles.filter(o=>!o.parked&&o.lote!=='d2')])
const segs=[]
for(const [k,p] of [...map.walls||[],...map.tracks||[],...map.borders||[]])if(k!=='river'&&k!=='rail')
 for(let i=1;i<p.length;i++)if([p[i-1],p[i]].some(([x,z])=>x>-1290&&x<30&&z>690&&z<1110))segs.push([k,p[i-1],p[i]])
const corte=(p,d,[,a,b])=>{
 const ex=b[0]-a[0],ez=b[1]-a[1],n=d[0]*ez-d[1]*ex
 if(Math.abs(n)<1e-9)return Infinity
 const t=((a[0]-p[0])*ez-(a[1]-p[1])*ex)/n,u=((a[0]-p[0])*d[1]-(a[1]-p[1])*d[0])/n
 return t>=0&&u>=0&&u<=1?t:Infinity
}
for(const r of map.roads){
 if(ids.length?!ids.includes(r.id):r.walk)continue
 let s=0,out=[]
 for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),g=yaw(a,b)
   for(let t=paso/2;t<l;t+=paso){
     const p=[a[0]+(b[0]-a[0])*t/l,a[1]+(b[1]-a[1])*t/l]
     if(!dentro(...p))continue
     const [u,v]=[-1,1].map(k=>{
       const d=[Math.cos(g)*k,Math.sin(g)*k]
       let q=0;while(q<11&&!solido(p[0]+d[0]*q,p[1]+d[1]*q,.01))q+=.1
       let m=Infinity,tipo='';for(const e of segs){const c=corte(p,d,e);if(c<m){m=c;tipo=e[0]}}
       return (m<11?m.toFixed(1)+{gardenEdge:'j',patioEdge:'p',hedge:'s',fence:'v',wall:'m',guard_rail:'g'}[tipo]:'')+(q<11?'#'+q.toFixed(1):'')||'-'
     })
     out.push(`${p[0].toFixed(0)}/${p[1].toFixed(0)}:${u}|${v}`)
   }
   s+=l
 }
 if(out.length)console.log(r.id,out.join(' '))
}
