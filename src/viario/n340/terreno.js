import {tapiz} from '../carretera/explanacion.js'
import {obraDe,mallaFina,enJardin,cercaObra} from './nivel.js'
import {obraAP,enMedia} from '../ap7/nivel.js'
import {obraVia,enMediaVia} from './via.js'
import {obraTren,enMediaTren} from '../../campo/via/nivel.js'
import {bajoCalzada} from '../../calleviva/lecho.js'

// Malla del terreno del enlace. region.js la pide celda a celda.
const mallas=new WeakMap()
export function sueloN340(capa,x,z,color,height){
 if(!height.natural||!cercaObra(x+3,z+3,6))return false
 const obra=obraDe(z,x)
 if(!mallas.has(height))mallas.set(height,new Map())
 const m=mallas.get(height)
 if(!m.has(obra))m.set(obra,tapiz(obra,height.natural,{hunde:bajoCalzada,finas:(a,b)=>mallaFina(a,b,height.natural),medias:obra===obraAP?enMedia:obra===obraVia?enMediaVia:obra===obraTren?enMediaTren:undefined}))
 // El césped del enlace, del mismo color que el resto de la hierba del juego. Se
 // corta por cada cara, no por celdas de seis metros.
 const tono=z>0?(u,v)=>enJardin(u,v)?'#91ad63':color:color
 return m.get(obra)(capa,x,z,tono)
}

// Matas de los taludes: donde la tierra cae, fuera de calzadas y muros.
export function matorral(x,z,height,rng,planta){
 const obra=obraDe(z,x),alto=(a,b)=>obra.nivel(a,b,height.natural(a,b))
 for(let i=0;i<3;i++){
   const u=x+6*rng(),v=z+6*rng(),h=.45+.85*rng()**1.6,ancho=.95+.5*rng()
   if(rng()>.55||obra.cerca(u,v)?.some(q=>q.e<h*.95+.35))continue
   const y=alto(u,v),cae=Math.hypot(alto(u+.7,v)-alto(u-.7,v),alto(u,v+.7)-alto(u,v-.7))/1.4
   // Más de 1:1 es un muro, y lo casi llano se queda para la hierba.
   if(cae>.2&&cae<.95)planta(u,y-.3,v,h,ancho)
 }
}
