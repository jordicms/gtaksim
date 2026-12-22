import {finca} from './obra.js'
// Casillas -1,8 y -2,8 · Ferrandis Salvador a los dos lados y las traseras
// de Astoria, Eivissa y la primera travesía.
const F='Catastro, foto de abril de 2017, y ortofoto PNOA de 2024'
const blanca={tone:'#f3f1ea',trim:'#dedcd4',v:'blanco',hoja:'persiana'}

// ─── Lado del mar ───
// 4793, el mirador con pérgola sobre la playa, ya lo dibuja src/mirador.js.
// Villa de proa: placas de piedra parda a la calle y hormigón hacia el jardín.
finca(4870,F,{tone:'#a9a69f',trim:'#8d8b86',mira:270,b:'_9 P1.1x2.3#carbon _4 V2.6x.5#carbon',a:'V3.4x.6#carbon _6 V1.9x.6#carbon _9',bb:'~H3.2#carbon',aa:'~H2.9#carbon',bp:'V2x.6#carbon',ap:'V2.4x.6#carbon',hoja:'vidrio',v:'carbon',aire:.7,liso:true,azotea:'#b9b7b0',
 vol:{16601:{caras:{'16601/1':{b:'_9 P1.1x2.3#carbon _4 V2.6x.5#carbon',a:'V3.4x.6#carbon _6 V1.9x.6#carbon _9',tone:'#8a6f62',extra:{finish:'laja'}}}},16600:{tone:'#9b9993',b:'',bb:'~H3#carbon'}}})
// Cubo crema con costillas, ventana corrida y paño de pavés.
finca(4882,F,{tone:'#e9e1cf',trim:'#d9cfba',mira:270,b:'V2.2x1.1#claro _2 P1.1#rojo V2.4x.9#claro',bb:'~V1.8x1.1#claro',a:'V2.6x.9#claro _2 V3.2x1.1#aluminio',aa:'~H2.4#claro',bp:'~V1.6#claro',ap:'~V1.6x.9#claro',hoja:'vidrio',v:'claro',liso:true,azotea:'#dcd5c4',
 rumbos:{E:{b:'~H3#claro',a:'~H2.8#claro'}},bajos:{b:'S2.8#c9b8a4',bb:'',visera:[.22,.3,'#e9e1cf']}})

// ─── Primera manzana: Ferrandis, Eivissa y Astoria ───
// Torres gemelas: costados marino con franjas crema y terrazas blancas al mar.
const marino={tone:'#4d7096',extra:{courses:['#e8e2d3',0,.36,0]}}
finca(4799,F,{tone:'#f0eee8',trim:'#ffffff',mira:90,liso:true,v:'claro',hoja:'persiana',baranda:'barras',hierro:'blanco',azotea:'#c98f6c',hondo:1.5,
 rumbos:{E:{b:'~H2.8#claro',a:'~T3.8 _1 T3.8'},O:{b:'~V1.2#claro P1.1#carbon',a:'~V1.3#crema',...marino},N:{b:'~V1.2#claro',a:'~V1.2#crema _2',...marino},S:{b:'~V1.2#claro',a:'~V1.2#crema _2',...marino}},
 vol:{16072:{rumbos:{E:{b:'~N3.4',a:['~T6','~T6','~T6','~H5.4#blanco','~T6']},N:{b:'N2.4',a:'T2.9'},S:{b:'N2.4',a:'T2.9'}},dentro:'#f0eee8',remate:['barras',.9,1,'#ffffff']},
  16075:{rumbos:{E:{b:'~N3.4',a:['~T6','~H5.4#blanco','~T6','~T6','~T6']},N:{b:'N2.4',a:'T2.9'},S:{b:'N2.4',a:'T2.9'}},dentro:'#f0eee8',remate:['barras',.9,1,'#ffffff']},
  16073:{rumbos:undefined,ap:'~v.6',tone:'#e8e2d3'},16076:{rumbos:undefined,ap:'~v.6',tone:'#e8e2d3'},16067:{rumbos:undefined,b:'P1#blanco _1 L1.2#gris',bp:'v.6',visera:[.2,.2,'#e8e6df']}},
 cocheras:{16068:{chapa:'#a9704f',postes:'#8b8d8c',paso:5.4},16069:{chapa:'#a9704f',postes:'#8b8d8c'},16070:{chapa:'#a9704f',postes:'#8b8d8c',paso:5.2}}})
// Villa crema de teja parda: puerta de madera entre vidrieras y garaje bajo.
finca(4798,F,{tone:'#f0e9d6',trim:'#e0d6bd',mira:270,b:'H1.3x2.1#pardo D1.2#nogal H1.3x2.1#pardo',bb:'~V1.5#pardo',a:'V1.7x.9#pardo _2 V1.2#pardo',aa:'~V1.3#pardo',bp:'~V1.5#pardo',ap:'~V1.3#pardo',hoja:'media',v:'pardo',teja:'hip',caida:.19,alero:.52,barro:'#a9a7a4',
 bajos:{b:'~H1.8#pardo',teja:'hip',caida:.13,alero:.42},vol:{16063:{b:'O2.8#6b3a30',bb:'O2.8#6b3a30',teja:'hip',caida:.14},16064:{b:'D1.1#nogal',teja:'hip',caida:.13}}})
// Casa blanca de una planta, garaje crema al pie de las escaleras.
finca(4800,F,{...blanca,mira:270,b:'V1.6#blanco _1 P1.1#nogal V1.6#blanco',bb:'V1.6#blanco S2.7#e4dcc0',bp:'~V1.3#blanco',teja:undefined,azotea:'#e2e1dc',visera:[.24,.4,'#f3f1ea']})
// Astoria: catorce plantas crema con terrazas blancas en tres frentes.
const torre={b:'~N3',a:['~T4.4','~T4.4','~H4#blanco','~T4.4','~H4#blanco','~T4.4']}
finca(4801,F,{tone:'#ece4d2',trim:'#ffffff',mira:0,liso:true,v:'claro',hoja:'persiana',baranda:'barras',hierro:'blanco',hondo:1.4,dentro:'#e6dcc8',azotea:'#c98f6c',
 rumbos:{N:{b:'V1.4#claro P1.4#carbon V1.4#claro',a:'Q2.6 V1.2#claro'},S:{b:'~V1.4#claro',a:'~Q2.4 V1.2#claro'},O:{b:'~V1.2#claro',a:'~V1.2#claro'},E:{b:'~H2.4#claro',a:'~T3'}},
 vol:{16084:{rumbos:{E:torre,N:{b:'',a:'T2'},S:{b:'N3',a:['T4.4','T4.4','H4#blanco']}},remate:['barras',.95,1,'#ffffff']},16079:{rumbos:{S:torre,E:{b:'N3',a:'T3'},O:{a:'',b:''}}},16086:{rumbos:{N:torre,E:{b:'N3',a:'T3'},O:{a:'',b:''}}},16087:{rumbos:undefined,ap:'~v.6',tone:'#ece4d2'}},
 suelos:[16080,16081,16085]})
// Bloque escalonado beis y gris: ventanales con persiana metálica y áticos retranqueados.
finca(4802,F,{tone:'#d5c8ae',trim:'#e4dccb',mira:90,b:'~H3#plomo',a:'~T4.6',bb:'~H2.4#plomo',aa:'~T3.4',bp:'~V1.6#plomo',ap:'~V1.6x1.2#claro',hoja:'persiana',v:'claro',baranda:'barras',hierro:'#8b8f90',hondo:1.3,dentro:'#cfc3aa',liso:true,azotea:'#c9c3b4',
 rumbos:{E:{b:'~N3',a:'~T4.6'},S:{b:'~V1.6#claro',a:'~V1.7#claro H1.6#claro'},N:{b:'~V1.4#claro',a:'~V1.6#claro'},O:{b:'~V1.4#claro',a:'~Q2.4#claro'}},
 vol:{16093:{tone:'#b4b3ad',rumbos:undefined,ap:'~V1.3x1.5#plomo',hoja:'vidrio'},16094:{tone:'#b4b3ad',rumbos:{S:{b:'~V1.6#claro',a:'~T4'}}},16095:{rumbos:undefined,ap:'',tone:'#d5c8ae'}},
 extra:{solar:undefined}})
// Seis plantas blancas: barandillas verdes en vuelta y cubierta de losa.
const verdes={b:'~N3.6',a:'~T5.6'}
finca(4803,F,{tone:'#f4f3ee',trim:'#4f6b52',mira:90,liso:true,v:'blanco',hoja:'persiana',baranda:'barras',hierro:'#2f5a44',dentro:'#f4f3ee',hondo:1.4,azotea:'#73777b',visera:[.26,.34,'#4f6b52'],
 rumbos:{N:{b:'~V1.4#carbon',a:'~V1.3x1.1#carbon'},S:{b:'~H2.6#claro',a:'~Q3.4 V1.6#claro'},E:{b:'~N3.4',a:'~T5.6'},O:{b:'~N3',a:'~T3.4'}},
 vol:Object.fromEntries([...[16098,16097,16099,16105,16106,16107,16108].map(bu=>[bu,{rumbos:{N:{b:'N2.6',a:'~T5.6'},S:{b:'N2.6',a:'~T5.6'},E:verdes,O:verdes}}]),[16101,{rumbos:undefined,ap:'~v.6',tone:'#73777b',visera:undefined}],[16103,{rumbos:undefined,bp:'~N2.8',visera:[.2,.2,'#e9e8e2'],azotea:'#c2795a'}],[16104,{rumbos:undefined,b:'~N2.8',bp:'~N2.4',visera:[.2,.2,'#e9e8e2'],azotea:'#c2795a'}]]),
 suelos:[16102]})
// Astoria 2: crema con franjas verdes, balcones negros y alero de teja.
finca(4804,F,{tone:'#eadfc4',trim:'#ddcfae',mira:180,liso:true,v:'claro',hoja:'persiana',baranda:'barras',hierro:'negro',vuelo:1.05,teja:'hip',caida:.15,alero:.55,barro:'#b5aca2',tejas:[16110],
 b:'~V1.2#claro P1.2#carbon V1.2#claro',a:'~V1.1x1.4#blanco B3.6 B3.6 V1.1x1.4#blanco',bp:'~V1.3#claro',ap:'~V1.3#claro v.6',bandas:['#3f6b41',.62,0,1.18],
 vol:{16110:{rumbos:{N:{b:'~V1.3#claro',a:'~V1.2#claro v.6 V1.2#claro',extra:{courses:['#3f6b41',.62,0,1.18]}},O:{b:'~V1.4#claro',a:'~V1.3#claro',extra:{courses:['#3f6b41',.62,0,1.18]}},E:{b:'~V1.4#claro',a:'~V1.3#claro',extra:{courses:['#3f6b41',.62,0,1.18]}}}},16112:{bandas:undefined,a:'~T3.6',hondo:1.3,dentro:'#eadfc4'},16111:{bandas:undefined,ap:'~v.6'},16113:{bandas:undefined,b:'P1#carbon',bp:'~V1.2#claro',visera:[.2,.2,'#eadfc4']}},suelos:[16109]})
// Adosados blancos de revoco rugoso, huecos pequeños con madera y cúpulas.
finca(4805,F,{...blanca,tone:'#f5f3ee',trim:'#f5f3ee',mira:180,b:'V.7x.8#pardo _2 V.7x.8#pardo',a:'V.7x.8#pardo',bp:'~v.6#pardo D1#pardo V.9x1#pardo',ap:'~V.8x1#pardo _1 V.8x1#pardo',hoja:'mallorquina',v:'pardo',azotea:'#e4e2dc',hueco:1.4,remate:['ático',.55,2],
 bajos:{bp:'~D.95#pardo V.9x1#pardo O2.2#pardo',remate:undefined}})

// ─── Eivissa y la Punta ───
// Cinco plantas amarillo crema: terrazas corridas con barandilla blanca.
finca(4796,F,{tone:'#f1e7bf',trim:'#d9b7a2',mira:0,liso:true,v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',vuelo:1.15,azotea:'#b05a4a',visera:[.3,1.05,'#e7dcb6'],franja:'#d9b7a2',
 rumbos:{N:{b:'~V1.5#blanco P1.2#carbon',a:'B7.6 B7.6'},S:{b:'~V1.5#blanco',a:'B7.6 B7.6'},E:{b:'~V1.3#blanco',a:'~V1.3#blanco V1.3#blanco'},O:{b:'~V1.3#blanco',a:'~V1.3#nogal V1.3#blanco'}},vol:{16049:{rumbos:undefined,ap:'~v.6',visera:undefined,franja:undefined}}})
// Dos bloques gris claro con miradores curvos acristalados en las esquinas.
const curvo={b:'~H2.4#carbon',a:['~V2.7x1.45#aluminio','~V2.7x1.45#aluminio','~T2.7','~V2.7x1.45#aluminio','~V2.7x1.45#aluminio'],hoja:'vidrio'},galeria=Object.fromEntries([16052,16053,16055,16057].map(bu=>[bu,{rumbos:{E:curvo,N:curvo,S:curvo},hondo:1.3}]))
finca(4797,F,{tone:'#dcd9d0',trim:'#ece9e1',mira:90,liso:true,v:'blanco',hoja:'persiana',baranda:'barras',hierro:'#c9cac7',mirador:'#e6e3da',franja:'#cbc7bd',azotea:'#c48a68',
 rumbos:{N:{b:'~V1.4#blanco',a:'~V1.3#blanco V1#blanco'},S:{b:'~V1.4#blanco',a:'~V1.3#blanco V1#blanco'},E:{b:'~V1.4#blanco P1.3#carbon',a:'~V1.3#blanco V1.1#blanco'},O:{b:'~V1.3#blanco',a:'~Q2.6 V1.1#blanco'}},
 vol:{...galeria,16054:{rumbos:{N:{b:'N2.4',a:'~T3.4'},NE:{b:'',a:'T1'}}},16061:{rumbos:{S:{b:'N2.4',a:'~T3.4'},O:{b:'',a:'T2.4'}}},16051:{rumbos:undefined,ap:'',b:''},16056:{rumbos:undefined,ap:'~v.6'},16060:{rumbos:undefined,ap:'~v.6'}}})

// ─── Astoria, acera de tierra ───
// Hotel Montreal: el ala de balcones, la entrada y los letreros ya estaban
// hechos. Se completan los testeros, los cuerpos altos y los salones bajos.
finca(4679,F,{tone:'#e9b877',trim:'#efe3c6',mira:0,b:'~H2.6#carbon',a:'~V1.2#blanco',bb:'~H2.4#carbon',bp:'~H2.4#carbon',ap:'~V1.2#blanco',hoja:'persiana',v:'blanco',liso:true,azotea:'#e8e6df',
 salta:[15706,15716],bajos:{tone:'#efe7d3',visera:[.24,.3,'#9a3a34']},vol:{15705:{tone:'#e9b877',ap:'Q3#blanco _1 Q3#blanco',baranda:'barras',hierro:'blanco',visera:undefined},15712:{visera:undefined,tone:'#e9b877'},15713:{visera:undefined,ap:'~V1.2#blanco'},15709:{ap:'~v.6',visera:undefined,tone:'#e6dcc4'},15708:{ap:'',visera:undefined},15715:{b:'',a:'',visera:undefined},15711:{tone:'#efe7d3',b:'~H2.4#carbon',azotea:'#a9704f'},15714:{azotea:'#a9704f'},15707:{azotea:'#a9704f'}}})
// Villa crema de teja, escalera exterior y rejas de forja.
finca(4678,F,{tone:'#f2dfc3',trim:'#e9d3b2',mira:270,b:'R1.5#nogal P1.1#nogal R1.5#nogal',a:'R1.4#nogal _2 R1.4#nogal',bb:'~R1.3#nogal',aa:'~R1.3#nogal',bp:'~R1.4#nogal',ap:'~V1.2#nogal',hoja:'media',reja:'negro',teja:'ridge',caida:.15,alero:.42,barro:'#c98a63',
 bajos:{b:'~H1.8#nogal',teja:'hip',caida:.13},vol:{15698:{b:'~N2.4',bp:'~N2.4',tone:'#f3f1ea',teja:'hip',caida:.1},15699:{b:'O2.4#nogal',tone:'#f3f1ea',teja:'hip',caida:.14}}})
// Cinco plantas blancas: terrazas corridas con montantes finos y torre de pizarra.
finca(4681,F,{...blanca,tone:'#f5f4f0',mira:90,liso:true,baranda:'barras',hierro:'#e9e9e6',hondo:1.3,azotea:'#cfa58a',visera:[.22,.42,'#eceae4'],
 rumbos:{E:{b:'~H2.6#claro',a:'~T4.6'},S:{b:'~V1.4#claro',a:'~V1.3#blanco Q2.6'},N:{b:'~V1.3#claro',a:'~V1.3#blanco v.6'},O:{b:'~V1.4#claro',a:'~T4.4'}},
 vol:{15737:{rumbos:{N:{b:'N2 P1.2#carbon',a:'v.6',tone:'#5d6671',extra:{finish:'pizarra'}},E:{a:'~V1.2#blanco'},S:{b:'~V1.3#claro',a:'~V1.3#blanco'},O:{a:'~V1.2#blanco'}},tone:'#f5f4f0'}}})
