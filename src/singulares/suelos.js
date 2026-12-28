// Contornos del mapa que no son un edificio, con su primer vértice y el número de
// vértices. Los usa openCourt (src/civic.js).
export const recintos=[
 '-1182.6,-981.8/4' // el cementerio: un recinto con sus hileras de nichos
]
// Campo: ruinas sin cubierta, balsas, corrales y huertos.
// Dos volúmenes seguidos de la finca 751 empiezan en el mismo punto y van los dos fuera.
export const parejas=['-1564.4,1976.2/5']
export const campoAbierto=[
 '-1564.7,-1924.1/7', // patio de la nave de la finca 19
 '-1289.9,-1265.6/6', // bancal vacío de la finca 5
 '-1915,1596.9/4', // caseta de la finca 758: la ortofoto ya no la tiene y quedaba en el camino
 '-1742.3,-2086.6/8', // caseta de piedra sin techo de la finca 414
 '-2137,1373.6/4', // masía en ruina de la finca 40
 '-1881.5,2106.3/5', // patio con tapia de la finca 39
 '-2067.4,1042.6/47', // corral redondo de la finca 762
 '-1625.1,725.4/4', // balsa de riego de la finca 801
 '42.1,-2105.3/9', // solar con maleza de la finca 1727
 // Casas que el mapa pone fuera de sitio. Las reales van en ./campo/vistas.js.
 '-5332.9,1333.6/8','-1923,-3121.2/4','-1960.7,-3199.4/8','-1202.1,-1602.1/5','-696.4,-2124.2/5','-1666.3,1979.5/7','-1476.7,2334/7','-1237.2,4789.9/4',
 // La fila del camí de Juvellús y la casa nueva de la finca 751.
 '-1286.3,-1271.6/6','-1286.3,-1269/4','-1278.9,-1278.1/5','-1285.8,-1285.5/5','-1564.4,1976.2/5','-1565.3,1980.1/4'
]
// Terrazas, pasos y rampas a ras de suelo que el mapa da como un volumen de una planta.
export const terrazas=[
 '-23.3,2849.3/8','-35,2834/5', // aceras y rampa del hotel de la finca 4236
 '-336.1,3312.9/16', // paso entre los patios del colegio de la finca 3629
 '-650.4,-619.8/9', // acera de la finca 1318
 '-97.6,-1572.7/6','-97.3,-1609.3/21', // jardín y rampa de la finca 1663
 '-4687.4,278.7/4', // ruinas de la finca 216
 '-4568.3,1281.5/4' // balsa de la finca 211
]
export const abiertos=[...recintos,...campoAbierto,...terrazas]
