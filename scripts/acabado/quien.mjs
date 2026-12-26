// Quién dibuja en cada cuadro: órdenes por nombre de malla, en la vista y en las
// sombras. Sirve para encontrar lo que alguien añade suelto en vez de junto.
//   npm run build && node scripts/acabado/quien.mjs [pc|movil] [sitio,sitio] [carpeta] [sueltas]
// Con `sueltas` agrupa por forma y material las mallas sin nombre de la escena.
import {unlink} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {pagina,exe} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const [,,tipo='movil',cuales='tomas,castello,ferrandis',dir=process.cwd()]=process.argv,movil=tipo!=='pc',file=await pagina(dir,'quien')
const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal','--disable-gpu-vsync','--disable-frame-rate-limit']})
const p=await (await b.newContext(movil?{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true}:{viewport:{width:1440,height:900}})).newPage()
await p.goto('file://'+file+'?alivio=no');await p.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:150000,polling:200})
for(const k of cuales.split(',')){
 const r=await p.evaluate(async([x,z,a])=>{
   const {s,view}=ensayo,cuad=()=>new Promise(requestAnimationFrame),{renderer}=view,m=new Map(),N=30,t0=performance.now()
   const pon=()=>{s.time=708;s.car[0]=x;s.car[1]=z;s.angle=a;s.speed=0;s.foot=null};s.free?.()
   for(let i=0;i<4000;i++){pon();await cuad();const q=view.stream.stats();if(performance.now()-t0>4000&&!(q.queued+q.pending+q.waiting))break}
   const suyo=renderer.renderBufferDirect,info=renderer.info,u=info.update;let que='',total=0
   renderer.renderBufferDirect=function(c,e,g,mat,o,gr){const n=[o.name,o.parent?.name,o.parent?.parent?.name].filter(Boolean)[0]||'sin nombre: '+(mat.name||mat.type)+' de '+(o.parent?.type??'');que=(c.isOrthographicCamera?'sombra · ':'')+n.replace(/-?\d+(,-?\d+)?/g,'#');return suyo.call(this,c,e,g,mat,o,gr)}
   info.update=(...q)=>{m.set(que,(m.get(que)||0)+1);total++;return u(...q)}
   for(let i=0;i<N;i++){pon();await cuad()}
   renderer.renderBufferDirect=suyo;info.update=u
   return {total:total/N,l:[...m].map(([n,v])=>[n,v/N]).sort((a,b)=>b[1]-a[1]).slice(0,40)}
 },sitios[k])
 console.log(`${k} · ${r.total.toFixed(0)} dibujos: `+r.l.map(([n,v])=>n+' '+v.toFixed(1)).join(' · '))
}
if(process.argv.includes('sueltas'))console.log(await p.evaluate(()=>{
 const r={}
 for(const o of ensayo.view.scene.children)if(o.isMesh&&!o.name){
   const g=o.geometry,m=o.material,k=[m.type,g.type,g.attributes.position.count+' puntos','cara '+m.side,m.map?'con mapa':'',m.transparent?'transparente':'',o.isInstancedMesh?'repetida':'',o.visible?'':'oculta',o.frustumCulled?'':'siempre'].filter(Boolean).join(' ')
   ;(r[k]??=[0]);if(r[k][0]++<3)r[k].push(o.position.toArray().map(Math.round).join())
 }
 return Object.entries(r).sort((a,b)=>b[1][0]-a[1][0]).slice(0,16).map(([k,[n,...p]])=>n+' × '+k+' · en '+p.join(' / ')).join('\n')
}))
await b.close();await unlink(file).catch(()=>{})
