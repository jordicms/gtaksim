import {finca} from './obra.js'
// Casilla -3,3 · Gran Avinguda Jaume I y las villas entre la avenida, Joanot
// Martorell y Romerets.
const F='Catastro, foto de abril de 2017, ortofoto PNOA de 2024 y vista de calle de noviembre de 2024'
const blanca={tone:'#f2f0e9',trim:'#dcd9d0',v:'blanco',hoja:'persiana'}

finca(5173,F,{...blanca,b:'V1.1x1.2#blanco V1.1x1.2#blanco',bp:'~V1.3#blanco P1#nogal',teja:'hip',caida:.14,alero:.413,barro:'#cb7d52'})
finca(5174,F,{...blanca,b:'V1.5x1#nogal _1 V1.5x1#nogal',bb:'V1.4#nogal P1.1#nogal',bp:'~V1.4#nogal',hoja:'mallorquina',v:'#9a6238',teja:'ridge',caida:.15,alero:.587,barro:'#a58270',zocalo:['#b09a80',.8,'mamposteria']})
finca(5175,F,{tone:'#ede4c9',trim:'#f3efe2',b:'H2.2#nogal V1.6#granate',bb:'H2.2#nogal',bp:'~V1.3#granate',hoja:'mallorquina',v:'#7c3130',teja:'ridge',caida:.15,alero:.613,barro:'#8d7263',zocalo:['#a86a50',.5,'ladrillo'],vol:{18080:{b:'G2.4#aluminio',teja:undefined,liso:true}}})
// Tres bloques de viviendas pareadas de 2010, cubos blancos con cajas de
// celosía parda y cuerpo de cubierta retirado.
finca(5176,F,{tone:'#f3f3f0',trim:'#dfe0dd',b:'H2.6#carbon V1.4#carbon H2.6#carbon',a:'M3.2#pardo V1.2x1.6#carbon M3.2#pardo',bb:'~H2.4#carbon',aa:'V1.2#carbon M2.4#pardo',bp:'~H2.4#carbon v.6x1.4 V1.4#carbon',ap:'~V1x1.6#carbon v.6x1.6',mirador:'#5e4334',fondo:.413,hoja:'vidrio',v:'carbon',liso:true,remate:['ático',.313],azotea:'#cfd0cc'})
finca(5177,F,{tone:'#e2c08d',trim:'#ead0a3',b:'~V1.6#nogal',bp:'~V1.7#nogal H2#nogal',hoja:'mallorquina',v:'#8f5a35',teja:'hip',caida:.17,alero:.713,barro:'#c99a78',hueco:2.013})
finca(5178,F,{...blanca,mira:90,b:'V2.4x1.2#pardo H2.4#pardo V2.4x1.2#pardo',bp:'~V1.7#pardo H1.8#pardo',v:'#6b5140',teja:'hip',caida:.16,alero:.687,barro:'#a98a78',zocalo:['#b3a58c',.7,'mamposteria'],cocheras:{18093:{chapa:'#50635b',postes:'#56675f',n:2}}})
finca(5180,F,{tone:'#e0ad82',trim:'#eed7b2',b:'V1.6#blanco P1.1#blanco',a:'V1.2#blanco V1.5#blanco',bb:'~V1.4#blanco',aa:'~V1.2#blanco',bp:'~V1.5#blanco',ap:'V1.1#blanco T4 V1.1#blanco',baranda:'mate',hierro:'#a96b4e',hoja:'mallorquina',v:'blanco',teja:'hip',caida:.17,alero:.613,barro:'#ab8d74',marco:'#eed7b2',franja:'#eed7b2',vol:{18098:{b:'S3.6#blanco',teja:'hip',caida:.15}}})
finca(5183,F,{tone:'#eee7d0',trim:'#c9ad8d',b:'R1.7x1.5#blanco R1.2x1.4#blanco',bb:'~R1.4x1.4#blanco',bp:'~R1.4x1.4#blanco H2#pardo',reja:'blanco',hoja:'media',teja:'hip',caida:.15,alero:.413,barro:'#c9764c',zocalo:['#8a5e4b',.4]})
finca(5184,F,{...blanca,b:'L1.1#nogal L1.1#nogal H1.4#carbon L1.1#nogal L1.1#nogal',bb:'~L1.1#nogal H1.2#carbon',bp:'~H2.2#carbon V1.4#carbon',p:'#8a623f',v:'carbon',teja:'alero',vueloAlero:.587,barro:'#c98f6d',liso:true,remate:['ático',.587],azotea:'#d3cfc5',extra:{}})

finca(5286,F,{tone:'#e2b13f',trim:'#efe4c9',b:'~V1.4#pardo',bp:'~V1.4#pardo H1.6#pardo',ap:'~V1.2#pardo Q2.4#pardo',baranda:'balaustre',hierro:'blanco',hoja:'mallorquina',v:'#6b4a36',teja:'hip',caida:.17,alero:.613,barro:'#a98f79'})
finca(5287,F,{tone:'#f1f0ec',trim:'#dfddd6',b:'H1.6#nogal P1.2#nogal',bp:'~L1.2#nogal V1.6#nogal',ap:'~L1.1x1.7#nogal V1.2#nogal',p:'#8a5b41',hoja:'mallorquina',v:'#8a5b41',liso:true,visera:[.363,.513,'#efeeea'],azotea:'#dcdad3'})
finca(5289,'Catastro, foto de noviembre de 2023, ortofoto PNOA de 2024 y vista de calle de noviembre de 2024',{tone:'#f5f5f3',trim:'#54585a',b:'H3.4#carbon H2.4#carbon',a:'H1.6#carbon H1.4#carbon',bb:'H2.6#carbon',aa:'~H1.4#carbon',bp:'~H2.2#carbon',ap:'~V1.2#carbon H1.4#carbon',hoja:'vidrio',v:'carbon',liso:true,azotea:'#cdcecb',remate:['ático',.313],
 bajos:{b:'~N2.6',bb:'~N2.6',bp:'~N2.6',remate:['mate',.913,1,'#a9c4cc'],visera:[.613,.187,'#54585a']}})
