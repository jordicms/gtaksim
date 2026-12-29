import * as T from 'three'
import {elevation} from '../../geo.js'
import {suspension} from '../../suspension.js'
import {streetColor,streetModel} from '../../vehicles.js'
import {cabecera} from './modelos.js'
import {Flota,TEXELES} from './flota.js'
import {relevo,sube} from '../../relevo.js'
import {alivio} from '../../alivio.js'

// Coches aparcados, tráfico y el que conduce el jugador, con modelos realistas.
// Se quita con ?acabado=no. El choque, las rutas y el tamaño son los de siempre.
// montar, activar y actualizar siguen el mismo trato que las demás partes.
const gama={cala:['compacto','utilitario'],serra:['berlina','familiar'],pinar:['furgoneta','furgoneta','monovolumen']}
// Reparto de colores de una calle española: manda el blanco y casi no hay vivos.
const colores=[['#e9eaea',30],['#a9adb0',16],['#6f7478',13],['#3a3d41',11],['#101214',12],['#1d2c47',7],['#7c1518',5],['#5b7f9c',2],['#b9ae98',2],['#1f3a2f',2]].map(([c,n])=>[new T.Color(c),n])
const blanco=colores[0][0],total=colores.reduce((t,c)=>t+c[1],0),azar=(s,k)=>{const x=Math.sin(s*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
// Los coches cogidos de la calle arrastran su color de fábrica: ese no manda.
const pintado=v=>v.paint&&(v.own||![true,false].some(parked=>streetColor({seed:v.seed,parked})===v.paint))
const semilla={cala:.25,serra:.6,pinar:.91}
export function aspecto(v,id=streetModel(v).id){
 const s=v.seed??.5,lista=gama[id];if(!lista)return null
 const modelo=lista[Math.floor(azar(s,1)*lista.length)]
 let n=azar(s,2)*total,color=blanco
 if(!(modelo==='furgoneta'&&azar(s,3)<.72))for(const [c,p] of colores){color=c;if((n-=p)<0)break}
 return {modelo,color:pintado(v)?new T.Color(v.paint):color,placa:Math.floor(azar(s,4)*4)}
}
export function montar({scene,camera,renderer,map,world,s,small}){
 const survey=map.street||map.inland,suelo=survey?.height||elevation(map),alto=survey?.pass?.roadHeight||suelo
 const cielo=world.dome.material.uniforms,{cube,strength,night}=world.environment
 const flota=new Flota(scene,{street:cube,sheen:strength,night,skyTop:cielo.skyTop,skyEdge:cielo.skyEdge},{piezas:small?320:720,small})
 flota.principal=camera;flota.capa=2
 // Las lunas solo salen de cerca: se preparan en la carga y no al cruzarse el primer coche.
 flota.alListo=()=>renderer?.compileAsync(flota.lunas,camera,scene).catch(()=>{})
 const origen=new T.Object3D(),apoyo={}
 for(const [n,c] of Object.entries(cabecera.coches)){const ejes=c.ejes.map(e=>new T.Vector3(...e));apoyo[n]={ejes,radio:ejes[0].y,pisa:suspension(origen,ejes),piezas:c.piezas}}
 const CERCA=small?9:20,MEDIO=small?26:55,PARADO=small?15:38,memoria=new WeakMap(),nivel=new WeakMap()
 const cono=new T.Frustum(),vp=new T.Matrix4(),bola=new T.Sphere(new T.Vector3(),2.9),m=new T.Matrix4(),q=new T.Matrix4(),giro=new T.Euler(),luces={},cero=[0,0,0,0]
 const mancha=new T.Matrix4()
 let viejas,propios,on=true,manchas=0
 function pinta(i,{color,placa},l,paneles){
   const f=flota.fichas,o=(i*TEXELES+3)*4
   f[o]=color.r;f[o+1]=color.g;f[o+2]=color.b;f[o+3]=0;f[o+4]=l.front;f[o+5]=l.rear;f[o+6]=l.flash;f[o+7]=placa
   for(let j=0;j<4;j++){f[o+8+j]=paneles?.[j]?.depth||0;f[o+12+j]=paneles?.[j]?.centre||0}
 }
 // base: matriz del coche. alza y vuelta: suspensión y giro de cada rueda.
 // quieto: un aparcado da la sombra de una pieza y no de cinco. Hay cientos y cada pieza cuesta.
 function dibuja(v,a,base,d,alza,vuelta,volante=cero,quieto=false){
   const p=apoyo[a.modelo];bola.center.setFromMatrixPosition(base);bola.center.y+=.8
   const ve=cono.intersectsSphere(bola),antes=nivel.get(v)??2
   const n=d<CERCA+(antes<1?2:0)?0:d<(quieto?PARADO:MEDIO)+(antes<2?4:0)?1:2;nivel.set(v,n)
   const sombra=d<(small?40:110);if(!ve&&!sombra)return
   const i=flota.ficha(base);if(i<0)return
   pinta(i,a,luces,v.panels)
   const {chapa,lunas}=flota
   if(n===2){if(ve)chapa.mete(0,i,p.piezas.entero2);if(sombra)chapa.mete(1,i,p.piezas.entero2);return}
   if(ve){chapa.mete(0,i,p.piezas['cuerpo'+n]);if(!n)lunas.mete(0,i,p.piezas.vidrio0)}
   if(sombra)chapa.mete(1,i,quieto?p.piezas.entero2:p.piezas.cuerpo1)
   if(quieto&&!ve)return
   for(let k=0;k<4;k++){
     const e=p.ejes[k],derecha=k%2
     giro.set(derecha?vuelta:-vuelta,volante[k]+(derecha?Math.PI:0),0,'YXZ')
     m.makeRotationFromEuler(giro).setPosition(e.x,e.y+(alza[k]||0),e.z);q.multiplyMatrices(base,m)
     const j=flota.ficha(q);if(j<0)return
     flota.fichas.fill(0,(j*TEXELES+3)*4,(j+1)*TEXELES*4)
     if(ve)chapa.mete(0,j,p.piezas['rueda'+n]);if(sombra&&!quieto)chapa.mete(1,j,p.piezas.rueda1)
   }
 }
 function calle(v,p,noche){
   if(v.model?.solo)return
   if(v.parked){const x=p[0]-v.p[0],z=p[1]-v.p[1],r=(small?89:155)*alivio.coches;if(x*x+z*z>r*r)return}
   const d=Math.hypot(camera.position.x-v.p[0],camera.position.z-v.p[1])
   let r=memoria.get(v)
   const id=streetModel(v).id
   if(!r||r.id!==id||r.paint!==v.paint){const a=aspecto(v,id);if(!a)return;memoria.set(v,r={id,paint:v.paint,a,m:new T.Matrix4(),alza:[0,0,0,0],x:NaN})}
   if(v.pose||r.x!==v.p[0]||r.z!==v.p[1]||r.g!==v.a){
     const alza=apoyo[r.a.modelo].pisa(v.p,v.a,s.bridge?.heightFor(v)||alto,v.pose)
     origen.updateMatrix();r.m.copy(origen.matrix);for(let k=0;k<4;k++)r.alza[k]=alza[k];r.x=v.pose?NaN:v.p[0];r.z=v.p[1];r.g=v.a
   }
   // La mancha del suelo, hasta donde la ponía el juego.
   const {contacto}=relevo,cerca=Math.hypot(p[0]-v.p[0],p[1]-v.p[1])
   if(contacto&&manchas<contacto.instanceMatrix.count&&cerca<(small?v.parked?37:45:v.parked?50:67)&&(!v.pose||v.pose.up>.94&&v.pose.y-(s.bridge?.heightFor(v)||alto)(...v.p)<.15)){
     mancha.makeScale(3.21,1,6.1).setPosition(0,.044,0).premultiply(r.m);contacto.setMatrixAt(manchas++,mancha)
   }
   luces.front=v.parked||v.damage>=1?0:.35+noche*2.5
   luces.rear=v.parked?0:v.v<1||v.braking?3:.27
   luces.flash=Math.sin(s.t*6)>0?(v.waiting||s.t<v.schoolUntil||v.damage>.6?4:(v.blink||0)*3.4):0
   dibuja(v,r.a,r.m,d,r.alza,(v.travelled||0)/apoyo[r.a.modelo].radio,cero,!!v.parked&&!v.pose&&!v.slide)
 }
 // El coche del jugador conserva su cabina y sus mandos; cambia lo de fuera.
 function propio(p,noche){
   propios??=['Cala','Serra','Pinar'].map(n=>{
     const raiz=scene.getObjectByName(n),cuerpo=raiz?.children.find(o=>o.name==='Body');if(!cuerpo)return null
     const bujes=raiz.children.filter(o=>o.name.startsWith('Suspension_'))
     return {id:n.toLowerCase(),raiz,cuerpo,cabina:cuerpo.children.find(o=>o.name==='Cabina'),fuera:cuerpo.children.filter(o=>o.isMesh),chapa:cuerpo.children.find(o=>o.material?.name==='Paint').material,bujes,alto:bujes.map(o=>o.position.y),volantes:bujes.map(o=>o.children[0]),ruedas:bujes.map(o=>o.children[0].children[0])}
   }).filter(Boolean)
   for(const c of propios){
     const suyo=on&&!s.ciudad&&s.vehicle.id===c.id&&c.raiz.visible
     for(const b of c.bujes)b.visible=!suyo
     if(!suyo)continue
     // El juego repone su color en cada cuadro, así que aquí siempre llega limpio.
     const pintura=s.borrowed?.paint??'#'+c.chapa.color.getHexString(),seed=s.borrowed?.seed??semilla[c.id]
     if(c.paint!==pintura||c.seed!==seed){c.paint=pintura;c.seed=seed;c.a=aspecto({seed,paint:pintura,own:!s.borrowed},c.id)}
     c.chapa.color.copy(c.a.color)
     if(c.cabina?.visible)continue
     for(const o of c.fuera)o.visible=false
     c.raiz.updateWorldMatrix(true,true)
     luces.front=s.foot?0:.62+noche*1.9;luces.rear=!s.foot&&s.braking?3:.27+.5*noche;luces.flash=0
     dibuja(s,c.a,c.cuerpo.matrixWorld,camera.position.distanceTo(c.raiz.getWorldPosition(bola.center)),c.bujes.map((b,k)=>b.position.y-c.alto[k]),-c.ruedas[0].rotation.x,c.volantes.map(o=>o.rotation.y))
   }
 }
 return {
   flota,
   get triangulos(){return flota.triangulos},
   activar(v){on=v;relevo.coches=false;if(!v){flota.visible=false;if(propios)for(const c of propios)for(const b of c.bujes)b.visible=true}},
   actualizar(rhythm,dentro){
     if(!on||!dentro||!flota.listo||s.room){relevo.coches=flota.visible=false;return}
     viejas??=scene.children.filter(o=>o.isInstancedMesh&&/^(Cala|Serra|Pinar)(Chasis|Lejos|[ID][FT])$/.test(o.name))
     for(const o of viejas)o.visible=false
     camera.updateMatrixWorld();cono.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
     const p=s.player(),noche=1-rhythm.light
     flota.empieza();manchas=0;propio(p,noche);flota.chapa.mias=flota.chapa.listas[1].n
     // Los de cerca primero, por si no caben todos.
     const quietos=s.cerca??s.parked
     if(quietos)for(let i=0;i<quietos.length;i++)calle(quietos[i],p,noche)
     for(const v of s.traffic)calle(v,p,noche)
     flota.acaba()
     relevo.coches=true
     if(relevo.contacto){relevo.contacto.count=manchas;sube(relevo.contacto.instanceMatrix,manchas)}
   }}
}
