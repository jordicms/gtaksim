import {hedge} from '../../parcelasA/lindes.js'

// Cierres de finca. Cada fila va de izquierda a derecha vista desde la
// calle; u se mide en metros sobre esa línea y d hacia dentro.
const round=v=>+v.toFixed(3)
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
// Leaves follow the terrain at their lower edge and keep a level head.
const hoja=([u,w,h,c,leaf='barras',o={}])=>({u,w,h,c,...(leaf==='abierta'?{}:{leaf,recess:.113,scribed:true}),...(leaf==='barras'||leaf==='calada'?{iron:'varillas',leaf:'calada'}:{}),...o})
// One stretch. `st` is the fabric: muro [height, thickness, colour, finish,
// coping], reja [height, pattern, colour, unit], pilar [width, height,
// colour, cap, shape, spacing] and seto [height, width, tint, setback].
export function cerca(id,plot,source,a,b,st,puertas=[],extra={}){
 const L=dist(a,b),{muro=[.5,.2,'#f6f4ee'],reja,pilar,seto,liso}=st
 const gates=puertas.map(hoja).sort((p,q)=>p.u-q.u),row={id,plot,source,a,b,wall:muro,b4:true,pierLip:.014}
 if(reja){row.top=reja;row.noRim=!st.remate;if(st.montantes)row.stiles=st.montantes}
 const free=[];let from=0
 for(const g of gates){free.push([from,g.u-g.w/2]);from=g.u+g.w/2}
 free.push([from,L])
 if(gates.length)row.entries=gates
 const jamb=st.jamba??pilar??[.287,Math.max(muro[0]+(reja?.[0]??0)+.1,1.2),muro[2]]
 const posts=[]
 if(pilar||st.jamba||gates.length)for(const [l,r]of free){
   const [w,h,c,cap,shape,step=3.9]=pilar??jamb,span=r-l
   if(span<.3)continue
   const n=pilar?Math.max(1,Math.round(span/step)):1
   for(let j=0;j<=n;j++){
     const end=j===0&&l>0||j===n&&r<L-.01,q=end?jamb:pilar
     if(!q)continue
     const u=Math.max(l+q[0]/2+.012,Math.min(r-q[0]/2-.012,l+span*j/n))
     if(posts.some(p=>Math.abs(p[0]-u)<(p[1]+q[0])/2+.05))continue
     posts.push([round(u),q[0],q[1],q[2],q[3],q[4]])
   }
 }
 if(posts.length)row.piers=posts
 if(seto){
   const [h,w=.613,tint='#a9c492',d=.253]=seto,spans=free.map(([l,r])=>[round(l+.313),round(r-.313)]).filter(([l,r])=>r-l>.7)
   row.rooted=true;row.plainHedge=true
   row.clipped=spans.map(([l,r])=>[l,r,d,h,w,.113,tint])
   row.solids=spans.map(([l,r])=>[l,r,d,round(d+w)])
 }
 return {...row,...extra}
}
// The same fabric around several survey points. `puertas` holds the gates of
// each chord by its index.
export const contorno=(id,plot,source,points,st,puertas={},extra={})=>points.slice(1).map((b,j)=>cerca(id+'-'+j,plot,source,points[j],b,st,puertas[j]??[],extra[j]??{}))
export const seto=(id,plot,source,a,b,h=1.813,w=.587,tint='#a9c492')=>hedge(id,plot,source,a,b,h,w,tint)
export const tapia=(id,plot,source,a,b,h=1.587,c='#ebe5d8')=>({id,plot,source,a,b,wall:[h,.187,c],b4:true})
// Position along a stretch of a point on the map.
export const en=(a,b,[x,z])=>round(((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/dist(a,b))
