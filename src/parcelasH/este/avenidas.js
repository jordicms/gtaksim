import {villa,finca,F,E,lados,ciego,TEJA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,GRIS,PIEDRA} from './taller.js'
// Las avenidas de entrada: Parreta, Carrerassa y Palmes, y las fincas que las bordean
// (casillas −15,16 a −15,18, −14,17 a −14,19 y −13,17 a −13,19).

// ── Avinguda de la Parreta
// Hotel Residencia Oasis: almagre con ventanas blancas, dos naves largas de dos
// plantas alrededor del jardín y torres de escalera.
const almagre='#8d625c',corrido=lados({b:'~V1.3',a:'~V1.3'})
villa(261,F,{tone:almagre,trim:BLANCO,azotea:'#c3c0b8',w:'V1.3',alta:'V1.3',vol:{
 3505:{teja:'hip',barro:TEJA},3510:{azotea:'#efeee8',lados:lados({b:'~V1.8'})},3511:{lados:corrido},3513:{lados:corrido},
 3512:{lados:lados({b:'N1.6',a:'v.7'})},3514:{lados:lados({b:'V1.2',a:'v.7'})},3516:{lados:lados({b:'P1',a:'v.7'})}},ciegos:[3507]})
// Misioneros de África: casa blanca de cubierta plana alrededor de un claustro.
villa(262,F,{tone:'#f3f2ee',azotea:'#b9b7b0',liso:true,w:'V1.3',alta:'V1.2',puerta:'s',vol:{3517:{lados:lados({b:'~V1.4'})},3518:{lados:lados({b:'~V1.3',a:'~V1.3'})}}})
villa(89,F,{tone:BLANCO,azotea:'#e4e2dc',w:'R1.1',puerta:'e',vol:{3377:{tone:'#a08a6c',azotea:'#8f8a80'}}})
villa(2382,F,{tone:'#9b6a5e',trim:BLANCO,azotea:'#b9765c',liso:true,w:'V1.2',alta:'K3 V1.2',mirador:'blanco',cocheras:[5833],tejas:[5833,5836],vol:{5836:{teja:'hip',barro:'#c0a78e'}}})
villa(2384,F,{tone:'#f5f4f0',trim:'#dcdad4',azotea:'#d8d6d0',liso:true,w:'H3',alta:'H3',bajo:['#4b4d50',2.9],baranda:'vidrio',hierro:GRIS,vol:{5840:{tone:'#55575a',lados:lados(r=>({b:r.length>5?'G2.4':''}))}}})
villa(2385,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.1',v:PARDO,hoja:'mallorquina',cocheras:[5846],tejas:[5846,5841]})
villa(2386,F,{tone:'#f2efe8',teja:'ridge',barro:PARDA,w:'V1.2 v.7',alta:'V1.2',puerta:'s',vol:{5847:{teja:'shed',barro:PARDA}},tejas:[5847]})
// Caseta de Telefónica y centro de transformación.
finca(2169,F,{tone:'#e2cc85',trim:'#f1efe6',teja:'hip',barro:'#8a4a40',caida:.12,zocalo:['#8c4038',.22],lados:lados({b:''}),caras:{},vol:{5145:{lados:{n:{b:'D1#4d7a45'},e:{b:'L1.2'},s:{b:''},o:{b:''}}}}})
finca(2388,F,{tone:'#4f8a63',trim:'#8a4038',azotea:'#8a4038',lados:{n:{b:''},e:{b:''},s:{b:'D1#c9d2d6'},o:{b:'L1.2'}}})
villa(2406,F,{tone:'#f0e6c6',trim:BLANCO,teja:'hip',barro:PARDA,w:'R1.2',alta:'V1.4',reja:'blanco',p:BLANCO,puerta:'o',tejas:[5906,5908],ciegos:[5907]})
villa(2170,F,{tone:'#eceae4',trim:'#7f8388',teja:'ridge',barro:ROJA,w:'V1.3',v:'#4a4a4e',hoja:'mallorquina',puerta:'n',cocheras:[5148],zocalo:[PIEDRA,.6,'mamposteria'],ciegos:[5146]})

// ── Calle de les Finques, al sur de la avenida
villa(2152,F,{tone:'#e6dbc6',trim:'#d9c7a4',teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.1',v:'#a8703f',hoja:'mallorquina',vol:{5089:{teja:'shed',barro:TEJA,lados:lados(r=>r.length>2.4?{b:'~A2#e6dbc6'}:{b:''})}},tejas:[5089,5092,5093]})
villa(2153,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'V1.4',alta:'V1.3 H1.4',v:PARDO,hoja:'mallorquina',cocheras:[5100],hierro:'#d9cfb4',ciegos:[5095,5096]})
villa(2165,F,{tone:'#dfcdb2',trim:'#efe6d6',teja:'hip',barro:PARDA,w:'V1.1',alta:'V1.1 T2.2',baranda:'balaustre',vol:{5138:{lados:lados(r=>r.length>1?{b:'V.9'}:{b:''})}},ciegos:[5134,5135]})
villa(2167,F,{tone:'#e4c07a',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.3',alta:'V1.3 T2.4',bajo:['#b57a5a',2.9,'ladrillo'],tejas:[5141,5144],cocheras:[5143]})

// ── Avinguda de les Palmes
// Restaurante El Refugi: casa de piedra con tejados rojos. Su frente es del local.
villa(83,F,{tone:'#d8c9ab',trim:'#efe6d2',teja:'hip',barro:ROJA,obra:'mamposteria',w:'V1.1',tejas:[3375,3376]})
villa(270,F,{tone:BLANCO,trim:'#dfae3a',teja:'ridge',barro:TEJA,w:'V1.1',puerta:'s',p:PARDO,tejas:[3525],vol:{3526:{azotea:'#d9d6ce'}}})
villa(271,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'R1.1',alta:'R1',puerta:'s',tejas:[3528],vol:{3528:{teja:'hip',barro:ROJA,lados:lados(r=>r.length>2.4?{b:'~A2.4#f5f3ec'}:{b:''})},3527:{teja:'shed',barro:ROJA,lados:lados({b:''})}}})
villa(2357,F,{salta:[5751],tone:'#f3f3f0',azotea:'#e2dfd6',liso:true,w:'V1.3',v:'#dfe3e4',hoja:'mallorquina',cocheras:[5748],vol:{5748:{azotea:'#b9684f'}}})
villa(2465,F,{tone:'#cfa95a',trim:BLANCO,teja:'ridge',barro:PARDA,w:'R1.3',alta:'R1.2',tejas:[6045,6046],ciegos:[6048]})
villa(2475,F,{tone:'#ecdcbb',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.4',p:PARDO,tejas:[6089],cocheras:[6091],hierro:BLANCO})
villa(2476,F,{tone:BLANCO,teja:'hip',barro:'#b79a80',w:'H2',alta:'V1.6#34383a',tejas:[6094,6093,6096,6099,6095]})

// ── Carrerassa y caminos: casas de campo entre naranjos
villa(259,F,{tone:'#efeae0',teja:'ridge',barro:TEJA,w:'V1',alta:'V1',azotea:'#a39d92',cocheras:[3503]})
villa(103,F,{tone:'#f4f2ec',teja:'hip',barro:PARDA,w:'R1.3',alta:'V1.1 T2',baranda:'barras',v:NEGRO,cocheras:[3397]})
villa(36,F,{tone:'#f5f3ec',azotea:'#b97f63',liso:true,w:'V1',alta:'V1.1'})
villa(100,F,{tone:'#efece4',azotea:'#c9c3b6',liso:true,w:'v.7',puerta:'s'})
// Corral y casetas de bloque.
villa(99,F,{tone:'#cfc9bd',azotea:'#c4c6c2',liso:true,w:'v.9',puerta:'o',vol:{3382:{azotea:'#a58a76'},
 // Un cobertizo: paredes ciegas y una puerta entre dos ventanucos al lado del sol (estimado).
 3381:{tone:'#d8cfbd',lados:lados(r=>({b:r.length>20&&r.mira>120&&r.mira<180?'v.9 P1 v.9':''}))}}})
villa(101,F,{tone:'#d9caa6',teja:'hip',barro:ROJA,w:'V1.1',alta:'V1.2',cocheras:[],puerta:'s',tejas:[3386]})
villa(102,F,{tone:'#e2d3b2',teja:'ridge',barro:PARDA,w:'V1.1',alta:'R1.1',hierro:BLANCO,vol:{3391:{azotea:'#c9cbc8'},3392:{azotea:'#e6e6e2'}}})
villa(25,F,{tone:'#6d8398',trim:BLANCO,azotea:'#aeb2b2',liso:true,w:'R1.1',puerta:'s'})
// Casa del pinar, al fondo de la pista: ladrillo claro, porche blanco y balaustres.
villa(114,F,{tone:'#e4c9a4',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2',baranda:'balaustre',tejas:[3398],ciegos:[3402]})
