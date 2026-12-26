// Cuántas hojas de fachada se dibujan al recorrer unas calles y lo llenas que van.
// No depende de lo cargado que esté el ordenador.
//   npm run build && node scripts/acabado/hojas.mjs [movil|pc] [metros] [mas,mas]
// `mas` son opciones de la dirección para comparar: "" es el juego tal cual.
import {readFileSync} from 'node:fs'
import {abrir} from './navegador.mjs'
const [,,tipo='movil',metros='700',opciones=',&junta=no']=process.argv,roads=JSON.parse(readFileSync('data/benicassim.json')).roads
// Apòstol Santiago, Palmeral, Mas dels Andreus y el sur de Ferrandis.
const vias=[24037703,37523637,24038526,55378185].map(id=>roads.find(r=>r.id===id).p)
for(const mas of opciones.split(',')){
 const {p,avisos,cerrar}=await abrir({movil:tipo==='movil',libre:true,mas:mas+'&alivio=no'}),todo=[]
 for(const via of vias){
   todo.push(await p.evaluate(async([via,metros])=>{
     const {s,view}=ensayo,P=acabadoPiloto,cuadro=()=>new Promise(requestAnimationFrame),L=P.casas.lotes,V=8/60
     const pone=d=>{let i=1;for(;i<via.length-1;i++){const l=Math.hypot(via[i][0]-via[i-1][0],via[i][1]-via[i-1][1]);if(d<l)break;d-=l}
       const [a,b]=[via[i-1],via[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.min(1,d/l);s.car[0]=a[0]+(b[0]-a[0])*t;s.car[1]=a[1]+(b[1]-a[1])*t;s.angle=Math.atan2(b[0]-a[0],a[1]-b[1]);s.speed=8;s.time=708;s.foot=null;s.traffic.length=0}
     s.free?.()
     for(let i=0;i<900;i++){pone(0);await cuadro();const e=view.stream.stats();if(i>120&&!(e.queued+e.pending+e.waiting+P.pendientes))break}
     const suma={},r={cuadros:0,dibujos:0,sombras:0,vacias:0,MB:0,peor:0,llamadas:0,abre:0,juntas:0,tarda:0,rehace:0,cambia:0};let vistas=new Set()
     for(const n in L)for(const m of L[n].hojas)vistas.add(m)
     const G=WebGL2RenderingContext.prototype;let gl=0;const suyas={}
     for(const n of Object.getOwnPropertyNames(G).filter(n=>/^(draw(Arrays|Elements|Range)|multiDraw)/.test(n))){suyas[n]=G[n];G[n]=function(...a){gl++;return suyas[n].apply(this,a)}}
     const x=__ctx.renderer.getContext().getExtension('WEBGL_multi_draw'),X=x&&Object.getPrototypeOf(x),otras={}
     if(X)for(const n of Object.getOwnPropertyNames(X).filter(n=>/^multiDraw/.test(n))){otras[n]=X[n];X[n]=function(...a){gl++;return otras[n].apply(this,a)}}
     const cuenta=m=>{if(m.__c)return;m.__c=1;const a=m.onBeforeRender,b=m.onBeforeShadow;m.onBeforeRender=function(...q){r.dibujos++;return a.apply(this,q)};m.onBeforeShadow=function(...q){r.sombras++;return b.apply(this,q)}}
     vistas.forEach(cuenta);r.dibujos=r.sombras=0
     // Juntar dos hojas y esconder una se pagan en un cuadro: cuántas veces y cuánto.
     for(const n in L)if(L[n].juntar&&!L[n].__j){L[n].__j=1;const f=L[n].juntar;L[n].juntar=function(){const t=performance.now(),q=f.call(this);window.__junta?.(q,performance.now()-t);return q}}
     window.__junta=(q,t)=>{if(q)r.juntas++;r.tarda=Math.max(r.tarda,t)}
     const sombra=()=>P.recorte.estado.hechas??0,era=new Map(),s0=sombra()
     for(let d=0;d<metros;d+=V){
       pone(d);gl=0;await cuadro();r.cuadros++;r.llamadas+=gl;r.MB+=P.casas.bytes;r.peor=Math.max(r.peor,P.casas.bytes)
       for(const n in L){const q=suma[n]??=[0,0,0];q[0]+=L[n].hojas.length
         for(const m of L[n].hojas){if(!vistas.has(m)){vistas.add(m);r.abre++}cuenta(m);if(era.has(m)&&era.get(m)!==m.visible)r.cambia++;era.set(m,m.visible);q[1]+=m.sitioV.ocupado/L[n].vertices;let v=0;for(const id of m.fichas.keys())if(m.getVisibleAt(id)){v=1;break}if(!v){q[2]++;if(m.visible)r.vacias++}}}
     }
     Object.assign(G,suyas);if(X)Object.assign(X,otras)
     r.rehace=sombra()-s0
     const n=r.cuadros;for(const k of ['dibujos','sombras','vacias','MB','llamadas'])r[k]/=n
     r.materiales=Object.fromEntries(Object.entries(suma).map(([k,q])=>[k,q.map(v=>+(v/n).toFixed(1)).join(' / ')]));return r
   },[via,+metros]))
 }
 const m=k=>todo.map(r=>r[k].toFixed(1)).join(' · ')
 console.log(`${tipo} ${mas||'tal cual'}\n  dibujos de fachada ${m('dibujos')}\n  en la sombra       ${m('sombras')}\n  de ellos sin nada  ${m('vacias')}\n  todos los dibujos  ${m('llamadas')}\n  MB de media ${todo.map(r=>(r.MB/1e6).toFixed(2)).join(' · ')} · peor ${todo.map(r=>(r.peor/1e6).toFixed(2)).join(' · ')} · hojas abiertas ${todo.map(r=>r.abre).join(' · ')}\n  juntadas ${todo.map(r=>r.juntas).join(' · ')} (la peor, ${Math.max(...todo.map(r=>r.tarda)).toFixed(1)} ms) · aparecen o se esconden ${todo.map(r=>r.cambia).join(' · ')} · sombra fija rehecha ${todo.map(r=>r.rehace).join(' · ')}`)
 for(const k in todo[0].materiales)console.log('   ',k.padEnd(9),'hojas / llenas / sin nada a la vista:',todo.map(r=>r.materiales[k]).join('   '))
 if(avisos().length)console.log('AVISOS',avisos().join('\n').slice(0,600))
 await cerrar()
}
