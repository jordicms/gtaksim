import {corre} from '../../calleviva/portones.js'
import {vallas} from './vallas.js'
import {lindes,cortesLindes} from './lindes.js'

// D norte · catorce casillas: X de -9 a 0, Z 2 y 3.
// vallas.js dice cómo es cada cierre y lindes.js, por dónde pasa y dónde abre.
const redondo=v=>+v.toFixed(3)
// Hojas a ras de terreno por abajo y a nivel por arriba.
const puerta=([,u,w,abierta],[c,leaf,h])=>abierta?{u,w}:({u,w,h,c,leaf:leaf==='barras'?'calada':leaf,recess:.113,scribed:true,...(leaf==='barras'&&{iron:'varillas'})})
function fila(cp,{source,st},[a,b],j,gates,yard){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),{muro,reja,pilar,seto,jamba}=st
 const entries=gates.filter(g=>g[0]===j).sort((p,q)=>p[1]-q[1]).map(g=>puerta(g,st.hoja))
 const row={id:`dnorte-${cp}-${j}`,plot:cp,source:'F'+cp+(source==='E'?' · E':''),a,b,wall:muro,b4:true,pierLip:.014}
 if(reja){row.top=reja;row.noRim=['lamas','lamasBlancas','liston','rejilla'].includes(reja[1])}
 if(yard!==undefined)row.yard=yard
 if(entries.length)row.entries=entries
 const free=[];let from=0
 for(const {u,w}of entries){free.push([from,u-w/2]);from=u+w/2}
 free.push([from,L])
 const jamb=jamba??pilar,posts=[]
 for(const [l,r]of free){
   if(r-l<.3)continue
   const n=pilar?Math.max(1,Math.round((r-l)/(pilar[5]??3.9))):1
   for(let i=0;i<=n;i++){
     const q=i===0&&l>0||i===n&&r<L-.01?jamb:pilar
     if(!q)continue
     const u=Math.max(l+q[0]/2+.012,Math.min(r-q[0]/2-.012,l+(r-l)*i/n))
     if(!posts.some(p=>Math.abs(p[0]-u)<(p[1]+q[0])/2+.05))posts.push([redondo(u),...q.slice(0,5)])
   }
 }
 if(posts.length)row.piers=posts
 if(seto){
   const [h,w,tint]=seto,d=redondo(muro[1]+.053),spans=free.map(([l,r])=>[redondo(l+.313),redondo(r-.313)]).filter(([l,r])=>r-l>.7)
   row.rooted=row.plainHedge=true
   row.clipped=spans.map(([l,r])=>[l,r,d,h,w,.113,tint])
   row.solids=spans.map(([l,r])=>[l,r,d,redondo(d+w)])
 }
 return row
}
// lindes.mjs lee la pasada anterior: una finca retirada puede seguir ahí.
export const limitesDNorte=corre('dnorte',lindes).filter(([cp])=>vallas.has(cp)).flatMap(([cp,[lines,gates,yards]])=>lines.map((line,j)=>fila(cp,vallas.get(cp),line,j,gates,yards[j])))
export const cortesDNorte=cortesLindes
