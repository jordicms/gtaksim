import {finca} from './fachada.js'
// Casilla -5,-4 · l'Albereda, final de Sant Tomàs, Barcelona y Carta Pobla.
const F='Catastro, foto de fachada de abril de 2017'

for(const cp of [1106,1115])finca(cp,F,{tone:'#ecd77f',trim:'#f3efe4',b:cp===1106?'R1.9x1.5#blanco A1.8#negro R1.2x1.7#blanco R1.2x1.7#blanco':'R1.4#blanco P1.2#negro',a:cp===1106?'~V1.1x1.8#pardo':'V1.1x1.7 V1.1x1.7',marco:'blanco',reja:'blanco',hoja:'mallorquina',v:'#7a4b34',zocalo:['#b8a184',.85,'mamposteria'],...(cp===1106?{teja:'alero',vueloAlero:.35}:{remate:['barras',.6,undefined,'claro']})})
finca(1105,'Catastro, foto de fachada de 2020 o posterior',{tone:'#f3f2ef',trim:'#e5e4e0',b:'V1.8x.9 N1.3',a:'T3.6',hondo:1.6,dentro:'#e9e4da',baranda:'mate',hierro:'#dcdedd',liso:true,hoja:'vidrio',remate:['ático',.5]})
finca(1104,F,{tone:'#dfd5c6',trim:'#cfc3b2',b:'N1.6',a:'V1.3x1.1#carbon B2.8#carbon V1.2x1.1#carbon',aa:'~V1.3#carbon',hoja:'vidrio',v:'carbon',baranda:'mate',hierro:'#8d7253',vuelo:.8,remate:['ático',.9]})
finca(1103,F,{tone:'#5a5c5e',trim:'#47494b',obra:'pizarra',b:'~v.9',bb:'~V1.1',liso:true})
finca(1102,F,{tone:'#d19c2b',trim:'#bd8a22',b:'_9',bb:'_3 D.9#pardo _3',obra:'pelado',liso:true})
finca(1109,F,{tone:'#bcb173',trim:'#a69b60',b:'P1#gris D1.3#claro V1.1x1.6#pardo',remate:['ático',.65],zocalo:['#a79c69',.5]})
finca(1108,'Catastro, foto de fachada de 2022 o posterior',{tone:'#f0efec',trim:'#c9c8c4',b:'P1.2#carbon V1.7x1.4#carbon',a:'T3.6',hondo:1.2,dentro:'#d5d3ce',baranda:'mate',hierro:'#cfd6d6',hoja:'vidrio',v:'carbon',liso:true,franja:'#a5a4a0',remate:['ático',.5]})
finca(1107,F,{tone:'#e5b29c',trim:'#cf9265',b:'P1.1#granate R1.3x1.5#pardo',a:'M2.6',mirador:'#cd9a6b',zocalo:['#a97b60',.9],remate:['celosia',.8,undefined,'#d9a084']})
finca(1135,F,{tone:'#b2afa6',trim:'#9a968c',b:'D1#gris',liso:true,azotea:'#8f857a'})
// El restaurante y el supermercado ya tenían su frente; solo faltan los lados.
finca(1237,F,{tone:'#f1f1ed',trim:'#dfded8',b:'~H2.6#blanco',bb:'~H2.6#blanco',bp:'~V1.6x.8#blanco',hoja:'vidrio',liso:true,azotea:'#9fa3a3'})
finca(1239,F,{tone:'#efeee9',trim:'#d9d3c6',b:'~V2.6x.9#blanco',bb:'~V2.6x.9#blanco',a:'~H3#blanco',aa:'~H3#blanco',bp:'~V2.4x.8#blanco',ap:'~V2.8x1.2#blanco',hoja:'vidrio',hueco:3,aire:2.2,liso:true,azotea:'#d9d6cc'})
const teja={teja:'hip',caida:.17,alero:.45}
finca(1264,F,{tone:'#ecc9a0',trim:'#f1ddbd',b:'V1.4#blanco D1.2#blanco V1.4#blanco',a:'V1.8x1.1#blanco T2.4',bb:'~V1.4#blanco',aa:'~V1.3#blanco',bp:'~V1.4#blanco D1#blanco',ap:'~V1.3#blanco',baranda:'balaustre',hierro:'blanco',dentro:'#ecc9a0',hoja:'persiana',...teja,bajos:{b:'W3',bp:'~V1.2#blanco',porche:2.2,teja:'hip',caida:.14,alero:.3}})
finca(1238,F,{tone:'#d6a336',trim:'#8c3330',b:'H3.2#blanco A1.1#blanco',a:'V1.3#blanco V1.3#blanco',bb:'~V1.4#blanco H2.4#blanco',aa:'~V1.3#blanco',bp:'~V1.4#blanco P1#blanco',ap:'~V1.3#blanco',hoja:'mallorquina',franja:'#8c3330',...teja,
 vol:{782:{tone:'#b75a45'},784:{tone:'#efe9dc',trim:'#efe9dc'},785:{tone:'#ecd3ab'},786:{tone:'#efe9dc'},781:{tone:'#e6c79c'},787:{b:'W3'}}})
