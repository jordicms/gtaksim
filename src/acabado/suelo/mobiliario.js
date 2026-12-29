import * as T from 'three'
import {random,segment,collides} from '../../geo.js'
import {tube,box,cone,ball} from '../../art.js'
import {plaza} from '../../town.js'
import {lotsOf} from '../../viario/lots.js'
import {farola,vidrioFarola,banco,alcorque,bolardo,hito,poste,mata,canto} from './piezas.js'
import {calcos,celda} from './calcos.js'
import {enPunto,enTramo} from './plano.js'
import {calles} from '../calles/indice.js'
import {formaDe} from '../forma.js'
import {lugares} from '../../posturas.js'
import {formasAvenida,sitiosAvenida,eraDeAvenida,vidrioBrazo} from './avenida.js'

const {PI,cos,sin,hypot,abs,round,max,min}=Math
// `quita` agranda el sitio de lo que se aparta, si la pieza vieja es más ancha.
const junto=(lista,x,z,d,ancho)=>lista.some(t=>{const q=ancho&&t.quita||d;return abs(t.p[0]-x)<q&&abs(t.p[1]-z)<q})
// Dónde va cada pieza de una calle. Qué clases cambia lo dice su ficha; las
// demás siguen siendo las del juego.
export function sitios(...a){const g=repartiendo(...a);for(;;){const r=g.next();if(r.done)return r.value}}
// Lo mismo por pasos. Lo que pide cada calle se guarda: también lo miran sus vecinas.
const pedidos=new WeakMap()
function* repartiendo(survey,ejes,calle){
 let suyos=pedidos.get(ejes);if(!suyos)pedidos.set(ejes,suyos=new Map())
 const de=calle=>{
   if(!suyos.has(calle))suyos.set(calle,mirar(calle))
   return suyos.get(calle)
 }
 const mirar=calle=>{
   const quiere=calle.mobiliario??{},suyos=ejes.filter(e=>e.dueno===calle),dentro=p=>enTramo(calle,p),cerca=([x,z],d)=>suyos.some(e=>e.p.some((p,i)=>i&&segment(x,z,e.p[i-1],p).d<d))
   // El marco del alcorque sigue la línea del bordillo.
   const giro=p=>{const {e,h}=suyos.map(e=>({e,h:e.proyectar(...p)})).sort((a,b)=>a.h.d-b.h.d)[0],a=e.en(h.s-.2,0),b=e.en(h.s+.2,0);return Math.atan2(b[1]-a[1],b[0]-a[0])}
   const {fixtures}=survey.town,senales=[],bolardos=[],hitos=[]
   for(const lot of lotsOf(survey.viario))for(const t of lot.sites){
     if(!dentro(t.p)||!cerca(t.p,15))continue
     if(quiere.senales&&t.kind==='sign'&&['cross','bus','closed','access'].includes(t.detail))senales.push({p:t.p,a:t.a,forma:t.detail==='closed'||t.detail==='access'?'disco':'cuadro',lado:t.detail==='access'?.8:.74})
     if(quiere.bolardos&&t.kind==='bollard'&&t.detail!=='stone')bolardos.push({p:t.p,a:t.a})
     if(quiere.bolardos&&t.kind==='peg'&&t.detail!=='verde')hitos.push({p:t.p,a:t.a})
   }
   const {alcorques,fernandinas,...avenida}=sitiosAvenida(survey,quiere,dentro)
   return {senales,bolardos,hitos,...avenida,
     // Piezas que trae la propia ficha: {tipo,p,a} y si dan luz o van en un alcorque.
     propias:quiere.propias?.sitios(survey,dentro)??[],
     farolas:[...quiere.farolas?fixtures.filter(f=>f.type==='lamp'&&f.kind===quiere.farolas).map(({p,yaw})=>({p,a:yaw})):[],...quiere.plaza?plaza.lamps.map(p=>({p,a:.09})):[],...fernandinas],
     arboles:quiere.alcorques?fixtures.filter(f=>f.type==='tree'&&dentro(f.p)&&cerca(f.p,22)).map(({p})=>({p,a:giro(p)})).concat(alcorques.map(t=>({...t,lado:1.39}))):[]}
 }
 // En un cruce, cada pieza es de la primera calle registrada que la pide.
 const suyo={...de(calle)}
 for(const otra of calles.slice(0,calles.indexOf(calle))){
   const {tramo:a}=otra.suelo??{},{tramo:b}=calle.suelo
   if(!a||a.x1<b.x0||a.x0>b.x1||a.z1<b.z0||a.z0>b.z1)continue
   yield
   const antes=de(otra)
   for(const n in suyo)suyo[n]=suyo[n].filter(t=>!junto(antes[n],...t.p,.02))
 }
 return suyo
}

// En el móvil el juego rehace la lista de bombillas al moverse (localLights.js):
// las de los faroles nuevos se esconden otra vez cada vez que cambia.
export function reordenadas(mesh,es){
 let quitadas=[],version
 const a=mesh.instanceMatrix
 const esconder=()=>{
   quitadas=[]
   for(let i=0;i<mesh.count;i++){
     const k=i*16
     if(!es(a.array[k+12],a.array[k+14]))continue
     quitadas.push([k,a.array.slice(k,k+16)]);a.array.fill(0,k,k+15)
   }
   if(quitadas.length)a.needsUpdate=true
   version=a.version
 }
 return {
   repasar(){if(version!==a.version)esconder()},
   poner(ver){
     if(!ver)return esconder()
     if(version===a.version&&quitadas.length){for(const [k,m] of quitadas)a.array.set(m,k);a.needsUpdate=true}
     quitadas=[];version=undefined
   }}
}
// Entre qué puntos están las piezas de un lote. Vale hasta que el lote cambie.
const cajas=new WeakMap()
export function cajaDe({instanceMatrix:a,count}){
 let c=cajas.get(a)
 if(c&&c.version===a.version&&c.count===count)return c
 c={version:a.version,count,x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity}
 const {x:X,z:Z}=lugares(a)
 for(let i=0;i<count;i++){
   const x=X(i),z=Z(i)
   if(x<c.x0)c.x0=x
   if(x>c.x1)c.x1=x
   if(z<c.z0)c.z0=z
   if(z>c.z1)c.z1=z
 }
 cajas.set(a,c);return c
}
// Esconde piezas sueltas de los lotes del juego y las devuelve al apagar.
export function almacen(){
 const lista=[]
 return {
   // `caja`: si `dentro` es un rectángulo, así no se le pregunta por cada pieza de la ciudad.
   *apartar(scene,dentro,prueba,caja){
     const {x0,x1,z0,z1}=caja??{x0:-Infinity,x1:Infinity,z0:-Infinity,z1:Infinity}
     const mallas=[]
     let vistas=0
     scene.traverse(o=>{if(o.isInstancedMesh&&o.instanceMatrix&&o.parent?.name!=='Árboles de calle · antes')mallas.push(o)})
     for(const o of mallas){
       if(caja){
         const c=cajaDe(o)
         if(!(c.x1>x0&&c.x0<x1&&c.z1>z0&&c.z0<z1)){if((vistas+=20)>6000){vistas=0;yield}continue}
       }
       let fila,e
       vistas+=o.count+20
       if(vistas>6000){vistas=0;yield}
       const {x:X,z:Z}=lugares(o.instanceMatrix)
       for(let i=0;i<o.count;i++){
         const k=i*16,x=X(i),z=Z(i)
         if(!(x>x0&&x<x1&&z>z0&&z<z1)||!dentro(x,z))continue
         e??=o.instanceMatrix.array
         if(!prueba(o,x,e[k+13],z,e,k))continue
         fila??={o,i:[],m:[]};fila.i.push(i);fila.m.push(e.slice(k,k+16))
       }
       if(fila)lista.push(fila)
     }
   },
   poner(ver){for(const {o,i,m} of lista){i.forEach((n,j)=>ver?o.instanceMatrix.array.set(m[j],n*16):o.instanceMatrix.array.fill(0,n*16,n*16+15));o.instanceMatrix.needsUpdate=true}},
   get piezas(){return lista.reduce((t,f)=>t+f.i.length,0)}
 }
}

// Las formas y el material valen para todas las calles: se hacen una vez.
let formas,material,vidrio,vidrios
function preparar(mat,propias){
 if(!formas)comunes(mat)
 for(const k in propias?.formas)formas[k]??=propias.formas[k].map(f=>f())
 for(const k in propias?.vidrios)vidrios[k]??=propias.vidrios[k]()
}
function comunes(mat){
 // Cada tipo tiene versión de cerca y ligera.
 formas={banco:[banco(),banco(true)],farola:[farola(),farola(true)],alcorque:[alcorque(),alcorque(true)],bolardo:[bolardo()],hito:[hito()],
   disco:[poste('disco',.74)],discoG:[poste('disco',.8)],cuadro:[poste('cuadro',.74)],mata0:[mata(0)],mata1:[mata(1)],mata2:[mata(2)],piedra0:[canto(0)],piedra1:[canto(1)],...formasAvenida()}
 material=new T.MeshStandardMaterial({vertexColors:true,metalness:0,side:T.DoubleSide})
 material.customProgramCacheKey=()=>'suelo-mobiliario'
 material.onBeforeCompile=shader=>{
   shader.uniforms.acabadoRuido=mat.uniforms.acabadoRuido
   shader.vertexShader='varying vec3 sitioM;varying float altoM;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsitioM=(batchingMatrix*vec4(position,1.)).xyz;altoM=position.y;')
   shader.fragmentShader='varying vec3 sitioM;varying float altoM;uniform sampler2D acabadoRuido;\n'+shader.fragmentShader
     .replace('#include <color_fragment>',`
       diffuseColor.rgb*=vColor.rgb;
       vec2 qm=vec2(sitioM.x+sitioM.z*.8,sitioM.y);
       float am=texture2D(acabadoRuido,qm*.31).g-.5,bm=texture2D(acabadoRuido,qm*2.7).b-.5,cm=texture2D(acabadoRuido,qm*vec2(1.1,.17)).a-.5;
       diffuseColor.rgb*=1.+am*.36+bm*.2+cm*.24;
       // La tierra del alcorque, con grano.
       if(vColor.a>.965)diffuseColor.rgb*=.45+1.1*texture2D(acabadoRuido,sitioM.xz*7.3).b*(.55+.9*texture2D(acabadoRuido,sitioM.zx*2.1).g);
       // Polvo y salpicaduras en el pie.
       float pie=1.-smoothstep(.02,.42+.3*am,altoM);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.17,.13),pie*.3);
     `).replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vColor.a+am*.25+pie*.2,.25,1.);')
 }
 vidrios={farola:vidrioFarola(),brazo:vidrioBrazo()};vidrio=new T.MeshStandardMaterial({color:'#d9d5c6',roughness:.32,emissive:'#ffc98a',emissiveIntensity:0,side:T.DoubleSide})
}
// El mobiliario de una calle. Se levanta por pasos al acercarse y se suelta al irse.
export function* mobiliario(ctx,survey,ejes,tapado,calle){
 const {scene,mat,small}=ctx,{height}=survey,r=random(61873),quiere=calle.mobiliario??{},suelo=calle.suelo
 const dentro=(x,z)=>enPunto(calle,x,z),suyos=ejes.filter(e=>e.dueno===calle)
 preparar(mat,quiere.propias)
 yield
 const cota=(x,z)=>height(x,z)+(survey.pavement?.([x,z])||0),S=yield* repartiendo(survey,ejes,calle)
 // En el móvil lo menudo deja de dibujarse antes.
 const lejano=small?{alcorque:42,alcorqueRas:42,papelera:50,maceta:50,macetaNegra:50,macetaPalma:50,esfera:60,bancoPiedra:64,bolardoNegro:60,bolardoPiedra:60,banco:64,bolardo:60,hito:60,disco:80,discoG:80,cuadro:80}:{}
 const filas=[]
 const poner=(tipo,[x,z],a,{y=0,e=1,e2=e,ver=1e3,tono=1,pasa=17}={})=>filas.push({tipo,x,z,ver,pasa,tono,m:new T.Matrix4().compose(new T.Vector3(x,cota(x,z)+y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-a),new T.Vector3(e,e2,e))})
 for(const {p,a} of S.farolas)poner('farola',p,a,{tono:.92+.16*r()})
 for(const {tipo,p,a,y=0,e=1} of S.propias)poner(tipo,p,a,{y,e,tono:.92+.14*r()})
 for(const {p,a,lado=1} of S.arboles)poner('alcorque',p,a,{tono:.92+.14*r(),pasa:12,e:lado,e2:1})
 for(const {p,a} of S.brazos)poner('brazo',p,a,{tono:.92+.16*r(),pasa:20})
 for(const {p,a} of S.listones)poner('listones',p,a,{tono:.88+.2*r(),pasa:13})
 for(const {p,a} of S.corros)poner('corro',p,a)
 for(const {p,a} of S.bolardos)poner('bolardo',p,a)
 for(const {p,a} of S.hitos)poner('hito',p,a,{tono:.86+.14*r()})
 for(const {p,a,forma,lado} of S.senales)poner(forma==='disco'&&lado>.75?'discoG':forma,p,a)
 const suelto=[]
 if(!small&&suelo.matas){
   // Matas y piedras solo donde el suelo es tierra de verdad.
   const libre=(x,z)=>!tapado(x,z,.35)&&!suelo.sinMatas?.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)&&!ejes.cerca(x,z).some(e=>{const h=e.proyectar(x,z),k=h.offset<0?-1:1;return h.d<max(e.fuera(h.s,k),e.borde(h.s,k)+1.6)+(e.dueno===calle?1.2:2.4)})
   for(const [x0,x1,z0,z1,n] of suelo.matas)for(let i=0,c=0;i<n*6&&c<n;i++){
     if(i%200===199)yield
     const x=x0+(x1-x0)*r(),z=z0+(z1-z0)*r()
     if(!libre(x,z))continue
     c++
     const piedra=r()<.3,e=piedra?.035+.1*r()**2:.75+.8*r()
     poner((piedra?'piedra':'mata')+(r()*(piedra?2:3)|0),[x,z],r()*6.3,{y:-.235+(piedra?e*.2:0),e,ver:piedra?34:46,tono:.75+.4*r()})
   }
 }
 // Los bancos se pueden derribar. El juego sigue moviendo los suyos, que quedan
 // sin forma y con otro nombre (en Alta, src/graphics cambia los que se llaman
 // «Banco»), y aquí se copia su sitio cada vez que cambia.
 const vacio=new T.BufferGeometry(),bancos=[],asientos=quiere.bancos?survey.town.fixtures.filter(f=>f.type==='bench'&&f.kind===quiere.bancos):[]
 vacio.name='Banco apartado';for(const k of ['position','normal','color'])vacio.setAttribute(k,new T.Float32BufferAttribute([],3))
 yield
 if(asientos.length)scene.traverse(o=>{
   // Las copias de cerca que hace src/graphics llevan el mismo nombre: no son suyos.
   if(!o.isInstancedMesh||/^Gráficos/.test(o.parent?.name)||o.geometry.name!=='Banco'||!o.geometry.userData.furniture)return
   const e=o.instanceMatrix.array
   if(!Array.from({length:o.count},(_,i)=>i*16).some(k=>junto(asientos,e[k+12],e[k+14],.05)))return
   const b={o,g:o.geometry,version:o.instanceMatrix.version,filas:[]}
   for(let i=0;i<o.count;i++){
     const m=new T.Matrix4().fromArray(e,i*16),f={tipo:'banco',x:e[i*16+12],z:e[i*16+14],ver:1e3,pasa:13,tono:.88+.2*r(),m}
     filas.push(f);b.filas.push(f)
   }
   bancos.push(b)
 })
 if(!filas.length&&!quiere.tapas)return null
 let nv=0,ni=0
 const usadas=new Set(filas.map(f=>f.tipo))
 for(const k of usadas)for(const g of formas[k]){nv+=g.attributes.position.count;ni+=g.index.count}
 const lote=new T.BatchedMesh(Math.max(1,filas.length),Math.max(3,nv),Math.max(3,ni),material),ids={}
 for(const k of usadas)ids[k]=formas[k].map(g=>lote.addGeometry(g))
 const c=new T.Color()
 for(const f of filas){f.ver=lejano[f.tipo]??f.ver;f.nivel=ids[f.tipo].length-1;f.id=lote.addInstance(ids[f.tipo][f.nivel]);lote.setMatrixAt(f.id,f.m);lote.setColorAt(f.id,c.setScalar(f.tono))}
 lote.name='Mobiliario · '+calle.id;lote.castShadow=lote.receiveShadow=true
 // Son pocas y pequeñas: ordenarlas en cada pasada costaba más que lo que tapan.
 lote.sortObjects=false
 // Una calle puede no traer muebles nuevos: un lote vacío no tiene ni color y no compila.
 if(filas.length)scene.add(lote)
 // Vidrio de los faroles: de noche se enciende con la calle.
 const cristales=Object.keys(vidrios).filter(k=>usadas.has(k)).map(k=>{
   const suyas=filas.filter(f=>f.tipo===k),m=new T.InstancedMesh(vidrios[k],vidrio,suyas.length)
   suyas.forEach((f,i)=>m.setMatrixAt(i,f.m))
   m.name='Vidrio de farolas';m.computeBoundingSphere();scene.add(m)
   return m
 })
 yield

 const K=[]
 const anadir=(n,[x,z],giro,w,d,y,otro)=>suelo.cruces?.some(c=>collides(c,x,z,0))||K.push({celda:n,p:[x,cota(x,z)+y,z],giro,w,d,...otro})
 const rumbo=(e,s)=>{const a=e.en(s-.3,0),b=e.en(s+.3,0);return -Math.atan2(b[1]-a[1],b[0]-a[0])}
 let D=0
 const paso=(cada,desde)=>{const a=Math.ceil((D-desde)/cada)*cada+desde-D;return a}
 const cebras=survey.viario.marks||[],libreCebra=p=>!cebras.some(m=>hypot(m.p[0]-p[0],m.p[1]-p[1])<6.5)
 const ajeno=(e,p,m)=>ejes.cerca(...p).some(o=>o!==e&&o.dueno!==calle&&o.proyectar(...p).d<o.w/2+m)
 const copas=[...S.arboles,...S.propias.filter(t=>t.arbol)],alcorques=(p,d)=>copas.some(t=>hypot(t.p[0]-p[0],t.p[1]-p[1])<d)
 if(quiere.tapas)for(const e of suyos){
   yield
   const g=s=>rumbo(e,Math.min(e.largo-.31,max(.31,s)))
   for(let s=paso(31,9);s<e.largo-.6;s+=31){const p=e.en(s,(round((D+s)/31)%2?1:-1)*min(1.62,e.w/2-1.2)+.12);if(!ajeno(e,p,.8))anadir(celda.redonda,p,r()*6,.72,.72,.015,{tono:.85+.2*r()})}
   for(const k of [-1,1]){
     const de=(s,d)=>e.en(s,k*(e.borde(s,k)+d)),ok=(s,p)=>s>.5&&s<e.largo-.5&&!e.abierto(s,k)&&(!suelo.sinSolera||e.fuera(s,k)>e.w/2+.5)&&!ajeno(e,p,.6)&&libreCebra(p)
     // Con rejilla corrida no hay sumideros sueltos. Con `sinSolera`, donde no hay acera no hay tapas.
     if(!suelo.franjas)for(let s=paso(33,k>0?6:19);s<e.largo;s+=33){const p=de(s,-.17);if(ok(s,p))anadir(celda.sumidero,p,g(s),.66,.31,.014)}
     for(let s=paso(9.7,k>0?2.1:5.3);s<e.largo;s+=9.7){const p=de(s,1.02+.9*r());if(ok(s,p)&&!alcorques(p,.9))anadir(celda.agua,p,g(s),.24,.24,.022,{tono:.8+.3*r()})}
     for(let s=paso(41,k>0?14:30);s<e.largo;s+=41){const p=de(s,2.05);if(ok(s,p)&&!alcorques(p,1.1))anadir(celda.arqueta,p,g(s),.7,.7,.022,{tono:.85+.2*r()})}
     // Hojas que se quedan contra el bordillo.
     if(!small)for(let s=0;s<e.largo;s+=.34){
       const p=de(s,-.03-.2*r()**2)
       if(!alcorques(p,7)||r()<.45||e.abierto(s,k)||ajeno(e,p,.2))continue
       const l=.045+.045*r();anadir(celda.hoja+(r()*4|0),p,r()*6.3,l*1.25,l,.018+.012*r(),{vuelco:(r()-.5)*.5,tono:.6+.6*r()})
     }
   }
   D+=e.largo
 }
 if(!small)for(const {p} of copas)for(let i=0;i<26;i++){
   const a=r()*2*PI,d=.25+2.9*r()**.8,q=[p[0]+d*cos(a),p[1]+d*sin(a)],l=.045+.05*r()
   anadir(celda.hoja+(r()*4|0),q,r()*6.3,l*1.25,l,(d<.55?.05:.024)+.014*r(),{vuelco:(r()-.5)*.45,tono:.6+.65*r()})
 }
 yield
 const tapas=calcos(K,small);scene.add(tapas)

 // Lo de antes, que se aparta pieza a pieza.
 const guardado=almacen()
 const piezas=new Set([tube,box,cone,ball]),moviles=[],deAvenida=eraDeAvenida({...S,alcorques:S.arboles.filter(t=>t.lado)},{box,tube},junto)
 const luces=[...S.farolas,...S.propias.filter(t=>t.luz)],focos=[...luces,...S.brazos.map(b=>({p:b.foco})),...S.propias.filter(t=>t.foco).map(t=>({p:t.foco}))],hoyos=[...S.arboles,...S.propias.filter(t=>t.arbol)],postes=S.propias.filter(t=>!t.luz&&!t.arbol&&!t.nuevo),anchas=postes.filter(t=>t.quita)
 yield* guardado.apartar(scene,dentro,(o,x,y,z,e,k)=>{
   const g=formaDe(o)
   if(o.material.isMeshBasicMaterial){
     if(g.type!=='IcosahedronGeometry')return false
     if(small&&!o.frustumCulled){if(!moviles.some(m=>m.o===o))moviles.push({o,...reordenadas(o,(x,z)=>junto(focos,x,z,.02))});return false}
     return junto(focos,x,z,.02)||junto(anchas,x,z,0,true)
   }
   if(!piezas.has(g))return false
   if(deAvenida(g,x,y,z,e,k))return true
   if(junto(luces,x,z,.17,true)||junto(anchas,x,z,0,true))return true
   if(g===tube&&(junto(S.bolardos,x,z,.03)||junto(S.hitos,x,z,.03)||junto(S.senales,x,z,.03)||junto(postes,x,z,.03)))return true
   return g===box&&junto(hoyos,x,z,.02)&&e[k+5]<.12
 },suelo.tramo)
 const sitio=new T.Vector3(1e6,0,0)
 return {lote,tapas,bancos,filas,guardado,
   soltar(){
     this.activar(false)
     for(const m of [lote,...cristales,tapas]){scene.remove(m);m.dispose()}
     // El vidrio y las formas son de todas las calles.
     tapas.geometry.dispose();vacio.dispose()
   },
   activar(on){
     for(const m of [lote,...cristales,tapas])m.visible=on
     guardado.poner(!on);for(const m of moviles)m.poner(!on)
     for(const {o,g} of bancos){const f=on?vacio:g;if(o.geometry!==f){scene.remove(o);o.geometry=f;o.boundingSphere=null;scene.add(o)}}
   },
   actualizar(rhythm,camera){
     vidrio.emissiveIntensity=2.4*(1-rhythm.light)
     for(const m of moviles)m.repasar()
     for(const b of bancos)if(b.version!==b.o.instanceMatrix.version){
       b.version=b.o.instanceMatrix.version
       b.filas.forEach((f,i)=>{b.o.getMatrixAt(i,f.m);f.x=f.m.elements[12];f.z=f.m.elements[14];lote.setMatrixAt(f.id,f.m)})
     }
     if(sitio.distanceTo(camera.position)<2.5)return
     sitio.copy(camera.position)
     for(const f of filas){
       const d=hypot(f.x-sitio.x,f.z-sitio.z),l=ids[f.tipo],n=!small&&l.length>1&&d<f.pasa?0:l.length-1
       if(n!==f.nivel){f.nivel=n;lote.setGeometryIdAt(f.id,l[n])}
       if(f.ver<1e3)lote.setVisibleAt(f.id,d<f.ver)
     }
   }}
}
