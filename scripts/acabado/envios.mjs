// Qué se manda a la gráfica en un cuadro, por nombre de pieza: envíos, miles de
// triángulos y cuántas de esas piezas no se ven, por quedar fuera de la imagen.
//   npm run build && node scripts/acabado/envios.mjs [pc|movil] [sitio,sitio]
import {abrir} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const movil=process.argv[2]!=='pc',cuales=(process.argv[3]||'borabora').split(',')
// De qué función sale cada pieza: se apunta al crearla.
const apunta=[[/three\.core\.js$/,t=>t.replace("this.isMesh = true;","this.isMesh = true; { const l=Error.stackTraceLimit; Error.stackTraceLimit=14; this.__de=new Error().stack; Error.stackTraceLimit=l }")]]
const {p,avisos,cerrar}=await abrir({movil,libre:true,legible:true,cambios:apunta,ancho:1440,alto:900,mas:process.env.BRISA_MAS||''})
for(const k of cuales){
 const r=await p.evaluate(async([x,z,a])=>{
   const {s,view}=ensayo,{renderer,scene}=__ctx
   for(let i=0;i<500;i++){s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null;await new Promise(requestAnimationFrame);const q=view.stream.stats();if(i>90&&!(q.queued+q.pending+q.waiting)&&!acabadoPiloto.pendientes)break}
   const cuna=o=>'  ← '+(o.__de||'').split('\n').slice(1).map(l=>l.match(/at (?:new )?([\w$.]+) \(/)?.[1]??'·').filter(n=>!/^(Mesh|InstancedMesh|BatchedMesh|MallaViva|_?SkinnedMesh)$/.test(n)).slice(0,4).join(' < ')
   const L=new Map(),mats=new Set(),progs=[],d=renderer.renderBufferDirect,V=scene.position.constructor
   let n=0
   renderer.renderBufferDirect=function(cam,de,g,m,o,gr){
     const antes=renderer.info.render.triangles,c0=renderer.info.render.calls;d.call(renderer,cam,de,g,m,o,gr)
     const t=renderer.info.render.triangles-antes,c=renderer.info.render.calls-c0;if(!c)return
     n++;mats.add(m);progs.push(renderer.properties.get(m).currentProgram?.id)
     let q=o,arriba='';while(q&&q!==scene){if(q.name){arriba=q.name.replace(/-?\d+,-?\d+/,'·');if(!/^$/.test(arriba))break}q=q.parent}
     const k=(o.name||arriba||'?')+(o.name&&o.parent&&o.parent!==scene&&o.parent.name?' ('+o.parent.name.replace(/-?\d+,-?\d+/,'·')+')':'')+' · '+(m.name||m.type.replace('Material',''))+(o.isInstancedMesh?' ×'+g.type:'')
     const e=L.get(k+cuna(o))||[0,0,0];e[0]+=c;e[1]+=t;e[2]+=o.isInstancedMesh?o.count:1;L.set(k+cuna(o),e)
   }
   renderer.info.autoReset=false;renderer.info.reset();view.draw(0,3*(s.riding()&&!s.foot),0,0);renderer.info.autoReset=true
   renderer.renderBufferDirect=d
   let todos=0,vis=0;(function b(o){todos++;if(!o.visible)return;vis++;for(const h of o.children)b(h)})(scene)
   return {n,mats:mats.size,cambios:progs.filter((p,i)=>i&&p!==progs[i-1]).length,progs:new Set(progs).size,todos,vis,hijos:scene.children.length,L:[...L].sort((a,b)=>b[1][1]-a[1][1]).map(([k,v])=>`${v[0]} envíos ${(v[1]/1000).toFixed(1)}k ×${v[2]} ${k}`)}
 },sitios[k])
 console.log(`== ${k}: ${r.n} envíos, ${r.mats} materiales, ${r.progs} sombreadores y ${r.cambios} cambios · piezas ${r.todos}, sin esconder ${r.vis}, sueltas en la escena ${r.hijos}`)
 console.log(r.L.slice(0,+process.argv[4]||45).join('\n'))
}
if(avisos().length)console.log(avisos().join('\n').slice(0,400))
await cerrar()
