// Qué piezas fijas no se ven desde cada trozo de una calle. Coloca la cámara a
// lo largo de la calle, mira en todas direcciones y pregunta a la tarjeta gráfica
// si de cada pieza asoma algún punto. Escribe src/acabado/calles/<calle>/vista.js.
//   npm run build && node scripts/acabado/oculto.mjs sant-tomas[,otra...]
// Varias calles van en el mismo navegador, sin volver a cargar el juego. `faltan`
// son las que aún no tienen lista y `todas`, las que pueden tenerla. Primero se
// miran todas en ordenador y después, sin más, se corrigen en móvil. Cada una se
// guarda aparte en cuanto está; a su sitio van todas juntas al final, porque eso
// ya cambia el código.
// Se recorre dos veces. Las fachadas nuevas de lejos van con cupo: al ponerse,
// borran la antigua dentro de su misma pieza, y si no caben la devuelven. Por eso
// la segunda vuelta va sin ellas y cuenta lo que asoma a más de 55 m.
// Hay que repetirlo al cambiar casas o piezas de la calle: lo cambiado se dibuja
// siempre, pero lo que antes tapaba una casa quitada seguiría sin verse.
// La vuelta en móvil corrige la lista; con «movil» detrás se hace solo esa, sobre
// la que ya hay, y con «pc» solo la otra. En ese perfil las fachadas nuevas
// solo llegan a 70 m, y una pieza muy grande puede empezar cerca, quedar fuera de
// la segunda vuelta y asomar por detrás. Quita de la lista lo que ahí se ve,
// con los locales nuevos y sin ellos.
// «cambios» solo vuelve a mirar lo que ha cambiado: pasa deprisa por la calle, compara
// la huella de cada casilla con la que guardó la lista (huellas.mjs) y rehace esas y
// sus vecinas. Sin huellas la hace entera. Lo nuevo a más de 40 m de una casilla que
// no se rehace se dibuja aunque no se vea: si caducas.mjs pasa del 20 %, hazla entera.
// Con BRISA_LISTAS=<carpeta> se quedan en ella y no se tocan las del juego.
import {readFileSync,writeFileSync,existsSync,mkdirSync,copyFileSync} from 'node:fs'
import {join} from 'node:path'
import {abrir,salida} from './navegador.mjs'
import {vias as tramosDe} from './vias.mjs'
import {firma} from '../../src/acabado/vista/firma.js'
import {escribe,lee} from '../../src/acabado/vista/lista.js'
import {CERCA,plan,crece,parte} from './huellas.mjs'

const [,,cuales,modo]=process.argv,LADO=8,ANCHO=11,MARGEN=5,ALTO=5.5
if(!cuales||modo&&!['movil','pc','cambios'].includes(modo))throw Error('Di qué calles, separadas por comas, «faltan» o «todas»; y detrás, si acaso, pc, movil o cambios')
// Desde el índice: algunas fichas no se pueden cargar sueltas, se citan en círculo.
const {calles}=await import('../../src/acabado/calles/indice.js')
const elegidas=cuales==='faltan'||cuales==='todas'?calles.filter(c=>(cuales==='todas'||!c.vista)&&!c.ligera&&existsSync(sitio(c.id))):cuales.split(',').map(id=>calles.find(c=>c.id===id)??(()=>{throw Error('No hay ninguna calle '+id)})())
for(const c of elegidas)if(!existsSync(sitio(c.id)))throw Error(c.id+' no tiene carpeta en src/acabado/calles')
if(modo==='movil')for(const c of elegidas)if(!c.vista)throw Error(c.id+' no tiene lista que corregir')
const aparte=process.env.BRISA_LISTAS??join(salida,'listas-'+process.pid),listas=new Map(elegidas.map(c=>[c.id,c.vista])),t0=Date.now(),seg=()=>((Date.now()-t0)/1000).toFixed(0)+' s'
mkdirSync(aparte,{recursive:true})
function sitio(id){return 'src/acabado/calles/'+id}
function guarda(id,v){
 writeFileSync(join(aparte,id+'.js'),`// Lo escribe scripts/acabado/oculto.mjs. No se toca a mano.\nexport default {lado:${LADO},alto:${ALTO},nombres:'${v.nombres}',casillas:{\n${v.filas.map(([k,b])=>` '${k}':'${b}'`).join(',\n')}\n}${v.huellas?`,huellas:{\n${Object.entries(v.huellas).map(([k,h])=>` '${k}':'${h}'`).join(',\n')}\n}`:''}}\n`)
 listas.set(id,{nombres:v.nombres,casillas:Object.fromEntries(v.filas),huellas:v.huellas})
}
// Las casillas de una calle. Se mira algo más allá de lo que se apunta, para que
// el borde también tenga vecinas.
function mapa(calle){
 const {tramos:vias,dentro,entera}=tramosDe(calle)
 const lejos=(x,z)=>Math.min(...vias.map(([a,b])=>{const L=(b[0]-a[0])**2+(b[1]-a[1])**2||1,t=Math.max(0,Math.min(1,((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/L));return Math.hypot(x-a[0]-t*(b[0]-a[0]),z-a[1]-t*(b[1]-a[1]))}))
 const P=vias.flat(),casillas=[]
 for(let i=Math.floor((Math.min(...P.map(p=>p[0]))-ANCHO-MARGEN)/LADO);i*LADO<Math.max(...P.map(p=>p[0]))+ANCHO+MARGEN;i++)for(let j=Math.floor((Math.min(...P.map(p=>p[1]))-ANCHO-MARGEN)/LADO);j*LADO<Math.max(...P.map(p=>p[1]))+ANCHO+MARGEN;j++)if(lejos((i+.5)*LADO,(j+.5)*LADO)<ANCHO+MARGEN&&(!entera||dentro((i+.5)*LADO,(j+.5)*LADO,LADO*1.5)))casillas.push([i,j])
 casillas.sort((a,b)=>a[1]-b[1]||a[0]-b[0])
 const apunta=([i,j])=>lejos((i+.5)*LADO,(j+.5)*LADO)<ANCHO&&(!entera||dentro((i+.5)*LADO,(j+.5)*LADO,LADO/2))
 return {casillas,apunta}
}
// Donde se cruzan dos calles la casilla es la misma: se mira una vez y se guarda
// mientras quede alguna calle que la use.
const mapas=new Map(elegidas.map(c=>[c.id,mapa(c)])),usos=new Map()
for(const c of elegidas)for(const k of mapas.get(c.id).casillas)usos.set(k.join(),(usos.get(k.join())??0)+1)
const extra="import * as T3 from 'three'\nimport * as F3 from './acabado/vista/firma.js'\nimport * as H3 from '../scripts/acabado/huellas.mjs'\nimport {terreno} from './acabado/piloto/terreno.js'\nimport {ritmo} from './acabado/piloto/obra.js'\nObject.assign(window,{T3,F3,H3,terreno,ritmo})\n"
// Dónde estaba cada cosa de un reparto al ponerlo en la escena: después las calles
// con ficha quitan las suyas y las fachadas nuevas, las de la casa. Y los triángulos de
// las piezas grandes, que en el móvil además se guardan y dejan de poder leerse.
 +"const poner=T3.Object3D.prototype.add;window.sitios=new WeakMap();window.matrices=new WeakMap();window.tablas=new WeakMap()\nT3.Object3D.prototype.add=function(...a){for(const g of a)g?.traverse?.(o=>{const q=o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&o.geometry.attributes.position;if(q?.array?.length&&q.itemSize===3&&!tablas.has(o.geometry))tablas.set(o.geometry,H3.tabla(q.array,o.geometry.index?.array));if(!o.isInstancedMesh||sitios.has(o))return;const m=o.instanceMatrix.array,l=[];for(let i=0;i<o.count;i++){const k=i*16;if(m[k]||m[k+1]||m[k+2])l.push(m[k+12],m[k+13],m[k+14])}if(l.length){sitios.set(o,l);matrices.set(o,m.slice(0,o.count*16))}});return poner.apply(this,a)}\n"
const preparar=p=>p.evaluate(()=>{
 const T=T3,{renderer,scene}=__ctx,gl=renderer.getContext(),L=512
 acabadoPiloto.recorte.poner(false);ensayo.view.antelar.poner(false);ensayo.s.time=708
 const rt=new T.WebGLRenderTarget(L,L,{samples:4}),cam=new T.PerspectiveCamera(90.5,1,.1,11500)
 // A menos de esto la ficha de la calle ya está puesta, y lo suyo, retirado.
 const RETIRA=230
 const caras=[[0,0,-1],[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]
 // Con su propio material, para que cuente lo que mueve o recorta su sombreado.
 const pon={colorWrite:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-40}
 const con=(m,f)=>{const a={};for(const k in pon){a[k]=m[k];m[k]=pon[k]}f();Object.assign(m,a)}
 // Los cuadros del juego no los mira nadie: solo se pinta lo que se pregunta.
 const pinta=renderer.render;let mirando=false
 // Si el lienzo no cambia, el navegador baja a 60 cuadros por segundo: se borra.
 renderer.render=function(...a){if(mirando)return pinta.apply(this,a);if(!this.getRenderTarget())this.clear()}
 // Las piezas fijas que hay, y la huella de lo que está a menos de `cerca` metros.
 // Muebles, árboles y demás repartos cuentan uno a uno por su sitio, estén en la
 // pieza que estén. Las fachadas nuevas no: van con cupo y no siempre están las mismas.
 window.__huella=(x,z,cerca)=>{
   const e=new T.Sphere(),v=new T.Vector3(),hay=[],l=new Set();let trozos=0,suma=0;scene.updateMatrixWorld()
   const apunta=(o,a,b,c)=>{v.set(a,b,c).applyMatrix4(o.matrixWorld);if(Math.hypot(v.x-x,v.z-z)<cerca)l.add(v.x.toFixed(1)+' '+v.z.toFixed(1))}
   scene.traverseVisible(o=>{
     // La gente y los coches también van en lotes, pero no llevan esta tabla.
     if(o.isBatchedMesh&&o._instanceInfo&&o.parent.name!=='Fachadas en volumen'){const m=o._matricesTexture.image.data;o._instanceInfo.forEach((q,i)=>{if(q.active)apunta(o,m[i*16+12],m[i*16+13],m[i*16+14])})}
     if(!F3.vale(o)||!o.layers.isEnabled(0))return
     const n=F3.firma(o);hay.push(n)
     if(o.isInstancedMesh){const m=sitios.get(o)??[];for(let i=0;i<m.length;i+=3)apunta(o,m[i],m[i+1],m[i+2]);return}
     // El cielo va con la cámara: tampoco es de ninguna casilla.
     const m=o.matrixWorld.elements,c=__ctx.camera.position;if(Math.hypot(m[12]-c.x,m[13]-c.y,m[14]-c.z)<1)return
     const grande=tablas.get(o.geometry)
     if(grande){const [n,s]=H3.cercanas(grande,o.matrixWorld.elements,x,z,cerca);trozos+=n;suma=suma+s|0;return}
     // El propio vehículo está en todas las casillas, y su altura baila al llegar.
     for(let a=o;a;a=a.parent)if(a.name&&a.name===ensayo.s.vehicle?.name)return
     // Lo que mide menos de un metro no tapa nada.
     e.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);if(e.radius>1&&Math.hypot(e.center.x-x,e.center.z-z)-e.radius<cerca)l.add(n)
   })
   l.add('trozos '+trozos+' '+suma)
   let h=0x811c9dc5;for(const n of [...l].sort())for(let i=0;i<=n.length;i++){h^=n.charCodeAt(i)|0;h=Math.imul(h,0x01000193)}
   return {hay,huella:(h>>>0).toString(36)}
 }
 // Una calle con ficha retira setos, farolas y vallas del juego al acercarse y no los
 // devuelve al irse. Quien llega por el otro lado aún los tiene: de lejos se pregunta
 // también por ellos. Van en una copia que no tapa nada, a nombre de su pieza.
 const retirados=(lista,x,z)=>{
   const copias=new Map()
   for(const o of lista){
     const antes=o.isInstancedMesh&&matrices.get(o);if(!antes)continue
     const a=o.instanceMatrix.array,v=new T.Vector3(),m=[]
     for(let k=0;k<antes.length;k+=16){
       if(a[k]||a[k+1]||a[k+2]||!(antes[k]||antes[k+1]||antes[k+2]))continue
       v.set(antes[k+12],antes[k+13],antes[k+14]).applyMatrix4(o.matrixWorld)
       if(Math.hypot(v.x-x,v.z-z)>RETIRA)m.push(k)
     }
     if(!m.length)continue
     const c=new T.InstancedMesh(o.geometry,o.material,m.length)
     m.forEach((k,i)=>c.instanceMatrix.array.set(antes.subarray(k,k+16),i*16))
     if(o.instanceColor){const n=o.instanceColor.itemSize;c.instanceColor=new T.InstancedBufferAttribute(new Float32Array(m.length*n),n);m.forEach((k,i)=>{for(let j=0;j<n;j++)c.instanceColor.array[i*n+j]=o.instanceColor.array[k/16*n+j]})}
     c.matrixAutoUpdate=false;c.matrix.copy(o.matrixWorld);c.computeBoundingSphere();c.visible=false
     copias.set(c,o);scene.add(c);c.updateMatrixWorld(true)
   }
   return copias
 }
 window.__mira=(puntos,LADO,lejos=0,solo=null)=>{
   const visto=new Set(),lista=new Set(),pedir=renderer.renderBufferDirect,{autoClear,shadowMap}=renderer,auto=shadowMap.autoUpdate,antes=renderer.getRenderTarget(),fr=new T.Frustum(),mm=new T.Matrix4()
   scene.updateMatrixWorld();scene.traverseVisible(o=>{if(F3.vale(o)&&o.layers.isEnabled(0))lista.add(o)})
   // Las luces de las casas llevan de día el material apagado: ahora no se pintan, y no se
   // puede decir que de noche no se vean. Lo apagado no se apunta (nocturnas.mjs).
   for(const o of lista)if([o.material].flat().every(m=>!m.visible))lista.delete(o)
   const e=new T.Sphere()
   if(lejos)for(const o of lista){F3.firma(o);e.copy(o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);if(Math.hypot(e.center.x-puntos[0][0],e.center.z-puntos[0][2])-e.radius<lejos)lista.delete(o)}
   if(solo)for(const o of lista)if(!solo.has(o))lista.delete(o)
   // Solo lo que se pregunta: si no, lo cercano saldría como presente y sin ver.
   const nombres=new Map([...lista].map(o=>[o,F3.firma(o)]))
   const copias=retirados(lista,puntos[0][0],puntos[0][2])
   shadowMap.autoUpdate=false;mirando=true
   // Lo que pasa por delante un momento no tapa nada.
   const paso=[];scene.traverse(o=>{if(/^(Coches|Gente|Lunas de coche)$/.test(o.name)&&o.visible){o.visible=false;paso.push(o)}})
   try{for(const [x,y,z] of puntos)for(const [a,b,c] of caras){
     cam.position.set(x,y,z);cam.up.set(0,b?0:1,b?1:0);cam.lookAt(x+a,y+b,z+c);cam.updateMatrixWorld()
     renderer.setRenderTarget(rt);renderer.autoClear=true;renderer.render(scene,cam)
     const Q=[];renderer.autoClear=false
     for(const c of copias.keys())c.visible=true
     renderer.renderBufferDirect=function(c,e,g,m,p,gr){
       const o=copias.get(p)??p
       if(!lista.has(o)||visto.has(o))return
       const q=gl.createQuery();gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE,q);con(m,()=>pedir.call(renderer,c,e,g,m,p,gr));gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE);Q.push([q,o])}
     const fondo=scene.background;renderer.render(scene,cam);renderer.renderBufferDirect=pedir;scene.background=fondo
     for(const c of copias.keys())c.visible=false
     gl.finish();window.__Q=(window.__Q||[]).concat([[Q,visto]])
   }}finally{mirando=false;renderer.renderBufferDirect=pedir;renderer.autoClear=autoClear;shadowMap.autoUpdate=auto;for(const o of paso)o.visible=true;for(const c of copias.keys()){scene.remove(c);c.dispose()}renderer.setRenderTarget(antes)}
   return {visto,nombres}
 }
})
// Una casilla: cuatro puntos y seis caras. Qué piezas hay y cuáles asoman.
const mirar=(p,q)=>p.evaluate(async({i,j,LADO,primera,lejos,locales,cerca,sonda})=>{
 const {s}=ensayo,{renderer}=__ctx,gl=renderer.getContext(),x=(i+.5)*LADO,z=(j+.5)*LADO,st=()=>{const q=__ctx.world.stream.stats();return q.queued+q.pending+q.waiting+(lejos?acabadoPiloto.obra:acabadoPiloto).pendientes}
 // Como al llegar de un viaje: lo que falta se monta deprisa, no a ratos.
 const cuadro=()=>{ritmo.prisa=20;return new Promise(requestAnimationFrame)}
 s.car[0]=x;s.car[1]=z;s.speed=0;s.time=708
 for(let k=0;k<(primera?240:6);k++)await cuadro()
 // Con el ordenador cargado cabe menos en cada cuadro: se espera a que acabe.
 for(let k=0;k<900&&st();k++)await cuadro()
 const medias=!!st()
 const h=cerca?__huella(x,z,cerca):{};if(sonda)return {medias,...h}
 const y=terreno.altura(x,z),d=LADO*.3
 const mira=async solo=>{
   window.__Q=[]
   const {visto,nombres}=__mira([[x-d,y+1.3,z-d],[x+d,y+1.6,z+d],[x+d,y+3.2,z-d],[x-d,y+5.2,z+d]],LADO,lejos,solo)
   // Una respuesta que aún no ha llegado se leería como «no se ve»: se esperan todas.
   const faltan=()=>__Q.some(([Q])=>Q.some(([q])=>!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))),t0=performance.now()
   do await new Promise(f=>{const m=new MessageChannel();m.port1.onmessage=f;m.port2.postMessage(0)});while(faltan()&&performance.now()-t0<2e4)
   if(faltan())throw Error('La tarjeta gráfica no contesta')
   for(const [Q] of __Q)for(const [q,o] of Q){if(gl.getQueryParameter(q,gl.QUERY_RESULT))visto.add(o);gl.deleteQuery(q)}
   return {hay:[...nombres.values()],ve:[...visto].map(o=>nombres.get(o)).filter(Boolean)}
 }
 const r=await mira()
 // Un local o una fachada nuevos borran lo antiguo, que va en una malla con más cosas. Si
 // no caben o aún no están, lo antiguo sigue: se mira también lo que se vería así. Una casa
 // a media distancia tiene la suya o no según por dónde se llegue; a menos de CEDE metros
 // la tiene siempre.
 if(locales){
   const L=acabadoPiloto.partes.locales,F=acabadoPiloto.casas,CEDE=25
   const solo=new Set([...L.locales,...F.casas.filter(c=>c.nivel>=0&&c.d>CEDE)].flatMap(l=>[...l.tapados.keys()]))
   L.activar(false);F.activar(false)
   for(let k=0;k<8;k++)await cuadro()
   if(solo.size)r.ve.push(...(await mira(solo)).ve)
   L.activar(true);F.activar(true)
   for(let k=0;k<8;k++)await cuadro()
 }
 return {medias,huella:h.huella,...r}
},q)
const nombres=new Map(),uno=n=>nombres.get(n)??(nombres.set(n,n),n)
// Recorre una calle y apunta, por casilla, qué piezas hay y cuáles asoman.
async function recorrer(p,ya,casillas,vueltas,locales=false){
 const datos=new Map(),veces=new Map(),huellas=new Map();let medias=0
 for(const sin of vueltas){let primera=true;for(const [i,j] of casillas){
   const k=i+','+j,clave=k+(sin?' sin':'')
   let r=ya.get(clave)?.r
   if(!r){
     if(primera)await p.evaluate(v=>acabadoPiloto.casas.activar(v),!sin)
     r=await mirar(p,{i,j,LADO,primera,lejos:sin?55:0,locales,cerca:sin?0:CERCA})
     primera=false;r.hay=r.hay.map(uno);r.ve=r.ve.map(uno);ya.set(clave,{r,quedan:usos.get(k)})
   }
   if(!--ya.get(clave).quedan)ya.delete(clave)
   const c=datos.get(k)??{hay:new Set(),ve:new Set()};datos.set(k,c)
   if(r.medias)medias++
   if(!sin)huellas.set(k,r.huella)
   for(const q of r.ve)c.ve.add(q)
   for(const q of new Set(r.hay))if(!c.hay.has(q)){c.hay.add(q);veces.set(q,(veces.get(q)||0)+1)}
 }}
 if(medias)console.log(`  ojo: ${medias} casillas miradas sin acabar de montar`)
 return {datos,veces,huellas}
}
// Pasa deprisa por la calle, sin preguntar qué se ve.
const sondas=new Map()
async function sondear(p,casillas,perfil){
 const huellas=new Map(),veces=new Map();let primera=true
 await p.evaluate(()=>acabadoPiloto.casas.activar(true))
 for(const [i,j] of casillas){
   const k=i+','+j,clave=k+perfil;let r=sondas.get(clave)
   if(!r){r=await mirar(p,{i,j,LADO,primera,lejos:0,cerca:CERCA,sonda:true});r.hay=[...new Set(r.hay)].map(uno);primera=false;sondas.set(clave,r)}
   huellas.set(k,r.huella);for(const n of r.hay)veces.set(n,(veces.get(n)??0)+1)
 }
 return {huellas,veces}
}
const rehechas=new Map(),iguales=new Set()
// Abre el juego una vez y pasa por todas. Si una falla, siguen las demás.
async function vuelta(movil,cada){
 const {p,avisos,cerrar}=await abrir({movil,libre:true,ancho:1200,alto:750,extra,mas:'&alivio=no'}),malas=[],ya=new Map()
 await preparar(p);console.log((movil?'móvil':'ordenador')+': juego listo · '+seg())
 for(const c of elegidas){const t=Date.now();try{console.log(`${movil?'móvil':'ordenador'} ${c.id}: ${await cada(p,ya,c)} · ${((Date.now()-t)/1000).toFixed(0)} s`)}catch(e){malas.push(c.id);console.log(c.id+' HA FALLADO: '+String(e.message).slice(0,300));if(p.isClosed()||/crashed|closed/i.test(e.message)){malas.push(...elegidas.slice(elegidas.indexOf(c)+1).map(c=>c.id));break}}}
 if(avisos().length)console.log(avisos().join('\n').slice(0,800))
 await cerrar().catch(()=>{});return malas
}
async function enOrdenador(p,ya,calle){
 const {id,vista}=calle,{casillas,apunta}=mapas.get(id)
 // De cada casilla que no cambia se conserva lo que ya tapaba.
 let toca=casillas,rehacer=null,vieja=null,sonda=null
 if(modo==='cambios'&&vista?.huellas){
   sonda=await sondear(p,casillas,'pc')
   const q=plan(parte(vista.huellas,0),sonda.huellas);rehacer=q.rehacer;rehechas.set(id,rehacer)
   if(!rehacer.size){iguales.add(id);return `igual que estaba · ${casillas.length} casillas repasadas`}
   toca=casillas.filter(k=>q.mirar.has(k.join()));vieja=vista.nombres.split(' ')
 }
 const {datos,veces,huellas}=await recorrer(p,ya,toca,[false,true])
 for(const [n,v] of sonda?.veces??[])veces.set(n,Math.max(v,veces.get(n)??0))
 // Una pieza se da por tapada si no asoma desde la casilla ni desde sus vecinas.
 // Lo que solo sale en una casilla es de paso, y no compensa apuntarlo.
 const tapa=new Map(),usadas=new Set()
 for(const [i,j] of casillas.filter(apunta)){
  const l=[]
  if(rehacer&&!rehacer.has(i+','+j)&&vista.casillas[i+','+j]){
    const b=lee(vista.casillas[i+','+j]);vieja.forEach((n,u)=>{if(b[u>>3]&1<<(u&7)){l.push(n);usadas.add(n)}})
    tapa.set(i+','+j,l);continue
  }
  for(const n of datos.get(i+','+j).hay){
    if(veces.get(n)<2)continue
    let ve=false
    for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(datos.get((i+a)+','+(j+b))?.ve.has(n))ve=true
    if(!ve){l.push(n);usadas.add(n)}
  }
  tapa.set(i+','+j,l)
 }
 // Juntas las que se tapan en los mismos sitios: así la lista se comprime mejor.
 const donde=new Map([...usadas].map(n=>[n,'']));for(const l of tapa.values()){const s=new Set(l);for(const n of usadas)donde.set(n,donde.get(n)+(s.has(n)?1:0))}
 const orden=new Map([...usadas].sort((a,b)=>donde.get(a)<donde.get(b)?-1:donde.get(a)>donde.get(b)?1:a<b?-1:1).map((n,i)=>[n,i])),bytes=Math.ceil(orden.size/8)
 const filas=[...tapa].map(([k,l])=>{const b=new Uint8Array(bytes);for(const n of l){const i=orden.get(n);b[i>>3]|=1<<(i&7)}return [k,escribe(b)]})
 const H=sonda?.huellas??huellas,moviles=vista?.huellas?parte(vista.huellas,1):new Map()
 guarda(id,{nombres:[...orden.keys()].join(' '),filas,huellas:Object.fromEntries([...H].map(([k,h])=>[k,h+'.'+(moviles.get(k)??'')]))})
 const media=[...tapa.values()].reduce((t,l)=>t+l.length,0)/tapa.size,hay=[...datos.values()].reduce((t,d)=>t+d.hay.size,0)/datos.size
 return `${rehacer?`${rehacer.size} de ${casillas.length} casillas rehechas · `:''}${orden.size} piezas en la lista · de media se tapan ${media.toFixed(0)} de ${hay.toFixed(0)} por casilla`
}
async function enMovil(p,ya,calle){
 const {id,vista}=calle,{casillas}=mapas.get(id);let toca=casillas,rehacer=null,sonda=null
 if(rehechas.has(id)){
   sonda=await sondear(p,casillas,'movil')
   const todas=new Set(sonda.huellas.keys());rehacer=new Set([...rehechas.get(id),...plan(parte(vista.huellas,1),sonda.huellas).rehacer])
   if(!rehacer.size)return 'igual que estaba'
   iguales.delete(id);const mirar=crece(rehacer,todas,1);toca=casillas.filter(k=>mirar.has(k.join()))
 }
 const {datos,huellas}=await recorrer(p,ya,toca,[false],true)
 const {nombres,casillas:C,huellas:H}=listas.get(id),orden=new Map(nombres.split(' ').map((n,i)=>[n,i])),fuera=new Set()
 let n=0
 const filas=Object.entries(C).map(([k,texto])=>{
   if(rehacer&&!rehacer.has(k))return [k,texto]
   const bits=lee(texto),[i,j]=k.split(',').map(Number)
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const q of datos.get((i+a)+','+(j+b))?.ve??[]){
     const u=orden.get(q)
     if(u!==undefined&&bits[u>>3]&1<<(u&7)){bits[u>>3]&=~(1<<(u&7));n++;fuera.add(q)}
   }
   return [k,escribe(bits)]
 })
 const M=sonda?.huellas??huellas
 guarda(id,{nombres,filas,huellas:H&&Object.fromEntries(Object.entries(H).map(([k,h])=>[k,h.split('.')[0]+'.'+M.get(k)]))})
 return `${fuera.size} piezas corregidas, ${(n/filas.length).toFixed(1)} de media por casilla`
}
const malas=new Set()
if(modo!=='movil')for(const id of await vuelta(false,enOrdenador))malas.add(id)
if(modo!=='pc'){
 for(const id of malas)elegidas.splice(elegidas.findIndex(c=>c.id===id),1)
 if(elegidas.length)for(const id of await vuelta(true,enMovil))malas.add(id)
}
// Una lista a medias escondería cosas en el teléfono: solo van a su sitio las enteras.
if(!process.env.BRISA_LISTAS)for(const c of elegidas)if(!malas.has(c.id)&&!iguales.has(c.id))copyFileSync(join(aparte,c.id+'.js'),sitio(c.id)+'/vista.js')
console.log(`${elegidas.filter(c=>!malas.has(c.id)).length} calles hechas en ${seg()}${malas.size?' · fallan '+[...malas].join(', '):''} · copia en ${aparte}`)
const sueltas=elegidas.filter(c=>!malas.has(c.id)&&!readFileSync(sitio(c.id)+'/calle.js','utf8').includes('./vista.js'))
if(sueltas.length)console.log('Su ficha aún no carga la lista (import vista from \'./vista.js\'): '+sueltas.map(c=>c.id).join(', '))
process.exit(malas.size?1:0)
