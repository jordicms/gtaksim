import {finca,F} from './taller.js'
// Casilla -3,2 · Gladiol, Boniche y Jaume I: villas con jardín.
const teja={teja:'hip',caida:.17,alero:.5}
const cal='#f4f2ea'

finca(5283,F,{tone:'#b9bab5',trim:'#e9e7e0',b:'R1.4#blanco R1.4#blanco D1.1#blanco',bb:'~R1.4#blanco',bp:'~V1.3#blanco P1#blanco',reja:'blanco',marco:'#f4f2ea',marcoBajo:'#f4f2ea',...teja,vol:{18655:{b:'S2.5#blanco',bb:'S2.5#blanco',teja:undefined,liso:true}}})
finca(5285,F,{tone:'#e9ddc2',trim:'#7a5640',b:'V1.4#pardo P1.2#pardo V1.4#pardo',a:'B2.6#pardo V1.3#pardo',bb:'~V1.3#pardo',aa:'~V1.3#pardo',bp:'~V1.3#pardo P1#pardo',ap:'~V1.2#pardo',hoja:'mallorquina',...teja,alero:.65,vol:{18657:{a:'V1.1#pardo V1.1#pardo',ap:'V1.1#pardo'}},bajos:{b:'W6',teja:'lean',caida:.13}})
finca(5286,F,{tone:'#e0c08c',trim:'#efe3c8',b:'V1.3#blanco P1.1#nogal V1.3#blanco',a:'B2.6#blanco V1.3#blanco',bb:'~V1.3#blanco',aa:'~V1.3#blanco',bp:'~V1.3#blanco P1#nogal',ap:'B2.4#blanco V1.2#blanco',baranda:'balaustre',hierro:'#efe3c8',...teja,bajos:{b:'W2.4',bp:'W2.4',teja:'lean',caida:.14}})
finca(5462,F,{tone:cal,trim:'#ddd4c1',b:'V1.6#blanco D1.1#nogal V1.6#blanco',a:'V1.4#blanco B2.6#blanco',bb:'~V1.4#blanco',aa:'~V1.3#blanco',bp:'~V1.3#blanco P1#nogal',ap:'~V1.2#blanco',zocalo:['#cbb58f',1,'mamposteria'],hierro:'negro',...teja,bajos:{b:'W3',bp:'W6',teja:'lean',caida:.13}})
finca(5465,F,{tone:cal,trim:'#e2dac8',b:'V1.4#nogal P1.1#nogal V1.4#nogal',a:'V1.3#nogal V1.3#nogal',bb:'~V1.3#nogal',aa:'~V1.2#nogal',bp:'~V1.3#nogal P1#nogal',ap:'~V1.2#nogal',hoja:'mallorquina',...teja,bajos:{b:'W5',bb:'~V1.4#nogal',teja:'hip',caida:.14,alero:.45}})
finca(5467,F,{tone:'#f5f4ef',trim:'#e4e1d8',b:'H3#carbon H3#carbon',a:'H2.6#carbon H1.2#carbon',bb:'~H2.2#carbon',aa:'~V1.8x1.1#carbon',bp:'~V1.4#carbon P1#carbon',ap:'~V1.4#carbon',hoja:'vidrio',liso:true,azotea:'#d9d6cd',bajos:{b:'H3#carbon',bb:'~H2.2#carbon'}})
finca(5468,F,{tone:'#cf8f82',trim:'#f0e6d9',b:'V1.4#blanco P1#blanco V1.4#blanco',a:'V1.2#blanco B2.2#blanco V1.2#blanco',bb:'~V1.3#blanco',aa:'~V1.2#blanco',bp:'~V1.3#blanco P1#blanco',ap:'~V1.2#blanco',hoja:'mallorquina',hierro:'blanco',marco:'#f0e6d9',marcoBajo:'#f0e6d9',...teja,bajos:{b:'W6',teja:'lean',caida:.14,alero:.4}})
