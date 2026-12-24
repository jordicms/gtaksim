import {villa,finca,F,E,lados,ciego,TEJA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,GRIS,PIEDRA} from './taller.js'
// La avenida desde el bucle del oeste hasta la curva alta (casillas −11,1 y −10,1).

// Huerto junto a la vía: nave y casetas bajas de aperos.
villa(540,F,{tone:'#ddd6c6',azotea:'#b7b2a6',w:'V1',ciegos:[3584,3588],cocheras:[3585],vol:{3587:{tone:BLANCO,teja:'ridge',barro:TEJA}},tejas:[3587],teja:'ridge',barro:TEJA})
// Villa blanca de cubos con arcos.
villa(541,F,{tone:BLANCO,azotea:'#cbb8aa',w:'A1.4#ffffff',alta:'V1.1',cocheras:[3589],planas:[3591],baranda:'barras',hierro:'blanco'})
villa(4708,F,{tone:BLANCO,azotea:'#cbc4bc',liso:true,w:'V1.6 V.9',puerta:'n',vol:{15808:{lados:lados({b:'~V1.5'})}}})
villa(4710,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'R1.1',alta:'V1.1',reja:'blanco',p:PARDO,tejas:[15811,15812]})
villa(4711,F,{tone:CREMA,teja:'hip',barro:ROJA,w:'V1.3',cocheras:[15813]})
villa(4712,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'V1.2',alta:'V1.2 B2',cocheras:[15815],tejas:[15818,15815]})
villa(4713,F,{tone:'#cfc6b2',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',v:PARDO,hoja:'mallorquina',tejas:[15820,15819,15821],baranda:'balaustre',cocheras:[15819]})
villa(4729,F,{tone:BLANCO,azotea:'#d2bbae',liso:true,w:'H2',alta:'H2.2 V1.2',baranda:'vidrio',hierro:GRIS,trim:'#dcdad2'})
villa(4730,F,{tone:'#d9b88a',trim:'#f0dfae',teja:'hip',barro:PARDA,obra:'ladrillo',w:'V1.2',alta:'V1.2 B2.2',baranda:'barras',hierro:NEGRO})
// Tres casas en grupo entre la avenida y Alfons XIII, cada una de un color.
villa(4744,F,{tone:'#b8604c',trim:BLANCO,teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.2 v.7',baranda:'balaustre',cocheras:[15919]})
villa(4745,F,{tone:BLANCO,teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.1',cocheras:[15921]})
villa(4746,F,{tone:'#d6a65f',trim:BLANCO,teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.2',baranda:'balaustre'})
villa(4747,F,{tone:BLANCO,teja:'ridge',barro:TEJA,w:'V1.2',alta:'K3',mirador:'blanco'})
villa(4748,F,{tone:'#e8cc84',trim:BLANCO,teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.2 T2.4',bajo:['#b6795a',2.9,'ladrillo']})
villa(4750,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'V1.2'})
villa(4765,F,{tone:BLANCO,azotea:'#8c8e8e',liso:true,w:'H2.4',alta:'H2.4',baranda:'vidrio',hierro:GRIS,trim:'#e2e0d8',vol:{15971:{azotea:'#d2d3d2',lados:lados(r=>({b:r.length>4?'W3.4':''}))}}})
villa(4784,F,{tone:BLANCO,azotea:'#77787a',liso:true,w:'H2',alta:'L1.6#d9dad5 H1.6',baranda:'vidrio',hierro:GRIS})

villa(4714,F,{tone:'#dd9d62',teja:'hip',barro:TEJA,w:'V1.1',alta:'V1.1',zocalo:[PIEDRA,1,'mamposteria']})
villa(4749,F,{tone:'#e9cc7c',trim:BLANCO,teja:'hip',barro:ROJA,w:'A1.6#ffffff V1.2',alta:'V1.2',tejas:[15928,15929,15931]})
villa(4753,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.3',alta:'T2.8 V1.2',cocheras:[15937],zocalo:[PIEDRA,1.1,'mamposteria']})
villa(4754,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2 B1.8',cocheras:[15939],tejas:[15942,15940,15941]})
// Depósito de agua del fondo de saco.
finca(4756,F,{tone:'#5f7a68',trim:'#55705f',azotea:'#97a9a0',lados:ciego})
villa(4758,F,{tone:CREMA,teja:'shed',barro:TEJA,w:'V1.2',alta:'V1.2',p:PARDO,cocheras:[15944]})
villa(4759,F,{tone:BLANCO,teja:'hip',cubre:'pizarra',barro:'#55585c',w:'V1.2',alta:'V1.2 T2.2',tejas:[15948,15949]})
villa(4760,F,{tone:BLANCO,teja:'hip',cubre:'pizarra',barro:'#55585c',w:'A1.4#ffffff',alta:'V1.1',v:PARDO,hoja:'mallorquina',tejas:[15950,15953]})
villa(4761,F,{tone:'#d9ab62',trim:BLANCO,teja:'hip',barro:ROJA,w:'A1.5#ffffff',alta:'V1.2',cocheras:[15956]})
villa(4762,F,{tone:'#e2a688',trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.3',tejas:[15957,15958],cocheras:[15959]})
villa(4763,F,{tone:CREMA,trim:'#e3bd55',franja:'#e3bd55',teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2 B2',hierro:NEGRO,cocheras:[15965,15961]})
villa(4764,F,{tone:'#e2a48a',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2 T2.4'})
villa(4766,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.3',cocheras:[15973],tejas:[15972,15973]})
villa(4778,F,{tone:BLANCO,azotea:'#a9a8a2',w:'V1.2',alta:'T3 V1.2',v:PARDO,hoja:'mallorquina',baranda:'barras'})
villa(4779,F,{tone:'#e7cd88',trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2 B2.4',baranda:'balaustre',planas:[16004,16006]})
// Cinco casas iguales en dos filas, al fondo de la vuelta.
villa(4780,F,{tone:CREMA,trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2 v.6',puerta:'n',tejas:[16009,16011,16012,16015,16019,16023,16008],hierro:NEGRO,ciegos:[16014,16020,16024]})
villa(4782,F,{tone:'#c98f78',trim:BLANCO,teja:'hip',barro:TEJA,obra:'ladrillo',w:'V1.2',alta:'V1.2 B2',hierro:NEGRO})
