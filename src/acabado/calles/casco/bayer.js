import {formas,vidrios,macetas} from './piezas.js'

// Lo que comparten los dos tramos de Carrer Bayer: el firme y sus muebles.
// Calzada de adoquín en espiga enrasada con la acera y cinta de hormigón a los
// lados y cada nueve metros. La acera alterna hiladas de losa lisa y de pastillas.
export const firme={kind:'bayer',vias:[23946323],acera:2.16,adoquin:['#9ca5a6'],cintas:['#b8b2a1'],franjas:9,losa:'pastilla'}
// Los postes que da el juego: negros, y de piedra delante de la iglesia.
const piedra=([x,z],k)=>k<0&&z> -259&&z< -224
export const muebles={
 formas,vidrios,
 sitios({town:{fixtures},bayer},dentro){
   const suyas=fixtures.filter(f=>f.kind==='bayer'&&dentro(f.p))
   return [...macetas(bayer,dentro),...suyas.flatMap(({type,p,yaw,k},i)=>
     type==='lamp'?[{tipo:'globo',p,a:yaw,luz:true},...i%2?[{tipo:'papelera',p,a:yaw+(k>0?0:Math.PI),nuevo:true}]:[]]:
     type==='post'?[{tipo:piedra(p,k)?'bolardoPiedra':'bolardoNegro',p,a:yaw}]:
     type==='tree'?[{tipo:'alcorqueRas',p,a:yaw,arbol:true}]:[])]
 }
}
