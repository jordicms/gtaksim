// Contornos del mapa que no son un edificio, con su primer vértice y el número de
// vértices. Los usa openCourt (src/civic.js).
export const recintos=[
 '-1182.6,-981.8/4' // el cementerio: un recinto con sus hileras de nichos
]
// Campo: ruinas sin cubierta, balsas, corrales y huertos.
export const campoAbierto=[
 '-1564.7,-1924.1/7', // patio de la nave de la finca 19
 '-1289.9,-1265.6/6', // bancal vacío de la finca 5
 '-1286.3,-1271.6/6','-1286.3,-1269/4', // corral en ruina de la finca 15
 '-1742.3,-2086.6/8', // caseta de piedra sin techo de la finca 414
 '-2137,1373.6/4', // masía en ruina de la finca 40
 '-1881.5,2106.3/5', // patio con tapia de la finca 39
 '-2067.4,1042.6/47', // corral redondo de la finca 762
 '-1625.1,725.4/4', // balsa de riego de la finca 801
 '42.1,-2105.3/9', // solar con maleza de la finca 1727
 // Casas que el mapa pone fuera de sitio. Las reales van en ./campo/vistas.js.
 '-5332.9,1333.6/8','-1923,-3121.2/4','-1960.7,-3199.4/8','-1202.1,-1602.1/5','-696.4,-2124.2/5','-1666.3,1979.5/7','-1476.7,2334/7'
]
export const abiertos=[...recintos,...campoAbierto]
