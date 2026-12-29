import * as T from 'three'
import {box,tube,ball} from '../../../art.js'
import {lawn} from '../../../villas.js'
import {Obra,OBRA as O,materialObra,encendido} from '../ferrandis/obra.js'
import {firme,materialFirme} from './firme.js'
import {rotulos} from './rotulos.js'
import {villas} from './villas.js'
import {formaDe} from '../../forma.js'
import {murete,farol,cabeza,banco,fuente,papelera,cubo,bordillo} from './piezas.js'

// Lo común a todo el paseo: pavimento, murete, bordillos del césped, farolas,
// bancos y fuentes. Se levanta por pasos al acercarse. Sitios, anchos y
// colisiones son los del juego (src/villas.js); aquí no se mueve nada.
let obraMat
const TROZO=96
export function paseo({z0,z1,cada=0,cubos=[],papeleras=[],propio}){
 return function* montar(ctx){
   const {scene,map,mat,small,almacen}=ctx,survey=map.street||map.inland,{height,villas:plan}=survey
   if(!plan)return {activar(){},soltar(){}}
   obraMat??=materialObra(mat.uniforms,small)
   const en=z=>z>=z0&&z<z1,fuera=[],trozos=new Map()
   // Una malla cada cien metros, para no dibujar lo que queda a la espalda.
   const obra=z=>{const k=Math.floor((z-z0)/TROZO);if(!trozos.has(k))trozos.set(k,new Obra(height));return trozos.get(k)}
   const quita=(q,w,l,y0=-.3,y1=3)=>fuera.push({x:q[0],z:q[1],c:Math.cos(q[2]||0),s:Math.sin(q[2]||0),w:w/2,l:l/2,y0,y1,R:Math.hypot(w,l)/2})
   const suelo=yield* firme({plan,height,small,edificios:map.buildings??[]},[z0,z1],cada)
   yield
   for(const {kind,p,l,w} of plan.walls)if(kind==='sea'&&en(p[1])){murete(obra(p[1]),p,l);quita(p,w+.1,l+.1,.0,.8)}
   yield
   // Bordes del césped, por tiras seguidas.
   let desde
   for(let z=z0;z<=z1;z+=.25){
     const si=z<z1-.25&&lawn(z)
     if(si&&desde===undefined)desde=z
     if(!si&&desde!==undefined){
       const o=obra(desde),a=desde,b=z
       if(b-a>.6){
         bordillo(o,plan,a,b,-3.285);bordillo(o,plan,a,b,-4.93,{w:.12})
         for(const t of [a,b]){const u=plan.at(t,-3.22),v=plan.at(t,-4.99);o.caja([(u[0]+v[0])/2,t,0],O.granito,'#cdc1ac',0,0,.058,Math.abs(u[0]-v[0]),.1,.15,{bisel:.014})}
       }
       desde=undefined
     }
   }
   yield
   for(const {kind,p,l} of plan.props){
     if(!en(p[1]))continue
     const o=obra(p[1])
     if(kind==='lamp'){farol(o,p,3.34,{suelo:.04,ligera:small});quita(p,.8,.8,-.1,4.6)}
     else if(kind==='candelabra'){
       o.poste(p,O.metal,'#23282b',0,0,.03,.8,.16,8,.1);o.poste(p,O.metal,'#2f3639',0,0,.8,4.9,.062,10,.05)
       for(const k of [-1,1])o.tubo([[0,4.05],[k*.3,4.2],[k*.62,4.18],[k*.76,4.45]].map(([x,y])=>{const a=p[2];return [p[0]+x*Math.cos(a),height(p[0],p[1])+y,p[1]-x*Math.sin(a)]}),.026,O.metal,'#23282b',6)
       for(const k of [-1,0,1])cabeza(o,p,k*.761,0,k?4.45:4.89,small)
       quita(p,2.3,.8,-.1,6)
     }else if(kind==='seat'){banco(o,p,l,small);quita(p,.8,l+.1,.1,1.3)}
     else if(kind==='bin'){papelera(o,p,0,0);quita(p,.5,.5,.1,1.1)}
     else if(kind==='tap'){fuente(o,p);quita(p,.7,.6,.1,1.6)}
     else continue
     yield
   }
   for(const [z,d] of cubos)if(en(z))cubo(obra(z),[...plan.at(z,d),.05])
   for(const z of papeleras)if(en(z)){const l=plan.props.filter(p=>p.kind==='lamp').sort((a,b)=>Math.abs(a.p[1]-z)-Math.abs(b.p[1]-z))[0];papelera(obra(l.p[1]),l.p,-.3,.06)}
   yield* villas({obra,small,z0,z1})
   if(propio)yield* propio({obra,quita,plan,height,small,survey})
   const nuevas=[],piso=new T.Mesh(suelo,materialFirme(mat.uniforms,small))
   // Delante de lo viejo, para que la tarjeta no pinte dos suelos.
   piso.name='Paseo · suelo '+z0;piso.receiveShadow=true;piso.renderOrder=-1
   nuevas.push(piso)
   for(const [k,o] of trozos){const m=o.malla(obraMat,'Paseo · obra '+z0+'/'+k);if(m)nuevas.push(m);yield}
   nuevas.push(...rotulos(height,z0,z1))
   for(const q of nuevas)scene.add(q)
   yield
   const guardado=almacen(),casillas=new Map(),formas=new Set([box,tube,ball])
   for(const q of fuera)for(let i=Math.floor((q.x-q.R)/8);i<=(q.x+q.R)/8;i++)for(let j=Math.floor((q.z-q.R)/8);j<=(q.z+q.R)/8;j++){const k=i*4096+j;casillas.has(k)?casillas.get(k).push(q):casillas.set(k,[q])}
   const tapa=(x,y,z)=>casillas.get(Math.floor(x/8)*4096+Math.floor(z/8))?.some(q=>{const u=x-q.x,v=z-q.z,h=y-height(q.x,q.z);return h>q.y0&&h<q.y1&&Math.abs(u*q.c-v*q.s)<q.w&&Math.abs(u*q.s+v*q.c)<q.l})
   yield* guardado.apartar(scene,(x,z)=>z>z0-4&&z<z1+4&&x>-110&&x<40,(q,x,y,z)=>(formas.has(formaDe(q))||/^Playa\./.test(q.geometry.name))&&!!tapa(x,y,z))
   return {nuevas,guardado,
     activar(si){for(const q of nuevas)q.visible=si;guardado.poner(!si)},
     actualizar(rhythm){encendido.value=1-rhythm.light},
     soltar(){this.activar(false);for(const q of nuevas){scene.remove(q);q.geometry.dispose();q.userData.suelta?.()}}}
 }
}
