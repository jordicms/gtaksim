import {finca} from './fachada.js'
// Casilla -5,-3 · casas aisladas del Clot, Carta Pobla y Violant 57.
const F='Catastro, foto de fachada, y ortofoto PNOA'

finca(1236,F,{tone:'#e3d6bb',trim:'#cdbd9d',b:'~V1.1#pardo',bb:'~V1.1#pardo',a:'~V1.1#pardo B1.8#pardo',aa:'~V1.1#pardo',bp:'~V1.1#pardo A1.6',ap:'~V1.1#pardo',v:'pardo',hoja:'mallorquina',puerta:'mallorquina',teja:'hip',minimo:.8,aire:2.2,hueco:2.6,cota:null,
 vol:{774:{tone:'#c9a678',obra:'mamposteria',teja:undefined,remate:['ático',.6]}}})
finca(1267,F,{tone:'#b7604c',trim:'#e9dfc8',b:'~V1.4#blanco W3',a:'B3#blanco V1.3#blanco',bp:'~V1.3#blanco P1',ap:'~V1.3#blanco',puerta:'persiana',v:'blanco',baranda:'balaustre',hierro:'hueso',teja:'hip',minimo:.78})
finca(6245,'Catastro, foto de fachada de 2018 o posterior',{tone:'#f4f3ef',trim:'blanco',b:'~L2.6#pardo H1.8',bb:'~L2.6#pardo',a:'L3#pardo H3.2#negro',aa:'L3#pardo H3.2#negro',bp:'~H2.4',ap:'~H2 V1.4',hoja:'vidrio',v:'carbon',liso:true,bajo:['#8a5a3c',3,'liston'],azotea:'#e4e3df'})
finca(6252,'Catastro, foto de fachada de 2020 o posterior',{tone:'#e1d7c6',trim:'#e1d7c6',b:'~V1.4#carbon',a:'V1.4#carbon H1.7',bp:'~H2.2',ap:'~V1.5#carbon',hoja:'vidrio',v:'carbon',liso:true})
finca(6231,F,{tone:'#f3eee1',trim:'#fbfaf5',b:'~H2.8 _1',a:'~H2.8 _1',bp:'~H2.6',ap:'~H2.4',hoja:'vidrio',v:'carbon',liso:true,hueco:3.2,azotea:'#a9a8a3'})
