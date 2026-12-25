// Cierres de los edificios grandes. F: visto en la foto del Catastro. E: estimado.
// `linea`: vértices del linde o de la ortofoto; `puertas`: [x, z, tipo], con C de coche,
// G ancha y p de persona. La medida sale de scripts/parcelas-h-este/sueltas-lindes.mjs.
const cal='#f8f6f0',rojo='#c2382f',tapa='#e9e6dd'
// Muro encalado con barandilla de tubo rojo, como en la foto de la N-340.
const lacus={muro:[.913,.313,cal],reja:[1.113,'barras',rojo,1.913],pilar:[.113,1.913,rojo,rojo,undefined,2.6],hoja:[rojo,'barras',1.813]}
const tapia={muro:[2.313,.313,cal],jamba:[.513,2.813,'#dcaea4',tapa],hoja:['#4f5a55','barras',2.213]}
export const vallas=new Map([
 [740,{source:'F',st:lacus,linea:[[-1262.3,2134.3],[-1265,2234.4],[-1270.1,2281.9],[-1274.3,2324.3],[-1281,2330.4],[-1283.3,2332.5],[-1354.6,2328.8],[-1406.7,2326.8],[-1447.5,2325.4]],puertas:[[-1332,2330,'G']]}],
 // Escuela infantil: las tablas de colores van en ./escuela.js y aquí, lo que cierra el paso.
 [3943,{source:'F',st:{muro:[.093,.053,'#f4f3ee'],reja:[.713,'barras','#f4f3ee',.813],hoja:['#f4f3ee','barras',.913]},linea:[[-1006.7,2557.6],[-1013.2,2581.3],[-1009.5,2588],[-1000.4,2590.7]],puertas:[]}],
 // Tapia de levante del cementerio, con su portada rosada. Al norte y a poniente cierran los nichos.
 [12,{source:'E',st:tapia,linea:[[-1155.8,-1064.9],[-1151.4,-1047.6],[-1144.9,-1019.8]],puertas:[[-1153.8,-1056.6,'c',true],[-1147.5,-1030.6,'c',true]]}]
])
