import {box} from '../../art.js'
import {move} from '../../geo.js'
import {cortes,vista} from '../carretera/vista.js'
import {franja} from '../carretera/calzada.js'
import {muro} from '../carretera/muros.js'
import {solidoLineal} from '../carretera/barreras.js'
import {BOCAS,ANCHO,MUROS,ejeVia,ejeN,viaEnZ,nEnZ,xVia,xN,cotaN,cotaVia} from './via.js'

const claro='#c6c1b4',gris='#aaa599',sombra='#2b2a27',CANTO=.65,BORDE=7.2/Math.cos(.25),FUERA=ANCHO+.4
// Losa norte y vigas del sur: del muro de fuera al borde de la calzada, por Z.
const losa=z=>[xVia(z)-FUERA,Math.min(xVia(z)+FUERA,xN(z)-BORDE)],vigas=z=>[Math.max(xVia(z)-FUERA,xN(z)+BORDE),xVia(z)+FUERA]
const tramoDe=f=>{const o=[];for(let z=BOCAS[0];z<=BOCAS[1];z+=.5){const [a,b]=f(z);if(b-a>.8)o.push(z)}return [o[0],o.at(-1)]}
const [L0,L1]=tramoDe(losa),[V0,V1]=tramoDe(vigas)
const planta=(f,a,b)=>[...cortes(a,b,12).map(z=>[f(z)[0],z]),...cortes(a,b,12).map(z=>[f(z)[1],z]).reverse()]
export const solidosVia=()=>[planta(losa,L0,L1),planta(vigas,V0,V1),
 ...MUROS.flatMap(([a,b])=>[-1,1].flatMap(k=>solidoLineal(ejeVia,{desde:viaEnZ(a),hasta:viaEnZ(b),d:k*(ANCHO+.2),ancho:.4})))]

export function dibujaVia(v,pisa){
 const o=v.obra,alto=(x,z)=>v.height(x,z)
 // Junto a las bocas, a la cota de la vía: el terreno de allí ya es el de la nacional.
 const lecho=vista(v,(x,z)=>BOCAS.some(b=>Math.abs(z-b)<12)?cotaVia(z):v.height(x,z))
 for(const [a,b] of [[3408,BOCAS[0]+1.6],[BOCAS[1]-1.6,4012.8]])franja(lecho,v.gravel,ejeVia,{desde:viaEnZ(a),hasta:viaEnZ(b),de:-ANCHO-.05,a:ANCHO+.05,y:-.1,color:'#94897a',paso:5,tope:ANCHO-.1})
 // Muros: suben hasta la tierra de fuera y un pretil de noventa centímetros.
 for(const [a,b] of MUROS)for(const k of [-1,1])muro(v,ejeVia,{desde:viaEnZ(a),hasta:viaEnZ(b),d:k*ANCHO,mira:-k,grueso:.4,obra:'hormigon',
   alto:(x,z)=>alto(...ejeVia.at(viaEnZ(Math.max(a+.3,Math.min(b-.3,z))),k*(ANCHO+.7)))+.9,pie:(x,z)=>cotaVia(z)})
 // Bocas: fondo oscuro, dintel y lo que tapa los lados.
 for(const [z,k] of [[BOCAS[0],1],[BOCAS[1],-1]]){
   const x=xVia(z),y0=cotaVia(z)-.3,y1=cotaN(z)-CANTO,w=z-k*1.7
   o.quad([x-ANCHO,y0,w],[x+ANCHO,y0,w],[x+ANCHO,y1,w],[x-ANCHO,y1,w],sombra)
   for(const j of [-1,1])v.batch.add(box,gris,x+j*(ANCHO+.2),(y0+y1)/2,z-k*.7,.4,y1-y0,2.6)
   v.batch.add(box,claro,x,y1+CANTO/2,z-k*.8,2*FUERA,CANTO,2.4)
 }
 // Losa de hormigón, con su frente a la tierra.
 const zs=cortes(L0,L1,4)
 for(let i=1;i<zs.length;i++){
   const [a,b]=[zs[i-1],zs[i]],[p,q]=[losa(a),losa(b)],[h,m]=[cotaN(a)-.06,cotaN(b)-.06]
   o.quad([p[0],h,a],[p[1],h,a],[q[1],m,b],[q[0],m,b],i%2?claro:'#c1bcae')
   o.quad([p[0],alto(p[0]-.6,a)-.5,a],[q[0],alto(q[0]-.6,b)-.5,b],[q[0],m+.25,b],[p[0],h+.25,a],gris)
   v.barra([p[0],h+.12,a],[q[0],m+.12,b],.3,.3,claro)
 }
 // Vigas al aire sobre la vía y el muro en el que apoyan.
 for(let z=V0+.8;z<V1;z+=2.7){const [a,b]=vigas(z),y=cotaN(z)-.12;v.batch.add(box,claro,(a+b-.25)/2,y-.45,z,b-a-.25,.9,.85)}
 const zv=cortes(V0,V1,4)
 for(let i=1;i<zv.length;i++){
   const [a,b]=[zv[i-1],zv[i]],[p,q]=[vigas(a),vigas(b)],[h,m]=[cotaN(a)-.1,cotaN(b)-.1]
   o.quad([p[0],h-1.15,a],[p[1],h-1.15,a],[q[1],m-1.15,b],[q[0],m-1.15,b],sombra)
   o.quad([p[1],alto(p[1]+.6,a)-.5,a],[q[1],alto(q[1]+.6,b)-.5,b],[q[1],m,b],[p[1],h,a],gris)
   v.barra([p[1],h,a],[q[1],m,b],.45,.3,claro);v.barra([p[0],h-.3,a],[q[0],m-.3,b],.4,.7,gris)
 }
 // Obra de fábrica por la que el barranco de la Parreta cruza el terraplén.
 {
   const s=nEnZ(3914),g=ejeN.angle(s)
   for(const k of [-1,1]){
     const [x,z]=ejeN.at(s,k*12.6),y=alto(...ejeN.at(s,k*16.5)),[u,w]=move([x,z],g,0,k*1.28)
     v.batch.add(box,claro,x,y+.95,z,2.5,2.3,9,-g);v.batch.add(box,sombra,u,y+.75,w,.06,1.6,7.4,-g)
   }
 }
 // Pinos al pie del terraplén, como en la vista aérea.
 const pinos=(z0,z1,d,cada)=>{for(let s=nEnZ(z0),i=0;s<nEnZ(z1);s+=cada,i++){
   const p=ejeN.at(s+1.6*Math.sin(i*2.1),d+1.2*Math.sin(i*1.7));if(!pisa(...p,2)&&Math.abs(p[0]-xVia(p[1]))>ANCHO+3)v.planta('pino',...p,4.6+1.2*Math.sin(i*2.9))
 }}
 pinos(3745,3895,14,25);pinos(3640,3728,-13,34);pinos(3862,3900,-13,20);pinos(3940,4060,13,42)
}
