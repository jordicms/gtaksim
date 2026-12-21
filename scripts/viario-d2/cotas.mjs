// Pendiente longitudinal local y peralte de los ejes de coche y bici de D2.
// node scripts/viario-d2/cotas.mjs [raíz de otra copia] > cotas.csv
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const raiz=resolve(process.argv[2]??'.')
const {elevation}=await import(pathToFileURL(raiz+'/src/geo.js'))
const map=JSON.parse(readFileSync('data/benicassim.json')),h=elevation(map)
const dentro=(x,z)=>x>=-1080&&x< -900&&z>=720&&z<900||x>=-1260&&x<0&&z>=900&&z<1080
const f=n=>+n.toFixed(2)
console.log('eje,metros,h0_m,h1_m,max_longitudinal_pc,x_long,z_long,max_transversal_pc,x_trans,z_trans,mayor_salto_0_1m_cm')
for(const r of map.roads){
 if(r.walk&&![827671953,1551509161,95948733,34437794,145788277,1585525383].includes(r.id))continue
 let l=0,g=[0],t=[0],salto=0,previo,h0,h1
 for(let i=1;i<r.p.length;i++){
   const [a,b]=[r.p[i-1],r.p[i]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/d,(b[1]-a[1])/d]
   for(let s=0;s<d;s+=.1){
     const p=[a[0]+u[0]*s,a[1]+u[1]*s]
     if(!dentro(...p)){previo=undefined;continue}
     const y=h(...p),en=(q,v)=>h(p[0]+u[0]*q-u[1]*v,p[1]+u[1]*q+u[0]*v)
     h0??=y;h1=y;l+=.1
     if(previo!==undefined)salto=Math.max(salto,Math.abs(y-previo))
     previo=y
     if(Math.round(s*10)%5)continue
     const c=Math.abs(en(1.4,0)-en(-1.4,0))/2.8,w=Math.min(r.w,6),k=Math.abs(en(0,w/2)-en(0,-w/2))/w
     if(c>g[0])g=[c,...p]
     if(k>t[0])t=[k,...p]
   }
 }
 if(l>.6)console.log([r.id,f(l),f(h0),f(h1),f(g[0]*100),f(g[1]??0),f(g[2]??0),f(t[0]*100),f(t[1]??0),f(t[2]??0),f(salto*100)].join())
}
