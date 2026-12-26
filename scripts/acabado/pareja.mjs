// Dos versiones del juego en el mismo navegador, por turnos de casi un segundo: lo
// que cuesta cada cuadro en marcha por varios sitios. Así el ordenador cargado
// pesa igual en las dos. La otra versión es una carpeta con su Brisa.html hecho;
// con dos carpetas separadas por una coma, una con otra; sin carpeta, se compara el juego consigo mismo con otra dirección (BRISA_MAS).
//   npm run build && node scripts/acabado/pareja.mjs [pc|movil] <carpeta[,carpeta]|-> [sitio,sitio] [vueltas] [freno]
// «procesador» es lo que tarda el juego en cada cuadro. «cuadro», con la gráfica
// acabada, es el total sin esperar a la pantalla; se mide sin frenar.
import {unlink} from 'node:fs/promises'
import {chromium} from 'playwright-core'
import {pagina,exe} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const [,,tipo='movil',otra='-',cuales='todos',vueltas='4',freno]=process.argv,movil=tipo==='movil',FRENO=+(freno??(movil?4:1))
const lista=(cuales==='todos'?Object.keys(sitios):cuales.split(',')).filter(k=>sitios[k])
const dirs=otra==='-'?[process.cwd()]:otra.includes(',')?otra.split(','):[otra,process.cwd()],files=await Promise.all(dirs.map(pagina))
const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal','--disable-gpu-vsync','--disable-frame-rate-limit']})
const pags=[]
await Promise.all([process.env.BRISA_ANTES??'',process.env.BRISA_MAS??''].map(async(mas,i)=>{
 const ctx=await b.newContext(movil?{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true}:{viewport:{width:1440,height:900}}),p=await ctx.newPage()
 p.on('pageerror',e=>console.error('ERROR',i,e.message))
 // La que no mide se queda quieta: sus cuadros esperan.
 await p.addInitScript(()=>{
   try{localStorage.setItem('brisa-nitidez-1','original')}catch{}
   const raf=requestAnimationFrame.bind(window),cola=[];window.__pausa=false;window.__ms=0
   window.requestAnimationFrame=f=>{const g=t=>{const a=performance.now();f(t);window.__ms+=performance.now()-a};return __pausa?(cola.push(g),0):raf(g)}
   window.__sigue=()=>{__pausa=false;for(const f of cola.splice(0))raf(f)};window.__raf=raf
 })
 await p.goto('file://'+(files[i]??files[0])+'?alivio=no'+mas);await p.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:150000,polling:200})
 await p.addStyleTag({content:'#hud{visibility:hidden!important}'})
 pags[i]={p,cdp:await ctx.newCDPSession(p)}
}))
const turno=async i=>{for(const [j,{p}] of pags.entries())await p.evaluate(v=>v?__sigue():void(__pausa=true),i===j)}
const med=(l,q=.5)=>l.sort((a,b)=>a-b)[Math.floor(l.length*q)]
for(const k of lista){
 const D=[0,1].map(()=>({cpu:[],p95:[],todo:[],calls:[],tri:[]}))
 for(const [i,{p}] of pags.entries()){await turno(i);await p.evaluate(async([x,z,a])=>{
   const {s,view}=ensayo,cuad=()=>new Promise(__raf);s.free?.()
   window.__pon=(d,v)=>{s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;s.foot=null}
   for(let i=0;i<500;i++){__pon(i%60*.7,0);await cuad();const q=view.stream.stats();if(i>120&&!(q.queued+q.pending+q.waiting)&&!(window.acabadoPiloto?.pendientes))break}
 },sitios[k])}
 for(let v=0;v<+vueltas;v++)for(const i of v%2?[1,0]:[0,1]){
   await turno(i)
   for(const [que,rate] of [['cpu',FRENO],['todo',1]]){
     await pags[i].cdp.send('Emulation.setCPUThrottlingRate',{rate})
     const r=await pags[i].p.evaluate(async([vel,que])=>{
       const cuad=()=>new Promise(__raf),{view}=ensayo,gl=view.renderer.getContext(),px=new Uint8Array(4),t=[],ini=performance.now();let b=ini,n=0,tri=0,calls=0
       const info=view.renderer.info,u=info.update;info.update=(c,m,q)=>{tri+=c/3*q;calls++;return u(c,m,q)}
       while(performance.now()-ini<800){__pon(vel*(b-ini)/1000,vel);__ms=0;const a=performance.now();await cuad()
         // Leer un punto obliga a que la gráfica haya acabado.
         if(que==='todo')gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
         b=performance.now();if(n++>6)t.push(que==='todo'?b-a:__ms)}
       info.update=u;return {t,tri:tri/n,calls:calls/n}
     },[sitios[k][3],que])
     const o=r.t.sort((a,b)=>a-b);D[i][que].push(med(o));if(que==='cpu')D[i].p95.push(med(o,.95));D[i].calls.push(r.calls);D[i].tri.push(r.tri)
   }
 }
 const f=(q,n=2)=>D.map(d=>med([...d[q]]).toFixed(n)).join(' → '),dif=q=>{const v=D[0][q].map((x,j)=>D[1][q][j]-x);return (med(v)>=0?'+':'')+med(v).toFixed(2)}
 console.log(`${k.padEnd(10)}procesador ×${FRENO} ${f('cpu')} (${dif('cpu')}) · peor 5 % ${f('p95',1)} · cuadro ${f('todo')} (${dif('todo')}) ms · llamadas ${f('calls',0)} · mil triángulos ${D.map(d=>(med([...d.tri])/1000).toFixed(0)).join(' → ')}`)
}
await b.close();for(const f of files)await unlink(f).catch(()=>{})
