import {levantar} from './montar.js'
import {formaDe} from '../../forma.js'
import {templo} from './temple.js'
import {plaza,lucesPlaza,alMundo} from './plaza.js'
import vista from './vista.js'

// La iglesia, su atrio, el paso de Les Creus y la pérgola de detrás. El modelo
// antiguo se esconde mientras está puesto el acabado, reloj incluido: en las
// fotos la torre no lo lleva.
const marco={x0:-962,x1:-909,z0:-272,z1:-226}
function* obra({map,small}){
 const {height}=map.street||map.inland,o=yield* templo(small),[x,z]=alMundo(0,13)
 o.colocar(-941,height(x,z)+.04,-247,-Math.PI/2-.25)
 yield
 const {o:p,matas}=plaza(height,small)
 p.colocar(-941,0,-247,-Math.PI/2-.25)
 return {cuerpos:[[o,'Iglesia de Sant Tomàs'],[p,'Plaza de la iglesia']],verde:matas}
}
// Sobran la pérgola antigua (lo que en su sitio pasa de un metro de alto) y las
// placas sueltas del suelo de la plaza, que quedaban a escalones.
const quita=(o,x,y,z,e,k)=>{
 const u=(x+941)*.969+(z+247)*.247,v=-(x+941)*.247+(z+247)*.969,forma=formaDe(o).type+o.geometry.name
 if(u>17.2&&u<22.8&&v> -2.2&&v<9.8&&y>20&&/Box|Seto/.test(forma))return true
 return /Box/.test(forma)&&y<19.6&&Math.abs(Math.hypot(e[k+4],e[k+5],e[k+6])-.22)<.004&&Math.abs(Math.hypot(e[k],e[k+1],e[k+2])-1.1)<.02
}
export default {
 id:'esglesia',nombre:'Plaza de la iglesia',marco,vista,
 suelo:{vias:[23946341],tramo:{x0:-960,x1:-912,z0:-272,z1:-226},acera:2.4,losa:'rojiza',tono:'#b5afa8',
   // Lo que los datos dejan en tierra a los dos lados del templo.
   explanadas:[
     {p:[[7.9,18.9],[7.9,-13],[12.2,-13],[12.2,18.9]].map(q=>alMundo(...q))},
     // Adoquín gris azulado hasta la cinta de granito de la explanada del teatro.
     {p:[[12.2,-12.6],[12.2,-26],[-15.1,-26],[-15.1,-9],[-13,-9],[-13,-12.6]].map(q=>alMundo(...q)),tono:'#868b90'},
     // Hormigón gris delante del teatro y en el paso de la oficina de turismo.
     {p:[[-15.3,-25],[-15.6,8.4],[-23,8.4],[-23,-12],[-28.6,-12],[-28.6,-25]].map(q=>alMundo(...q)),tono:'#c9cdd4',alto:.04},
     {p:[[-7.9,18.9],[-13,18.9],[-13,-13],[-7.9,-13]].map(q=>alMundo(...q))},
     // Un claro de tierra entre dos losas, delante del teatro.
     {p:[[-924.2,-261.5],[-921.6,-261.5],[-921.6,-256.3],[-924.2,-256.3]],tono:'#c4c0b8',alto:.012}
   ]},
 montar:levantar({obra,nombres:['Sant Tomàs de Villanueva','Rellotge de Sant Tomàs'],marco,quita}),
 luces:()=>[...lucesPlaza(),...[-5.5,5.5].map(x=>{const [X,Z]=alMundo(x,15.5);return [X,24,Z,'terrace']})]
}
