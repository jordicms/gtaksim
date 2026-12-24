import {villa,F,E,lados,TEJA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,GRIS} from './taller.js'
// El Barranquet, el Romeral y les Cerves: las casas de la ladera alta
// (casillas −15,13, −15,14, −14,13, −14,14, −13,13 y −13,14).
const MAL='mallorquina',mamp=(c='#d9cbab',h=.7)=>[c,h,'mamposteria'],nieve='#f6f5f1',roca='#cfc0a0'
const porche={lados:lados(r=>r.length>2.4?{b:'~W3'}:{b:''})}
const sombra=c=>({azotea:c,teja:undefined,...porche})
const macizo=(c,h)=>({tone:c,azotea:h,obra:'mamposteria',teja:undefined,lados:lados({b:'',a:''})})
const cochera=(c,h)=>({...macizo(c,h),lados:lados(r=>({b:r.length>3.4?'G2.6':'',a:''}))})
// Vaso de piscina sobre una terraza levantada: se ve el agua y no tiene huecos.
const alberca=(c=roca)=>macizo(c,'#7fb4c0')

// ── Subida al Romeral y final del Barranquet (−15,13)
villa(2717,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.1',alta:'T2.8 V1',v:PARDO,hierro:NEGRO})
villa(2718,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.1',alta:'T2.8 V1',v:PARDO,hierro:NEGRO})
villa(2722,F,{tone:'#ead494',trim:'#f3ead0',teja:'ridge',barro:TEJA,w:'V1.3 A1.6',alta:'V1.2',baranda:'balaustre',tejas:[6971,6972,6974],vol:{6974:{...porche}}})
villa(2723,F,{tone:'#e4c6a6',teja:'hip',barro:TEJA,w:'A1.6',alta:'V1.2 T2.4',baranda:'balaustre',tejas:[6975]})
villa(2724,F,{tone:'#b99a80',trim:'#f0e4c8',teja:'hip',barro:TEJA,obra:'ladrillo',w:'A1.4',alta:'V1.3',baranda:'balaustre',zocalo:mamp('#d3c09a',1),tejas:[6988]})
villa(2726,F,{tone:nieve,teja:'ridge',barro:TEJA,w:'V1.4',alta:'V1.4',v:PARDO,cocheras:[7003]})
villa(2727,F,{tone:'#d6b89e',teja:'hip',barro:PARDA,w:'V1.3',alta:'A.8 A.8',tejas:[7006,7010],v:BLANCO,p:PARDO,hierro:NEGRO})
villa(2734,F,{tone:'#ececeb',trim:'#dcdcda',azotea:'#d6d7d6',liso:true,w:'V1.4',alta:'H1.8 V1.2',baranda:'vidrio',hierro:GRIS,v:NEGRO})
// La casa crema del fondo y la de tapia ocre, con el garaje a la calle.
villa(2746,F,{tone:'#ebe0c6',teja:'hip',barro:PARDA,w:'V1.3',alta:'V1.2',tejas:[7086,7093,7094],baranda:'barras',cocheras:[7091,7092],vol:{7092:{...cochera('#dab45e','#cfc4b4'),obra:undefined},7084:{tone:'#dfbb74',teja:'ridge',barro:PARDA}}})
villa(2750,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.2',alta:'V.9',v:PARDO,vol:{7107:{azotea:'#a7a494'}}})

// ── Carrer de les Cerves, tramo alto (−14,13)
villa(2745,F,{tone:'#efece4',teja:'ridge',barro:PARDA,w:'V1.6',alta:'V1.6',baranda:'barras',tejas:[7080,7083],vol:{7079:cochera('#d2bfa6','#d3cabd')}})
// Conjunto de la plaza: tres bloques blancos con esquinas de piedra.
villa(2748,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.2',alta:'V1.2',v:'#8a6442',hoja:MAL,zocalo:mamp('#d6c19a',1.2),hierro:NEGRO,vol:{7095:{tone:'#ddc9a4',obra:'mamposteria'}}})
villa(2749,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.2',alta:'V1.2',v:PARDO,hoja:MAL,zocalo:mamp('#d6c19a',1.6),hierro:NEGRO,tejas:[7100]})
villa(2744,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.2 A1.6',alta:'V1.2 T2.4',v:NEGRO,hoja:MAL,hierro:NEGRO,tejas:[7073]})
villa(2892,F,{tone:'#e2c194',teja:'hip',barro:TEJA,w:'V1.3',alta:'V1.2 T2.2',hierro:PARDO,tejas:[7180],vol:{7174:cochera('#dcb98a','#cfc6b8'),7177:alberca('#cdbb98'),7175:sombra('#7c8a74')}})
villa(2903,F,{tone:'#dcc6a2',teja:'hip',barro:TEJA,w:'A2 V1.2',tejas:[7231,7232],zocalo:mamp('#d3c09a',.8),p:PARDO})
villa(2904,F,{tone:'#efe9dc',teja:'hip',barro:TEJA,w:'V1.4',alta:'V1.4 T2.4',zocalo:mamp('#d3c09a',1.2),vol:{7234:sombra('#bdb9b0'),7235:alberca(),7238:alberca(),7236:{azotea:'#7fb4c0',lados:lados({b:'V1.2',a:''})}},hierro:GRIS})
villa(2905,F,{tone:'#cfae8e',trim:nieve,teja:'ridge',barro:OSCURA,obra:'ladrillo',w:'R1.6',alta:'R.7 R.7',reja:'blanco',p:BLANCO,tejas:[7239,7241]})
villa(2906,F,{tone:'#c88f6e',trim:'#e0d4c0',teja:'shed',barro:TEJA,w:'V1.4',alta:'V1.3 T2.4',v:NEGRO,tejas:[7246],vol:{7244:sombra('#e8eaea'),7245:alberca('#d8b48a')}})
villa(2907,F,{tone:'#e5c885',trim:'#f0e2b8',teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2 T2.2',baranda:'balaustre',cocheras:[7247],tejas:[7249,7254],vol:{7252:sombra('#93967c'),7247:sombra('#8a9478')}})
villa(2909,F,{tone:'#b4c4a6',trim:'#d6dccb',teja:'shed',barro:'#a19a90',w:'V1.8',alta:'V1.8',tejas:[7260]})
villa(2910,F,{tone:nieve,teja:'shed',barro:TEJA,w:'V1.2',alta:'V1 K2.4',hoja:MAL,planas:[7262],tejas:[7263,7265],hierro:BLANCO})
villa(2911,F,{tone:'#c39c7c',trim:'#efe6cf',teja:'hip',barro:TEJA,obra:'ladrillo',w:'V1.4',alta:'V1.4',tejas:[7267,7270,7271],vol:{7270:{...porche}},p:PARDO})
villa(2913,F,{tone:'#e6c4a2',trim:'#e6dccb',teja:'ridge',barro:'#ab9684',w:'V1.1',alta:'V.9 V1.2',tejas:[7277,7278,7279,7280]})
villa(2914,F,{tone:'#ebdba0',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.1 T2.2',tejas:[7285,7287,7291],hierro:NEGRO,vol:{7292:sombra('#a8a496')}})
villa(2915,F,{tone:'#cfa966',trim:'#8d6748',teja:'hip',barro:PARDA,w:'V1.4',alta:'V1.4',p:PARDO})

// ── El Barranquet, la zona deportiva y el Romeral (−15,14)
villa(2483,F,{tone:'#ececea',trim:'#e0e0de',azotea:'#b9b2aa',liso:true,w:'H2',alta:'H2.6 V1.2',v:NEGRO,baranda:'vidrio',hierro:GRIS,vol:{6123:{tone:'#a9a6a4'}}})
villa(2484,F,{tone:'#ecdfbe',teja:'ridge',barro:PARDA,w:'V1.2',alta:'V1.4 T2.2',tejas:[6124,6127,6130,6134],vol:{6140:{azotea:'#d8c8be'},6141:{azotea:'#c08a72'}}})
// Vestuarios y bar de la zona deportiva, con las hamacas a cubierto junto a la piscina.
villa(2666,F,{tone:nieve,teja:'hip',barro:TEJA,w:'V1.3',v:'#a8703f',hoja:MAL,puerta:'e',tejas:[6719,6722,6721],vol:{6718:sombra('#cfccc6')}})
villa(2673,F,{tone:'#98625e',trim:'#e6dccb',teja:'hip',barro:PARDA,w:'V1.1',alta:'V1.2 B2.2',baranda:'vidrio',hierro:BLANCO})
villa(2704,F,{tone:'#ebe2cc',teja:'ridge',barro:PARDA,w:'V1.4 A1.6',alta:'V1.2',v:'#8f5a3c',hoja:MAL,zocalo:mamp('#c9bea6',.7),tejas:[6877,6880,6881,6883],vol:{6884:sombra('#6f7a60'),6878:{azotea:'#7c8468'}}})
// Tres casas en hilera y una cuarta, blanca y plana.
villa(2705,F,{tone:'#ddb768',trim:'#efe2c4',teja:'hip',barro:TEJA,w:'V1.3',alta:'V1.2',hoja:MAL,tejas:[6885,6888,6889,6890],vol:{6889:{tone:'#b98a6c'},6891:{tone:'#b98a6c',teja:'hip',barro:TEJA},6892:{tone:nieve,teja:undefined,azotea:'#b6b7b4',lados:lados({b:'H1.8 V1.2',a:'V1.6'})}}})
villa(2706,F,{tone:'#f3f0e6',teja:'ridge',barro:PARDA,w:'V1.4',alta:'V1.1',v:'#8f5a3c',hoja:MAL,p:BLANCO,tejas:[6895,6893],zocalo:mamp('#d3c5a8',.5)})
villa(2707,F,{tone:nieve,teja:'hip',barro:PARDA,w:'A2.2',v:PARDO,hierro:NEGRO,tejas:[6899],vol:{6899:{...porche}}})
villa(2716,F,{tone:'#a58672',trim:'#e6dfd0',teja:'hip',barro:'#74787c',obra:'ladrillo',w:'V1.6',alta:'V1.3',tejas:[6939,6942,6947,6948,6949],vol:{6941:{azotea:'#c4bdb6'},6948:{...porche},6947:{...porche},6939:{...porche}}})
villa(2719,F,{tone:'#e6dab8',trim:'#d9c79a',teja:'hip',barro:PARDA,w:'V1.4',alta:'V1.3 T2.4',v:'#8f5a3c',hoja:MAL,bajo:['#dccba4',2.7,'mamposteria'],tejas:[6957,6958,6959,6960,6961],vol:{6959:{...porche}}})
villa(2720,F,{tone:nieve,trim:'#d3a85c',teja:'hip',barro:'#a08a78',w:'A1.8',alta:'V1.2',v:'#a8804c',hoja:MAL,baranda:'balaustre',tejas:[6966,6967],zocalo:['#d3a85c',.4]})

// ── Les Cerves baja y el aparcamiento (−14,14)
villa(2696,F,{tone:nieve,azotea:'#c5c4bf',liso:true,w:'V1.2',alta:'V1.2',v:GRIS,vol:{6848:{lados:{n:{b:'V1.2',a:'V1.2'},e:{b:'V1.4',a:'V1.4 v.4 v.4'},s:{b:'H2.4',a:'H2'},o:{b:'V.9',a:'V.9'}}}}})
villa(2701,F,{tone:'#dcb48c',trim:'#d08a5c',teja:'hip',barro:TEJA,w:'V1.3',tejas:[6874,6875],vol:{6874:{...porche}},hierro:NEGRO})
villa(2702,F,{tone:nieve,azotea:'#c8c6c0',liso:true,w:'H2 V1.2',v:GRIS,p:'#7a4a34'})
villa(2708,F,{tone:'#e6d8a4',trim:'#e9dfb8',teja:'hip',barro:'#74787e',obra:'ladrillo',w:'V1.4',alta:'V1.1',cocheras:[6901],tejas:[6904],vol:{6901:{...cochera('#e6d8a4','#d6d6d2'),obra:'ladrillo'},6900:sombra('#6a7484')}})
villa(2709,F,{tone:nieve,teja:'hip',barro:PARDA,w:'V1.5',alta:'V1.1',v:PARDO,hoja:MAL,tejas:[6905,6906,6907,6909],vol:{6905:{...porche}}})
villa(2885,F,{tone:'#dcc070',trim:'#c98f64',teja:'ridge',barro:TEJA,w:'V1.4',alta:'V1.3',hoja:MAL,v:BLANCO,tejas:[7149],vol:{7148:sombra('#7f7a6a')}})
villa(2886,F,{tone:nieve,teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.1',hoja:MAL,hierro:NEGRO,tejas:[7152,7155],vol:{7155:{teja:'shed',barro:TEJA,lados:lados(r=>r.length>2.2?{b:'~A1.8'}:{b:''})}}})
villa(2887,F,{tone:nieve,teja:'ridge',barro:TEJA,w:'V1.2',v:PARDO,hoja:MAL,zocalo:mamp('#c4b9a4',.5),cocheras:[7157],tejas:[7157,7158,7159]})
villa(2888,F,{tone:nieve,teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.1',tejas:[7160,7162],mirador:'blanco',vol:{7160:{lados:lados({b:'~K2.4'})}},p:'#a5675a'})
villa(2889,F,{tone:'#ead9ae',teja:'hip',barro:PARDA,w:'V1.1',hoja:MAL,p:BLANCO,zocalo:mamp('#c9bb9c',.7),vol:{7166:sombra('#8d8a80')}})
villa(2890,F,{tone:'#96645e',trim:nieve,teja:'ridge',barro:TEJA,w:'V1.1',alta:'V1.1',hoja:MAL,vol:{7169:{...cochera('#e2dccf','#cdbfb2'),obra:undefined}}})
villa(2891,F,{tone:'#dfb48a',trim:'#d3bb94',teja:'ridge',barro:ROJA,w:'V1.2',alta:'V1.1',hoja:MAL,zocalo:mamp('#cbbd9f',.8)})
villa(2893,F,{tone:'#ede4cc',teja:'hip',barro:PARDA,w:'V1.2',alta:'A2.2',v:PARDO,hoja:MAL,hierro:NEGRO,tejas:[7181,7184,7186,7187,7182],vol:{7187:{lados:lados({b:'~A2.4'})},7185:sombra('#8a8c7c')}})
villa(2894,F,{tone:nieve,trim:'#6f8a72',teja:'hip',barro:PARDA,w:'V1.3',alta:'V1.4 A1.6',v:NEGRO,zocalo:mamp('#d3c5a8',1),tejas:[7190],hierro:BLANCO})
villa(2895,F,{tone:'#ebdfb6',teja:'shed',barro:PARDA,w:'V1.4',alta:'V1.8 v.7',baranda:'balaustre',tejas:[7196]})
villa(2896,F,{tone:'#f3efe2',azotea:'#d2cbc0',liso:true,w:'V1.2',alta:'V1.2',v:'#8f5a3c',hoja:MAL,cocheras:[7200]})
villa(2897,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.2',alta:'V1.3',v:'#8f5a3c',hoja:MAL,hierro:NEGRO,tejas:[7205]})
villa(2898,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.2',alta:'V1.3',v:'#8f5a3c',hoja:MAL,hierro:NEGRO,tejas:[7207],vol:{7210:{azotea:'#c4b8ac'}}})
villa(2899,F,{tone:'#f0ede4',teja:'hip',barro:PARDA,w:'V1.4',alta:'V1.1',v:NEGRO,tejas:[7213,7215],vol:{7217:sombra('#eceeee')}})
villa(2900,F,{tone:'#dfae7c',trim:'#e6cfae',teja:'ridge',barro:PARDA,w:'V1.1 A1.4',alta:'V1',hierro:NEGRO,tejas:[7219,7221],vol:{7222:{...cochera('#dfae7c','#c9bfb2'),obra:undefined}}})
villa(2901,F,{tone:nieve,teja:'hip',barro:TEJA,w:'V1.4',alta:'A2.2',v:'#b98a52',hoja:MAL,hierro:BLANCO,tejas:[7225,7224,7227],vol:{7223:sombra('#d8d0c8'),7229:sombra('#4c5358'),7226:{azotea:'#c1b4a8'}}})

// ── Carrer de la Pobla alta y las casas del monte (−13,14 y −13,13)
villa(256,F,{tone:'#e9e3d4',azotea:'#aaa398',w:'v.8 V1',v:PARDO,puerta:'s',p:'#7f9db0'})
villa(2644,F,{tone:nieve,teja:'ridge',barro:ROJA,w:'R1.4',alta:'V1.2',v:'#7a5040',hoja:MAL,bajo:['#cdbd9d',2.6,'mamposteria'],hierro:NEGRO,tejas:[6582,6584]})
// Delante, la casa blanca nueva; detrás, la de siempre con zócalo de piedra.
villa(2645,F,{tone:nieve,teja:'hip',barro:TEJA,w:'V1.4',alta:'V1.4',v:PARDO,hierro:NEGRO,planas:[6586],tejas:[6588],bajo:['#d3c5a8',2.6,'mamposteria'],vol:{6586:{azotea:'#d9dbdb',teja:undefined,bajo:undefined,lados:lados({b:'H1.6',a:'H1.6 V1.2'})},6585:{azotea:'#e2e6e6',teja:undefined,bajo:undefined,...porche},6590:sombra('#b8bcb6')}})
villa(2646,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.3',alta:'B1.1 V1.2',v:'#6e4a34',hoja:MAL,hierro:NEGRO,zocalo:mamp('#c6bcab',.6),tejas:[6593,6594],vol:{6591:{teja:'hip',barro:PARDA,...porche}}})
villa(2647,F,{tone:'#dccdae',teja:'hip',barro:PARDA,w:'G2.6 V1.2',alta:'V1.2 v2',zocalo:['#c9b4a4',.5]})
villa(2648,F,{tone:'#d3ae8a',trim:'#e6d3b4',teja:'hip',barro:PARDA,obra:'ladrillo',w:'V1.6',p:PARDO})
villa(2649,F,{tone:'#dfae92',trim:'#efdcc4',teja:'hip',barro:TEJA,w:'A1.8',alta:'A1.6 V1.1',baranda:'balaustre',tejas:[6600],cocheras:[6602],p:PARDO})
villa(2650,F,{tone:'#f1ede2',teja:'hip',barro:PARDA,w:'V1.6',alta:'V1.2',v:'#5b4034',p:PARDO,tejas:[6603,6604,6610],vol:{6610:{...porche},6606:sombra('#c9c9c4')}})
villa(2653,F,{tone:'#cfa674',trim:'#e0c08c',azotea:'#bcb2a8',liso:true,w:'V1.2',alta:'V1.2 K2',mirador:'blanco',reja:'blanco'})
// Finca del monte: la casa tiene tejado y del chalé de lo alto queda la estructura
// de hormigón, abierta y con el ladrillo a la vista.
villa(254,F,{tone:'#e9e2d2',teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.1',v:PARDO,puerta:'o',planas:[3496,3499],vol:Object.fromEntries([3495,3496,3497,3498,3499,3500].map(b=>[b,{tone:'#dcd6c8',azotea:'#bdb4a4',teja:undefined,lados:lados(r=>({b:r.length>2.6?'~W3':'',a:r.length>2.6?'~T3':''}))}]))})
// La casa de 2733 cae en la casilla de al lado: aquí, solo la caseta de la piscina.
villa(2733,F,{tone:nieve,teja:undefined,azotea:'#cdbdb0',liso:true,w:'v.6',puerta:'s',salta:[7048,7049,7050,7051,7053,7054]})
