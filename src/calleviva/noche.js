import * as T from 'three'
import {box} from '../art.js'
import {random} from '../geo.js'
import {luces as datos} from './nocheDatos.js'

// Porches y ventanas encendidos. No hay luces nuevas: son manchas de brillo sobre la
// pared y el suelo, en una sola malla por casilla que de día no se dibuja.
const guardado=new WeakMap()
export function luces(map){
 // Nunca en los mapas pequeños de las pruebas.
 if(map.buildings?.[20861]?.p[0].join()!=='-1007.7,-242')return []
 if(!guardado.has(map))guardado.set(map,datos.split('\n').map(l=>{
   const [X,Z,Y,G,W,H,tipo]=l.split(' ').map(Number),g=-G/1e4
   return {x:X/100,z:Z/100,y:Y/100,c:Math.cos(g),s:Math.sin(g),g:-g,w:W/100,h:H/100,tipo}
 }))
 return guardado.get(map)
}
let material
// Mitad izquierda, un resplandor redondo; mitad derecha, una persiana a medio subir.
function pintura(){
 const w=128,h=128,px=new Uint8Array(w*h*4),al=random(4127)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let v
   if(i<64){const d=Math.hypot(i-31.5,j-63.5)/31;v=d<2?Math.max(0,1-Math.hypot((i-31.5)/31,(j-63.5)/62))**2.1:0}
   else{
     const u=(i-64)/63,t=j/127,borde=Math.min(1,Math.min(u,1-u)*14)*Math.min(1,Math.min(t,1-t)*22)
     // Abajo se ve el cuarto con su cortina; arriba, la luz entre las lamas.
     v=borde*(t<.42?.78-.2*Math.abs(Math.sin(u*19)):j%6<1.5?.42:.07)
   }
   const k=(i+j*w)*4,q=Math.round(255*Math.min(1,v*(.97+.06*al())));px[k]=px[k+1]=px[k+2]=q;px[k+3]=255
 }
 const t=new T.DataTexture(px,w,h);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true
 return t
}
function luz(){
 if(material)return material
 material=new T.MeshBasicMaterial({map:pintura(),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:0,side:T.DoubleSide})
 material.name='Luz de las casas';material.visible=false
 // Lo comparten todas las casillas: ninguna lo tira al irse.
 material.userData.sharedBlock=true
 return material
}
export function anochece(noche){
 const m=luz(),v=T.MathUtils.smoothstep(noche,.12,.8)
 m.visible=v>.01;m.opacity=v
}
// Geometría de una casilla. `cama` es el suelo que se ve. En Eco, la mitad de ventanas.
export function mallaDeLuces(filas,cama,small){
 const p=[],uv=[],col=[],ix=[]
 const cara=(q,u0,u1,c)=>{const n=p.length/3;for(const a of q)p.push(...a);uv.push(u0,0,u1,0,u1,1,u0,1);for(let i=0;i<4;i++)col.push(...c);ix.push(n,n+1,n+2,n,n+2,n+3)}
 filas.forEach((t,i)=>{
   if(small&&t.tipo&&i%2)return
   const en=(u,v,d)=>[t.x+t.c*u-t.s*d,t.y+v,t.z+t.s*u+t.c*d],pared=(w,h,d,k,c,b=0)=>cara([en(-w/2,b-h/2,d),en(w/2,b-h/2,d),en(w/2,b+h/2,d),en(-w/2,b+h/2,d)],k?.51:.01,k?.99:.49,c)
   if(t.tipo){
     const f=.72+.28*((i*37)%11)/10,frio=i%7===3
     return pared(t.w*.94,t.h*.95,0,1,frio?[.62*f,.74*f,.86*f]:[1*f,.67*f,.3*f])
   }
   // El farol, su mancha en la pared y la del suelo.
   pared(.34,.44,.16,0,[1.6,1.25,.7]);pared(2.7,3.5,.03,0,[.5,.32,.13],-.25)
   const s=[[-1.6,.05],[1.6,.05],[1.6,2.7],[-1.6,2.7]].map(([u,d])=>{const a=en(u,0,d);a[1]=cama(a[0],a[2])+.05;return a})
   if(t.y-s[0][1]<3.4)cara(s,.01,.49,[.42,.27,.11])
 })
 if(!ix.length)return null
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeBoundingSphere()
 const m=new T.Mesh(g,luz());m.name='Luces de casa';m.renderOrder=3;m.castShadow=m.receiveShadow=false
 return m
}
// El aplique se ve también de día: placa y farolillo.
export function aplique(t,batch){
 if(t.tipo)return
 const en=d=>[t.x-t.s*d,t.z+t.c*d],a=en(-.05),b=en(.05)
 batch.add(box,'#34383a',a[0],t.y,a[1],.11,.24,.05,t.g)
 batch.add(box,'#efe6cf',b[0],t.y,b[1],.13,.19,.13,t.g)
}
