import * as T from 'three'
import {seatedAt} from '../../evening.js'
import {offset} from '../../ratlla.js'
import {yaw} from '../../geo.js'
import {tomasSites} from '../../santTomas.js'
import {catalog} from '../../shops.js'
import {tablePoints,stalls} from '../../shopStands.js'
import {geometrias,material} from './muebles.js'
import {dado} from './elenco.js'

// Muebles de las terrazas de cada calle, cada uno donde estaba el antiguo.
// La ficha de la calle dice de qué plan salen y qué locales sacan mesas.
// Los antiguos van en lotes compartidos: se encogen a cero solo esas piezas y
// se devuelven al alternar.
export const PISO=.088,ASIENTO=.45,TABLERO=.74,HOLGURA=.747
const colores={'#efe0cb':'marfil','#aea995':'metal','#c89f7a':'tostado','#554445':'tinta'}
export const mesasDe=plan=>plan.dining.map(({q,origin,palette,y,sillas,estilo},i)=>({p:q,origen:origin,y,sillas,estilo:estilo??colores[palette[0]]??'marfil',i}))
// Mesas de los locales, pegadas a la fachada y con las sillas a lo largo.
// Hoy están vacías: se sientan vecinos según la hora, dentro de su hueco.
const TURNOS=[[8.6,11.9],[12.4,16.2],[17.1,19.6],[19.9,23.6]]
export function mesasDeLocal(map,q){
 const out=[]
 for(const row of catalog){
   if(!row.tables?.length||!row.wall||row.p[0]>q.x1||row.p[0]<q.x0||row.p[1]<q.z0||row.p[1]>q.z1)continue
   if(!map.buildings[row.wall[0]]&&!stalls[row.wall[0]-map.buildings.length])continue
   row.tables.forEach((u,j)=>{
     const c=tablePoints(map,row,u),x=(c[0][0]+c[2][0])/2,z=(c[0][1]+c[2][1])/2,a=Math.atan2(c[1][0]-c[0][0],c[1][1]-c[0][1])
     const r=dado(Math.round(x*97+z*31)),p=[x,z,a],gente=[]
     TURNOS.forEach(([de,a1],k)=>{if(r()<.62)for(const l of r()<.7?[-1,1]:[1]){
       const q=offset(p,0,l*.60).slice(0,2);gente.push({type:'diner',p:q,a:yaw(q,p),origin:[x,z],seed:r(),v:0,from:de+r()*.8,to:a1-r()*.8,venue:row.id})}})
     out.push({p,origen:[x,z],y:0,estilo:['metal','tinta','tostado','marfil'][Math.floor(r()*4)],i:200+out.length,gente,hueco:c,local:row.id})
   })
 }
 return out
}
const CERCA=19,LEJOS=150
// De qué plan sale cada sitio de sombrilla.
const sitios={tomas:tomasSites}
export function terrazas(scene,map,suyas,nivel,acera,small){
 const raiz=new T.Group();raiz.name='Terrazas';raiz.visible=false;scene.add(raiz)
 const mesas=suyas.flatMap(c=>[...c.plan?mesasDe(c.plan):[],...c.locales?mesasDeLocal(map,c.locales):[]].map(t=>({...t,de:c}))),g=geometrias(),piezas=[],m=new T.Matrix4(),q=new T.Vector3()
 const total=Object.values(g).flat().filter((x,i)=>!small||i%2)
 const malla=new T.BatchedMesh(mesas.length*8+suyas.reduce((t,c)=>t+(c.plan?.shades.length??0),0)*2,total.reduce((s,x)=>s+x.attributes.position.count,0),total.reduce((s,x)=>s+x.index.count,0),material())
 malla.name='Muebles de terraza';malla.castShadow=malla.receiveShadow=true;malla.sortObjects=false;raiz.add(malla)
 const ids=Object.fromEntries(Object.entries(g).map(([n,[a,b]])=>[n,[small?-1:malla.addGeometry(a),malla.addGeometry(b)]]))
 for(const x of Object.values(g).flat())x.dispose()
 const pon=(nombre,x,y,z,a,grupo,e=1)=>{
   m.makeRotationY(a).scale(q.set(e,1,e)).setPosition(x,y,z)
   const id=malla.addInstance(ids[nombre][1]);malla.setMatrixAt(id,m);malla.setVisibleAt(id,false);piezas.push({id,nombre,x,z,grupo,n:-1,si:true})
   return piezas.at(-1)
 }
 for(const t of mesas){
   const r=dado(t.i*131+17),[x,z,a]=t.p,y=t.suelo=nivel(...t.origen)+(t.local?acera(t.p):t.y),e=t.local||t.sillas?.84:1,lejos=t.local?.60:t.sillas?.58:HOLGURA
   pon('mesa-'+t.estilo,x,y,z,a+(r()-.5)*.03,t,e)
   // Giro de cada silla alrededor de la mesa: dos enfrentadas si no se dice.
   for(const k of t.sillas??[0,Math.PI]){
     // Silla libre: algo girada y apenas metida bajo la mesa.
     const [u,v]=offset(t.p,Math.sin(k)*lejos,Math.cos(k)*lejos),s=pon('silla-'+t.estilo,u,y,v,a+k+(r()-.5)*.16,t)
     s.lugar=[u,v]
   }
   t.servicio=[0,1,2,3].map(i=>pon('servicio-'+i,x,y,z,a+(i&&r()<.5?Math.PI:0),t,e))
   for(const s of t.servicio)s.si=false
   t.gente??=t.de.gente.filter(w=>Math.hypot(w.p[0]-x,w.p[1]-z)<1.1)
   t.menu=1+Math.floor(r()*3)
 }
 const sombras=suyas.flatMap(c=>(c.plan?.shades??[]).map(q=>({...q,de:c}))).map(({name,x,z,de})=>{const p=name?offset(sitios[de.sitios][name],x,z):[x,z,0];p.de=de;pon('sombrilla',p[0],nivel(p[0],p[1]),p[1],p[2],null);return p})
 // Piezas viejas que caen dentro de cada mesa o sombrilla.
 const tapados=new Map(),vistos=new WeakSet(),cola=[],cero=new T.Matrix4().makeScale(0,0,0)
 function vieja(x,y,z){
   for(const t of mesas){
     const u=x-t.p[0],v=z-t.p[1];if(u*u+v*v>1.35)continue
     const c=Math.cos(t.p[2]),s=Math.sin(t.p[2]),a=u*c-v*s,b=u*s+v*c,h=y-t.suelo
     if(Math.abs(a)<(t.local?.35:t.sillas?.86:.47)&&Math.abs(b)<(t.local||t.sillas?.86:1.09)&&h>.03&&h<1.3)return true
   }
   for(const p of sombras){const u=x-p[0],v=z-p[1];if(u*u+v*v<4.6&&(y-nivel(p[0],p[1])>2.2||u*u+v*v<.01&&y-nivel(p[0],p[1])>.6))return y-nivel(p[0],p[1])<3.1}
   return false
 }
 function tapar(o,lista,si){for(const [i,a] of lista)o.setMatrixAt(i,si?cero:a);o.instanceMatrix.needsUpdate=true}
 // Un cuadro por calle con sus mesas y sombrillas: el resto ni se mira.
 const marcos=suyas.map(c=>{const l=[...mesas.filter(t=>t.de===c).map(t=>t.p),...sombras.filter(p=>p.de===c)];return [Math.min(...l.map(p=>p[0]))-4,Math.max(...l.map(p=>p[0]))+4,Math.min(...l.map(p=>p[1]))-4,Math.max(...l.map(p=>p[1]))+4]})
 let activa=false,cuadro=0
 function repasa(){
   if(!(cuadro%24)){
     for(const o of tapados.keys())if(!o.parent)tapados.delete(o)
     for(const s of scene.children)for(const o of s.name.startsWith('Sector ')?s.children:[s])
       if(o.isInstancedMesh&&o.userData.detail!==undefined&&!vistos.has(o)){vistos.add(o);cola.push(o)}
   }
   for(let n=0;cola.length&&n<4000;){
     const o=cola.pop(),lista=[];n+=o.count+40
     for(let i=0;i<o.instanceMatrix.count;i++){
       const e=o.instanceMatrix.array,j=i*16;q.set(e[j+12],e[j+13],e[j+14])
       if(marcos.some(([a,b,c,d])=>q.x>a&&q.x<b&&q.z>c&&q.z<d)&&vieja(q.x,q.y,q.z)){o.getMatrixAt(i,m);lista.push([i,m.clone()])}
     }
     if(lista.length){tapados.set(o,lista);if(activa)tapar(o,lista,true)}
   }
 }
 return {raiz,mesas,malla,tapados,gente:mesas.filter(t=>t.local).flatMap(t=>t.gente),asiento:new Map(mesas.flatMap(t=>t.gente.map(w=>[w,t]))),
   actualizar(camera,si,h){
     if(si!==activa){activa=si;raiz.visible=si;for(const [o,l] of tapados)tapar(o,l,si)}
     if(si||cola.length)repasa()
     if(cuadro++%5||!si)return
     const {x,z}=camera.position
     if(cuadro%60===1)for(const t of mesas){
       const hay=t.gente.some(w=>seatedAt(w,h)),cual=hay?t.menu:0
       t.servicio.forEach((s,i)=>s.si=i===cual)
     }
     for(const p of piezas){
       const d=Math.hypot(p.x-x,p.z-z),n=!p.si||d>(p.nombre[0]==='s'&&p.nombre[1]==='e'?small?13:45:small?48:LEJOS)?-1:!small&&d<CERCA+(p.n===0?1.5:0)?0:1
       if(n===p.n)continue
       malla.setVisibleAt(p.id,n>=0);if(n>=0)malla.setGeometryIdAt(p.id,ids[p.nombre][n]);p.n=n
     }
   }}
}
