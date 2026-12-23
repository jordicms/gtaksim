// Cuánto se para el juego por preparar sombreadores al ir por primera vez a una
// calle, con y sin `antelar`. Arranca el juego dos veces: algo más de un minuto.
//   npm run build && node scripts/acabado/estrenos.mjs [pc|movil] [castello|ferrandis]
import {abrir} from './navegador.mjs'
const movil=process.argv[2]==='movil',cual=process.argv[3]||'ferrandis'
const viaje={castello:[-1010,760,0],ferrandis:[-196,1330,Math.PI-.05]}[cual]
// Three espera al sombreador la primera vez que lo usa: se apunta cuánto.
const apunta=t=>t.replace('function onFirstUse( self ) {','function onFirstUse( self ) { const t0=performance.now(); try{ return onFirstUse_( self ) }finally{ (window.__estrenos??=[]).push(performance.now()-t0) } }\n\tfunction onFirstUse_( self ) {')
for(const mas of ['&antelar=no','']){
 const {p,avisos,cerrar}=await abrir({movil,libre:true,mas,cambios:[[/three\.module\.js$/,apunta]]})
 const r=await p.evaluate(async([x,z,a])=>{
   const {s}=ensayo,L=[],en=async(d,v)=>{s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=a;s.speed=v;await new Promise(requestAnimationFrame)}
   for(const t=performance.now();performance.now()-t<4000;)await en(0,0)
   window.__estrenos=[]
   for(let d=0,u=performance.now(),t=u;t-u<11000;){await en(d,18);const n=performance.now();L.push(n-t);d+=Math.min(n-t,60)/1000*18;t=n}
   L.sort((a,b)=>b-a);const E=__estrenos.sort((a,b)=>b-a)
   return {estrenos:E.length,esperaTotal:Math.round(E.reduce((a,b)=>a+b,0)),peorEspera:Math.round(E[0]||0),cuadrosDeMasDe50:L.filter(v=>v>50).length,peorCuadro:Math.round(L[0])}
 },viaje)
 console.log(movil?'móvil':'pc',cual,mas?'sin':'con',JSON.stringify(r))
 if(avisos().length)console.log(avisos().join('\n').slice(0,300))
 await cerrar()
}
