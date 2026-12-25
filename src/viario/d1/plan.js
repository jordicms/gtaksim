import {bordesEscala} from './pasamanos.js'
import {perfiles,acceso,sustituidas,limites,enD1,aparcamiento,pasos,bocas,guiadas,aceras,completas,chaflanes} from './secciones.js'
import {traza,bodolz,carles,ejes} from './trazas.js'
import {configura} from './calle.js'
import {defensas} from './enlace.js'
import {pretiles} from './farja.js'
import {islas} from './islas.js'
import {elementos} from './elementos.js'
import {dibuja} from './suelo.js'

export const loteD1={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enD1,
 continuous:new Set([586081323,705754432,bodolz]),
 parking:aparcamiento,crossings:pasos,mouths:bocas,corners:chaflanes,walks:aceras,traces:ejes,refine:traza,whole:completas,
 islands:plan=>[...islas,...bordesEscala,...pretiles,...defensas(plan)],
 guided:guiadas,mapped:true,pedestrians:true,
 // V40 y V81–84. Calzada asimétrica. La bici va al este en el
 // brazo norte y al oeste en el sur, siempre sobre asfalto.
 // El camino mide 6,04 m; su ancho base es el del tramo estrecho de ../puntas y ../g1.
 wides:[[24277288,-1,360,600,.82],[24277288,1,360,600,.82],[bodolz,-1,360,401.2,2.54],[34379223,1,453.8,432.5,.49],
   // La angosta calzada frente a la bodega abre hasta 4,11 m
   // en la vuelta a Antonio Puerto, sin variar el eje de la cebra.
   [carles,-1,-1167.46,-1171.7,.365],[carles,1,-1167.46,-1171.7,.365],
   // V88. Arcén cebreado al este del tablero, fuera del carril.
   [173660883,-1,468.2,488.9,1.68]],
 configure:configura,fittings:elementos,draw:dibuja
}
