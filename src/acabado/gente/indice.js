import * as T from 'three'
import {elevation} from '../../geo.js'
import {footHeight} from '../../paseo.js'
import {seatedAt} from '../../evening.js'
import {contactPatch} from '../../art.js'
import {Lote,triangulos} from './lote.js'
import {jugador,ciclista} from './ciclista.js'
import {peatones} from './peatones.js'
import {calles} from '../calles/indice.js'
import {enAlguna} from '../piloto/zona.js'
import {terrazas,PISO,ASIENTO,TABLERO} from './terrazas.js'
import {relevo,sube} from '../../relevo.js'
import {alivio} from '../../alivio.js'

// Peatones, terrazas y ciclista. Se quita con ?acabado=no.
// montar recibe {scene,renderer,camera,sun,fill,world,map,maps,mat,s,small} una
// vez; activar(on) alterna con lo de antes; actualizar(rhythm,dentro) va en cada
// cuadro, después de colocar la bici y a la gente de siempre y antes de dibujar.

// Donde se cambia a toda la gente: las calles y lo que se alcanza a ver.
export const enZona=([x,z],m=0)=>enAlguna(x,z,130+m)
export function montar({scene,renderer,camera,map,s,small}){
 const survey=map.street||map.inland,suelo=survey?.height||elevation(map),alto=survey?.pass?.roadHeight||suelo
 const acera=map.street?.pavement||footHeight(map,suelo),suyas=calles.filter(c=>c.terrazas)
 const lote=new Lote(small?64:112,small?300:640);lote.principal=camera;lote.layers.enable(2);scene.add(lote)
 const nivel=(x,z)=>alto(x,z),vecinos=peatones(lote,{camera,suelo:acera,nivel,small}),yo=jugador(),monta=ciclista(scene,lote,yo)
 const mesas=suyas.length&&survey?terrazas(scene,map,suyas.map(c=>({...c.terrazas,sitios:c.terrazas.plan,plan:c.terrazas.muebles?.(survey)??(typeof c.terrazas.plan==='function'?c.terrazas.plan(survey):survey[c.terrazas.plan]),gente:[c.terrazas.gente,...c.terrazas.otros??[]].flatMap(n=>s[n]??[])})),alto,acera,small):null
 const parche=contactPatch(),huellas=new T.InstancedMesh(parche,parche.userData.finishMaterial,160),hm=new T.Matrix4(),ve=new T.Vector3()
 huellas.name='Contacto de la gente';huellas.frustumCulled=false;huellas.count=0;scene.add(huellas)
 const grupos=[...new Set(['bayerGuests','tomasGuests','guests','patioGuests','clotGuests','plazaGuests','nordGuests','pinarGuests',...suyas.map(c=>c.terrazas.gente)])].map(n=>s[n]).filter(Boolean)
 if(mesas)grupos.push(mesas.gente)
 const avatar={type:'avatar',seed:.4242,p:[0,0],a:0,q:yo}
 let viejas,deAlex,tronco,contacto,on=true,antes=s.t,dentroZona=false
 const oculta=()=>{
   if(viejas)return
   viejas=scene.children.filter(o=>o.isInstancedMesh&&/^(Alex|Ona)/.test(o.name));contacto=scene.children.find(o=>o.name==='Contacto')
   deAlex=viejas.filter(o=>/^Alex(Cabeza|Torso|Muslo.|Pierna.|Brazo.|Mano.)$/.test(o.name));tronco=deAlex.find(o=>o.name==='AlexTorso')
 }
 // El juego pone al jugador el último de su lista, y solo si se le ve.
 function aPie(p){
   const i=tronco.count-1,e=tronco.instanceMatrix.array
   if(!s.foot||s.flight||i<0||Math.hypot(e[i*16+12]-p[0],e[i*16+14]-p[1])>.45)return false
   return true
 }
 const sitio={piso:0,cadera:0,mesa:TABLERO,taburete:false,borde:.36}
 function sentar(w,s,dt,d){
   const t=mesas?.asiento.get(w),alto2=!t&&w.sitting>.7,base=alto(...w.origin)
   sitio.taburete=alto2
   if(t){sitio.piso=t.suelo;sitio.cadera=ASIENTO+.092;sitio.mesa=TABLERO;sitio.borde=t.local||t.sillas?.29:.36}
   else{sitio.piso=base+(w.sitting?PISO:.0);sitio.cadera=w.sitting?w.sitting-PISO+(alto2?.07:.095):.565;sitio.mesa=alto2?1.09:w.sitting?.83:.79;sitio.borde=alto2?.375:.33}
   vecinos.sentado(w,s,dt,d,sitio)
 }
 return {
   lote,vecinos,mesas,yo,altura:(x,z)=>alto(x,z)+acera([x,z]),
   get triangulos(){return triangulos(lote)},
   activar(v){on=v;relevo.gente=false;if(!v){lote.visible=huellas.visible=false;mesas?.actualizar(camera,false,0);if(contacto)contacto.visible=true}},
   actualizar(rhythm,dentro){
     oculta()
     const dt=Math.min(.1,Math.max(0,s.t-antes));antes=s.t
     if(!on||!dentro||!lote.listo||s.room){relevo.gente=lote.visible=huellas.visible=false;if(contacto)contacto.visible=true;mesas?.actualizar(camera,false,rhythm.h);return}
     lote.empieza();vecinos.pies.length=0;vecinos.empieza()
     monta.actualizar(s,dt,small?1:0)
     // Al salir de la zona, este cuadro todavía es nuestro: el juego no los ha puesto.
     const p=s.player(),era=relevo.gente;relevo.gente=enZona(p,dentroZona?25:0);dentroZona=relevo.gente||era
     mesas?.actualizar(camera,dentroZona,rhythm.h)
     const alcance=(small?62:112)*alivio.gente,sillas=s.ciudad?.sinGente?0:(small?42:70)*alivio.gente
     const seVe=aPie(p)
     if(s.foot&&!s.flight&&!s.photos?.lens&&!s.ciudad){
       // A pie: la misma persona que va en la bici. En primera persona, su sombra.
       avatar.p=s.foot;avatar.a=s.facing??s.angle;vecinos.enPie(avatar,s,dt,0,seVe?1:2)
     }
     if(seVe&&!dentroZona){for(const o of deAlex)if(--o.count<1)o.visible=false;if(contacto)contacto.count--}
     if(dentroZona){
       for(const o of viejas)o.visible=false
       if(contacto)contacto.visible=false
       for(const l of [s.people,s.extras])for(const w of l){const d=Math.hypot(w.p[0]-p[0],w.p[1]-p[1]);if(d<alcance)vecinos.enPie(w,s,dt,d)}
       for(const l of grupos)for(const w of l){const d=Math.hypot(w.p[0]-p[0],w.p[1]-p[1]);if(d<sillas&&seatedAt(w,rhythm.h)&&w.type==='diner')sentar(w,s,dt,d)}
     }else if(contacto)contacto.visible=true
     lote.acaba(s.t)
     if(dentroZona&&mesas)for(const t of mesas.mesas){const [x,z,a]=t.p;if(Math.hypot(x-p[0],z-p[1])<46&&vecinos.seVe(x,z))vecinos.pies.push(x,t.suelo-.004,z,-a,t.local?2.1:2.5,.62)}
     const l=vecinos.pies,n=Math.min(huellas.instanceMatrix.count,l.length/6);huellas.count=n;huellas.visible=n>0
     for(let i=0;i<n;i++){
       const j=i*6,e=l[j+4];hm.makeRotationY(-l[j+3]);hm.scale(ve.set(.60*e*l[j+5],1,.72*e));hm.setPosition(l[j],l[j+1]+.014,l[j+2]);huellas.setMatrixAt(i,hm)
     }
     sube(huellas.instanceMatrix,n)
   }}
}
