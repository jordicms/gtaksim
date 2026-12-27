import {levantar} from '../esglesia/montar.js'
import {formaDe} from '../../forma.js'
import {edifici,mastiles,ocupa,enFrente,ancho} from './edifici.js'
import {jardin} from './jardin.js'
import vista from './vista.js'

// La casa de la vila. La acera de delante y las casas de enfrente van con
// Metge Segarra; aquí solo está el edificio.
const marco={x0:-1050,x1:-1006,z0:-317,z1:-272}
function* obra({map,small}){
 const {height}=map.street||map.inland,o=yield* edifici(height,small),m=yield* mastiles(height,small),j=yield* jardin(height,small),verde=[]
 o.colocar(0,height(-1032.8,-282.85),0,0)
 for(const [a,b] of [[1.2,ancho/2-4.4],[ancho/2+4.4,ancho-1.2]])for(let u=a;u<b;u+=.75){const [x,z]=enFrente(u,.95+.12*Math.sin(u*5));verde.push({x,z,y:height(x,z)-.02,ancho:.5,alto:.85,tono:'#a9bd8a'})}
 return {cuerpos:[[o,'Ajuntament'],[m,'Banderas del Ajuntament'],[j,'Jardín del Ajuntament']],verde}
}
export default {
 id:'ajuntament',nombre:'Ajuntament',marco,vista,
 montar:levantar({obra,marco,quita:(o,x,y,z)=>formaDe(o).type==='BoxGeometry'&&ocupa(x,z,1.75)}),
 luces:()=>[-3.2,3.2].map(d=>{const [x,z]=enFrente(ancho/2+d,1.6);return [x,26,z,'terrace']})
}
