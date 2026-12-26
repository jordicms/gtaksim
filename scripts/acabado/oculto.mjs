// Qué piezas fijas no se ven desde cada trozo de una calle. Coloca la cámara a
// lo largo de la calle, mira en todas direcciones y pregunta a la tarjeta gráfica
// si de cada pieza asoma algún punto. Escribe src/acabado/calles/<calle>/vista.js.
//   npm run build && node scripts/acabado/oculto.mjs sant-tomas   (de 1 a 6 min)
// Se recorre dos veces. Las fachadas nuevas de lejos van con cupo: al ponerse,
// borran la antigua dentro de su misma pieza, y si no caben la devuelven. Por eso
// la segunda vuelta va sin ellas y cuenta lo que asoma a más de 55 m.
// Hay que repetirlo al cambiar casas o piezas de la calle: lo cambiado se dibuja
// siempre, pero lo que antes tapaba una casa quitada seguiría sin verse.
// Con «movil» detrás corrige la lista que ya hay: en ese perfil las fachadas nuevas
// solo llegan a 70 m, y una pieza muy grande puede empezar cerca, quedar fuera de
// la segunda vuelta y asomar por detrás. Quita de la lista lo que ahí se ve.
// Para hacer varias a la vez, BRISA_LISTAS=<carpeta> las deja aparte: escribirlas
// en su sitio cambia el código y las que arrancan después piden compilar.
import {writeFileSync,existsSync} from 'node:fs'
import {abrir} from './navegador.mjs'
import {vias as tramosDe} from './vias.mjs'
import {firma} from '../../src/acabado/vista/firma.js'
import {escribe,lee} from '../../src/acabado/vista/lista.js'

const id=process.argv[2],movil=process.argv[3]==='movil',dir='src/acabado/calles/'+id+'/'
if(!id||!existsSync(dir+'calle.js'))throw Error('Di qué calle: una carpeta de src/acabado/calles/')
// Desde el índice: algunas fichas no se pueden cargar sueltas, se citan en círculo.
const calle=(await import('../../src/acabado/calles/indice.js')).calles.find(c=>c.id===id),{tramos:vias,dentro,entera}=tramosDe(calle)
// Se mira algo más allá de lo que se apunta, para que el borde también tenga vecinas.
const LADO=8,ANCHO=11,MARGEN=5,ALTO=5.5
const lejos=(x,z)=>Math.min(...vias.map(([a,b])=>{const L=(b[0]-a[0])**2+(b[1]-a[1])**2||1,t=Math.max(0,Math.min(1,((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/L));return Math.hypot(x-a[0]-t*(b[0]-a[0]),z-a[1]-t*(b[1]-a[1]))}))
const P=vias.flat(),casillas=[]
for(let i=Math.floor((Math.min(...P.map(p=>p[0]))-ANCHO-MARGEN)/LADO);i*LADO<Math.max(...P.map(p=>p[0]))+ANCHO+MARGEN;i++)for(let j=Math.floor((Math.min(...P.map(p=>p[1]))-ANCHO-MARGEN)/LADO);j*LADO<Math.max(...P.map(p=>p[1]))+ANCHO+MARGEN;j++)if(lejos((i+.5)*LADO,(j+.5)*LADO)<ANCHO+MARGEN&&(!entera||dentro((i+.5)*LADO,(j+.5)*LADO,LADO*1.5)))casillas.push([i,j])
casillas.sort((a,b)=>a[1]-b[1]||a[0]-b[0])
console.log(casillas.length+' casillas de '+LADO+' m')
const {p,avisos,cerrar}=await abrir({movil,libre:true,ancho:1200,alto:750,extra:"import * as T3 from 'three'\nimport * as F3 from './acabado/vista/firma.js'\nimport {terreno} from './acabado/piloto/terreno.js'\nObject.assign(window,{T3,F3,terreno})\n"})
await p.evaluate(()=>{
 const T=T3,{renderer,scene}=__ctx,gl=renderer.getContext(),L=512
 acabadoPiloto.recorte.poner(false);ensayo.view.antelar.poner(false);ensayo.s.time=708
 const rt=new T.WebGLRenderTarget(L,L,{samples:4}),cam=new T.PerspectiveCamera(90.5,1,.1,11500)
 const caras=[[0,0,-1],[0,0,1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]
 // Con su propio material, para que cuente lo que mueve o recorta su sombreado.
 const pon={colorWrite:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-40}
 const con=(m,f)=>{const a={};for(const k in pon){a[k]=m[k];m[k]=pon[k]}f();Object.assign(m,a)}
 window.__mira=(puntos,LADO,lejos=0)=>{
   const visto=new Set(),lista=new Set(),pedir=renderer.renderBufferDirect,{autoClear,shadowMap}=renderer,auto=shadowMap.autoUpdate,antes=renderer.getRenderTarget(),fr=new T.Frustum(),mm=new T.Matrix4()
   scene.traverseVisible(o=>{if(F3.vale(o)&&o.layers.isEnabled(0))lista.add(o)})
   const e=new T.Sphere()
   if(lejos)for(const o of lista){F3.firma(o);e.copy(o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);if(Math.hypot(e.center.x-puntos[0][0],e.center.z-puntos[0][2])-e.radius<lejos)lista.delete(o)}
   // Solo lo que se pregunta: si no, lo cercano saldría como presente y sin ver.
   const nombres=new Map([...lista].map(o=>[o,F3.firma(o)]))
   shadowMap.autoUpdate=false
   // Lo que pasa por delante un momento no tapa nada.
   const paso=[];scene.traverse(o=>{if(/^(Coches|Gente|Lunas de coche)$/.test(o.name)&&o.visible){o.visible=false;paso.push(o)}})
   try{for(const [x,y,z] of puntos)for(const [a,b,c] of caras){
     cam.position.set(x,y,z);cam.up.set(0,b?0:1,b?1:0);cam.lookAt(x+a,y+b,z+c);cam.updateMatrixWorld()
     renderer.setRenderTarget(rt);renderer.autoClear=true;renderer.render(scene,cam)
     const Q=[];renderer.autoClear=false
     renderer.renderBufferDirect=function(c,e,g,m,o,gr){
       if(!lista.has(o)||visto.has(o))return
       const q=gl.createQuery();gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE,q);con(m,()=>pedir.call(renderer,c,e,g,m,o,gr));gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE);Q.push([q,o])}
     const fondo=scene.background;renderer.render(scene,cam);renderer.renderBufferDirect=pedir;scene.background=fondo
     gl.finish();window.__Q=(window.__Q||[]).concat([[Q,visto]])
   }}finally{renderer.renderBufferDirect=pedir;renderer.autoClear=autoClear;shadowMap.autoUpdate=auto;for(const o of paso)o.visible=true;renderer.setRenderTarget(antes)}
   return {visto,nombres}
 }
})
const datos=new Map(),veces=new Map(),t0=Date.now()
for(const sin of movil?[false]:[false,true])for(const [n,[i,j]] of casillas.entries()){
 if(sin&&!n)await p.evaluate(()=>acabadoPiloto.casas.activar(false))
 const r=await p.evaluate(async({i,j,LADO,primera,lejos})=>{
   const {s}=ensayo,{renderer}=__ctx,gl=renderer.getContext(),cuadro=()=>new Promise(requestAnimationFrame),x=(i+.5)*LADO,z=(j+.5)*LADO,st=()=>{const q=__ctx.world.stream.stats();return q.queued+q.pending+q.waiting+(lejos?acabadoPiloto.obra:acabadoPiloto).pendientes}
   s.car[0]=x;s.car[1]=z;s.speed=0;s.time=708
   for(let k=0;k<(primera?240:6);k++)await cuadro()
   for(let k=0;k<160&&st();k++)await cuadro()
   const y=terreno.altura(x,z),d=LADO*.3
   window.__Q=[]
   const {visto,nombres}=__mira([[x-d,y+1.3,z-d],[x+d,y+1.6,z+d],[x+d,y+3.2,z-d],[x-d,y+5.2,z+d]],LADO,lejos)
   for(let k=0;k<200;k++){await cuadro();const Q=__Q.at(-1)[0];if(!Q.length||gl.getQueryParameter(Q.at(-1)[0],gl.QUERY_RESULT_AVAILABLE))break}
   for(const [Q] of __Q)for(const [q,o] of Q){if(gl.getQueryParameter(q,gl.QUERY_RESULT))visto.add(o);gl.deleteQuery(q)}
   return {hay:[...nombres.values()],ve:[...visto].map(o=>nombres.get(o)).filter(Boolean)}
 },{i,j,LADO,primera:!n,lejos:sin?55:0})
 const c=datos.get(i+','+j)??{hay:new Set(),ve:new Set()};datos.set(i+','+j,c)
 for(const q of r.ve)c.ve.add(q)
 for(const q of new Set(r.hay))if(!c.hay.has(q)){c.hay.add(q);veces.set(q,(veces.get(q)||0)+1)}
 if(n%20===0)console.log(`${sin?'sin fachadas ':''}${n} · ${r.hay.length} piezas, ${r.ve.length} a la vista · ${((Date.now()-t0)/1000).toFixed(0)} s`)
}
if(avisos().length)console.log(avisos().join('\n').slice(0,800))
await cerrar()
const guarda=v=>writeFileSync(process.env.BRISA_LISTAS?process.env.BRISA_LISTAS+'/'+id+'.js':dir+'vista.js',`// Lo escribe scripts/acabado/oculto.mjs. No se toca a mano.\nexport default {lado:${LADO},alto:${ALTO},nombres:'${v.nombres}',casillas:{\n${v.filas.join(',\n')}\n}}\n`)
if(movil){
 const {nombres,casillas:C}=calle.vista,orden=new Map(nombres.split(' ').map((n,i)=>[n,i])),fuera=new Set()
 let n=0
 const filas=Object.entries(C).map(([k,texto])=>{
   const bits=lee(texto),[i,j]=k.split(',').map(Number)
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const q of datos.get((i+a)+','+(j+b))?.ve??[]){
     const u=orden.get(q)
     if(u!==undefined&&bits[u>>3]&1<<(u&7)){bits[u>>3]&=~(1<<(u&7));n++;fuera.add(q)}
   }
   return ` '${k}':'${escribe(bits)}'`
 })
 guarda({nombres,filas})
 console.log(`${fuera.size} piezas corregidas, ${(n/filas.length).toFixed(1)} de media por casilla`)
 process.exit(0)
}
// Una pieza se da por tapada si no asoma desde la casilla ni desde sus vecinas.
// Lo que solo sale en una casilla es de paso, y no compensa apuntarlo.
const tapa=new Map(),usadas=new Set()
for(const [i,j] of casillas){
 if(lejos((i+.5)*LADO,(j+.5)*LADO)>=ANCHO||entera&&!dentro((i+.5)*LADO,(j+.5)*LADO,LADO/2))continue
 const l=[]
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
const filas=[...tapa].map(([k,l])=>{const b=new Uint8Array(bytes);for(const n of l){const i=orden.get(n);b[i>>3]|=1<<(i&7)}return ` '${k}':'${escribe(b)}'`})
guarda({nombres:[...orden.keys()].join(' '),filas})
const media=[...tapa.values()].reduce((t,l)=>t+l.length,0)/tapa.size,hay=[...datos.values()].reduce((t,d)=>t+d.hay.size,0)/datos.size
console.log(`${orden.size} piezas en la lista · de media se tapan ${media.toFixed(0)} de ${hay.toFixed(0)} por casilla`)
