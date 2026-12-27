// ¿Llega la fachada nueva antes de verse? En el móvil no se levantan las que dan la
// espalda. Aquí la cámara rodea las torres de Ferrandis, 758/4016, a pie, en bici y
// en coche, y en cada cuadro se cuentan las fachadas de cara, dentro de la pantalla
// y a menos de lo que alcanza el móvil, que aún enseñan la antigua.
//   npm run build && node scripts/acabado/espalda.mjs [vueltas a cada velocidad]
// Cada vuelta se hace con el cambio y con ?espalda=no. Se dan metros² de fachada en
// pantalla por cuadro: lo que cuenta es la diferencia.
import {abrir} from './navegador.mjs'
const vueltas=+process.argv[2]||1,ritmos=[['a pie',1.6,60],['bici',7,140],['coche',25,400]]
for(const mas of ['','&espalda=no']){
 const {p,avisos,cerrar}=await abrir({movil:true,mas})
 for(const [nombre,v,metros] of ritmos)for(let k=0;k<vueltas;k++){
   const r=await p.evaluate(async([v,metros])=>{
     const {s,view}=ensayo,P=acabadoPiloto,cuadro=()=>new Promise(requestAnimationFrame),R=52,X=770,Z=4010,h=8
     const pone=a=>{const x=X+Math.cos(a)*R,z=Z+Math.sin(a)*R;s.car[0]=x;s.car[1]=z;s.speed=0;s.traffic.length=0;s.time=655;window.__vista=[x,h,z,X,h+4,Z,655,70]}
     pone(0);await new Promise(f=>setTimeout(f,1500))
     for(let t=0,q=0;t<120&&q<4;t++){await new Promise(f=>setTimeout(f,250));const e=view.stream.stats();q=e.queued+e.pending+e.waiting+P.pendientes?0:q+1}
     const C=P.casas,estado=new Map(),cambios=new Map();let a=0,t=performance.now(),n=0,tarde=0,cuadros=0,peor=0,bytes=0,dt=0
     const casa=new Set(),cam=__ctx.camera,V=cam.position.constructor,q=new V(),w=new V()
     while(a*R<metros){
       await cuadro();const u=performance.now(),d=Math.min(.1,(u-t)/1e3);dt=Math.max(dt,u-t);t=u;a+=v*d/R;pone(a);n++;bytes=Math.max(bytes,C.bytes)
       let m=0
       for(const c of C.casas){
         w.copy(cam.position).sub(c.o);const f=w.dot(c.v);if(Math.hypot(w.x,w.z)>90)continue
         const on=c.nivel>=0,era=estado.get(c);if(era!==undefined&&era!==on)cambios.set(c,(cambios.get(c)||0)+1);estado.set(c,on)
         // De canto no se distingue: desde 6 grados.
         if(on||f<=0||c.d>58||!c.tapados.size||f/w.length()<.1)continue
         q.copy(c.o);q.y+=c.alto/2;q.project(cam);if(Math.abs(q.x)>1||q.z>1)continue
         m+=c.largo*c.alto*f/w.length();casa.add(c)
       }
       if(m){cuadros++;tarde+=m}peor=Math.max(peor,m)
     }
     return {cuadros:n,conTarde:cuadros,media:+(tarde/n).toFixed(1),peor:Math.round(peor),casas:casa.size,parpadeo:Math.max(0,...cambios.values()),cambios:[...cambios.values()].reduce((x,y)=>x+y,0),MB:+(bytes/1e6).toFixed(2),cuadroPeor:Math.round(dt)}
   },[v,metros])
   console.log((mas?'todas  ':'cambio ')+nombre.padEnd(6),JSON.stringify(r))
 }
 if(avisos().length)console.log(avisos().join('\n').slice(0,500));await cerrar()
}
