// Saca Benicàssim en sectores, cada uno un paquete para cualquier motor de juegos.
//
//   node scripts/sectores.mjs --salida=/ruta/sectores                 los once
//   node scripts/sectores.mjs --salida=/ruta/sectores --solo=casco    uno o varios, con comas
//   node scripts/sectores.mjs --salida=/ruta/sectores --indice        solo el índice, con lo que haya
//
// Qué sale y cómo se usa, en docs/sectores.md. Hace falta Chrome.
import {execFileSync} from 'node:child_process'
import {copyFile,mkdir,readdir,readFile,rm,writeFile} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {ShapeUtils,Vector2,Euler,Matrix4,Quaternion,Vector3} from 'three'
import {delMapa} from '../src/creditos.js'
import {courses,skins} from '../src/housing.js'
import {skyline} from '../src/blocks.js'
import {lineX} from '../src/geo.js'
import {visits} from '../src/visits.js'
import {casas,ciudad} from './recorte/ciudad.mjs'
import {baldosa,comercios} from './recorte/datos.mjs'
import {comunes,mallas,Escaparates,PASO_DETALLE} from './recorte/mallas.mjs'
import {escenario} from './recorte/escenario.mjs'
import {pintor} from './recorte/laminas.mjs'
import {Glb,junta,parte,suelda} from './recorte/glb.mjs'
import {reparto,sectores} from './recorte/sectores.mjs'
import {LADO,baldosaDe,limites} from './recorte/zona.mjs'

export const FORMATO=1
const TODO=[-1e5,-1e5,1e5,1e5],LEJOS=12,FINO=.05
const r2=v=>Math.round(v*100)/100
const raiz=fileURLToPath(new URL('..',import.meta.url))
function version(){
 try{const [id,fecha]=execFileSync('git',['log','-1','--format=%H %cI'],{encoding:'utf8',cwd:raiz,stdio:['ignore','pipe','ignore']}).trim().split(' ');return {id,fecha}}
 catch{return {id:'sin git',fecha:''}}
}

// Las baldosas con ciudad: donde hay casas, calles o playa, y los huecos que quedan entre ellas.
export function baldosas(c){
 const hay=new Set(c.cells.keys()),{map}=c
 const anda=p=>{for(let i=1;i<p.length;i++){const [x,z]=p[i-1],[u,v]=p[i],n=Math.ceil(Math.hypot(u-x,v-z)/45)||1;for(let k=0;k<=n;k++)hay.add(baldosaDe([x+(u-x)*k/n,z+(v-z)*k/n])+'')}}
 for(const r of map.roads)anda(r.p)
 anda(map.shore.filter(([,z])=>z>-2160&&z<5040))
 const mar=(i,j)=>i*LADO>lineX(map.shore,(j+.5)*LADO)+20
 for(let vuelta=0;vuelta<3;vuelta++){
   const mas=[]
   for(const k of hay){
     const [i,j]=k.split(',').map(Number)
     for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){
       const u=i+a,v=j+b
       if(hay.has(u+','+v)||mar(u,v))continue
       let n=0;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++)if(hay.has((u+p)+','+(v+q)))n++
       if(n>=5)mas.push(u+','+v)
     }
   }
   if(!mas.length)break
   for(const k of mas)hay.add(k)
 }
 return [...hay].filter(k=>{const [i,j]=k.split(',').map(Number);return c.cells.has(k)||!mar(i,j)})
}

// Calles que pasan de un sector a otro.
export function entradas(c,de){
 const lista=[]
 for(const r of c.map.roads){
   let antes
   for(let i=1;i<r.p.length;i++){
     const [x,z]=r.p[i-1],[u,v]=r.p[i],n=Math.ceil(Math.hypot(u-x,v-z)/2)||1
     for(let k=0;k<=n;k++){
       const p=[x+(u-x)*k/n,z+(v-z)*k/n],s=de.get(baldosaDe(p)+'')
       if(antes&&s&&s!==antes){
         const a={nombre:r.name||undefined,tipo:r.kind,ancho:r2(r.w),aPie:!!r.walk||undefined,p:p.map(r2),rumbo:r2(Math.atan2(u-x,v-z))}
         lista.push({de:antes,a:s,...a})
       }
       if(s)antes=s
     }
   }
 }
 return lista
}

// El punto libre más próximo a un sitio, según por dónde se puede andar.
function aPie([x,z],andables){
 for(let r=0;r<60;r++)for(let k=0;k<(r?r*8:1);k++){
   const a=k/(r*8||1)*Math.PI*2,u=Math.floor(x+Math.sin(a)*r)+.5,v=Math.floor(z+Math.cos(a)*r)+.5,[i,j]=baldosaDe([u,v]),b=andables.get(i+','+j)
   if(!b)continue
   const n=Math.floor(v-j*LADO)*LADO+Math.floor(u-i*LADO)
   // Con sitio alrededor: ni un hueco entre dos vallas ni el borde de un muro.
   const libre=q=>b[q>>3]>>(q&7)&1
   if([0,1,-1,LADO,-LADO].every(d=>libre(n+d)))return [u,v]
 }
}

function tapa(p,huecos,y,color){
 const v=q=>q.map(([x,z])=>new Vector2(x,z)),contorno=v(p),dentro=(huecos??[]).map(v)
 if(!ShapeUtils.isClockWise(contorno))contorno.reverse()
 for(const h of dentro)if(ShapeUtils.isClockWise(h))h.reverse()
 const puntos=[contorno,...dentro].flat(),pos=[],nor=[],col=[],ind=[]
 for(const q of puntos){pos.push(q.x,y,q.y);nor.push(0,1,0);col.push(...color)}
 for(const [a,b,c] of ShapeUtils.triangulateShape(contorno,dentro))ind.push(c,b,a)
 return {pos,nor,col,uv:null,ind}
}
function volumen(b,ox,oz,pared=[.7,.7,.7],tejado=pared){
 const partes=[],aqui=q=>q.map(([x,z])=>[x-ox,z-oz]),p=aqui(b.p),huecos=(b.huecos??[]).map(aqui),alto=b.base+b.h,bajo=b.base-(b.vuela?0:3)
 partes.push(tapa(p,huecos,alto,tejado))
 for(const [k,l] of [p,...huecos].entries())for(let i=0,s=(ShapeUtils.area(l.map(([x,y])=>({x,y})))>0)===!k?1:-1;i<l.length;i++){
   const [x,z]=l[i],[u,v]=l[(i+1)%l.length],d=Math.hypot(u-x,v-z);if(d<.02)continue
   const n=[s*(v-z)/d,0,-s*(u-x)/d]
   partes.push({pos:[x,bajo,z,u,bajo,v,u,alto,v,x,alto,z],nor:[...n,...n,...n,...n],col:[...pared,...pared,...pared,...pared],uv:null,ind:s>0?[2,1,0,3,2,0]:[0,1,2,0,2,3]})
 }
 return partes
}

// De lejos, cada casa es su contorno levantado, con el color medio de sus paredes y de su tejado.
function siluetas(receta,edificios,ox,oz){
 const {position:p,normal:n,color:c}=skyline(receta).tops??{},cajas=edificios.map(b=>({b,l:limites(b.p),tono:[[0,0,0,0],[0,0,0,0]]}))
 for(let i=0;i<(p?.length??0);i+=9){
   const x=(p[i]+p[i+3]+p[i+6])/3,z=(p[i+2]+p[i+5]+p[i+8])/3
   const q=cajas.find(({l:[a,t,r,b]})=>x>a-.2&&x<r+.2&&z>t-.2&&z<b+.2);if(!q)continue
   const ux=p[i+3]-p[i],uy=p[i+4]-p[i+1],uz=p[i+5]-p[i+2],vx=p[i+6]-p[i],vy=p[i+7]-p[i+1],vz=p[i+8]-p[i+2]
   const area=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx),t=q.tono[Math.abs(n[i+1])>.5?1:0]
   for(let k=0;k<3;k++)t[k]+=c[i+k]*area
   t[3]+=area
 }
 return cajas.flatMap(({b,tono})=>{
   if(b.aparte&&!(b.h>0))return []
   const [pared,tejado]=tono.map(([r,g,b,a])=>a?[r/a,g/a,b/a]:null)
   // Las ventanas oscurecen la pared vista de lejos.
   return volumen(b,ox,oz,(pared??[.62,.52,.4]).map(v=>v*.86),tejado??pared??[.55,.3,.2])
 })
}

// Las casas de una baldosa, repartidas por lámina y con coordenadas de GLB.
const TIPO={tops:null,town:'comercios-centro',shops:'comercios',gallery:'comercios-galeria',carpentry:'carpinteria'}
function paredes(capas,ox,oz){
 const por=new Map(),pon=(k,m)=>{let l=por.get(k);if(!l)por.set(k,l=[]);l.push(m)}
 const mueve=a=>{const r=new Float32Array(a);for(let i=0;i<r.length;i+=3){r[i]-=ox;r[i+2]-=oz}return r}
 for(const capa of ['tops','town','shops','gallery','carpentry','skin']){
   const pos=capas[capa+'.position'];if(!pos)continue
   const m={pos:mueve(pos),nor:capas[capa+'.normal'],col:capas[capa+'.color']},uv=capas[capa+'.uv']
   if(capa==='tops'){pon('',{...m,uv:null});continue}
   if(capa!=='skin'){const u=new Float32Array(uv);for(let i=1;i<u.length;i+=2)u[i]=1-u[i];pon(TIPO[capa],{...m,uv:u});continue}
   const filas=new Map()
   for(let t=0;t<uv.length/6;t++){const f=Math.floor((Math.min(uv[t*6+1],uv[t*6+3],uv[t*6+5])+1e-3)/courses);if(!filas.has(f))filas.set(f,[]);filas.get(f).push(t)}
   for(const [f,l] of filas){
     const n=l.length,q={pos:new Float32Array(n*9),nor:new Float32Array(n*9),col:new Float32Array(n*9),uv:new Float32Array(n*6)}
     l.forEach((t,i)=>{for(const k of ['pos','nor','col'])q[k].set(m[k].subarray(t*9,t*9+9),i*9);for(let k=0;k<3;k++){q.uv[i*6+k*2]=uv[t*6+k*2];q.uv[i*6+k*2+1]=f*courses-uv[t*6+k*2+1]}})
     pon('fachada-'+(skins[f]??f),q)
   }
 }
 return por
}
// Balcones, cornisas, rejas y puertas: cajas sueltas que se juntan, y el balcón como modelo.
const CAJA=(()=>{const pos=[],nor=[],ind=[];for(const [e,s] of [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){const u=(e+1)%3,v=(e+2)%3,b=pos.length/3;for(const [a,c] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const q=[0,0,0];q[e]=s*.5;q[u]=a*.5*s;q[v]=c*.5;pos.push(...q);const n=[0,0,0];n[e]=s;nor.push(...n)}ind.push(b,b+1,b+2,b,b+2,b+3)}return {pos,nor,ind}})()
const lineal=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4
function detalles(d,ox,oz){
 const cajas=[],balcones=[],m=new Matrix4(),q=new Quaternion(),e=new Euler(),s=new Vector3(),p=new Vector3(),n=new Vector3()
 for(let i=0;i<(d?.length??0);i+=PASO_DETALLE){
   const [forma,color,x,y,z,w,h,f,ry,rx,rz]=d.subarray(i,i+PASO_DETALLE)
   q.setFromEuler(e.set(rx,ry,rz,'YXZ'));m.compose(p.set(x-ox,y,z-oz),q,s.set(w,h,f))
   if(forma){balcones.push(...m.elements);continue}
   if([w,h,f].map(Math.abs).sort((a,b)=>a-b).some((v,k)=>k===1&&v<FINO))continue
   const c=[color>>16&255,color>>8&255,color&255].map(v=>lineal(v/255)),r={pos:[],nor:[],col:[],uv:null,ind:CAJA.ind}
   for(let k=0;k<72;k+=3){p.fromArray(CAJA.pos,k).applyMatrix4(m);r.pos.push(p.x,p.y,p.z);n.fromArray(CAJA.nor,k).applyQuaternion(q);r.nor.push(n.x,n.y,n.z);r.col.push(...c)}
   cajas.push(r)
 }
 return {cajas,balcones}
}

// El suelo visto de lejos: una rejilla con la altura y el color de lo que hay encima.
function rejilla(grupos,laminas,altura,i,j,paso,conColor){
 const n=LADO/paso,ox=i*LADO,oz=j*LADO,alto=new Float32Array((n+1)**2).fill(-Infinity),color=new Float32Array((n+1)**2*3)
 if(conColor)for(const g of grupos)if(g.grupo==='Suelo'){
   const m=laminas.get(g.lamina)?.media??[1,1,1],{pos,col,ind}=g
   for(let t=0;t<ind.length;t+=3){
     const [a,b,c]=[ind[t]*3,ind[t+1]*3,ind[t+2]*3],ax=pos[a]/paso,az=pos[a+2]/paso,bx=pos[b]/paso,bz=pos[b+2]/paso,cx=pos[c]/paso,cz=pos[c+2]/paso,area=(bx-ax)*(cz-az)-(bz-az)*(cx-ax)
     if(Math.abs(area)<1e-6)continue
     for(let v=Math.max(0,Math.ceil(Math.min(az,bz,cz)-1e-3));v<=Math.min(n,Math.max(az,bz,cz)+1e-3);v++)for(let u=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-1e-3));u<=Math.min(n,Math.max(ax,bx,cx)+1e-3);u++){
       const s=((u-ax)*(cz-az)-(v-az)*(cx-ax))/area,w=((bx-ax)*(v-az)-(bz-az)*(u-ax))/area
       if(s<-.01||w<-.01||s+w>1.01)continue
       const y=pos[a+1]*(1-s-w)+pos[b+1]*s+pos[c+1]*w,k=v*(n+1)+u
       if(y>alto[k]){alto[k]=y;for(let e=0;e<3;e++)color[k*3+e]=(col[a+e]*(1-s-w)+col[b+e]*s+col[c+e]*w)*m[e]}
     }
   }
 }
 const pos=[],nor=[],col=[],ind=[]
 for(let v=0;v<=n;v++)for(let u=0;u<=n;u++){
   const k=v*(n+1)+u,x=ox+u*paso,z=oz+v*paso,h=altura(x,z)
   pos.push(u*paso,h,v*paso)
   const gx=altura(x-2,z)-altura(x+2,z),gz=altura(x,z-2)-altura(x,z+2),l=Math.hypot(gx,4,gz);nor.push(gx/l,4/l,gz/l)
   if(alto[k]===-Infinity&&conColor){let c;for(let r=1;r<4&&!c;r++)for(let b=-r;b<=r&&!c;b++)for(let a=-r;a<=r;a++){const q=(v+b)*(n+1)+u+a;if(u+a>=0&&u+a<=n&&v+b>=0&&v+b<=n&&alto[q]>-Infinity){c=q;break}};col.push(...c!==undefined?color.subarray(c*3,c*3+3):[.34,.31,.2])}
   else col.push(...conColor?color.subarray(k*3,k*3+3):[.5,.5,.5])
 }
 for(let v=0;v<n;v++)for(let u=0;u<n;u++){const a=v*(n+1)+u,b=a+1,c=a+n+1,d=c+1;ind.push(a,c,d,a,d,b)}
 return {pos,nor,col,uv:null,ind}
}

const LUGARES=/^(hotel|camping|ocio)$/
// Los sitios con nombre fijo, para que un juego diga «iglesia» y no unas coordenadas.
const FIJOS={estacion:'Estació',iglesia:'Sant Tomàs de Villanueva',torre:'Torre de Sant Vicent',voramar:'Hotel Voramar'}
function puntos(c,suyas,andables){
 const lista=[],vistos=new Set()
 const pon=(nombre,p,tipo)=>{
   const slug=(Object.entries(FIJOS).find(([,n])=>n===nombre)?.[0]??nombre).normalize('NFD').replace(/[\u0300-\u036f’'·.]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
   if(vistos.has(slug)||!suyas.has(baldosaDe(p)+''))return
   vistos.add(slug)
   const pie=aPie(p,andables)
   lista.push({id:slug,nombre,tipo,p:p.map(r2),y:r2(c.altura(...p)),...pie&&{aPie:pie,mira:r2(Math.atan2(p[0]-pie[0],p[1]-pie[1]))}})
 }
 for(const [n,p] of visits)pon(n,p,'monumento')
 for(const [n,p] of c.map.sites)pon(n,p,'lugar')
 // Cada plaza, por su mitad.
 const plazas=new Map();for(const r of c.map.roads)if(/^Pla[çz]a /.test(r.name)){if(!plazas.has(r.name))plazas.set(r.name,[]);plazas.get(r.name).push(...r.p)}
 for(const [n,l] of plazas){const [a,t,r,b]=limites(l);pon(n,[(a+r)/2,(t+b)/2],'plaza')}
 for(const t of c.catalog)if(LUGARES.test(t.trade))pon(t.name,t.p,t.trade)
 return lista
}

export async function saca({salida,solo,alAvanzar=()=>{}}){
 const c=await ciudad(),todas=baldosas(c),de=reparto(c.cells,todas),tiendas=comercios(c,TODO),pasos=entradas(c,de),v=version()
 const elegidos=sectores.filter(s=>!solo||solo.includes(s.id))
 if(solo&&elegidos.length!==solo.length)throw Error('Sectores: '+sectores.map(s=>s.id).join(', '))
 const pinta=await pintor()
 let mundo
 try{
   mundo=await escenario()
   const generales=new Map(),mete=(id,l)=>generales.set(id,{...l,id})
   ;(await pinta.paraGlb('skin',null,{filas:skins.length})).forEach((l,f)=>mete('fachada-'+skins[f],l))
   mete('comercios-centro',(await pinta.paraGlb('town',{rotulos:c.labels}))[0])
   mete('comercios',(await pinta.paraGlb('shops'))[0])
   mete('carpinteria',(await pinta.paraGlb('carpentry',null,{calada:true}))[0])
   const {['balcon.position']:pos,['balcon.normal']:nor,['balcon.color']:col}=await comunes(),balcon=suelda({pos,nor,col,uv:null})
   const modelos=new Map(),hechos=[]
   for(const sector of elegidos){
     const suyas=new Set(todas.filter(k=>de.get(k)===sector.id)),base=join(salida,sector.id),empieza=Date.now()
     // Solo se borra lo que es de una vez anterior.
     const hay=await readdir(base).catch(()=>[])
     if(hay.length&&!hay.includes(sector.id+'.json'))throw Error('La carpeta '+base+' tiene otras cosas')
     await rm(base,{recursive:true,force:true})
     for(const d of ['baldosas','datos','laminas'])await mkdir(join(base,d),{recursive:true})
     const laminas=new Map(generales),escaparates=new Escaparates(),capas=new Map(),andables=new Map(),fichas=[]
     // Los escaparates pequeños comparten lámina: antes de escribir hay que saber cuáles son.
     for(const k of suyas){const [i,j]=k.split(',').map(Number),q=mallas(c,i,j,{zona:TODO,llano:false},escaparates);if(q)capas.set(k,q)}
     const pequenos=escaparates.cierra()
     if(pequenos.celdas.length)laminas.set('comercios-galeria',{...(await pinta.paraGlb('gallery',pequenos))[0],id:'comercios-galeria'})
     const creditos=delMapa.join(' · '),extras={sector:sector.id,ciudad:v.id,formato:FORMATO}
     const entero=new Glb({creditos,extras}),lejos=new Glb({creditos,extras}),choques=new Glb({creditos,extras})
     const [r,rl,rc]=[[entero,''],[lejos,' · lejos'],[choques,' · choques']].map(([g,n])=>g.nodo({name:sector.nombre+n}))
     const usadas=new Set(),modelosDe=new Map(),cuenta={edificios:0,triangulos:0,copias:0,lejos:0}
     const matLejos=lejos.material('color'),matChoque=choques.material('choque')
     for(const k of [...suyas].sort()){
       const [i,j]=k.split(',').map(Number),ox=i*LADO,oz=j*LADO
       const {grupos,copias}=await mundo.baldosa(i,j)
       for(const g of grupos)if(g.lamina&&!laminas.has(g.lamina))laminas.set(g.lamina,{...await mundo.lamina(g.lamina),id:g.lamina})
       for(const q of copias)if(!modelos.has(q.modelo)){
         const m=await mundo.modelo(q.modelo),{nombre,lamina,hojas}=m
         modelos.set(q.modelo,{nombre,lamina,hojas,malla:suelda(m)})
       }
       const muebles=copias.map(q=>({...modelos.get(q.modelo),clave:q.modelo,matrices:q.matrices}))
       for(const m of muebles)if(m.lamina&&!laminas.has(m.lamina))laminas.set(m.lamina,{...await mundo.lamina(m.lamina),id:m.lamina})
       // {grupo: {lámina: malla}}
       const pila=new Map(),pon=(grupo,mat,m)=>{if(!pila.has(grupo))pila.set(grupo,new Map());const l=pila.get(grupo);if(!l.has(mat))l.set(mat,[]);l.get(mat).push(m)}
       for(const g of grupos)pon(g.grupo,g.luz?'luz':g.hojas?g.lamina+'|hojas':g.lamina??'',g)
       const suCapa=capas.get(k)
       if(suCapa){
         for(const [mat,l] of paredes(suCapa,ox,oz))for(const m of l)pon('Edificios',mat,m)
         const {cajas,balcones}=detalles(suCapa.detalle,ox,oz)
         if(cajas.length)pon('Edificios','',junta(cajas))
         if(balcones.length)muebles.push({nombre:'Balcon',lamina:null,malla:balcon,clave:'balcon',matrices:balcones})
       }
       capas.delete(k)
       const datos=baldosa(c,i,j,{zona:TODO,llano:false,tiendas})
       if(!pila.size&&!muebles.length)continue
       const mallasDe=[...pila].map(([grupo,l])=>[grupo,[...l].map(([mat,q])=>({mat,malla:suelda(q.length>1?junta(q):q[0])})).filter(q=>q.malla.ind.length)]).filter(([,l])=>l.length)
       const uno=new Glb({ligero:true,creditos,extras:{...extras,i,j}}),ru=uno.nodo({name:'baldosa '+k,translation:[ox,0,oz]}),propios=new Map()
       const rt=entero.nodo({name:'baldosa '+k,translation:[ox,0,oz]},r)
       const material=(g,mat,fuera)=>{
         if(mat==='')return g.material('color')
         if(mat==='luz')return g.material('luz',{luz:true})
         const [id,hojas]=mat.split('|'),l=laminas.get(id);usadas.add(id)
         return g.material(id+(hojas?'-copa':''),{calada:l.calada,unaCara:!!hojas,lamina:fuera?{id,uri:'../laminas/'+id+(l.calada?'.png':'.jpg')}:l})
       }
       for(const [g,padre,fuera,suyos] of [[entero,rt,false,modelosDe],[uno,ru,true,propios]]){
         for(const [grupo,l] of mallasDe)g.nodo({name:grupo,...g.malla(grupo+' '+k,l.map(({mat,malla})=>({malla,material:material(g,mat,fuera)})))},padre)
         for(const m of muebles){
           if(!suyos.has(m.clave))suyos.set(m.clave,g.malla(m.nombre,[{malla:m.malla,material:material(g,m.hojas?m.lamina+'|hojas':m.lamina??'',fuera)}]))
           const {mesh,translation:t,scale:e}=suyos.get(m.clave)
           const posturas=[];for(let q=0;q<m.matrices.length;q+=16)posturas.push(m.matrices.slice(q,q+16))
           if(!fuera)for(const p of posturas)g.nodo({name:m.nombre,...parte(p),mesh},padre)
           else{
             // La malla encogida se devuelve a su tamaño dentro de cada copia.
             const suya=new Matrix4().compose(new Vector3(...t),new Quaternion(),new Vector3(...e))
             g.nodo({name:m.nombre,...g.copias(mesh,posturas.map(p=>parte(new Matrix4().fromArray(p).multiply(suya).elements)))},padre)
           }
         }
       }
       for(const [,l] of mallasDe)for(const {malla} of l)cuenta.triangulos+=malla.ind.length/3
       for(const m of muebles){const n=m.matrices.length/16;cuenta.copias+=n;cuenta.triangulos+=n*m.malla.ind.length/3}
       await writeFile(join(base,'baldosas',i+'_'+j+'.glb'),uno.bytes())

       // De lejos: los volúmenes con su color y el terreno, sin láminas.
       const receta=casas(c,i,j,TODO,false),fondo=[rejilla(grupos,laminas,c.altura,i,j,LEJOS,true)]
       if(receta)fondo.push(...siluetas(receta,datos?.edificios??[],ox,oz))
       const suelto=suelda(junta(fondo));cuenta.lejos+=suelto.ind.length/3
       lejos.nodo({name:'baldosa '+k,translation:[ox,0,oz],...lejos.malla('lejos '+k,[{malla:suelto,material:matLejos}])},rl)
       // Para chocar: los volúmenes y el terreno, cada uno en su nodo.
       const pc=choques.nodo({name:'baldosa '+k,translation:[ox,0,oz]},rc)
       choques.nodo({name:'Suelo',...choques.malla('Suelo '+k,[{malla:rejilla([],laminas,c.altura,i,j,6,false),material:matChoque}])},pc)
       const cuerpos=(datos?.edificios??[]).flatMap(b=>volumen(b,ox,oz))
       if(cuerpos.length)choques.nodo({name:'Edificios',...choques.malla('Edificios '+k,[{malla:junta(cuerpos),material:matChoque}])},pc)

       const bits=await mundo.andable(i,j);andables.set(k,Buffer.from(bits,'base64'))
       cuenta.edificios+=datos?.edificios?.length??0
       for(const b of datos?.edificios??[])for(const l of b.locales??[])l.local=tiendas.lista[l.local].id
       for(const s of datos?.singulares??[])delete s.n
       await writeFile(join(base,'datos',i+'_'+j+'.json'),JSON.stringify({i,j,...datos,andable:{paso:1,lado:LADO,bits}}))
       fichas.push({i,j,caja:[ox,oz,ox+LADO,oz+LADO],malla:`baldosas/${i}_${j}.glb`,datos:`datos/${i}_${j}.json`})
     }
     for(const id of usadas){const l=laminas.get(id);await writeFile(join(base,'laminas',id+(l.calada?'.png':'.jpg')),l.bytes)}
     const pesos={}
     for(const [n,g] of [['',entero],['-lejos',lejos],['-choques',choques]]){const b=g.bytes();pesos[sector.id+n+'.glb']=b.length;await writeFile(join(base,sector.id+n+'.glb'),b)}
     const calles=new Map()
     for(const r of c.map.roads)if(r.name&&r.p.some(p=>suyas.has(baldosaDe(p)+'')))calles.set(r.name,(calles.get(r.name)??0)+1)
     const salen=pasos.filter(p=>p.de===sector.id||p.a===sector.id).map(({de:x,a,...p})=>({hacia:x===sector.id?a:x,...p}))
     const xs=fichas.map(b=>b.i),zs=fichas.map(b=>b.j)
     const ficha={
       formato:FORMATO,id:sector.id,nombre:sector.nombre,seReconocePor:sector.seReconocePor,ciudad:{nombre:'Benicàssim',...v},creditos:delMapa,
       ejes:'metros: x hacia el mar, y hacia arriba, z hacia el sur',lado:LADO,
       caja:[Math.min(...xs)*LADO,Math.min(...zs)*LADO,(Math.max(...xs)+1)*LADO,(Math.max(...zs)+1)*LADO],
       archivos:{entero:sector.id+'.glb',lejos:sector.id+'-lejos.glb',choques:sector.id+'-choques.glb'},
       cuenta,vecinos:[...new Set(salen.map(p=>p.hacia))].sort(),puntos:puntos(c,suyas,andables),entradas:salen,
       calles:[...calles.keys()].sort((a,b)=>a.localeCompare(b)),
       comercios:tiendas.lista.filter(t=>suyas.has(baldosaDe(t.p)+'')).map(({dibujo,...t})=>t),baldosas:fichas
     }
     await writeFile(join(base,sector.id+'.json'),JSON.stringify(ficha))
     hechos.push({id:sector.id,pesos,cuenta,segundos:Math.round((Date.now()-empieza)/1000)})
     alAvanzar(hechos.at(-1),ficha)
   }
   return hechos
 }finally{await mundo?.cierra();await pinta.cierra()}
}
export async function indice(salida){
 const lista=[]
 for(const s of sectores){
   const f=await readFile(join(salida,s.id,s.id+'.json'),'utf8').then(JSON.parse,()=>null)
   if(f)lista.push({id:f.id,nombre:f.nombre,entreSectores:s.entreSectores,ficha:`${f.id}/${f.id}.json`,ciudad:f.ciudad.id,caja:f.caja,vecinos:f.vecinos,puntos:f.puntos.map(p=>p.id),cuenta:f.cuenta})
 }
 if(new Set(lista.map(f=>f.ciudad)).size>1)throw Error('Hay sectores de versiones distintas de la ciudad')
 await copyFile(new URL('recorte/leerSector.js',import.meta.url),join(salida,'leer.js'))
 await writeFile(join(salida,'indice.json'),JSON.stringify({formato:FORMATO,creditos:delMapa,sectores:lista},null,1))
 return lista
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const op=Object.fromEntries(process.argv.slice(2).map(a=>{const [,k,v]=a.match(/^--([^=]+)(?:=(.*))?$/)??[];if(!['salida','solo','indice'].includes(k))throw Error('Hay --salida, --solo y --indice');return [k,v??true]}))
 if(typeof op.salida!=='string')throw Error('Falta --salida=carpeta')
 const salida=resolve(op.salida),mb=n=>(n/1e6).toFixed(1)+' MB'
 await mkdir(salida,{recursive:true})
 if(!op.indice)await saca({salida,solo:op.solo?.split(','),alAvanzar:({id,pesos,cuenta,segundos},f)=>console.log(`${id} · ${f.baldosas.length} baldosas · ${cuenta.edificios} edificios · ${Math.round(cuenta.triangulos/1000)} mil triángulos · ${Object.entries(pesos).map(([n,b])=>n+' '+mb(b)).join(' · ')} · ${f.puntos.length} puntos · ${segundos} s`)})
 if(op.indice||!op.solo)console.log((await indice(salida)).length,'sectores en el índice')
}
