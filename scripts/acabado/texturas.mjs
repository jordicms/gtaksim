// Qué texturas se estrenan yendo por la ciudad y cuánto para cada una: pintarla
// y subirla. Junta las que caen en el mismo cuadro, que son las que se notan.
//   npm run build && node scripts/acabado/texturas.mjs [pc|movil] [tramo,tramo] [&parametros]
import {abrir} from './navegador.mjs'
const [,,tipo='movil',cuales='kinesis,casco',mas='']=process.argv
const tramos={kinesis:[-1018,900,0,14,16],ferrandis:[-196,1330,Math.PI-.05,18,14],casco:[-966,-100,.03,14,14],montornes:[-3120,3050,3.1,16,14],paseo:[-60,-1500,Math.PI-.1,18,14]}
const apunta=t=>t.replace('function uploadTexture( textureProperties, texture, slot ) {','function uploadTexture( textureProperties, texture, slot ) { const t0=performance.now(),n=textureProperties.__webglInit===undefined; try{ return uploadTexture_( textureProperties, texture, slot ) }finally{ (window.__suben??=[]).push([performance.now()-t0,texture.name||(texture.image?.width+"×"+texture.image?.height),window.__cuadro|0,window.__quien||"",n]) } }\n\tfunction uploadTexture_( textureProperties, texture, slot ) {')
const {p,ctx,avisos,cerrar}=await abrir({movil:tipo!=='pc',libre:true,mas:'&alivio=no'+mas,cambios:[[/three\.module\.js$/,apunta],[/src\/llamadas\.js$/,t=>t.replace('renderer.renderBufferDirect=function(camera,de,g,m,o,grupo){','renderer.renderBufferDirect=function(camera,de,g,m,o,grupo){window.__quien=(o.name||o.parent?.name||"?")+"/"+(m.name||m.type);')]]})
const cdp=await ctx.newCDPSession(p)
for(const k of cuales.split(',')){
 await p.evaluate(async([x,z,a])=>{const {s,view}=ensayo;for(let i=0;i<500;i++){s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null;await new Promise(requestAnimationFrame);const q=view.stream.stats();if(i>90&&!(q.queued+q.pending+q.waiting)&&!acabadoPiloto.pendientes)break}},tramos[k])
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
 const l=await p.evaluate(async([x,z,a,v,seg])=>{
   const {s}=ensayo,t0=performance.now();let d=0,t=t0;window.__suben=[];window.__cuadro=0
   while(t-t0<seg*1000){window.__cuadro++;s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;s.foot=null;await new Promise(requestAnimationFrame);const n=performance.now();d+=Math.min(n-t,60)/1000*v;t=n}
   return __suben
 },tramos[k])
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1})
 const por=new Map();for(const e of l){if(!por.has(e[2]))por.set(e[2],[]);por.get(e[2]).push(e)}
 console.log(`== ${k}: ${l.filter(e=>e[4]).length} texturas nuevas, ${l.reduce((t,e)=>t+e[0],0).toFixed(0)} ms en total`)
 for(const [c,q] of [...por].sort((a,b)=>b[1].reduce((t,e)=>t+e[0],0)-a[1].reduce((t,e)=>t+e[0],0)).slice(0,8))console.log(`  cuadro ${c}: ${q.reduce((t,e)=>t+e[0],0).toFixed(0)} ms · `+q.sort((a,b)=>b[0]-a[0]).slice(0,6).map(e=>`${e[1]} ${e[0].toFixed(0)} (${e[3]}${e[4]?', nueva':''})`).join(' · '))
}
console.log(avisos().join('\n').slice(0,300));await cerrar()
