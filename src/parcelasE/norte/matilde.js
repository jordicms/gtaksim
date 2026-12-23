import {finca} from './taller.js'
// Casilla -4,7 · Ferrocarril, Matilde Salvador, Xarq Al-Andalus y Jordi de
// Sant Jordi.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const varios=(ids,o)=>Object.fromEntries(ids.map(i=>[i,o]))
const ocre={tone:'#cfa169',trim:'#ead9b9'},crema={tone:'#e9dcc2',trim:'#f3ecdc'},blanca={tone:'#f1eee6',trim:'#e4ddcd'},siena={tone:'#c98f63',trim:'#ead2b3'}

// Villas de los tres pasajes. Las del paseo salen en las fotos; el color de
// las interiores se reparte entre esos mismos tonos.
finca(4812,F,{...crema,mira:180,b:'V1.5x1.2#blanco P1#blanco',bb:'~V1.4x1.2#blanco',bp:'V1.4x1.2#blanco P1#blanco V1.4x1.2#blanco',a:'~V1.4x1.2#blanco',aa:'~V1.2x1.1#blanco',ap:'~V1.3x1.1#blanco',hoja:'persiana',teja:'ridge',caida:.19,alero:.45,barro:'#dbc4aa',
 salta:[16136,16137,16140,16142,16138,16147,16160],
 bajos:{...crema,b:'~N3#6d6252',bb:'~N3#6d6252',bp:'~N2.8#6d6252',teja:'ridge',caida:.17,barro:'#dbc4aa'},
 vol:{...varios([16141,16139,16159,16162],ocre),...varios([16145,16148,16151,16149,16135,16134],blanca),...varios([16154,16164,16167],siena),...varios([16143,16144,16161,16163,16165],{tone:'#dcb98a',trim:'#efe2c8'}),...varios([16166],ocre),
  ...varios([16155,16163,16165,16167,16168],{b:'',bb:'',bp:'P1#blanco',teja:'lean',caida:.2}),
  16162:{b:'',bp:'~N2.2#6d6252',ap:'T2.6',baranda:'balaustre',hierro:'blanco',hondo:1,...ocre}}})

// Pareadas de ladrillo blanco sobre el jardín común. Las cuatro que dan a
// Ferrocarril conservan su modelo a mano.
const blanco={tone:'#f3f2ed',trim:'#b3b5b4',obra:'ladrillo',hoja:'lamas',v:'carbon',hierro:'#c5dcdf',baranda:'mate',liso:true,azotea:'#c4c4c0'}
finca(4813,F,{...blanco,mira:90,b:'V1.9x1.5#carbon P1.1#pardo V1.4x1.5#carbon',bb:'V1.9x1.5#carbon P1.1#pardo',bp:'H1.6#carbon H1.6#carbon H2#carbon',a:'L3.6x1.9#a9825a V1.9x1.5#carbon',aa:'V1.8x1.5#carbon L3.4x1.9#a9825a',ap:'T3.2 H1.6#carbon H1.6#carbon H1.8#carbon',hondo:1.5,dentro:'#e9e8e3',remate:['ático',.35,2],
 salta:[16169,16170,16171,16172,16173,16174,16175,16176,16177,16178,16179,16180,16181,16182,16183,16184,16185,16186,16187,16191,16194,16195,16198,16200],
 bajos:{b:'~N2.6#4c5054',bb:'~N2.6#4c5054',bp:'~N2.6#4c5054',obra:undefined,tone:'#c3c4c1',remate:undefined},
 vol:varios([16197,16201,16214,16215],{b:'S3#474d53',bb:'S3#474d53',bp:'~v.8x.5',obra:'ladrillo',tone:'#f3f2ed'})})
finca(4836,F,{...blanco,mira:270,b:'H1.5#carbon H2#carbon P1.1#carbon V2#carbon V2#carbon P1.1#carbon H2#carbon H1.5#carbon',bb:'H1.5#carbon H2#carbon P1.1#carbon V2#carbon V2#carbon P1.1#carbon H2#carbon H1.5#carbon',bp:'~H2.2#carbon',a:'V1.6x1.9#carbon L1.6x1.9#8f6d4c D2.2x1.9#b28a5e L1.6x1.9#8f6d4c V1.6x1.9#carbon',aa:'V1.6x1.9#carbon L1.6x1.9#8f6d4c D2.2x1.9#b28a5e L1.6x1.9#8f6d4c V1.6x1.9#carbon',ap:'~H2x2#carbon',hoja:'vidrio',extra:{eave:.75},remate:['ático',.4,2],
 bajos:{b:'~N3#4c5054',bb:'~N3#4c5054',bp:'~N3#4c5054',obra:undefined,tone:'#d6d6d2',extra:{},remate:undefined},
 vol:varios([16344,16350,16354,16364,16370],{b:'P1.1#carbon N1.4#4c5054 P1.1#carbon',bb:'P1.1#carbon N1.4#4c5054 P1.1#carbon',bp:'P1.1#carbon P1.1#carbon',obra:undefined,tone:'#d6d6d2',extra:{},remate:undefined})})

// Xarq Al-Andalus, lado del Ferrocarril
finca(4845,F,{mira:90,tone:'#f3f3f0',trim:'#c9c9c4',b:'~H3#blanco',bb:'~V1.6x1.2#blanco',bp:'~H2.4#blanco P1#carbon',a:'V2.2x1.3#blanco',aa:'~V1.4x1.2#blanco',ap:'V2x1.2#blanco V2x1.2#blanco',hoja:'persiana',liso:true,azotea:'#dcdad4',remate:['ático',.4,2],
 bajos:{b:'~N3.6#6a6d6d',bb:'~N3#6a6d6d',bp:'~N3#6a6d6d',tone:'#e6e5e1',remate:['mate',.95,1,'#cfe0e2'],azotea:'#cbc7bd'}})
finca(4837,F,{mira:90,tone:'#9c3d3a',trim:'#84312f',b:'H3#4d3d36 V1.5x1.3#4d3d36',bb:'~V1.6x1.3#4d3d36',bp:'~V1.5x1.3#4d3d36 P1.1#4d3d36',a:'V1.4x1#4d3d36',aa:'~V1.2x1#4d3d36',ap:'~V1.2x1#4d3d36',zocalo:['#b79a78',.6,'laja'],hoja:'persiana',teja:'ridge',caida:.15,alero:.45,barro:'#d9b9a0'})
finca(4838,F,{mira:90,tone:'#dba991',trim:'#f1e7db',b:'V1.8x1.9#pardo V1.4x1.9#pardo',bb:'~V1.4x1.2#pardo',bp:'~V1.4x1.2#blanco P1#nogal',a:'R1.7x1.2#blanco',aa:'~R1.4x1.2#blanco',ap:'~R1.3x1.2#blanco',zocalo:['#b7a58b',.7,'mamposteria'],reja:'blanco',hoja:'persiana',teja:'hip',caida:.2,alero:.5,barro:'#d9bda9',
 vol:{16375:{b:'W5.6',bb:'~N3.4#6e5c50',bp:'~N3.6#6e5c50',porche:2.2,zocalo:undefined,teja:'hip',caida:.16}}})
finca(4843,F,{mira:90,tone:'#ece8dd',trim:'#dcd8cc',b:'H4.2#blanco',bb:'~V1.6x1.2#blanco',bp:'~V1.3x1.2#blanco P1#blanco',a:'V2x1.9#blanco',aa:'~V1.4x1.2#blanco',ap:'~V1.2x1.1#blanco',hoja:'media',liso:true,azotea:'#d6d3ca',remate:['ático',.4,2],
 bajos:{b:'H4.2#blanco',bp:'~V1.2#blanco P1#blanco',remate:['mate',1,1,'#cfe0e2'],azotea:'#c9c5bb'}})
// Xarq, lado de Jordi: cuatro casas de ladrillo tostado con impostas crema
finca(4833,F,{mira:270,tone:'#8d4b39',trim:'#e6cf8d',obra:'ladrillo',b:'V1.6x1.3#blanco P1.1#blanco',bb:'~V1.5x1.3#blanco',bp:'~V1.4x1.3#blanco P1#blanco',a:'V1.7x1.2#blanco V1.4x1.2#blanco',aa:'~V1.5x1.2#blanco',ap:'~V1.3x1.2#blanco',hoja:'mallorquina',v:'blanco',franja:'#e6cf8d',teja:'hip',caida:.17,alero:.5,barro:'#e0b495',
 bajos:{tone:'#e2c987',obra:undefined,b:'~V2.4x1.7#blanco',bb:'~V1.4#blanco',bp:'~V1.6x1.3#blanco',franja:undefined,teja:'hip',caida:.17,alero:.35}})
// Jordi de Sant Jordi: blancas de revoco áspero con contraventanas de madera
finca(4817,F,{mira:90,tone:'#f3f2ee',trim:'#e3ded2',b:'V1.6x1.2#8a5a3a P1#8a5a3a',bb:'~V1.4x1.2#8a5a3a',bp:'~V1.4x1.2#8a5a3a P1#8a5a3a',a:'V1.6x1.2#8a5a3a V1.6x1.2#8a5a3a',aa:'~V1.4x1.2#8a5a3a',ap:'~V1.3x1.2#8a5a3a',hoja:'mallorquina',v:'#8a5a3a',azotea:'#b98a70',remate:['ático',.4,1],
 vol:{16314:{b:'P1#gris',bp:'v.5',azotea:'#b9b3a7'}}})
