// Muestra mínima de la entrada para otros juegos (src/ciudad.js): se anda con WASD por
// la ciudad, vista desde arriba o con `?modo=niebla`. No forma parte de Brisa.
import {CapsuleGeometry,ConeGeometry,Mesh,MeshStandardMaterial} from 'three'
import {abreCiudad} from '../src/ciudad.js'

const niebla=new URLSearchParams(location.search).get('modo')==='niebla',aviso=document.getElementById('aviso')
const lienzo=document.getElementById('vista')
const ciudad=await abreCiudad({
 lienzo,alAvanzar:t=>{aviso.textContent=t+'…'},
 ...niebla?{hora:19.75,alcance:80,niebla:{densidad:.032,color:'#b9c2c4'}}:{hora:11.5,alcance:110,niebla:{densidad:.0015}}
}).catch(e=>{aviso.textContent=e.message;throw e})
document.getElementById('creditos').textContent=ciudad.creditos[0]

// Un personaje: solo hace falta que tenga x, z y radio. La ciudad le pone la altura.
const [x,z]=ciudad.hueco(-977.53,-169.89),yo={x,z,radio:.35},mira={a:0}
yo.y=ciudad.suelo(yo)
const figura=ciudad.pon(new Mesh(new CapsuleGeometry(.32,1.05,6,14),new MeshStandardMaterial({color:'#e2573b'})))
// Un objeto propio con choque.
const [u,v]=ciudad.hueco(x+2.5,z-9,1),cono=ciudad.pon(new Mesh(new ConeGeometry(.9,2.4,24),new MeshStandardMaterial({color:'#ffcf33'})),{choca:{x:u,z:v,radio:.8}})
cono.position.set(u,ciudad.suelo(u,v)+1.2,v)
figura.castShadow=cono.castShadow=true

function camara(){
 const c=ciudad.camara
 if(niebla){
   const s=Math.sin(mira.a),k=Math.cos(mira.a)
   c.fov=60;c.near=.12
   c.position.set(yo.x-s*5,yo.y+2.6,yo.z+k*5);c.lookAt(yo.x+s*6,yo.y+1.5,yo.z-k*6)
 }else{
   c.fov=38;c.near=1
   c.position.set(yo.x,yo.y+62,yo.z+38);c.lookAt(yo.x,yo.y,yo.z)
 }
 c.updateProjectionMatrix()
}
const teclas=new Set()
addEventListener('keydown',e=>teclas.add(e.code));addEventListener('keyup',e=>teclas.delete(e.code));addEventListener('blur',()=>teclas.clear())
addEventListener('resize',()=>ciudad.mide())
let antes=performance.now()
function cuadro(ahora){
 const dt=Math.max(0,Math.min(.05,(ahora-antes)/1000));antes=ahora
 const si=k=>+teclas.has('Key'+k),lado=si('D')-si('A'),frente=si('W')-si('S'),paso=4*dt
 if(niebla){
   mira.a+=lado*1.8*dt
   if(frente)ciudad.mueve(yo,Math.sin(mira.a)*frente*paso,-Math.cos(mira.a)*frente*paso)
 }else if(lado||frente){
   const l=Math.hypot(lado,frente);ciudad.mueve(yo,lado/l*paso,-frente/l*paso)
 }
 coloca();ciudad.pinta(dt)
 requestAnimationFrame(cuadro)
}
const coloca=()=>{figura.position.set(yo.x,yo.y+.85,yo.z);ciudad.centro(yo.x,yo.z);camara()}
// Lo que se ve se monta antes de quitar la portada.
aviso.textContent='Acabando…';coloca();await ciudad.llega();aviso.remove()
requestAnimationFrame(t=>{antes=t;cuadro(t)})
// Para la prueba (scripts/entrada.mjs) y para mirar desde la consola.
window.muestra={ciudad,yo,figura,cono}
