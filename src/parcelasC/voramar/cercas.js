import {huellas,lados} from './huellas.js'
import {ocupado,retiros} from './retiros.js'
import {finca} from './obra.js'
import {screen} from '../../parcelasB3/perimetros.js'
import {leaf,post} from '../../parcelasB5/huecos.js'

// Cierres de calle sobre la línea catastral. Las distancias se miden a lo
// largo de todo el lado, de izquierda a derecha vistas desde la calle.
const round=v=>Math.round(v*1000)/1000
export const lado=(cp,n)=>lados[cp][n].split(' ').map(q=>q.split(',').map(Number))
export const hoja=(u,w=1.15,h=1.75,c='#33383a',pieza='barras',o={})=>({...leaf(u,w,h,c,pieza,pieza==='barras'?{iron:'varillas',...o}:o)})
export const porton=(u,w=3.4,h=1.85,c='#33383a',pieza='chapaVertical',o={})=>leaf(u,w,h,c,pieza,{single:true,...o})
export const paso=(u,w)=>({u,w,abierto:true})
const dentro=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}
// Tramos libres de un segmento: donde la casa ya ocupa la línea no hay valla.
export function libres(cps,at,lo,hi,depth=.4){
 // Solo cuentan las casas cuya caja toca la del tramo, con un metro de más.
 const [a,b]=[at(lo),at(hi)],toca=(p,k)=>Math.max(...p.map(q=>q[k]))>Math.min(a[k],b[k])-depth-1&&Math.min(...p.map(q=>q[k]))<Math.max(a[k],b[k])+depth+1
 const rings=cps.flatMap(cp=>huellas[cp]?Object.values(finca(cp)).map(b=>b.p):[]).filter(p=>toca(p,0)&&toca(p,1)),out=[]
 let start
 for(let u=lo;u<=hi+.001;u+=.1){
   const v=Math.min(u,hi),busy=[-.12,.02,depth].some(d=>rings.some(p=>dentro(p,...at(v,d))))
   if(!busy)start??=u>lo?v+.35:v
   else if(start!==undefined){if(v-start>.7)out.push([start,v-.2]);start=undefined}
 }
 if(start!==undefined&&hi-start>.3)out.push([start,hi])
 return out
}
// estilo: campos de limites (wall, top, noRim…) y además
//  pilar  [cada, ancho, alto, color, remate, forma]; 0 = solo en las puertas
//  seto   [alto, grueso, retiro, base, color] detrás de la valla
//  casas  [cada, [puertas que se alternan], [distancias sin puerta]]
//  huecos puertas y portones; numero [u, y, texto, alto, tinta, placa]
//  desde/hasta  tramo del lado que se cierra; retiro: metros hacia dentro
// Línea paralela hacia dentro, con cada tramo a su distancia y las esquinas en
// el cruce de los tramos desplazados.
function paralela(p,off){
 if(!off.some(v=>v>0))return p
 const dir=p.slice(1).map((b,j)=>{const a=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l]})
 const at=(q,j)=>[q[0]+dir[j][1]*off[j],q[1]-dir[j][0]*off[j]]
 const end=p.length-1,ring=Math.hypot(p[0][0]-p[end][0],p[0][1]-p[end][1])<.05
 return p.map((q,k)=>{
   if(!ring&&!k)return at(q,0)
   if(!ring&&k===end)return at(q,k-1)
   const i=k?k-1:end-1,j=k===end?0:k
   const a=at(q,i),b=at(q,j),[ux,uz]=dir[i],[vx,vz]=dir[j],d=ux*vz-uz*vx
   if(Math.abs(d)<.2)return [(a[0]+b[0])/2,(a[1]+b[1])/2]
   const t=((b[0]-a[0])*vz-(b[1]-a[1])*vx)/d
   return Math.abs(t)>3?[(a[0]+b[0])/2,(a[1]+b[1])/2]:[a[0]+ux*t,a[1]+uz*t]
 }).map(q=>q.map(round))
}
export function cerca(cp,n,source,{pilar,seto,huecos=[],numeros=[],desde=0,hasta=Infinity,retiro=0,frontage,palmeras=[],casas,id='',puntos,...spec}){
 const line=puntos??lado(cp,n),rows=[]
 const p=paralela(line,line.slice(1).map((_,j)=>retiro+(puntos?0:retiros[cp+'/'+n]?.[j]??0)))
 const n0=n
 let from=0,serie=0
 p.slice(1).forEach((b,j)=>{
   const a=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]),first=Math.max(desde-from,0),last=Math.min(hasta-from,l),base=from
   from+=l
   if(last-first<.3)return
   const x=[(b[0]-a[0])/l,(b[1]-a[1])/l],corre=(a[0]-line[j][0])*x[0]+(a[1]-line[j][1])*x[1],at=(u,d=0)=>[round(a[0]+x[0]*u+x[1]*d),round(a[1]+x[1]*u-x[0]*d)]
   libres([cp],at,first,last).forEach(([lo,hi],k)=>{
   if(hi-lo<.3)return
   const size=hi-lo,mine=huecos.filter(e=>e.u-base>=lo&&e.u-base<hi).map(e=>({...e,u:round(e.u-base-lo)})).sort((s,t)=>s.u-t.u)
   if(casas&&size>4.4){
     const [step,patron,sin=[]]=casas,n=Math.max(1,Math.round(size/step))
     for(let i=0;i<n;i++){
       const e=patron[serie++%patron.length],mid=(i+.5)*size/n,room=size/n/2-e.w/2-.4
       const taken=u=>(ocupado[cp+'/'+n0+'/'+j]||[]).some(([s,t])=>corre+lo+u>s-.35&&corre+lo+u<t+.35)||sin.some(v=>Math.abs(v-(base+lo+u))<1.2)
       const move=[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2.1,-2.1,2.6,-2.6,3.2,-3.2,3.8,-3.8].find(d=>Math.abs(d)<=room&&!taken(mid+d))
       if(move!==undefined)mine.push({...e,u:round(mid+move)})
     }
     mine.sort((s,t)=>s.u-t.u)
   }
   for(const e of mine)if(e.u-e.w/2<.05||e.u+e.w/2>size-.05)throw Error(`CP ${cp}/${n}: el hueco ${round(e.u+base+lo)} no cabe en su tramo (${round(base+lo)}–${round(base+hi)})`)
   const gaps=mine.map(e=>[e.u-e.w/2,e.u+e.w/2]).sort((s,t)=>s[0]-t[0]),spans=[]
   let l0=0
   for(const [s,t]of [...gaps,[size,size]]){if(s-l0>.3)spans.push([l0,s]);l0=t}
   const row={id:`vo-${cp}-${n}${id}-${j}${k||''}`,plot:cp,source,a:lo?at(lo):a,b:hi<l?at(hi):b,...spec}
   if(mine.length)row.entries=mine.map(({abierto,...e})=>e)
   if(pilar){
     const [step,w,h,c,cap,shape]=pilar,us=[]
     for(const [s,t]of spans){
       const k=step?Math.max(1,Math.round((t-s)/step)):1,l=s+w/2+.02,r=t-w/2-.02
       if(r-l<w){us.push((s+t)/2);continue}
       for(let i=0;i<=k;i++)if(step||s>0&&i===0||t<size&&i===k)us.push(l+(r-l)*i/k)
     }
     row.piers=us.map(u=>post(round(u),w,h,c,cap,shape))
   }
   if(seto){
     const [h,width=.7,d=.35,low=.1,tint='#5b7a4c']=seto
     Object.assign(row,screen(spans.map(([s,t])=>[round(s+(s>0?.25:.05)),round(t-(t<size?.25:.05))]).filter(([s,t])=>t-s>.4),h,width,d,low,tint))
   }
   const plates=numeros.filter(([u])=>u-base>=lo&&u-base<hi)
   if(plates.length)row.numbers=plates.map(([u,...rest])=>[round(u-base-lo),...rest])
   const fans=palmeras.filter(([u])=>u-base>=lo&&u-base<hi)
   if(fans.length)row.fans=fans.map(([u,d,h,s=1])=>[round(u-base-lo),d,h,s])
   if(frontage&&!rows.length)row.frontage=frontage
   rows.push(row)
   })
 })
 // A door that fell on a house would vanish without notice.
 const doors=rows.reduce((s,r)=>s+(r.entries?.length??0),0)
 if(casas?doors<huecos.length:doors!==huecos.length)throw Error(`CP ${cp}/${n}: ${huecos.length} huecos y ${doors} colocados`)
 return rows
}

// Linderos entre fincas: tapia baja o seto, una línea para las dos casas. No
// se ven desde la calle más que en sus arranques, así que son estimados.
// Se interrumpen donde hay edificio y a 1,5 m de cualquier vial.
export function linderos(rows,estilos={}){
 return rows.flatMap(([cp,other,text],n)=>{
   const style=estilos[cp+'-'+other]??estilos[cp]??estilos[other]??estilos.resto
   if(!style)return []
   const p=text.split(' ').map(q=>q.split(',').map(Number)),{seto,...spec}=style
   return p.slice(1).flatMap((b,j)=>{
     const a=p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1])
     if(l<.6)return []
     const x=[(b[0]-a[0])/l,(b[1]-a[1])/l],at=(u,d=0)=>[round(a[0]+x[0]*u+x[1]*d),round(a[1]+x[1]*u-x[0]*d)]
     return libres([cp,other],at,j?0:.5,j+2===p.length?l-.5:l,.75).filter(([s,t])=>t-s>1).map(([s,t],k)=>({
       id:`vo-l-${cp}-${other}-${n}-${j}${k||''}`,plot:cp,source:'E',linde:true,a:at(s),b:at(t),...spec,
       ...(seto?{rooted:true,plainHedge:true,wall:[0,seto[1],'#456335'],clipped:[[0,round(t-s),0,seto[0],seto[1],-.1,seto[2]??'#5b7a4c']],solids:[[0,round(t-s),0,seto[1]]]}:{})}))
   })
 })
}
