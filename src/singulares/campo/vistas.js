import {observa} from '../observados.js'
// Casas de campo que el mapa pone fuera de sitio o mezcla con su patio. Contornos leídos
// en la ortofoto PNOA de 2024 (±0,4 m). Las fachadas, de la foto del Catastro si la hay.
const O='Ortofoto PNOA. Fachada estimada',F='Catastro, foto de fachada, y ortofoto PNOA'
const V='Vista de calle de noviembre de 2024 y ortofoto PNOA'
const cal='#f3f1ea',piedra='#b9a98c'
export const casasCampo=observa([
 // 615: caseta gris de piñón escalonado y su aljibe alto.
 {plot:615,source:F,p:[[-1198,-1608.8],[-1193.9,-1607.6],[-1195.4,-1602.3],[-1199.7,-1603.4]],levels:1,h:3.6,acabado:{tone:'#b5b1a7',trim:'#a5a197',b:'P1 v.8',bb:'v.8',azotea:'#dcdcd8',remate:['ático',.6,1]}},
 {plot:615,source:O,p:[[-1194.6,-1615.2],[-1190.4,-1612.6],[-1192.9,-1607.1],[-1197,-1609.4]],levels:1,h:1.7,acabado:{tone:'#c9c4b8',trim:'#dedad0',b:'',bb:'',azotea:'#8f8a55'}},
 // 634: caseta de la bomba, con su torrecilla.
 {plot:634,source:F,p:[[-705.4,-2116.6],[-699.7,-2116.6],[-699.7,-2110.6],[-705.4,-2110.6]],levels:1,h:4.8,acabado:{tone:'#d9cda9',trim:'#b89f86',b:'P1.4#4b4844',bb:'P1.1#47614c',azotea:'#c99f83'}},
 {plot:634,source:F,p:[[-706,-2119.2],[-703.2,-2119.2],[-703.2,-2116.6],[-706,-2116.6]],levels:1,h:7.6,acabado:{tone:'#d3c6a4',trim:'#b89f86',b:'v.8x1.4',bb:'',azotea:'#c99f83'}},
 // 9: casa de hormigón a medio hacer en la sierra.
 {plot:9,source:O,p:[[-5321.7,1314.4],[-5315.5,1317.1],[-5318.6,1323.2],[-5325.3,1321.6]],levels:1,h:3.2,acabado:{tone:'#cbbf9f',trim:'#b9ad8e',b:'N1.2 N1.4',bb:'N1.2',azotea:'#d8c9a4'}},
 // 725: caseta de piedra rojiza con puerta roja, su añadido blanco y el almacén.
 {plot:725,source:F,p:[[-1681.4,1991.8],[-1671.2,1991.8],[-1671.2,1999.1],[-1681.4,1999.1]],levels:1,h:3.3,acabado:{tone:'#c08a72',trim:'#a9785f',obra:'mamposteria',b:'P1.2#8f3436 v.9',bb:'v.8',teja:'ridge',barro:'#b98468'}},
 {plot:725,source:O,p:[[-1671.2,1992],[-1667.4,1992],[-1667.4,1998.8],[-1671.2,1998.8]],levels:1,h:2.7,caras:'fffm',acabado:{tone:cal,trim:'#dcd8cc',b:'P1',bb:'',azotea:'#eceae4'}},
 {plot:725,source:O,p:[[-1685.6,1986.8],[-1681.2,1986.8],[-1681.2,1990],[-1685.6,1990]],levels:1,h:2.5,acabado:{tone:'#cfc9bb',trim:'#bdb7a9',b:'P1',bb:'',azotea:'#eceae4'}},
 // 731: caseta gris de teja; el resto de la finca es patio.
 {plot:731,source:F,p:[[-1463,2324.8],[-1458.3,2324.8],[-1458.3,2331.8],[-1465.4,2331.8],[-1465.4,2328.8],[-1463,2328.8]],levels:1,h:3.2,acabado:{tone:'#aeaaa1',trim:'#9c988f',b:'R1.1 P1',bb:'R1',teja:'hip',barro:'#c99a77'}},
 // 19: cobertizo claro del patio de la nave.
 {plot:19,source:O,p:[[-1573.2,-1929.3],[-1569,-1932.4],[-1564,-1927.8],[-1566.6,-1925.3]],levels:1,h:2.7,acabado:{tone:'#c4c1b8',trim:'#b2afa6',b:'G2.4',bb:'',azotea:'#cdd6da'}},
 // 462: casa baja de cubierta parda con placas.
 {plot:462,source:O,p:[[-1937.6,-3115.2],[-1927.9,-3116.6],[-1924.4,-3108.9],[-1935.2,-3104.6]],levels:1,h:3.4,acabado:{tone:'#e6dcc6',trim:'#cdbf9f',b:'V1.2 P1 V1.2',bb:'V1.2 V1.2',teja:'hip',caida:.12,barro:'#a08a74'}},
 // 510: dos cuerpos de teja y la terraza blanca.
 {plot:510,source:O,p:[[-1976.2,-3202.2],[-1969.7,-3205.2],[-1966.9,-3199],[-1973.4,-3196]],levels:1,h:3.5,caras:'fmfm',acabado:{tone:cal,trim:'#dcd8cc',b:'V1.2 P1 V1.2',bb:'V1.2',teja:'ridge',barro:'#96695a'}},
 {plot:510,source:O,p:[[-1979.5,-3199.6],[-1975.9,-3201.3],[-1973.5,-3196.2],[-1977.1,-3194.5]],levels:1,h:3,caras:'fmff',acabado:{tone:cal,trim:'#dcd8cc',b:'V1.2',bb:'V1',teja:'hip',barro:'#b5533f'}},
 {plot:510,source:O,p:[[-1969.4,-3205.1],[-1964.6,-3207.2],[-1962,-3201],[-1966.7,-3198.8]],levels:1,h:3.1,caras:'fffm',acabado:{tone:cal,trim:'#dcd8cc',b:'V1.2 P1',bb:'V1.2',azotea:'#ecebe8'}},
 // 1016: caseta blanca del Camí Vell, con su tejado rojo muy inclinado.
 {plot:1016,source:F,p:[[-1234.4,4785.7],[-1230.5,4789.3],[-1232.6,4791.8],[-1236.4,4788.3]],levels:1,h:2.1,acabado:{tone:cal,trim:'#a9564a',b:'',bb:'v.5',teja:'ridge',caida:.75,alero:.12,barro:'#b5695c'}},
 // Camí de Juvellús: la casa enlucida con su balcón y, a su lado, la de piedra y la de cal, ya sin tejado.
 {plot:606,source:V,p:[[-1281,-1287],[-1271,-1287],[-1271,-1282.7],[-1281,-1282.7]],levels:2,h:6.2,caras:'ffmf',acabado:{mira:90,tone:'#cfc6b4',trim:'#a9a092',zocalo:['#a39a8b',.7],b:'N1.1@.28',a:'B1.2@.28',bb:'',aa:'',v:'#5a5048',hierro:'#34383a',teja:'ridge',hilera:90,caida:.35,barro:'#b98468'}},
 {plot:16,source:V,p:[[-1279,-1282.6],[-1271,-1282.7],[-1271,-1278.2],[-1279,-1278.2]],levels:2,h:5.9,caras:'mfmf',acabado:{mira:90,tone:'#b98f74',trim:'#a07a62',obra:'mamposteria',b:'',a:'v.6x.9#4b4844',bb:'',aa:'',azotea:'#6b5648'}},
 {plot:15,source:V,p:[[-1286.3,-1278.2],[-1271.1,-1278.2],[-1270.8,-1269.1],[-1286.3,-1269]],levels:2,h:5.5,caras:'mfff',acabado:{mira:90,tone:'#ddd0bf',trim:'#b5896c',obra:'pelado',b:'',a:'v.7x1#4b4844 v.7x1#4b4844',bb:'v.6#4b4844',aa:'v.6x.9#4b4844',azotea:'#6b5648'}},
 // 751: casa blanca de dos plantas con un porche de dos huecos en cada una. La foto del Catastro es de la ruina que había.
 {plot:751,source:V,p:[[-1568.4,1971.1],[-1559.4,1973.1],[-1561.1,1981],[-1570,1979]],levels:2,h:5.8,caras:'fffp',acabado:{mira:102,tone:cal,trim:'#dcd8cc',b:'T3.6 T3.6',a:'T3.6 T3.6',bb:'',aa:'',hondo:2,peto:.95,v:'#6b4a36',teja:'ridge',hilera:102,caida:.2,barro:'#b5704f'}}
])
