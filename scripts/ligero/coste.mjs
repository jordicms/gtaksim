// Lo que cuesta el acabado ligero: el mismo juego con ?ligero=no y sin él, en dos
// páginas del mismo navegador. Una espera mientras la otra corre, en tandas cortas
// alternas, y se compara tanda con tanda: así la carga del ordenador no engaña.
//   node scripts/ligero/coste.mjs <movil|pc> [tandas] [sitios] [control]
// Con `control` las dos son iguales: dice cuánto se equivoca la propia medida.
// Necesita npm run build. ORDEN=2 abre primero la otra página.
import {copyFileSync,unlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {abrir} from '../acabado/navegador.mjs'
const [,,tipo='pc',tandas='16',cuales='',control]=process.argv,movil=tipo==='movil'
// Punto de la calle y hacia dónde se mira.
const SITIOS={fleming:[-80,3007,-140,2991,655],ribalta:[-53,2900,-76,3010,655],cajal:[-147,3002,-168,3098,655],pobla:[-100,3119,-165,3101,655],noche:[-80,3007,-140,2991,1290],...process.env.SITIOS&&JSON.parse(process.env.SITIOS)}
const inicio=()=>{try{localStorage.setItem('brisa-nitidez-1','sharp')}catch{}
 const real=requestAnimationFrame.bind(window);let cola=[];window.__para=false;window.__cpu=0
 const mide=f=>t=>{const a=performance.now();f(t);window.__cpu+=performance.now()-a}
 window.requestAnimationFrame=f=>window.__para?(cola.push(f),0):real(mide(f))
 window.__sigue=v=>{window.__para=!v;if(v){const c=cola;cola=[];for(const f of c)real(mide(f))}}}
const {p,ctx,cerrar}=await abrir({movil,libre:true,ancho:1440,alto:900,antes:p=>p.addInitScript(inicio)})
const original=(await p.evaluate(()=>location.pathname)),copia=join(process.env.BRISA_CAPTURAS||join(tmpdir(),'brisa-acabado'),'coste-'+process.pid+'.html')
copyFileSync(original,copia);await p.close()
const abre=async mas=>{
 const o=await ctx.newPage();await o.addInitScript(inicio);await o.goto('file://'+copia+'?acabado'+mas,{waitUntil:'commit'})
 await o.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:400000,polling:200})
 await o.addStyleTag({content:'#hud,#acabadoKey{visibility:hidden!important}'});await o.waitForTimeout(3500);await o.evaluate(()=>__sigue(false));return o
}
const sin=control?'':'&ligero=no'
let antes,ahora
if(process.env.ORDEN==='2'){ahora=await abre('');antes=await abre(sin)}else{antes=await abre(sin);ahora=await abre('')}
const corre=(q,v,cuadros,asienta)=>q.evaluate(async([[x,z,u,w,hora],f,asienta])=>{
 const {s,view}=ensayo,{renderer}=__ctx,cuadro=()=>new Promise(requestAnimationFrame)
 const pon=()=>{s.traffic.length=0;s.people.length=0;s.time=hora;s.car[0]=x;s.car[1]=z;s.angle=Math.atan2(u-x,z-w);s.speed=0}
 __sigue(true)
 if(asienta){let q=0;for(let i=0;i<4000&&q<60;i++){pon();await cuadro();const {pending,queued,waiting}=view.stream.stats();q=pending||queued||waiting||acabadoPiloto.pendientes?0:q+1}for(let i=0;i<200;i++){pon();await cuadro()}}
 for(let i=0;i<8;i++){pon();await cuadro()}
 const t=[];window.__cpu=0;let a=performance.now(),tri=0,lla=0
 for(let i=0;i<f;i++){pon();await cuadro();const b=performance.now();t.push(b-a);a=b;tri=Math.max(tri,renderer.info.render.triangles);lla=Math.max(lla,renderer.info.render.calls)}
 __sigue(false);t.sort((x,y)=>x-y)
 return {ms:t[Math.floor(f*.2)],cpu:window.__cpu/f,tri,lla,mb:acabadoPiloto.casas.bytes/1e6,casas:acabadoPiloto.casas.casas.filter(c=>c.nivel>=0).length}
},[v,cuadros,asienta])
const med=a=>[...a].sort((x,y)=>x-y)[a.length>>1],n=v=>(v>0?'+':'')+v.toFixed(2)
for(const [k,v] of Object.entries(SITIOS)){
 if(cuales&&!cuales.split(',').includes(k))continue
 await corre(antes,v,20,true);await corre(ahora,v,20,true)
 const A=[],B=[]
 for(let i=0;i<+tandas;i++){if(i%2){A.push(await corre(antes,v,40));B.push(await corre(ahora,v,40))}else{B.push(await corre(ahora,v,40));A.push(await corre(antes,v,40))}}
 const d=A.map((a,i)=>B[i].ms-a.ms).sort((x,y)=>x-y),c=A.map((a,i)=>B[i].cpu-a.cpu),a=A.at(-1),b=B.at(-1)
 console.log(`${tipo}${control?' control':''} ${k}: ${med(A.map(q=>q.ms)).toFixed(2)} > ${med(B.map(q=>q.ms)).toFixed(2)} ms, dif ${n(med(d))} [${n(d[d.length>>2])} ${n(d[d.length*3>>2])}] · cpu ${n(med(c))} · triángulos ${a.tri} > ${b.tri} · llamadas ${a.lla} > ${b.lla} · ${b.casas} casas, ${b.mb.toFixed(1)} MB`)
}
await cerrar();unlinkSync(copia)
