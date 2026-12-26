// Cuántas órdenes recibe la gráfica en cada cuadro, por clase, en marcha. No
// depende de lo cargado que esté el ordenador, así que sirve para comparar dos
// versiones sin turnos. En Safari cada orden pasa a otro proceso: pesan más.
//   node scripts/acabado/ordenes.mjs [pc|movil] <carpeta|-> [sitio,sitio] [cuadros]
// La carpeta es otra versión con su Brisa.html hecho; «-» es esta.
import {chromium} from 'playwright-core'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {sitios} from './sitios.mjs'
import {pagina,exe} from './navegador.mjs'
import {unlink} from 'node:fs/promises'
const [,,tipo='movil',dir='-',cuales='tomas,ferrandis,borabora,coloma,montornes,refugi',cuadros='90']=process.argv,movil=tipo!=='pc'
const file=await pagina(dir==='-'?process.cwd():dir,'ordenes',process.argv.includes('detalle'))
const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal','--disable-gpu-vsync','--disable-frame-rate-limit']})
const ctx=await b.newContext(movil?{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true}:{viewport:{width:1440,height:900}}),p=await ctx.newPage()
p.on('pageerror',e=>console.error('ERROR',e.message))
await p.addInitScript(()=>{
 const G=WebGL2RenderingContext.prototype,C=window.__gl={},B=window.__bytes={n:0},Q=window.__que={},de=new WeakMap()
 // Con detalle: qué uniforme es, y quién sube cada textura y cada dato.
 const loc=G.getUniformLocation;G.getUniformLocation=function(p,n){const l=loc.call(this,p,n);if(l)de.set(l,n.replace(/\[\d+\]/g,'[]'));return l}
 const quien=()=>new Error().stack.split('\n').slice(4).map(l=>l.match(/at (?:[\w$]+\.)*([\w$]+)/)?.[1]).filter(n=>n&&!/^(WebGL|set|upload|render|on|update|project|bind|direct|conLo|Object|get|init|g$)/i.test(n)).slice(0,2).join('<')
 for(const n of Object.getOwnPropertyNames(G)){const d=Object.getOwnPropertyDescriptor(G,n);if(typeof d.value!=='function')continue
   const f=d.value,sube=n==='bufferSubData'||n==='bufferData';G[n]=function(...a){C[n]=(C[n]||0)+1;if(window.__fino){const k=/^uniform/.test(n)?n+' '+de.get(a[0]):/^(bufferSub|texSub)/.test(n)?n+' '+(n[0]==='t'?a[4]+'×'+a[5]:'')+' '+quien():'';if(k)Q[k]=(Q[k]||0)+1}if(sube){const x=a[2]??a[1];B.n+=a.length>4?a[4]*x.BYTES_PER_ELEMENT:x?.byteLength??0}return f.apply(this,a)}}
})
await p.goto('file://'+file+'?alivio=no'+(process.env.BRISA_MAS??''));await p.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:150000,polling:200})
const clase=n=>/^uniform/.test(n)?'uniformes':/^(draw|multiDraw)/.test(n)?'dibujos':/^bind(Buffer|Vertex)|vertexAttrib/.test(n)?'enlaces':/^(bindTexture|activeTexture)/.test(n)?'texturas':/^useProgram/.test(n)?'sombreadores':/^buffer/.test(n)?'subidas':'otras'
for(const k of cuales.split(',')){
 const r=await p.evaluate(async([[x,z,a,v],n,fino])=>{
   const {s,view}=ensayo,cuad=()=>new Promise(requestAnimationFrame);let d=0
   const pon=()=>{s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;s.foot=null}
   s.free?.()
   for(let i=0;i<500;i++){pon();await cuad();const q=view.stream.stats();if(i>90&&!(q.queued+q.pending+q.waiting)&&!(window.acabadoPiloto?.pendientes))break}
   for(const q in __gl)__gl[q]=0;window.__fino=fino;for(const q in __que)delete __que[q];__bytes.n=0
   const info=view.renderer.info,u=info.update;let tri=0;info.update=(c,m,q)=>{tri+=c/3*q;return u(c,m,q)}
   for(let i=0;i<n;i++){d+=v/60;pon();await cuad()}
   info.update=u;window.__fino=false;return {q:Object.fromEntries(Object.entries(__que).map(([q,w])=>[q,w/n])),c:Object.fromEntries(Object.entries(__gl).map(([q,w])=>[q,w/n])),tri:tri/n/1000,kb:__bytes.n/n/1024}
 },[sitios[k],+cuadros,process.argv.includes('detalle')])
 const g={};let t=0;for(const [n,v] of Object.entries(r.c)){g[clase(n)]=(g[clase(n)]||0)+v;t+=v}
 console.log(`${k.padEnd(10)}${t.toFixed(0)} órdenes · ${Object.entries(g).sort((a,b)=>b[1]-a[1]).map(([n,v])=>n+' '+v.toFixed(0)).join(' · ')} · ${r.tri.toFixed(0)} mil triángulos · sube ${r.kb.toFixed(0)} KB`)
 if(process.argv.includes('detalle'))console.log('   '+Object.entries(r.c).sort((a,b)=>b[1]-a[1]).slice(0,22).map(([n,v])=>n+' '+v.toFixed(1)).join(' · ')+'\n   '+Object.entries(r.q).sort((a,b)=>b[1]-a[1]).slice(0,46).map(([n,v])=>n+' '+v.toFixed(1)).join(' · '))
}
await b.close();await unlink(file).catch(()=>{})
