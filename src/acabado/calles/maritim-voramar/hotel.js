import * as T from 'three'
import {Cuerpo} from '../esglesia/materia.js'
import {levantar} from '../esglesia/montar.js'
import {offset} from '../../../ratlla.js'
import {formaDe} from '../../forma.js'
import {nordSites} from '../../../nord.js'
import {edificio} from './hotel/edificio.js'
import {porche} from './hotel/porche.js'

// El hotel Voramar con su porche. El modelo antiguo (src/voramar.js) y las piezas
// de src/nordView.js que lo rodean se esconden mientras está puesto el acabado.
const base=nordSites.voramar,[X,Z,A]=base,C=Math.cos(A),S=Math.sin(A)
export const alMundo=(x,z)=>offset(base,x,z).slice(0,2)
const dentro=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C]
export const marcoHotel={x0:-24,x1:24,z0:-1746,z1:-1688}
// Los mismos números que src/voramarSteps.js, sin tocar sus obstáculos.
function escaleras(height,y0){
 const deck=1.347,front=19.382,run=3.568,n=8
 return {deck,front,edge:front-run,stairs:[{x:-15.091,w:1.955},{x:-10.142,w:2.782}].map(s=>{const b=height(...alMundo(s.x,front))+.033-y0;return {...s,rise:j=>b+(deck-b)*j/n}})}
}
function* obra({map,small}){
 const {height}=map.street||map.inland,y0=height(X,Z),e=new Cuerpo(),p=new Cuerpo(),verde=[]
 yield* edificio(e,verde,!small)
 yield* porche(p,verde,!small,escaleras(height,y0))
 for(const o of [e,p])o.colocar(X,y0,Z,A)
 yield
 return {cuerpos:[[e,'Hotel Voramar · edificio'],[p,'Hotel Voramar · porche']],
   verde:verde.map(({en:[x,y,z],...m})=>{const [a,b]=alMundo(x,z);return {...m,x:a,y:y0+y,z:b,giro:A}})}
}
const forma=/Box|Cylinder|Icosa|Cone|Seto|Matojo/
const quita=(o,x,y,z)=>{const [u,v]=dentro(x,z);return u>-17.3&&u<(y>6?-3:v>11&&v<13?-4.9:-5.5)&&v>-25&&v<19.3&&y>.45&&forma.test(formaDe(o).type+o.geometry.name)}
// Los rótulos planos de antes. Se apagan por capas: su visibilidad la lleva el juego.
const viejo=({position:p})=>{const [u,v]=dentro(p.x,p.z);return u>-13&&u<6&&v>-26&&v<16&&p.y>1.5}
// Los dos pinos grandes que cubren el aparcamiento en la ortofoto: sitio en el
// marco del hotel, alto, ancho y giro. Los troncos caen dentro del jardín, donde
// el juego ya tenía obstáculo.
const PINOS=[[-13.9,3.3,11.8,12.2,.4],[-14.5,11.1,10.2,10.4,2.5]]
function pinos(scene,height){
 const formas={};scene.traverse(o=>{if(o.isInstancedMesh&&/^Pino(\.Copa)?$/.test(o.geometry.name))formas[o.geometry.name]??=o})
 const m=new T.Object3D()
 return Object.values(formas).map(o=>{
   const q=new T.InstancedMesh(o.geometry,o.material,PINOS.length)
   PINOS.forEach(([x,z,alto,ancho,giro],i)=>{const [a,b]=alMundo(x,z);m.position.set(a,height(a,b),b);m.scale.set(ancho,alto,ancho);m.rotation.y=giro;m.updateMatrix();q.setMatrixAt(i,m.matrix);q.setColorAt(i,new T.Color('#fff'))})
   q.name='Hotel Voramar · '+o.geometry.name;q.castShadow=o.castShadow;q.receiveShadow=o.receiveShadow;q.customDepthMaterial=o.customDepthMaterial;q.computeBoundingSphere();scene.add(q)
   return q
 })
}
const monta=levantar({obra,nombres:['Hotel Voramar'],marco:marcoHotel,quita})
export function* montar(ctx){
 const h=yield* monta(ctx),rotulos=ctx.scene.children.filter(o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material.isMeshBasicMaterial&&viejo(o))
 const arboles=pinos(ctx.scene,(ctx.map.street||ctx.map.inland).height)
 return {
   activar(si){h.activar(si);for(const o of arboles)o.visible=si;for(const o of rotulos)o.layers.mask=si?0:1},
   actualizar(rhythm){h.actualizar(rhythm)},
   // La forma y el material son del juego.
   soltar(){this.activar(false);h.soltar();for(const o of arboles){ctx.scene.remove(o);o.dispose()}}
 }
}
export const luces=()=>[[-8.5,15.2,3.9],[-14,13.4,3.4],[3,18.2,3],[10.5,8,3],[-1,-26.8,2.6]].map(([x,z,h])=>[...alMundo(x,z),h]).map(([x,z,h])=>[x,h+.67,z,'terrace'])
