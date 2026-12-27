import {playground} from './corts.js'
import {offset} from './ratlla.js'

// Van en la tanda de cajas y tubos de su casilla: no suman ningún dibujo.
export function dibujaJuego(batch,{tipo,x,z,a},height){
 const y=height(x,z)
 playground({local(p,g,color,dx,dz,dy,w,h,l,ry=0,rx=0,rz=0){
   const [u,v]=offset(p,dx,dz)
   batch.add(g,color,u,y+dy,v,w,h,l,a+ry,rx,rz)
 }},[x,z,a],tipo,{rail:'#d0483c'})
}
