// Generado por scripts/calleviva/hueco.mjs. No editar.
// Coches de la ortofoto que, con la calzada del juego, no dejaban pasar a otro: el centro
// de cada uno en la línea de su fila. Unos caben si se arriman a su bordillo.
export const arrimados=[[-74.7,2838.2],
 [-69.5,2839.6],
 [-79.8,2836.8],
 [-59.2,2842.4],
 [16.9,2882.8],
 [-90.2,2833.9],
 [-85,2835.3],
 [-121.2,2825.5],
 [-116.1,2826.9],
 [-110.9,2828.3]]
// Estos no dejan paso ni arrimados y se quitan.
export const estrechos=[[-766.4,2031.6],
 [-759.8,2011.6],
 [-755.6,1999.1],
 [-752.1,1988.6],
 [-2855.5,2436.3],
 [50.1,2928.7],
 [53.3,2933.5],
 [56.4,2938.3],
 [59.5,2943],
 [569.4,3753.1],
 [577.3,3765.5],
 [580.1,3770],
 [583,3774.6],
 [585.8,3779.1],
 [-2709.6,3122.1],
 [558.5,3735.9],
 [-163.1,3080.4],
 [-162,3075.2]]
const esta=lista=>([x,z])=>lista.some(q=>Math.hypot(q[0]-x,q[1]-z)<.5)
export const arrimado=esta(arrimados),cierraElPaso=esta(estrechos)
