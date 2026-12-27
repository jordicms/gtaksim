// ¿Falta alguna casa al girar? Da vueltas y recorre la calle, y en cada cuadro busca
// fachadas apartadas por quedar a un lado que en realidad estén dentro de la pantalla.
//   npm run build && node scripts/acabado/girar.mjs [pc|movil] [sitio,sitio]
import {abrir} from './navegador.mjs'
import {sitios} from './sitios.mjs'
const [,,tipo='pc',cuales='helio']=process.argv,movil=tipo!=='pc'
const {p,avisos,cerrar}=await abrir({movil,ancho:1440,alto:900,mas:'&alivio=no'})
let mal=0
for(const k of cuales.split(','))for(const [nombre,cam,pie,vel,giro] of [['a pie',0,true,1.5,2.5],['al volante',0,false,14,1.6],['al volante, con la otra vista',1,false,14,1.2],['cambiando de vista cada segundo',2,false,7,1.2]]){
 const r=await p.evaluate(async([[x,z,a],cam,pie,vel,giro])=>{
   const {s,view}=ensayo,{camera}=__ctx,C=acabadoPiloto.casas,cuad=()=>new Promise(requestAnimationFrame);s.free?.();s.traffic.length=0
   const V=camera.position.constructor,w=new V(),pon=(t,q)=>{const d=20*Math.sin(t*vel/20);s.time=708;s.car[0]=x+Math.sin(a)*d;s.car[1]=z-Math.cos(a)*d;s.angle=s.parkAngle=q;s.speed=vel;s.foot=pie?[s.car[0]+1.6,s.car[1]]:null}
   for(let i=0,b=0;i<900&&b<60;i++){pon(0,a);await cuad();const q=view.stream.stats();b=q.queued+q.pending+q.waiting+acabadoPiloto.pendientes?0:b+1}
   // La tecla V pasa de la vista de fuera a la de dentro y vuelve.
   const tecla=()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyV',key:'v',bubbles:true}))
   if(cam===1){tecla();for(let i=0;i<30;i++){pon(0,a);await cuad()}}
   let sitio=null,cambios=0
   const t0=performance.now(),r={cuadros:0,apartadas:0,faltan:0,peor:0,rapido:0,salto:0,ojo:0};let antes=null
   while(performance.now()-t0<14000){
     const t=(performance.now()-t0)/1000;pon(t,a+giro*t*(Math.floor(t/5)%2?-1:1));if(cam===2&&t>cambios+1){cambios++;tecla()}
     await cuad();r.cuadros++
     if(sitio)r.salto=Math.max(r.salto,camera.position.distanceTo(sitio));sitio=camera.position.clone();r.ojo+=Math.hypot(sitio.x-s.car[0],sitio.z-s.car[1])
     const f=camera.getWorldDirection(new V());if(antes)r.rapido=Math.max(r.rapido,f.angleTo(antes));antes=f
     camera.updateMatrixWorld();let n=0
     for(const c of C.casas){
       if(c.nivel<0||c.oculta||!c.ids[c.nivel].length||!c.ids[c.nivel].every(([m,i])=>m.apartadas.has(i)))continue
       r.apartadas++
       // Se mira a trozos, con lo que asoma un balcón: ¿cae algún punto dentro de la imagen?
       let dentro=false;const L=c.largo/2
       for(let i=0;i<=8&&!dentro;i++)for(const h of [0,c.alto/2,c.alto])for(const q of [0,1.5]){w.copy(c.o).addScaledVector(c.u,-L+c.largo*i/8).addScaledVector(c.v,q);w.y+=h;w.applyMatrix4(camera.matrixWorldInverse);if(w.z>-.1)continue;w.applyMatrix4(camera.projectionMatrix);if(Math.abs(w.x)<1&&Math.abs(w.y)<1){dentro=true;break}}
       if(dentro)n++
     }
     r.faltan+=n;r.peor=Math.max(r.peor,n)
   }
   if(cam===1||cam===2&&cambios%2)tecla()
   r.salto=+r.salto.toFixed(1);r.ojo=+(r.ojo/r.cuadros).toFixed(1);r.apartadas=Math.round(r.apartadas/r.cuadros);r.rapido=+(r.rapido*57.3).toFixed(1);return r
 },[sitios[k],cam,pie,vel,giro])
 mal+=r.faltan;console.log(`${r.faltan?'✖':'✔'} ${k} ${tipo} ${nombre}: ${r.cuadros} cuadros, ${r.apartadas} apartadas de media, faltan ${r.faltan} (peor cuadro ${r.peor}) · giro más rápido entre dos cuadros, ${r.rapido} grados · mayor salto de la cámara, ${r.salto} m; a ${r.ojo} m del coche de media`)
}
if(avisos().length)console.log('AVISOS',avisos().join('\n').slice(0,600))
await cerrar();process.exitCode=mal?1:0
