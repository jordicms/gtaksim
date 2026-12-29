import {artwork} from '../../shopStyle.js'
import * as T from 'three'
import catalogo from '../../../data/locales.json' with {type:'json'}
import {axes} from '../../parcelasA/relieve.js'
import {profileTrim} from '../../profileTrim.js'
import {platePosition,plateMount} from '../../fronts.js'
import {levantar,levantando,horario,abierto,azarDe} from './bajo.js'
import {banderaDe} from './bandera.js'
import {oficios} from './oficios.js'
import {abecedario} from './letras.js'
import {calles} from '../calles/indice.js'
import {MallaViva} from '../fachada/malla.js'
import {falta} from '../piloto/zona.js'
import {ritmo,turnos} from '../piloto/obra.js'
import {guardarTapado} from '../piloto/sectores.js'
import {RANURAS} from './ranuras.js'
import {graficaNueva} from '../../graficaNueva.js'
import {leida,LOCALES} from '../../copias.js'
export {RANURAS}

// Bajos comerciales con volumen: marcos, puertas, toldos, rótulos e interiores. Se quita con ?acabado=no.
// montar recibe {scene,renderer,camera,sun,fill,world,map,maps,mat,s,small,bloques}
// una vez; activar(on) alterna con lo de antes; actualizar(rhythm) va en cada
// cuadro y `dentro` dice si el acabado se está viendo.
const CERCA=24,LEJOS=125,ENTRA=150,SALE=185,PLANO_VIEJO=.03,PREPARA=36
// Portales, garajes y viviendas entre locales: son muchos y dicen poco de lejos.
// Entran más tarde para no quitar sitio a los comercios.
const DE_PORTAL={lejos:72,entra:84,sale:104}
// Lejos y cerca van en mallas aparte. Las de cerca tienen ranuras fijas: cuántas
// y de qué tamaño, [vértices, índices], sale de los locales que coinciden cerca.
const NIVELES=[['obra','fondo','vidrio','letras'],['obraCerca','fondoCerca','vidrio','letras']],CLASES=['obra','fondo','vidrio','letras']
// Locales ligeros a la vez, como mucho: los que hay en SALE metros a la redonda.
export const CABEN=90
// De quién es cada local lo dice la ficha de su calle, por la dirección. Las
// caras que dan la vuelta a la esquina solo entran si la ficha las nombra. Con
// `portales`, las demás caras de esos locales entran como portal o vivienda.
const suyas=calles.filter(c=>c.locales),duenos=new Map(catalogo.map(r=>[r.id,suyas.filter(c=>c.locales.direccion.test(r.address||''))]).filter(([,l])=>l.length))
const vueltas=new Set(suyas.flatMap(c=>c.locales.vueltas??[])),esquinas=new Set(suyas.flatMap(c=>c.locales.esquinas??[]))
// Portales, garajes y viviendas que comparten paño con un local: se levantan sin
// el interior de una tienda. La ficha los nombra, o los toma todos con `true`.
const portales=new Set(suyas.flatMap(c=>Array.isArray(c.locales.portales)?c.locales.portales:[])),todos=new Set(suyas.filter(c=>c.locales.portales===true))
const enMarco=(id,[x,,z])=>duenos.get(id).some(c=>falta(x,z,c.marco)<20)

// Donde el pie de la fachada no es el de la planta (calles en cuesta), el dibujo
// del bajo mide lo que le da fronts.js, no la altura de planta. Solo en las
// calles que lo piden con `locales.escaparate`.
function escaparate(bloque,i,store,bottom,headroom){
 const cara=bloque.fronts[i]
 if(!duenos.get(store.id).some(c=>c.locales.escaparate)||cara.bottom==null)return
 const h=cara.bottom+((cara.lintel??bloque.base+bloque.h)-cara.bottom)/(cara.levels??bloque.levels)-bottom-headroom
 return h>2?h:undefined
}
// La placa de la calle va atornillada sobre el local y sigue siendo la de antes.
// Su centro y su canto de arriba, vistos desde el local: [u, y].
function placaDe(bloque,front,largo,x,suelo){
 if(front.plate==null)return
 const pie=front.bottom??bloque.base,primera=pie+((front.lintel??bloque.base+bloque.h)-pie)/(front.levels??bloque.levels)
 return [(platePosition(front,largo).t-.5)*largo-x,primera+plateMount(front,largo).top-suelo]
}
// Marco y medidas de cada local de la calle, tal como los pone el juego.
export function localesDe(bloque){
 const out=[]
 for(const [i,front] of Object.entries(bloque.fronts??{}))for(const store of front.stores??[]){
   const vuelta=!!store.corner&&!vueltas.has(store.panel)&&!esquinas.has(store.id),portal=portales.has(store.panel)||vuelta
   if(!duenos.has(store.id)||!(store.elevation>=0)||vuelta&&!portales.has(store.panel)&&!duenos.get(store.id).some(c=>todos.has(c)))continue
   if(front.elevation?.loggias?.some(r=>r.shop===store.id))continue
   const a=axes(bloque,i),bottom=store.ground??a.bottom,top=a.bottom+a.level,headroom=Math.max(store.headroom||0,top-bottom-(store.ceiling??Infinity))
   const W=store.right-store.left,planta=top-bottom-headroom,alto=escaparate(bloque,i,store,bottom,headroom)??planta,H=Math.max(planta,alto),x=(store.left+store.right)/2-a.length/2
   // Un canto con su rótulo en bandera entra aunque sea estrecho.
   if(W<(banderaDe(store,W)?.85:.99)||H<2)continue
   const y=bottom-a.bottom,o=a.point(x,y,0),e=a.point(x+1,y,0),v=a.point(x,y,1)
   if(!enMarco(store.id,o))continue
   const vuelos=[]
   profileTrim(store,(c,u,y,z,w,t,d,a=0,roll=0,turn=0)=>vuelos.push({c,u,y,z,w,t,d,a,roll,turn}),W,alto,false)
   out.push({clave:[store.id,store.panel??'',i,...o.map(n=>n.toFixed(1))].join('|'),store,panel:store.panel||store.corner&&artwork[store.elevation]||store.id,portal,placa:placaDe(bloque,front,a.length,x,bottom),volada:banderaDe(store,W),W,H,alto,o,u:e.map((n,k)=>n-o[k]),v:v.map((n,k)=>n-o[k]),vuelos})
 }
 return out
}

// De lejos, lo que está casi pegado empata en profundidad y se ve lo último que se
// dibuja: primero lo de más adentro.
export function deFondoAFrente(g){
 const p=g.attributes.position,a=g.index.array,n=a.length/3,z=new Float32Array(n)
 let ordenado=true
 for(let i=0;i<n;i++){
   z[i]=p.getZ(a[i*3])+p.getZ(a[i*3+1])+p.getZ(a[i*3+2])
   if(i&&z[i]<z[i-1])ordenado=false
 }
 if(ordenado)return g
 const antes=a.slice()
 const orden=Array.from({length:n},(_,i)=>i).sort((i,j)=>z[i]-z[j]||i-j)
 orden.forEach((k,i)=>{for(let j=0;j<3;j++)a[i*3+j]=antes[k*3+j]})
 return g
}

export function montar({scene,renderer,camera,sun,maps,world,small,s,bloques=[]}){
 const raiz=new T.Group(),mat=oficios(maps,small,small?null:world?.environment),letra=abecedario(small),locales=[],vistos=new WeakSet(),claves=new Set()
 raiz.name='Locales en volumen';scene.add(raiz)
 mat.u.abecedario.value=letra.textura;mat.u.sol.value=new T.Vector3(0,1,0)
 let on=true,mallas,cuadro=0,cola=[],pmrem,propio,asentado=false,detalles=true
 const p=new T.Vector3(),q=new T.Vector3(),m4=new T.Matrix4()
 const media=small?[0]:[0,1]

 function leer(){
   for(const grupo of bloques)for(const b of grupo)for(const l of localesDe(b)){
     if(claves.has(l.clave))continue
     claves.add(l.clave)
     const azar=azarDe(l.panel+'h'),k=locales.length
     Object.assign(l,{k,O:new T.Vector3(...l.o),U:new T.Vector3(...l.u),V:new T.Vector3(...l.v),horas:l.portal?[]:horario(l.store.trade,azar),ids:[{},{}],nivel:-1,tapados:new Map(),estado:null,ficha:new T.Vector4(l.W/2,l.H,1,1)})
     l.matriz=new T.Matrix4().makeBasis(l.U,new T.Vector3(0,1,0),l.V).scale(new T.Vector3(.001,.001,.001)).setPosition(l.O)
     locales.push(l)
   }
   bloques.length=0
 }
 // Seis mallas para todas las calles (cuatro en el móvil). La versión ligera
 // de cada local entra al acercarse y se suelta al irse; la de cerca ocupa una
 // ranura que luego sirve para otro: la memoria no crece con las calles.
 function preparar(){
   mallas={}
   const n=CABEN,f=small?0:RANURAS.length,suma=(i,k)=>small?0:RANURAS.reduce((t,r)=>t+r.sitio[i][k],0)
   const pon=(nombre,clase,cuantos,v,i)=>{
     const g=new MallaViva(cuantos,v,i,mat.lote[clase])
     g.name='Locales · '+nombre;g.sortObjects=false
     g.castShadow=clase==='obra';g.receiveShadow=clase!=='letras'
     g.renderOrder={obra:1,fondo:0,vidrio:2,letras:4}[clase]
     g.frustumCulled=false
     raiz.add(g);mallas[nombre]=g
   }
   const ligero=small?[840,1650]:[665,1320]
   pon('obra','obra',n*2,680*n,1030*n);pon('fondo','fondo',n,ligero[0]*n,ligero[1]*n)
   if(f){pon('obraCerca','obra',f,suma(0,0),suma(0,1));pon('fondoCerca','fondo',f,suma(1,0),suma(1,1))}
   pon('vidrio','vidrio',n+f,15*n+suma(2,0),23*n+suma(2,1));pon('letras','letras',n+f,15*n+suma(3,0),23*n+suma(3,1))
 }
 // Lo que rodea al jugador, con margen para no ir y venir. Se mira cada pocos
 // cuadros y solo entran y salen los del borde.
 function residencia(c){
   for(const l of locales){
     const d=Math.hypot(l.O.x-c.x,l.O.z-c.z)
     if(!l.pedido&&d<(l.portal?DE_PORTAL.entra:ENTRA)&&!(l.espera>cuadro&&d>l.desde-25)){l.pedido=true;cola.push(l.k)}
     else if(l.pedido&&d>(l.portal?DE_PORTAL.sale:SALE))despedir(l)
   }
 }
 function despedir(l){
   if(l.nivel>=0)mostrar(l,-1)
   if(obra?.l===l)obra=null
   if(medio?.l===l)medio=null
   if(l.ranura){for(const n in l.ranura.ids)mallas[n].setVisibleAt(l.ranura.ids[n],false);l.ranura.l=null;l.ranura=null;l.ids[1]={}}
   for(const [n,id] of Object.entries(l.ids[0]))mallas[n].quitar(id)
   if(l.cierre!==undefined){mallas.obra.quitar(l.cierre);l.cierre=undefined}
   l.letra?.suelta()
   l.ids[0]={};l.pedido=false;cola=cola.filter(k=>k!==l.k)
 }
 function meter(nombre,g,l){
   const f=mallas[nombre],id=f.poner(g,l.matriz)
   if(id>=0)f.setColorAt(id,l.ficha)
   return id
 }
 // Pone la versión ligera entera o no pone nada.
 function entra(l,r){
   const puestas=[]
   for(const [n,g] of [...Object.entries(r.geometrias),...r.cierre?[['cierre',r.cierre]]:[]]){
     const malla=n==='cierre'?'obra':n,id=meter(malla,g,l)
     if(id<0){for(const [m,i] of puestas)mallas[m].quitar(i);l.ids[0]={};l.cierre=undefined;return false}
     puestas.push([malla,id])
     if(n==='cierre')l.cierre=id;else l.ids[0][n]=id
   }
   return true
 }
 // Se vuelve a probar en unos segundos, o antes si uno se acerca 25 m.
 function aplazar(l){
   // Desde el mismo sitio que `residencia`: con la ciudad abierta desde otro juego, la
   // cámara puede estar lejos del centro, y volvían a probar sin parar.
   const [x,z]=s?.ciudad?s.foot:[camera.position.x,camera.position.z]
   despedir(l);l.espera=cuadro+600;l.desde=Math.hypot(l.O.x-x,l.O.z-z)
 }
 // Con 8 m de margen, para que dos locales no se turnen sin parar. El que está
 // tan lejos que aún no se ve no le quita el sitio a nadie.
 function lejano(l){
   const c=camera.position;let peor=null,d=l.O.distanceTo(c)+8
   if(d-8>(l.portal?DE_PORTAL.lejos:LEJOS))return null
   for(const v of locales)if(v!==l&&v.ids[0].obra!==undefined){const x=v.O.distanceTo(c);if(x>d){d=x;peor=v}}
   return peor
 }
 // Si no va a caber, no se levanta: en una calle llena se hacían enteros, uno tras
 // otro, para tirarlos. Lo que ocupa cada uno se sabe desde la primera vez.
 const cabra=l=>!l.ocupa||l.ocupa.every(([n,v,i])=>mallas[n].cabria(v,i))||!!lejano(l)
 // El que está a medio levantar sigue en la cola hasta que se pone.
 let medio=null
 // Está al lado o por delante de la cámara.
 const frente=new T.Vector3(),hacia=new T.Vector3()
 function delante(){
   camera.getWorldDirection(frente)
   return k=>{hacia.copy(locales[k].O).sub(camera.position);return hacia.lengthSq()<3600||hacia.dot(frente)>0}
 }
 function construir(limite,c){
   if(!cola.length)return
   const t=performance.now()
   if(!mallas){preparar();if(performance.now()-t>=limite)return}
   // Primero lo más próximo; al llegar de un viaje, antes lo que se verá.
   const seVe=ritmo.prisa&&delante(),lugar=k=>locales[k].O.distanceToSquared(c)+(seVe&&!seVe(k)?1e6:0)
   cola.sort((a,b)=>lugar(a)-lugar(b))
   do{
     if(!medio&&!cabra(locales[cola[0]])){aplazar(locales[cola[0]]);continue}
     medio??={l:locales[cola[0]],pasos:levantando(locales[cola[0]],locales[cola[0]].letra??=letra.cuaderno(),false,{lejos:!small})}
     const {l,pasos}=medio,paso=pasos.next()
     if(!paso.done)continue
     medio=null;cola=cola.filter(k=>k!==l.k)
     // Ordenar una vez aunque haya que desalojar varias ranuras para que quepa.
     const r=paso.value
     for(const n of ['fondo','obra'])if(r.geometrias[n])deFondoAFrente(r.geometrias[n])
     let cabe=entra(l,r)
     l.ocupa??=Object.entries(r.geometrias).map(([n,g])=>[n,g.attributes.position.count,g.index.count])
     // Si no cabe, deja su sitio el más lejano: lo que se tiene delante va primero.
     for(let v;!cabe&&(v=lejano(l));cabe=entra(l,r))aplazar(v)
     // Si todos están más cerca, se queda como antes y se vuelve a probar más adelante.
     if(!cabe){aplazar(l);continue}
     l.cierra=r.cierra;l.enciende=r.enciende;l.estado=null
     if(l.nivel>=0){const n=l.nivel;l.nivel=-2;mostrar(l,n)}
   }while(cola.length&&performance.now()-t<limite)
 }
 const ranuras=small?[]:RANURAS.map(r=>({...r,ids:{},l:null}))
 let obra
 const cabe=(r,l)=>l.talla.every(([v,i],k)=>v<=r.sitio[k][0]&&i<=r.sitio[k][1])
 // La ranura más justa que esté libre; si no hay, la del local más lejano, y si
 // todos están más cerca, la de uno pequeño que ocupe una grande. Uno pequeño no
 // echa a uno grande que siga cerca: se estarían turnando sin parar.
 function ranura(l){
   const d=l=>camera.position.distanceTo(l.O),aptas=ranuras.filter(r=>cabe(r,l)),suya=l.clase=aptas[0]?.clase
   return aptas.find(r=>!r.l)??aptas.filter(r=>d(r.l)>(r.l.clase>suya?Math.max(CERCA,d(l)):d(l))+2).sort((a,b)=>d(b.l)-d(a.l))[0]
     ??(d(l)<CERCA?aptas.find(r=>r.l.clase<r.clase&&r.l.clase<suya):undefined)
 }
 function soltar(r){
   const v=r.l
   if(!v)return
   r.l=null;v.ranura=null;v.ids[1]={}
   for(const n in r.ids)mallas[n].setVisibleAt(r.ids[n],false)
   if(v.nivel===1){v.nivel=-2;mostrar(v,1)}
 }
 // Un local por turno y en tres pasos, para que al avanzar no haya tirones.
 function afinar(seguido){
   if(small||cola.length)return false
   if(!obra){
     let mejor=null,cerca=PREPARA*PREPARA
     for(const l of locales){
       const d=l.O.distanceToSquared(camera.position)
       if(d<cerca&&l.pedido&&!l.ranura&&!(l.talla&&!ranura(l))){cerca=d;mejor=l}
     }
     if(!mejor)return false
     obra={l:mejor,r:levantar(mejor,mejor.letra??=letra.cuaderno(),true,{aparte:true})}
     if(!seguido)return true
   }
   const {l,r}=obra
   if(r.sala){r.geometrias.fondo=r.sala();r.sala=null;if(!seguido)return true}
   obra=null
   l.talla=CLASES.map(n=>r.geometrias[n]?[r.geometrias[n].attributes.position.count,r.geometrias[n].index.count]:[0,0])
   const q=ranura(l)
   if(!q)return true
   soltar(q);q.l=l;l.ranura=q
   for(const [i,n] of NIVELES[1].entries()){
     const g=r.geometrias[CLASES[i]],f=mallas[n]
     if(!g)continue
     if(q.ids[n]===undefined)q.ids[n]=f.poner(g,l.matriz,...q.sitio[i])
     else f.setGeometryAt(f.getGeometryIdAt(q.ids[n]),g)
     f.setMatrixAt(q.ids[n],l.matriz);f.setColorAt(q.ids[n],l.ficha);f.setVisibleAt(q.ids[n],false)
     l.ids[1][n]=q.ids[n]
   }
   l.triangulos=r.triangulos
   if(l.nivel>=0){const n=l.nivel;l.nivel=-2;mostrar(l,n)}
   return true
 }
 const listo=(l,n)=>l.ids[n]?.[NIVELES[n]?.[0]]!==undefined
 function mostrar(l,n){
   const real=n<0?-1:listo(l,n)?n:listo(l,1-n)?1-n:-1
   for(const j of media)for(const [nombre,id] of Object.entries(l.ids[j]))mallas[nombre].setVisibleAt(id,j===real)
   if(l.cierre!==undefined)mallas.obra.setVisibleAt(l.cierre,real>=0&&!l.abierto&&l.cierra)
   if(real>=0!==!!l.visible){for(const [o,t] of l.tapados)if(o.parent)tapar(o,t,real>=0);l.visible=real>=0}
   l.nivel=n
 }
 // Lo pintado antes se aplasta solo en el hueco de cada local; las terrazas,
 // las macetas de la acera y lo que cuelga por encima se quedan.
 function dentro(l,x,suelta){
   p.copy(x).sub(l.O)
   const u=p.dot(l.U),v=p.dot(l.V),y=p.y,b=l.volada
   // El rótulo en bandera de antes puede quedar más alto que el local.
   if(b&&!suelta&&Math.abs(u-b.u)<.06&&Math.abs(y-b.y)<b.alto/2+.03&&v>.08&&v<b.v1+.03)return true
   if(Math.abs(u)>l.W/2+(suelta?-.01:.03)||y<-.35||y>l.H+(suelta?.02:.035)||v<PLANO_VIEJO*(suelta?-1:1))return false
   if(l.placa&&!suelta&&v>.06&&Math.abs(u-l.placa[0])<.7&&y>l.placa[1]-.47&&y<l.placa[1]+.03)return false
   return v<.47||y>1.9&&v<1.75
 }
 // Se mira cada pieza una vez, a ratos: la de un sector entero gastaba un cuadro.
 const porMirar=[]
 let mirando=null
 function mirar(ms){
   const fin=performance.now()+ms
   while((mirando||porMirar.length)&&performance.now()<fin){
     if(!mirando){const o=porMirar.shift();mirando=buscar(o);mirando.o=o}
     if(mirando.next().done){leida(mirando.o,LOCALES);mirando=null}
   }
 }
 function* buscar(o){
   if(!o.parent)return
   const v=[new T.Vector3(),new T.Vector3(),new T.Vector3()]
   // En el móvil el juego junta los vértices repetidos: allí se quita del índice.
   const pos=o.geometry.attributes.position,indice=o.isInstancedMesh?null:o.geometry.index
   if(o.isInstancedMesh?!o.userData.detail:indice&&!small||!pos)return
   const a=o.isInstancedMesh?o.instanceMatrix.array:pos.array,n=o.isInstancedMesh?o.count:(indice??pos).count/3,ind=indice?.array
   o.geometry.boundingSphere??o.geometry.computeBoundingSphere()
   const [salto,ix,iz]=o.isInstancedMesh?[16,12,14]:[9,0,2]
   // Por casillas de 8 m: cada triángulo solo mira los locales de su lado.
   for(let i=0;i<n;i++){
     if(i%1000===999){yield;if(!o.parent)return}
     const lista=rejilla.get(Math.floor(a[(ind?ind[i*3]*3:i*salto)+ix]/8)*4096+Math.floor(a[(ind?ind[i*3]*3:i*salto)+iz]/8))
     if(!lista)continue
     if(o.isInstancedMesh){o.getMatrixAt(i,m4);q.setFromMatrixPosition(m4)}
     else{for(let j=0;j<3;j++)v[j].fromArray(a,ind?ind[i*3+j]*3:i*9+j*3);if(v[0].equals(v[1])&&v[1].equals(v[2]))continue}
     for(const l of lista){
       if(!(o.isInstancedMesh?dentro(l,q,true):v.every(x=>dentro(l,x,false))))continue
       if(!l.tapados.has(o))guardarTapado(l.tapados,o,o.isInstancedMesh?[]:Object.assign([],{pos,indice}))
       l.tapados.get(o).push(o.isInstancedMesh?[i,m4.clone()]:[i*3,ind?[ind[i*3],ind[i*3+1],ind[i*3+2]]:v.map(x=>x.toArray())])
       break
     }
   }
   for(const l of locales)if(l.visible&&l.tapados.has(o))tapar(o,l.tapados.get(o),true)
 }
 const rejilla=new Map()
 function cuadricula(){
   rejilla.clear()
   for(const l of locales){
     const r=l.W/2+2,x0=Math.floor((l.O.x-r)/8),x1=Math.floor((l.O.x+r)/8),z0=Math.floor((l.O.z-r)/8),z1=Math.floor((l.O.z+r)/8)
     for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const k=x*4096+z;rejilla.has(k)?rejilla.get(k).push(l):rejilla.set(k,[l])}
   }
 }
 const cero=new T.Matrix4().makeScale(0,0,0)
 function tapar(o,lista,si){
   if(lista.indice){
     const {indice}=lista
     let lo=Infinity,hi=0
     for(const [i,x] of lista){x.forEach((v,j)=>indice.array[i+j]=si?x[0]:v);lo=Math.min(lo,i);hi=Math.max(hi,i+3)}
     indice.addUpdateRange(lo,hi-lo);indice.needsUpdate=true
   }else if(lista.pos){
     let lo=Infinity,hi=0
     for(const [i,x] of lista){x.forEach((v,j)=>lista.pos.setXYZ(i+j,...si?x[0]:v));lo=Math.min(lo,i);hi=Math.max(hi,i+3)}
     lista.pos.addUpdateRange(lo*3,(hi-lo)*3);lista.pos.needsUpdate=true
   }else{
     for(const [i,m] of lista)o.setMatrixAt(i,si?cero:m)
     o.instanceMatrix.needsUpdate=true
   }
   sun.shadow.needsUpdate=true
 }
 // El reflejo de la calle lo prepara la sesión de fachadas; si no está, uno propio.
 let casas
 const otra=graficaNueva(renderer)
 function reflejo(){
   casas??=scene.children.find(o=>o.name==='Fachadas en volumen')
   const e=casas?.children.map(o=>o.material?.envMap).find(Boolean)
   if(e)return mat.ambiente(e)
   const cubo=world?.environment?.cube?.value
   // Con otra gráfica, el de antes está vacío.
   if(otra())pmrem=propio=null
   const vuelta=world?.environment?.vuelta?.value
   if(cubo&&vuelta!==propio?.origen){
     pmrem??=new T.PMREMGenerator(renderer)
     propio={origen:vuelta,mapa:pmrem.fromCubemap(cubo,propio?.mapa)}
     mat.ambiente(propio.mapa.texture)
   }
 }
 function hora(rhythm){
   for(const l of locales){
     if(!listo(l,0)&&!listo(l,1))continue
     const a=abierto(l.horas,rhythm.h),x=(a?1:0)+(rhythm.light<.6?2:0)
     if(l.estado===x)continue
     l.estado=x;l.abierto=a
     // Al cerrar queda alguna luz de noche; el rótulo aguanta hasta la una.
     l.ficha.z=a?1:l.cierra?0:.35
     l.ficha.w=(a||rhythm.h>17||rhythm.h<1)?(l.enciende?1:.75):.06
     for(const j of media)for(const [n,id] of Object.entries(l.ids[j]))mallas[n].setColorAt(id,l.ficha)
     if(l.cierre!==undefined){mallas.obra.setColorAt(l.cierre,l.ficha);mallas.obra.setVisibleAt(l.cierre,l.visible&&!a&&l.cierra)}
   }
 }
 leer();cuadricula()
 let activo
 return {
   locales,raiz,mat,letra,get mallas(){return mallas},get pendientes(){return cola.length+porMirar.length+(mirando?1:0)},
   // Lo que hace falta para levantar el velo de un viaje.
   get aLaVista(){return cola.filter(delante()).length+porMirar.length+(mirando?1:0)},
   // Y lo que se vería al girarse nada más llegar: 60 m, y lo que se mueve la cámara.
   get alLado(){return cola.filter(k=>locales[k].O.distanceToSquared(camera.position)<76*76).length},ranuras,
   activar(v){on=v},
   actualizar(rhythm,viendo,centro=camera.position){
     const si=on&&viendo
     if(bloques.length){const n=locales.length;leer();if(n!==locales.length)cuadricula()}
     if(!locales.length)return
     if(si&&(cuadro%8===0||ritmo.prisa)){residencia(centro);detalles=true}
     if(si&&(cola.length||porMirar.length||mirando)){
       // Hasta que se ponga el escaparate sigue visible la fachada original.
       // Ni siquiera al abrir se reservan cuatro cuadros de 60 ms para tiendas.
       turnos.trabaja('tiendas',asentado?1.5:6,ms=>{
         if(ritmo.prisa)ms*=3
         const t=performance.now()
         mirar(ms)
         const queda=ms-performance.now()+t
         if(queda>0)construir(queda,centro)
       },false,!asentado&&cola.length>0)
     }
     if(!mallas){cuadro++;return}
     // Los interiores finos de ordenador también se pagan del mismo turno.
     if(si&&!cola.length){
       if(!small&&(obra||detalles))turnos.trabaja('escaparates',1.5,()=>{detalles=afinar(!!ritmo.prisa)})
       asentado=true
     }
     letra.subir()
     if(cuadro%20===0||ritmo.prisa){
       for(const o of scene.children)if(o.name.startsWith('Sector '))for(const m of o.children)if(m.isMesh&&!vistos.has(m)){vistos.add(m);porMirar.push(m)}
       if(ritmo.prisa)mirar(Infinity)
       reflejo()
     }
     if(cuadro++%4===0||si!==activo){
       activo=si
       for(const l of locales){
         const d=camera.position.distanceTo(l.O),extra=l.nivel>=0?5:0
         const n=!si||!l.tapados.size||d>(l.portal?DE_PORTAL.lejos:LEJOS)+extra?-1:!small&&d<CERCA+(l.nivel===1?4:0)?1:0
         if(n!==l.nivel)mostrar(l,n)
       }
       if(si)hora(rhythm)
     }
     raiz.visible=si
     mat.u.noche.value=1-rhythm.light
     mat.u.sol.value.copy(sun.position).sub(sun.target.position).normalize()
   }
 }
}
