// Puertas de la ciudad y lo que tienen delante: coches aparcados, contenedores, árboles,
// farolas y demás mobiliario de calle.
//   node scripts/puertas/tapadas.mjs [--json salida.json]
// La lista de lo que se queda y por qué está en scripts/puertas/conocidas.mjs.
import {pathToFileURL} from 'node:url'
import data from '../../data/benicassim.json' with {type:'json'}
import plots from '../../data/plots.json' with {type:'json'}
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {axes} from '../../src/parcelasA/relieve.js'
import {survey} from '../../src/survey.js'
import {cityBlocks} from '../../src/cityBlocks.js'
import {recipe} from '../../src/blocks.js'
import {elevation} from '../../src/geo.js'
import {footprint} from '../../src/ratlla.js'
import {trafficModel} from '../../src/vehicles.js'
import {fachadasDe} from '../../src/acabado/fachada/tramo.js'
import {medidas} from '../../src/acabado/fachada/alzado.js'
import {localesDe} from '../../src/acabado/locales/indice.js'

// Huecos de bajo que son una entrada. Los demás que llegan al suelo son ventanales.
const PORTAL=new Set(['portal','portada','nogal','reja','liston','lamas','gozne','chapa']),GARAJE=new Set(['persiana','seccional','chapaVertical'])
const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}

// {id, clase, p, u, v, w, coche}: el centro, a lo largo, hacia la calle, el ancho y si entra un coche.
export function puertas(map=data){
 const out=[]
 for(const r of lotPlan(map).rows)for(const e of r.entries??[]){
   const a=r.point(e.u),b=r.point(e.u+1),c=r.point(e.u,1),k=plots[r.plot]&&dentro(plots[r.plot],...r.point(e.u,.8))?-1:1,w=e.w??1.1
   out.push({id:r.id+'@'+e.u.toFixed(1),clase:'finca',p:a,u:[b[0]-a[0],b[1]-a[1]],v:[(c[0]-a[0])*k,(c[1]-a[1])*k],w,coche:w>=2.2})
 }
 const {buildings,fronts}=cityBlocks(map),{group}=recipe(buildings.filter(Boolean),0,0,elevation(map),()=>40,fronts)
 for(const f of fachadasDe(group)){
   const a=axes(f.block,f.i)
   for(const h of medidas(f.block,f.i,f.spec,f).huecos){
     if(h.n||!h.puerta||!PORTAL.has(h.name)&&!GARAJE.has(h.name))continue
     const x=(h.l+h.r)/2,o=a.point(x,0,0),b=a.point(x+1,0,0),c=a.point(x,0,1),q=f.block.p[f.i]
     out.push({id:q.map(n=>n.toFixed(1)).join()+'@'+x.toFixed(1),clase:GARAJE.has(h.name)?'garaje':'portal',estimada:!!f.spec.estimado,p:[o[0],o[2]],u:[b[0]-o[0],b[2]-o[2]],v:[c[0]-o[0],c[2]-o[2]],w:h.r-h.l,coche:GARAJE.has(h.name)&&h.r-h.l>=2})
   }
 }
 for(const b of group)for(const l of localesDe(b))out.push({id:l.store.id+(l.panel&&l.panel!==l.store.id?'/'+l.panel:''),clase:'local',p:[l.o[0],l.o[2]],u:[l.u[0],l.u[2]],v:[l.v[0],l.v[2]],w:l.W,coche:false})
 return out
}

// Los bolardos solo estorban donde entra un coche: a pie se pasa al lado.
const BOLARDO=new Set(['post','bollard','peg','sphere'])
const HUELLA={post:[.2,.2],bollard:[.26,.26],peg:[.2,.2],sphere:[.5,.5],container:[1.05,1.3],recycle:[1.5,1.5],tree:[.4,.4],palm:[.5,.5],pine:[.45,.45],lamp:[.25,.25],lantern:[.3,.3],poste:[.24,.24],mast:[.3,.3],sign:[.12,.12],signal:[.2,.2],espejo:[.12,.12],buzon:[.34,1.06],bench:[.6,1.8],litter:[.45,.45],planter:[.8,.8],panel:[.3,1.4],stone:[.6,.6]}
export function estorbos(V,parked,casco=[]){
 const out=[]
 for(const f of casco)out.push({kind:f.type,lote:'casco',c:f.p,a:-f.yaw,m:f.type==='stone'?[.5,.5]:HUELLA[f.type],p:footprint([...f.p,-f.yaw],...f.type==='stone'?[.5,.5]:HUELLA[f.type])})
 for(const [lote,l]of [['a',V],...Object.entries(V).filter(([k,l])=>k!=='lots'&&l?.sites&&l!==V)])for(const s of l.sites){
   const m=HUELLA[s.kind];if(m&&s.p)out.push({kind:s.kind,lote,c:s.p,a:-(s.a??0),m,p:footprint([...s.p,-(s.a??0)],...m)})
 }
 for(const q of parked){const [l,w]=trafficModel(q.seed).size;out.push({kind:'coche',c:q.p,a:q.a,m:[2*w,2*l],p:footprint([...q.p,-q.a],2*w,2*l)})}
 return out
}
// Las vías, para saber si algo está en la acera de la puerta o en la de enfrente.
// Donde el viario no lleva la calle, o solo un trozo, vale el eje del mapa, sin más.
function eje({id,p,w}){
 const t=[0];for(let i=1;i<p.length;i++)t.push(t[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
 const tramo=s=>{let i=1;while(i<p.length-1&&t[i]<s)i++;const l=t[i]-t[i-1]||1;return [i,(p[i][0]-p[i-1][0])/l,(p[i][1]-p[i-1][1])/l]}
 const project=(x,z)=>{let m={d:Infinity};for(let i=1;i<p.length;i++){const l=t[i]-t[i-1];if(!l)continue;const [a,b]=p[i-1],u=(p[i][0]-a)/l,v=(p[i][1]-b)/l,h=Math.max(0,Math.min(l,(x-a)*u+(z-b)*v)),d=Math.hypot(x-a-u*h,z-b-v*h);if(d<m.d)m={d,s:t[i-1]+h,offset:(z-b)*u-(x-a)*v}}return m}
 return {id,p,w,suelta:true,length:t.at(-1),project,at:(s,d)=>{const [i,u,v]=tramo(s),h=s-t[i-1];return [p[i-1][0]+u*h-v*d,p[i-1][1]+v*h+u*d]}}
}
export function viasDe(V,roads=data.roads){
 const suyas=[V,...Object.values(V).filter(l=>l?.runs instanceof Map&&l!==V)].flatMap(l=>[...l.runs.values()])
 return [...suyas,...roads.filter(r=>!r.walk&&r.p.length>1).map(eje)]
}
export const suya=(vias,x,z)=>vias.map(r=>({r,t:r.project(x,z)})).filter(({r,t})=>t.d<14&&t.s>0&&t.s<r.length).sort((p,q)=>p.t.d+(p.r.suelta?1.5:0)-q.t.d-(q.r.suelta?1.5:0))[0]

// Cuánto tiene que quedar libre delante: hasta la calzada donde entra un coche; donde se
// entra a pie, 1,2 m, que es lo que pide una persona para llegar a la puerta y girar.
export const LIBRE=1.2,FONDO=6.5
export const cajas=V=>viasDe(V).map(r=>{const x=r.p.map(q=>q[0]),z=r.p.map(q=>q[1]);return {r,a:Math.min(...x)-14,b:Math.max(...x)+14,c:Math.min(...z)-14,d:Math.max(...z)+14}})
export function tapadas(todas,cosas,vias,roce=.05){
 const L=12,celda=(x,z)=>Math.floor(x/L)+','+Math.floor(z/L),malla=new Map(),out=[]
 for(const o of cosas){const k=celda(...o.c);malla.has(k)?malla.get(k).push(o):malla.set(k,[o])}
 for(const d of todas){
   const [x,z]=d.p,cerca=[]
   for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const o of malla.get(celda(x+i*L,z+j*L))??[]){
     if(!d.coche&&BOLARDO.has(o.kind))continue
     const us=o.p.map(q=>(q[0]-x)*d.u[0]+(q[1]-z)*d.u[1]),vs=o.p.map(q=>(q[0]-x)*d.v[0]+(q[1]-z)*d.v[1]),v=Math.min(...vs)
     const a=Math.max(-d.w/2,Math.min(...us)),b=Math.min(d.w/2,Math.max(...us))
     if(b-a<roce||Math.max(...vs)<.05||v>(d.coche?FONDO:LIBRE))continue
     // En un escaparate ancho basta con que quede sitio para entrar.
     if(d.clase==='local'&&Math.max(a+d.w/2,d.w/2-b)>1.1)continue
     cerca.push({o,v:Math.max(0,v),de:a,a:b})
   }
   if(!cerca.length)continue
   const via=suya(vias.filter(q=>x>q.a&&x<q.b&&z>q.c&&z<q.d).map(q=>q.r),x,z)
   for(const q of cerca){
     const t=via?.r.project(...q.o.c)
     if(t&&Math.sign(t.offset)!==Math.sign(via.t.offset))continue
     out.push({puerta:d,kind:q.o.kind,lote:q.o.lote,c:q.o.c,o:q.o,v:q.v,pisa:q.a-q.de,via:via?.r.id,k:t&&Math.sign(t.offset),s:t?.s,ds:t&&t.s-via.t.s,sp:via?.t.s})
   }
 }
 return out
}
export const ficha=q=>q.puerta.id+' | '+q.kind
export function revisa(todas=puertas()){
 const {viario:V,parked,town}=survey(data)
 const cosas=estorbos(V,parked,town.fixtures)
 return {V,parked,todas,cosas,malas:tapadas(todas,cosas,cajas(V))}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const {todas,malas}=revisa(),n=v=>+v?.toFixed(1),cuenta={}
 const nombre=new Map(data.roads.map(r=>[r.id,r.name]))
 for(const q of malas){const k=q.puerta.clase+' '+q.kind;cuenta[k]=(cuenta[k]??0)+1;console.log(q.puerta.clase,q.puerta.id,'w'+n(q.puerta.w),q.puerta.p.map(n).join(),'|',q.kind,q.lote??'',q.c.map(n).join(),'a '+n(q.v)+' m, pisa '+n(q.pisa),'|',nombre.get(q.via)??'',q.via,'lado',q.k,'s'+n(q.s),'puerta s'+n(q.sp))}
 const total={};for(const d of todas)total[d.clase]=(total[d.clase]??0)+1
 console.log(total,cuenta,malas.length)
 const j=process.argv.indexOf('--json');if(j>0)(await import('node:fs')).writeFileSync(process.argv[j+1],JSON.stringify(malas.map(({o,...q})=>q)))
}
