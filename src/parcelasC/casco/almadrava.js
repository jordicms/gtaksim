import {finca} from './fachada.js'
// Casilla -1,-3 · Bernat Artola y La Corte. El Barco (23) ya estaba medido.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const teja={teja:'hip',caida:.16,alero:.55,minimo:.6}

finca(1361,F,{mira:88,tone:'#f4f1e9',trim:'#e6dfd0',b:'V1.2#claro P1.3#claro V1.2#claro',a:'V1 V1 V1',bb:'~V1.2',aa:'~V1.1',bp:'~V1.2 P1',ap:'~V1.1',remate:['ático',1,2],bajos:{b:'W6',porche:2.4,teja:'lean',remate:undefined,caida:.1}})
finca(1362,F,{mira:88,tone:'#f2efe8',trim:'#dcd5c7',b:'~H1.8#blanco P1.2#blanco',bb:'~H1.8#blanco',bp:'~V1.3 P1',...teja,caida:.13})
finca(1363,F,{mira:88,tone:'#e9cf6d',trim:'#f0dc8f',b:'W3.4 W3.4',bb:'~V1.2',a:'T4 T4',aa:'~V1.2',bp:'~V1.3 P1',ap:'~V1.2',porche:1.9,hondo:1.9,baranda:'mate',hierro:'#c9d6d3',dentro:'#c99a63',hoja:'persiana',azotea:'#a7a7a3'})
finca(1364,F,{mira:88,tone:'#f3f1ea',trim:'#dfd6c3',b:'W10',bb:'~R1.4#ocre',bp:'~V1.3 P1',porche:2,v:'ocre',p:'negro',...teja,caida:.12,bajos:{b:'W5 W5'}})
finca(1365,F,{mira:88,tone:'#cda55b',trim:'#b88f48',b:'W7',a:'~V1.1#verde',bb:'~V1.2#verde',aa:'~V1.1#verde',bp:'~V1.2#verde P1',ap:'~V1.1#verde',hoja:'mallorquina',v:'verde',...teja,bajos:{b:'W7',teja:'lean',caida:.1,porche:2}})
// Sus terrazas medidas sustituyen a las deducidas de data/balconadas.json.
finca(1366,F,{tone:'#f2f0ea',trim:'#dddacf',b:'~N2.6 V1.4',bb:'~V1.4',a:'~T5',aa:'~V1.3 T3.4',bp:'~V1.4',ap:'~V1.3 T3.2',baranda:'barras',hierro:'claro',dentro:'#e6e2d8',hondo:1.6,aire:.7,hueco:1.5,azotea:'#b3674f',liso:true,extra:{ownTerraces:true},caras:{'1343/2':{extra:{ownTerraces:true}}}})
finca(1368,F,{mira:88,tone:'#e6d3a5',trim:'#51424b',b:'~A1.9#pardo',bb:'~A1.9#pardo',a:'~L1.7#5b4a53',aa:'~L1.7#5b4a53',bp:'~A1.8#pardo',ap:'~L1.6#5b4a53',aire:.5,hueco:.7,...teja,alero:.7,extra:{},bajos:{teja:'hip',caida:.12,b:'~A1.9#pardo'}})
finca(1369,F,{tone:'#e6d3a5',trim:'#d3bf8d',b:'~V1.2 P1',liso:true})
finca(1367,F,{mira:88,tone:'#ece8dd',trim:'#f4f2ec',b:'H2.6 P1 H2.6',a:'T5 T5',bb:'~V1.4 P1',aa:'~V1.3',bp:'~V1.4 P1',ap:'~V1.3',hondo:1.8,peto:.75,hierro:'pardo',dentro:'#a5684a',hoja:'vidrio',...teja,caida:.1,bajos:{b:'W3.6 W3.6',teja:'lean',caida:.08}})
finca(1324,'Catastro, foto de fachada de 2023 o posterior',{tone:'#f4f2ec',trim:'#e5dfd1',b:'A1.7x2 A1.7x2',a:'A1.3',bb:'V1.5#negro P2#negro V1.5#negro',aa:'~V1.3#negro',bp:'~V1.4#negro P1#negro',ap:'~V1.3#negro',hoja:'media',v:'negro',p:'negro',...teja,bajos:{teja:'hip',caida:.17,b:'V1.7#negro P1.8#negro V1.7#negro'}})
finca(1371,F,{tone:'#e6cf93',trim:'#d6a94b',b:'~N2.6 V1.4',bb:'~V1.4',a:'~T4.2 V1.3',aa:'~T3.6 V1.3',bp:'~N2.4 V1.4',ap:'~T3.8 V1.3',hierro:'claro',dentro:'#efe2bb',hondo:1.5,aire:.8,hueco:1.2,franja:'#c98f3f',liso:true,azotea:'#b9a78a'})
finca(1370,'Catastro, foto de fachada de 2024 o posterior',{tone:'#f5f3ee',trim:'#e5e2da',b:'~H3',a:'~H1.3 L1.2#pardo',bb:'~H2.6',aa:'~V1.4 L1.1#pardo',bp:'~H2.4',ap:'~H1.3 L1.2#pardo',hoja:'vidrio',v:'carbon',aire:.7,hueco:.9,liso:true,azotea:'#d5d2c9',bajos:{},vol:{1359:{b:'~H3',tone:'#5d4a41'}}})
finca(1348,F,{tone:'#f0ede4',trim:'#ddd6c6',b:'~V1.5x1.2 P1.4',a:'~V1.5x1.2',bb:'~V1.4',aa:'~V1.4',bp:'~V1.4 P1',ap:'~V1.4',hoja:'media',...teja,teja:'ridge',caida:.2,minimo:.5})
