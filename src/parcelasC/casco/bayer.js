import {finca} from './fachada.js'
// Casilla -6,-3 · Pérez Bayer, La Mar y La Sentinella.
const F='Catastro, foto de fachada de abril de 2017'

// Pérez Bayer, números impares
finca(6107,F,{tone:'#e6dcc3',b:'G3.1#gris',teja:'alero',liso:false})
finca(6106,F,{tone:'#ede0bb',b:'P1.9#pardo R.9 _2',a:'_2 V1x1.1#gris _3',bajo:['#d9cba6',3.1,'mamposteria'],teja:'alero'})
finca(6105,F,{tone:'#e9d9a8',trim:'#f3ecd8',b:'O1.7 V.75x1.1#verde',a:['B2#verde V.7x.95#pardo','Q1.9#pardo _3'],zocalo:['#c9b9a0',.95],marco:'#f3ecd8',teja:'alero'})
finca(6104,F,{tone:'#77766f',trim:'blanco',b:'A1.5#pardo R1.8',a:'B2.1 V1.3#pardo',zocalo:['#d8ccb0',1.05,'travertino'],franja:'blanco',teja:'alero'})
finca(6103,F,{tone:'#efe6bf',trim:'#76767a',b:'D1.05 H1.4#nogal',a:'B2.5',puerta:'nogal',zocalo:['#b9a28c',.5],teja:'alero',aa:'V1.3'})
finca(6102,F,{tone:'#f5f5f1',trim:'#dcdad3',b:'R1.1#blanco V1',bb:'~V1 V1.1 V.8',a:'B2.6',aa:'~V1.1',bajo:['#a8998a'],baranda:'mate',hierro:'aluminio',teja:'hip',tejas:[21846]})
finca(6065,F,{tone:'#f7f7f4',trim:'#8d8f90',a:'~V1.9x1.5#humo v.5',aa:'H2.6#humo',b:'~E2',zocalo:['#5a463c',3,'sillar'],hoja:'vidrio',teja:'hip',tejas:[21740],aire:2.2})
finca(6064,F,{tone:'#eedb97',trim:'#e6d4a4',b:'V1.5#pardo D1',bb:'~V1.2#pardo',a:'~V1.1#pardo',zocalo:['#a5a8a6',1.05,'laja'],hoja:'persiana',v:'pardo',teja:'hip'})
// Pérez Bayer, números pares
finca(6071,F,{tone:'#9c2f41',trim:'blanco',a:['V1.1 Q1.1','~Q1.05'],marco:'blanco',franja:'blanco',bajo:['#41454a'],hoja:'media',teja:'alero'})
finca(6072,F,{tone:'#d9984f',trim:'blanco',b:'_2 S2.9#blanco',remate:['celosia',.7,undefined,'blanco']})
finca(6073,F,{tone:'#96735e',trim:'#8b6a55',obra:'ladrillo',b:'D.95 P1.5#negro',a:'B2.7',aa:'~V1',baranda:'forja'})
finca(6074,F,{vuela:'~H1.2#blanco',tone:'#f0e8c4',trim:'blanco',b:'H1.1#blanco D1.1#blanco',a:'K2.5',mirador:'#f0e8c4',bajo:['#8b4c40',3,'ladrillo'],remate:['barras',.8,4,'negro']})
finca(6075,F,{tone:'#d6a45f',trim:'blanco',b:'P1#negro R1.5',a:'B3.4#blanco',puerta:'tijera',zocalo:['#b3a48c',1,'laja'],remate:['ático',.85],baranda:'forja'})
finca(6076,F,{tone:'#f4f1e8',trim:'blanco',b:'P1#negro v.9',a:'B2.1#pardo _2',teja:'alero'})
finca(6077,F,{tone:'#efe6c8',trim:'#f4efdf',b:'G1.7#verde P.85#negro',a:'B1.9 _2',teja:'alero'})
finca(6078,F,{tone:'#e8d38c',trim:'#f3e7be',b:'P1.1#pardo R1.2 P1.2#pardo',a:'V1.3#pardo B2.1#pardo',zocalo:['#b9ab92',.9,'laja'],baranda:'forja',remate:['ático',.75]})
finca(6079,F,{vuela:'~V1.7x1',tone:'#e2c48f',trim:'blanco',b:'G2.4#aluminio D1#blanco',bb:'~R1',a:'M4',aa:'~V1',mirador:'blanco',bajo:['#7d5c49',3,'alicatado'],
 // El alicatado es solo del frente: a la Mar da un bajo ocre con zócalo más oscuro.
 caras:{'21780/2':{b:'~R.9',aire:3.2,tone:'#cfa56c',extra:{patches:[],dado:['#b98c56',1]}},'21781/2':{extra:{patches:[[.5,17.9,-.5,3.1,'#cfa56c']],dado:['#b98c56',1]}},'21783/3':{extra:{patches:[[.5,4.6,-.5,3.1,'#cfa56c']],dado:['#b98c56',1]}}}})
finca(6268,F,{tone:'#edeae0',trim:'#8c4638',b:'V2.3x1.7#gris P1.4#humo',a:'V2.3x1.5#gris H1.4#aluminio',zocalo:['#75665c',.5],teja:'alero',vueloAlero:.6})
finca(6269,F,{tone:'#c08d62',trim:'blanco',b:'R1#pardo D1.05',a:['_2 B1.7#nogal','_2 v.6#nogal'],marco:'blanco',franja:'blanco',teja:'alero'})
finca(6270,F,{tone:'#cd9657',trim:'#d9a76b',b:'V1.4x.95#pardo P1.1#pardo _2',a:'Q1#pardo B1.7#pardo _2',marco:'blanco',remate:['ático',.55]})
finca(6271,F,{tone:'#d3c08f',trim:'#c02747',a:'B1.9 B1.9',marco:'#c02747',franja:'#c02747',obra:'sillar',hoja:'vidrio',teja:'alero'})
finca(6272,F,{tone:'#ecd6a4',trim:'#e3c890',b:'E1.7 N1.3 E1',extra:{ledges:[[.5,4,3.3,.16,.95]]},remate:['ático',.9]})
finca(6274,F,{tone:'#c9b592',trim:'#9c8770',b:'R1.8 P1#gris P.9#negro',a:['V1.6 B2 v.5','_3 B1.9 _2'],puerta:'vidrio',zocalo:['#bdb1a0',.6],remate:['ático',.5]})
finca(6275,F,{tone:'#f6f4ee',trim:'blanco',b:'P2#pardo',bb:'R1.1',a:'B2.1#verde',zocalo:['#d6d3c6',1,'alicatado'],puerta:'portal',remate:['ático',.4]})
// La Mar y La Sentinella
finca(6069,F,{tone:'#9a7c64',trim:'#a98e78',obra:'ladrillo',a:'~V1.2',aa:'~V1.2',bajo:['#b9c39b'],b:'~E1.8',bb:'~E1.8',teja:'alero',hoja:['media','persiana'],
 caras:{'21752/1':{a:'T1.6'},'21752/0':{a:'T3.4 V1'}}})
finca(6068,F,{tone:'#d8d8d4',trim:'#c9c9c4',b:'R1.1#blanco P1.1#blanco',a:['V.9x.9 B1.9','V1.9x.6'],zocalo:['#33353a',2.9,'sillar'],teja:'alero'})
finca(6067,F,{tone:'#efeadb',trim:'#d7c7a2',b:'_2 G1.7#gris _2',a:['v.9 v.9','H1.7#humo'],aa:'~V1.2',bajo:['#d6c39a',2.9,'travertino'],baranda:'mate',teja:'alero'})
finca(6066,F,{tone:'#ecdfbd',trim:'#e9dcc0',a:'M4.6',bb:'V1.2',mirador:'#e6d3b4',teja:'alero'})
finca(6267,F,{tone:'#b3a596',trim:'#cbbca9',obra:'ladrillo',b:'~G2.6#gris',bb:'~P1#pardo V1.2',a:'~H1.1#pardo',aa:'~V1.2#pardo',bajo:['#c78f70'],teja:'alero',hierro:'pardo'})
finca(6175,F,{tone:'#a9a9a4',trim:'#b8b7b0',b:'R1.5',a:'T2.6 _2',hondo:1.6,pared:'#8b4a3b',remate:['barras',.8,3,'claro']})
