import {tapiz} from '../carretera/explanacion.js'
import {obraDe,mallaFina,enJardin,cercaObra} from './nivel.js'

// Malla del terreno del enlace. region.js la pide celda a celda.
const mallas=new WeakMap()
export function sueloN340(capa,x,z,color,height){
 if(!height.natural||!cercaObra(x+3,z+3,6))return false
 const obra=obraDe(z)
 if(!mallas.has(height))mallas.set(height,new Map())
 const m=mallas.get(height)
 if(!m.has(obra))m.set(obra,tapiz(obra,height.natural,{finas:(a,b)=>mallaFina(a,b,height.natural)}))
 // El césped del enlace, del mismo color que el resto de la hierba del juego.
 const tono=z>0&&enJardin(x+3,z+3)?'#91ad63':color
 return m.get(obra)(capa,x,z,tono)
}
