import {medir as centro,torre} from '../ferrandis/fachadas.js'
import {axes} from '../../../parcelasA/relieve.js'

// Casas sin registro medido de los dos extremos. Al norte valen las villas de la
// avenida. Al sur son bloques de vacaciones con terraza corrida al mar: plantas y
// paños salen del catastro; color, barandilla y huecos son estimados.
const TORRES=[
 torre({tone:'#eadfca',franja:'#f4eee0',rail:'#6d7472',muro:.2,ventana:'media'}),
 torre({tone:'#c98f6c',franja:'#f0e6d3',rail:'#f0ebdf',muro:.3,ventana:'media'}),
 torre({tone:'#efe9dc',franja:'#d8c3a2',rail:'#8b8f8c',muro:.62,ventana:'vidrio',chica:['media','cerrada','media']}),
 torre({tone:'#e4cfad',franja:'#f3ead9',rail:'#4a4541',muro:.4,ventana:'vidrio'}),
 torre({tone:'#b9694d',franja:'#efe6d6',rail:'#dfe3e0',muro:.24,ventana:'carbon',chica:['media','carbon','media']})
]
export function medir(block,i,desde=0){
 const cz=block.p.reduce((s,p)=>s+p[1]/block.p.length,0)
 if(cz<2800)return centro(block,i,desde)
 if(block.fronts?.[i])return
 const {length:L,point,levels}=axes(block,i);if(levels<4)return
 const o=point(0,0,0),v=point(0,0,1),cx=block.p.reduce((s,p)=>s+p[0]/block.p.length,0)
 // Las casas de una misma manzana comparten color.
 return TORRES[Math.floor(Math.abs(Math.sin(Math.round(cx/45)*12.9+Math.round(cz/45)*7.3)*43758)%1*TORRES.length)]({L,levels,desde,mar:v[0]-o[0]>.72&&L>4.2})
}
