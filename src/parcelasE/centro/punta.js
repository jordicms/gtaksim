import {finca} from './obra.js'
// Casillas -1,9 y -2,9 · La Punta: frente de mar de Ferrandis, las torres de
// la acera de tierra y las casas pareadas de Sant Roc.
const F='Catastro, foto de abril de 2017, y ortofoto PNOA de 2024'
const blanca={tone:'#f3f1ea',trim:'#dedcd4',v:'blanco',hoja:'persiana'}
const parda='#a9a7a4'

// ─── Lado del mar ───
finca(4673,F,{...blanca,mira:270,cocheras:{15658:{vigas:8,chapa:'#8a6a50',postes:'#8a6a50',n:3},15659:{vigas:5,chapa:'#8a6a50',postes:'#8a6a50',n:1}}})
// Villa doble terracota: arcos con antepecho de balaustres y peto curvo.
const terracota={tone:'#dbab92',trim:'#cf9478',mira:270,b:'S2.4#nogal _2 v.6 v.6',a:'~T2.7',bb:'~V1.4#nogal',aa:'~T2.7',bp:'~V1.3#nogal',ap:'~V1.3#nogal',hoja:'mallorquina',v:'nogal',baranda:'balaustre',hierro:'#8d9450',dentro:'#9aa15c',arco:.62,hondo:1.4,azotea:'#6f7a86',remate:['ático',.95,2],liso:true,zocalo:['#b3a184',.8,'mamposteria'],rumbos:{E:{b:'~H2.4#nogal',a:'~T2.7'}}}
finca(4672,F,terracota)
finca(4671,F,terracota)
finca(4670,F,{...blanca,b:'P.9#claro',bb:'',bp:'',visera:[.16,.16,'#f3f1ea']})
// Casa blanca de losa plana sobre piedra rojiza.
finca(4669,F,{...blanca,mira:270,b:'_1 V1.6x1.5#blanco _3 V1.4#blanco',bb:'~H2.8#claro',bp:'~V1.4#blanco',visera:[.3,.62,'#f3f1ea'],zocalo:['#a5735c',1.05,'mamposteria'],azotea:'#b9715c',liso:true})
finca(4668,F,{tone:'#eab8a6',trim:'#f1e6dc',mira:270,b:'~V2.2x1#blanco',bb:'~H2.6#claro',bp:'~V1.4#blanco',v:'blanco',hoja:'mallorquina',visera:[.3,.5,'#efc7b6'],azotea:'#a9584c',liso:true,caras:{'15650/14':{b:'S5#e4dcc4',tone:'#c9b795'}}})
// Losa granate gruesa, terraza con baranda del mismo color y garaje debajo.
finca(4667,F,{...blanca,mira:270,b:'S2.6#4a2a28',bb:'~H2.6#4a2a28',bp:'~V1.6#4a2a28',v:'#4a2a28',hoja:'mallorquina',visera:[.62,.66,'#7d3138'],azotea:'#a98f7f',liso:true,vol:{15649:{b:'~V2#4a2a28',bb:'~H2.8#4a2a28'}}})

// ─── Torres de la acera de tierra ───
// Tres torres beis con arcos en la última planta y terrazas corridas.
const beis=(n)=>Array.from({length:n-2},(_,i)=>i%3===1?'~H3.6#humo':'~T4').concat('~A1.3#humo')
const terraza=n=>({b:'~N3',a:beis(n)}),lateral=n=>({b:'~N2.6',a:Array.from({length:n-2},()=>'~V1.3#claro Q2.4').concat('~V1.3#claro A1.3#humo')})
finca(4680,F,{tone:'#d8cbb4',trim:'#e6dcc8',mira:90,liso:true,v:'claro',hoja:'persiana',baranda:'barras',hierro:'#6d6a62',dentro:'#cbbfa8',hondo:1.3,franja:'#e6dcc8',azotea:'#b98468',
 salta:[15731,22771,22772,22773,22774],suelos:[15718,15719,15720,15723],cocheras:{15717:{chapa:'#b9bbb8',postes:'#8b8d8c',paso:5}},
 vol:{15726:{rumbos:{S:lateral(9),N:lateral(9),O:terraza(9)}},15730:{rumbos:{E:terraza(9),S:{b:'',a:''}}},15727:{ap:'~v.6'},15732:{ap:'~v.6'},15725:{ap:'~v.6'},
  15729:{rumbos:{O:terraza(8),N:lateral(8),S:lateral(8),E:{b:'~N2.4',a:'~T3.4'}}},15722:{rumbos:{O:terraza(8),N:lateral(8),S:lateral(8),E:{b:'~N2.4',a:'~T3.4'}}},
  15733:{rumbos:{E:terraza(7)}},15735:{rumbos:{E:terraza(7)}}}})
// Esmeralda: dos bloques y una torre con paños de ladrillo claro enmarcados
// en amarillo y balcones blancos de barrotes.
const paja={extra:{finish:'ladrillo'},tone:'#d8c69c'},amarillo={b:'~V1.2#blanco',a:'~V1.2#blanco v.6',...paja}
finca(4682,F,{tone:'#e6d27c',trim:'#e3c94a',mira:90,liso:true,v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',dentro:'#efe4b8',hondo:1.35,franja:'#e3c94a',azotea:'#a9584c',
 rumbos:{N:amarillo,S:amarillo,O:{b:'~V1.2#blanco',a:'~T3.2 V1.2#blanco'},E:{b:'~N2.8',a:'~T2.8'}},
 vol:{15741:{rumbos:{E:{b:'~N3',a:['~T4','~T4','~T4','~H3.8#blanco','~T4','~T4','~H3.8#blanco','~T4']},N:{b:'',a:'T1.3'},S:{b:'',a:'T1.3'}},tone:'#efe9d2'},15740:{rumbos:undefined,ap:'~v.6',franja:undefined},15744:{rumbos:undefined,ap:'~v.6',franja:undefined},15745:{rumbos:undefined,ap:'~v.6',franja:undefined}}})
// Dos bloques blancos de hastial bajo, terrazas con techo de madera y
// contraventanas pardas.
const madera={tone:'#f4f2ec',trim:'#8a5a40',liso:true,v:'nogal',hoja:'mallorquina',baranda:'barras',dentro:'#a8694a',hondo:1.7,azotea:'#b98a6c',teja:'ridge',caida:.12,alero:.62,barro:'#b9a592'}
finca(4683,F,{...madera,mira:90,hierro:'negro',tejas:[15747,15750,15751],b:'~N3',a:'~T3.9',
 rumbos:{E:{b:'~N2.6',a:'~T3.8'},N:{b:'~V1.2#nogal',a:'~V1.2x1.4#nogal Q1.9#nogal'},S:{b:'~V1.2#nogal',a:'~V1.2x1.4#nogal Q1.9#nogal'},O:{b:'~V1.2#nogal P1.2#nogal',a:'~T2.8'}},
 vol:{15751:{hilera:90,rumbos:{E:{a:''},O:{a:''},N:{b:'N2.4',a:'V1.2x1.4#nogal'},S:{b:'N2.4',a:'V1.2x1.4#nogal'}}},15748:{rumbos:{O:{b:'~V1.2#nogal',a:'~V1.2x1.4#nogal'},E:{a:''}}},
  15746:{rumbos:{E:{b:'N3'},N:{b:'N1.8'},S:{b:'N1.8'}},teja:undefined},15749:{rumbos:{E:{b:'N3'},N:{b:'N1.8'},S:{b:'N1.8'}},teja:undefined}}})
finca(4694,F,{...madera,mira:90,hierro:'#8a4a38',tejas:[15776],b:'~N3',a:'~T3.8',
 rumbos:{E:{b:'~N2.8',a:'~T3.8'},S:{b:'~V1.2#nogal',a:'~V1.2x1.4#nogal Q1.9#nogal'},N:{b:'~V1.2#nogal P1.2#nogal',a:'~V1.2x1.4#nogal Q1.9#nogal'},O:{b:'~V1.2#nogal',a:'~V1.2x1.4#nogal'}},
 vol:{15777:{rumbos:{O:{b:'~V1.2#nogal',a:'~V1.2x1.4#nogal'},E:{a:''},N:{a:'',b:''},S:{a:'',b:''}}}},suelos:[15778,15779]})
// Bayrén: once plantas verde menta con impostas blancas y terrazas oscuras
// en los dos testeros.
const menta={b:'~V1.4#blanco P1.2#carbon',a:'~V1.2x1.3#blanco'}
finca(4677,F,{tone:'#a9d3b4',trim:'#f3f6f1',mira:180,liso:true,v:'blanco',hoja:'persiana',baranda:'barras',hierro:'#38524f',dentro:'#a9d3b4',hondo:1.4,franja:'#f3f6f1',azotea:'#c48a6c',b:menta.b,a:menta.a,bp:menta.b,ap:menta.a,
 rumbos:{N:menta,S:menta,E:{b:'~N2.4',a:'~T3'},O:{b:'~N2.4',a:'~T3'}},
 vol:{15690:{rumbos:undefined,ap:'v.6',franja:undefined},15694:{rumbos:{S:{b:'~N2.4',a:'~T3.8'}}},...Object.fromEntries([15692,15695,15696,15697].map(bu=>[bu,{rumbos:{E:{b:'N2.6',a:'~T4'},O:{b:'N2.4',a:'T2.8'},N:{b:'N2.4',a:'T2.8'},S:{b:'N2.4',a:'T2.8'}},tone:'#f3f6f1'}]))},
 cocheras:{15689:{chapa:'#c9c5b9',postes:'#e6e4dc',paso:5.2},15691:{chapa:'#c9c5b9',postes:'#e6e4dc',paso:5.2}}})

// ─── Sant Roc: ocho casas pareadas de hastial común ───
// Cada pareja comparte cubierta: el agua baja desde la medianera.
const pareada={mira:180,b:'O2.6#nogal _1 V1.3#blanco D1.1#nogal',a:'T2.7 V1.2#blanco V1.2#blanco',bp:'~V1.2#blanco',ap:'~V1.1#blanco',v:'blanco',hoja:'persiana',baranda:'barras',hierro:'negro',hondo:1.5,teja:'lean',caida:.15,alero:.3,barro:'#d49a7c',hueco:1.7}
const porche={b:'~N2.6',bp:'~N2.6',teja:'lean',caida:.17,barro:'#d49a7c'}
finca(4686,F,{...pareada,tone:'#f3f1ec',trim:'#dedcd4',b:'N2.8 v.8 D1.1#blanco _1 V1.4#blanco'})
finca(4685,F,{...pareada,tone:'#f3f1ec',trim:'#dedcd4',b:'V1.4#blanco _1 D1.1#nogal N2.8',a:'V1.2#blanco V1.2#blanco T2.7',bajos:porche,vol:{15758:{tone:'#efece4',b:'S2.8#blanco',bp:'~v.6',teja:'lean'}}})
// El caballete común de cada pareja ya lo pone src/roofFamilies.js.
const comun={teja:undefined,azotea:'#b5734f'}
const rosada={...pareada,...comun,tone:'#ecd6cd',trim:'#a4553f',bajos:porche}
finca(4687,F,{...rosada,b:'~V1.4#carbon D1.1#nogal',a:'V1.3#carbon V1.3#carbon T2.6'})
finca(4688,F,{...rosada,b:'O2.6#e9e2d4 D1.1#nogal',baranda:'balaustre',hierro:'blanco'})
const rosa={...pareada,...comun,tone:'#efc3bd',trim:'#a4553f',bajos:porche}
finca(4689,F,{...rosa,b:'V1.4#blanco D1.1#negro',a:'V1.2#blanco V1.2#blanco T2.6',baranda:'balaustre',hierro:'blanco'})
finca(4690,F,{...rosa,b:'L4#blanco D1.1#blanco',a:'V1.7x1.1#blanco _1 V1.2#blanco V1.2#blanco'})
finca(4691,F,{...rosa,b:'L4.2#ece6d4 _1 V1.6#pardo',a:'R1.5#pardo R1.4#pardo V2.2#pardo',reja:'nogal'})
finca(4692,F,{...rosa,b:'L2.2#blanco L2.2#blanco',a:'T2.6 V1.4#blanco V1.4#blanco',vol:{15769:{tone:'#efece4',b:'O2.4#nogal',bb:'~v.6',bp:'~v.6',teja:'hip',azotea:undefined}}})
finca(4695,F,{...blanca,tone:'#a9a6a0',b:'D.9#gris',bp:'D.9#gris',teja:'lean',barro:'#d49a7c'})
// Club: cuerpo bajo blanco de teja, umbráculo de madera y muro largo.
finca(4684,F,{...blanca,mira:225,b:'~V1.5#nogal P1.2#nogal',bb:'~V1.4#nogal',bp:'~V1.4#nogal',hoja:'mallorquina',v:'nogal',teja:'hip',caida:.13,alero:.4,barro:'#d9a585',
 vol:{15754:{b:'',bb:'',bp:'D1#nogal',teja:'hip'}},cocheras:{15753:{vigas:14,chapa:'#b07f52',postes:'#8a5a3a',paso:5,top:2.7}},suelos:[15755]})
// Pinar con piscina ovalada: cubierta ligera junto a Ferrandis, estimada.
finca(4696,F,{...blanca,cocheras:{15781:{chapa:'#b9bbb4',postes:'#8b8d8c',paso:5}}})
