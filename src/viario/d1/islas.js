import {move} from '../../geo.js'

// Jardín central, isla oriental y prolongación de la mediana de Castelló.
// Ortogonal al eje de llegada del polideportivo, no al norte del mapa.
export const centro=[-1042.22,580.07],giro=.683
export const elipse=(t,f=1)=>move(centro,giro,15.63*f*Math.cos(t),10.37*f*Math.sin(t))
export const jardin=Array.from({length:44},(_,i)=>elipse(i*Math.PI/22))
export const este=[[-1033.8,602.13],[-1022.35,590.43],[-1020.52,590.96],
 [-1018.76,597.91],[-1016.96,611.44],[-1018.38,614.83],[-1020.02,614.27]]
export const mediana=[[-1039.42,552.37],[-1033.18,526.89],[-1028.95,512.1],
 [-1028.25,517.74],[-1026.12,538.57],[-1024.38,554.63],[-1034.48,553.63]]
export const cierva=[
 [[-1188.42,616.33],[-1185.82,618.96],[-1182.69,625.17],[-1182.71,629.06],
   [-1184.35,628.13],[-1188.64,621.14]],
 [[-1179.07,620.89],[-1171.66,622.76],[-1176.44,626.1],[-1178.27,626.56]],
 [[-1190.61,629.84],[-1186.51,633.1],[-1190.93,637.91]]
]
export const islas=[jardin,este,mediana,...cierva]
