// Qué enseña el retrovisor. Desde dentro del coche, dibuja la imagen del espejo en
// grande y la compara con la misma poniendo todo lo que se había dejado de dibujar
// por quedar detrás de la cámara. Dice también cuántas fachadas nuevas entran.
//   npm run build && node scripts/ligero/espejo.mjs <carpeta> [movil|pc]
import {mkdirSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {abrir} from '../acabado/navegador.mjs'
const [,,carpeta,tipo='movil']=process.argv,movil=tipo!=='pc'
mkdirSync(carpeta,{recursive:true})
// Sitio, y rumbo del coche: el espejo mira al contrario. Ferrandis sur y Heliòpolis.
const sitios={z3530:[549,3530,2.58],z3820:[697.6,3820,2.58],torres:[782,3992,2.58],vuelta:[782,3992,-.56],norte:[886,4185,3.1],trinimar:[9,2700,2.65]}
const {p,avisos,cerrar}=await abrir({movil,ancho:1376,alto:774})
for(const [id,[x,z,a]] of Object.entries(sitios)){
 const r=await p.evaluate(async([x,z,a,movil])=>{
   const {s,view}=ensayo,P=acabadoPiloto,{renderer,scene}=__ctx,lona=renderer.domElement
   window.__vista=null
   const fija=()=>{s.time=655;s.car[0]=x;s.car[1]=z;s.angle=s.parkAngle=a;s.speed=0;s.foot=null;s.traffic.length=0},pinta=n=>{for(let i=0;i<n;i++){fija();view.draw(0,3,0,0)}}
   for(let i=0,bien=0;i<900&&bien<12;i++){const q=__ctx.world.stream.stats();bien=P.pendientes+q.queued+q.pending+q.waiting?0:bien+1;fija();await new Promise(requestAnimationFrame)}
   pinta(8)
   // El mismo ojo que mirrors.js: atrás del coche, algo hacia abajo.
   const cam=__ctx.camera,ojo=new cam.constructor(33,lona.width/lona.height*1,.25,138),dx=-Math.sin(a),dz=Math.cos(a),y=cam.position.y
   ojo.position.set(x+dx*2.5,y+.15,z+dz*2.5);ojo.lookAt(x+dx*17.5,y-1.45,z+dz*17.5);ojo.updateMatrixWorld()
   if(movil)ojo.layers.set(0);else{ojo.layers.set(1);ojo.layers.enable(2)}
   let dib;const foto=()=>{const auto=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(null);renderer.render(scene,ojo);dib=renderer.info.render.calls+' dibujos, '+Math.round(renderer.info.render.triangles/1000)+' mil triángulos';renderer.shadowMap.autoUpdate=auto;return lona.toDataURL('image/jpeg',.88)}
   const A=foto(),conHojas=dib,C=P.casas,ocultas=C.casas.filter(c=>c.oculta),v=ojo.position.clone()
   const hojas=Object.values(C.lotes).flatMap(l=>l.hojas),enCapa=hojas.filter(m=>m.layers.test(ojo.layers)).length
   // Las que tiene de cara el espejo y se quedaron con la antigua por ir de espaldas.
   const mal=C.casas.filter(c=>c.espalda&&v.clone().sub(c.o).dot(c.v)>0).length
   for(const c of ocultas)for(const [m,i] of c.ids[c.nivel]??[]){m.setVisibleAt(i,true);m.visible=true}
   const B=foto()
   // Lo que costaba el espejo sin las fachadas nuevas.
   for(const m of hojas)m.layers.disable(movil?0:2);foto();const sinHojas=dib;for(const m of hojas)m.layers.enable(movil?0:2)
   for(const c of ocultas)for(const [m,i] of c.ids[c.nivel]??[])m.setVisibleAt(i,false)
   // Y como se vería con todas las capas.
   ojo.layers.enable(0);for(const c of ocultas)for(const [m,i] of c.ids[c.nivel]??[])m.setVisibleAt(i,true)
   const D=foto();for(const c of ocultas)for(const [m,i] of c.ids[c.nivel]??[])m.setVisibleAt(i,false)
   return {A,B,D,datos:{ocultas:ocultas.length,espaldas:C.casas.filter(c=>c.espalda).length,malDeEspaldas:mal,hojas:hojas.length,enCapa,conHojas,sinHojas}}
 },[x,z,a,movil])
 for(const k of 'ABD')writeFileSync(join(carpeta,`${id}-${tipo}-${k}.jpg`),Buffer.from(r[k].split(',')[1],'base64'))
 console.log(id,tipo,JSON.stringify(r.datos))
}
if(avisos().length)console.log('AVISOS',avisos().join('\n').slice(0,600))
await cerrar()
