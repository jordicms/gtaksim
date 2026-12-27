// Dónde cabe un farol de pared en una calle que no tiene farolas: muro liso de
// 3,3 a 4,6 m, sin huecos, balcones ni locales debajo, repartidos a los dos lados.
//   node scripts/acabado/faroles.mjs creus[,colon…] [metros entre faroles] [otra calle dentro de esa ficha]
// Escribe la lista [x, z, rumbo hacia la calle] que va en la ficha. Es estimada.
import {readFileSync} from 'node:fs'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {recipe} from '../../src/blocks.js'
import {inspection} from '../parcelas-a/fincas.mjs'
import {alzado,medidas} from '../../src/acabado/fachada/alzado.js'
import {fachadasDe} from '../../src/acabado/fachada/tramo.js'
import {calles} from '../../src/acabado/calles/indice.js'

const [,,ids,cada=15,otra]=process.argv
const data=JSON.parse(readFileSync('data/benicassim.json')),map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
for(const id of ids.split(',')){
const calle=calles.find(c=>c.id===id),{marco:q}=calle.fachadas,{nombre,x0=-1e9,x1=1e9,z0=-1e9,z1=1e9}=otra?{nombre:otra}:calle.fachadas.mirar
const segs=data.roads.filter(r=>(r.name||'').includes(nombre)).flatMap(r=>r.p.slice(1).map((b,i)=>[r.p[i],b]))
const eje=(x,z)=>segs.reduce((m,[[a,c],[d,e]])=>{const L=(d-a)**2+(e-c)**2,t=Math.max(0,Math.min(1,((x-a)*(d-a)+(z-c)*(e-c))/L)),h=Math.hypot(x-a-(d-a)*t,z-c-(e-c)*t);return h<m[0]?[h,a+(d-a)*t,c+(e-c)*t]:m},[1e9])
const dentro=buildings.filter(b=>b?.p?.some(([x,z])=>x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1)),libres=[]
for(const f of fachadasDe(recipe(dentro,0,0,height,()=>40,fronts).group)){
 if(!f.calles.includes(calle))continue
 const m=medidas(f.block,f.i,f.spec,f),{point,length:L}=m.a,o=point(0,0,0),n=point(0,0,1).map((v,i)=>v-o[i]),[d,ex,ez]=eje(o[0],o[2])
 if(L<2||d>14||(ex-o[0])*n[0]+(ez-o[2])*n[2]<.6*d)continue
 const u=point(1,0,0).map((v,i)=>v-o[i]),tri=[],piezas=alzado(f.block,f.i,f.spec,{hoja:{u:0,v:0,du:1,dv:1}},true,m).geometrias
 for(const [mat,g] of Object.entries(piezas)){
   const p=g.attributes.position,ix=g.index,k=j=>{const v=ix.getX(j),x=p.getX(v)-o[0],y=p.getY(v),z=p.getZ(v)-o[2];return [x*u[0]+z*u[2],y,x*n[0]+z*n[2]]}
   const muro=/revoco|piedra|ladrillo/.test(mat)
   for(let j=0;j<ix.count;j+=3){const t=[k(j),k(j+1),k(j+2)];if(Math.max(...t.map(v=>v[1]))>o[1]+2&&Math.min(...t.map(v=>v[1]))<o[1]+6)tri.push([t,muro])}
 }
 // Qué se toca primero al ir hacia el muro.
 const toca=(a,y,cerca)=>{let r=[-9,false];for(const [[p,s,t],muro] of cerca){const D=(s[1]-t[1])*(p[0]-t[0])+(t[0]-s[0])*(p[1]-t[1]);if(Math.abs(D)<1e-9)continue;const e=((s[1]-t[1])*(a-t[0])+(t[0]-s[0])*(y-t[1]))/D,g=((t[1]-p[1])*(a-t[0])+(p[0]-t[0])*(y-t[1]))/D;if(e<0||g<0||e+g>1)continue;const w=e*p[2]+g*s[2]+(1-e-g)*t[2];if(w>r[0])r=[w,muro]}return r}
 const tiendas=(f.block.fronts?.[f.i]?.stores??[]).map(s=>[s.left-L/2,s.right-L/2])
 for(let a=-L/2+.5;a<=L/2-.5;a+=.4){
   if(tiendas.some(([l,r])=>a>l-.3&&a<r+.3))continue
   const x=o[0]+u[0]*a,z=o[2]+u[2]*a,pie=height(x+n[0]*.4,z+n[2]*.4)
   const cerca=tri.filter(([t])=>Math.max(t[0][0],t[1][0],t[2][0])>a-.32&&Math.min(t[0][0],t[1][0],t[2][0])<a+.32)
   let w=0,bien=true
   for(const s of [0,-.3,.3])for(let y=3.3;y<4.65&&bien;y+=.22){const [h,muro]=toca(a+s,pie+y,cerca);bien=muro&&h>-.02&&h<.06;w=Math.max(w,h)}
   if(bien)libres.push([x+n[0]*w,z+n[2]*w,Math.atan2(n[2],n[0])])
 }
}
// El siguiente es siempre el que queda más lejos de los ya puestos.
const puestos=[]
for(;;){
 let mejor,nota=+cada
 for(const p of libres.filter(p=>p[0]>calle.marco.x0&&p[0]<calle.marco.x1&&p[1]>calle.marco.z0&&p[1]<calle.marco.z1&&p[0]>x0&&p[0]<x1&&p[1]>z0&&p[1]<z1)){const d=Math.min(1e6,...puestos.map(r=>Math.hypot(p[0]-r[0],p[1]-r[1])));if(d>nota){nota=d;mejor=p}}
 if(!mejor)break
 puestos.push(mejor)
}
console.log(id+': '+libres.length+' sitios libres');console.log(JSON.stringify(puestos.map(p=>[+p[0].toFixed(2),+p[1].toFixed(2),+p[2].toFixed(3)])).replace(/],/g,'],\n'))
}
