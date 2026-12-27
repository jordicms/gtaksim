// El Pont de Ferro: el tramo de la vía vieja que cruza la avenida de Barcelona. Celosía de
// hierro roja sobre dos estribos de piedra en cuña, con su balasto y sus carriles. La planta
// sale de la ortofoto del PNOA; las alturas, de las fotos de calle, son estimadas.
export const suelo=13.4,ALTO=4.7
export const estribos=[
 {p:[[-860.4,-582.6],[-858.6,-582.2],[-857.3,-568.6],[-863.4,-561.1],[-865.6,-562.2],[-870.2,-566.6]],acero:[]},
 // Al sur la piedra acaba en chapa de acero corten.
 {p:[[-856.2,-551.6],[-855.6,-541.8],[-861.9,-527.2],[-864.4,-528.4],[-867.4,-538.6],[-863.2,-545]],acero:[1,2,3]}
]
// Césped de las dos isletas, con el bordillo blanco y negro por fuera.
export const cespedes=[
 [[-857,-552.6],[-853.6,-551.4],[-850.8,-547.5],[-849.6,-542],[-849.4,-536],[-850.8,-529.5],[-854.3,-522.7],[-859.5,-517.5],[-866.2,-513.9],[-874,-513.3],[-877.9,-516],[-879.4,-520],[-877,-525.7],[-874.2,-531.8],[-870.8,-538.9],[-867.3,-544.6],[-864.6,-548.5]],
 [[-873.4,-587],[-859,-588],[-852.6,-586.8],[-853.4,-580],[-856.6,-573],[-857.6,-569],[-863.6,-561.6],[-867,-558.4],[-870.6,-559.6],[-871.6,-567],[-872.6,-577]]
]
// Los tres pinos grandes y las bolas de seto.
export const pinosPont=[[-871.5,-521.5,11,1],[-866.8,-517.8,9.5,.95],[-868.4,-561,10,.95]]
export const setos=[[-851.9,-541.8],[-854.8,-584.8]]
export const solidosPont=()=>[...estribos.map(({p})=>({p})),...pinosPont.map(([x,z])=>({p:[[x-.3,z-.3],[x+.3,z-.3],[x+.3,z+.3],[x-.3,z+.3]]}))]
export const pont={x:-860,z:-556}
