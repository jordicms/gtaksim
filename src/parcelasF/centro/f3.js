import {villa,hilera,lados,cada,F,E} from './taller.js'
// Grupo 3 · Florida, l'Alcora, Traiguera, Viver y la Vilanova d'Alcolea.
const BLANCO='#f5f3ec',PARDO='#6b4430',GRIS='#4a4f53',TEJA='#c98d6a',BARRO='#c08a66'

// ── Casilla −3,15
villa(3864,F,{tone:'#a33b34',trim:BLANCO,teja:'ridge',barro:TEJA,v:'#b0703c',puerta:'n',w:'V1.2',alta:'V.9'})
villa(3866,F,{tone:'#e3b487',teja:'ridge',barro:TEJA,v:'blanco',hoja:'mallorquina',puerta:'s',w:'N2.4',alta:'V1.2'})
// Los Olivos: casas de dos en dos, cada una de su color.
villa(3867,F,{tone:'#e6cf9c',trim:BLANCO,teja:'hip',alero:.5,barro:BARRO,puerta:'e',w:'R1.2',alta:'V1.1 B1.8',baranda:'balaustre',
 vol:{10992:{tone:'#b8624a'},10995:{tone:BLANCO},11000:{tone:'#dfb28c'},11004:{tone:BLANCO},11010:{tone:'#efe4cf'},11018:{tone:'#c8a9b8'}}})
// Dos filas de adosados grises con paños de lamas pardas.
villa(4005,F,{tone:'#ddd8cc',trim:'#c9c3b4',liso:true,azotea:'#cfcac0',v:GRIS,hoja:'vidrio',puerta:'o',w:'H1.8 L1.6#8a7462',alta:'V1.8x1 L1.8#8a7462',vol:cada([11867,11872],{tone:'#c4a986',lados:lados(r=>({b:'',a:r.length>4?'~V1.6':''}))})})
// Hilera blanca con cubierta oscura y ventanas de marco de color.
villa(4007,F,{tone:'#f3f3ef',trim:'#f3f3ef',liso:true,teja:'ridge',tejas:[11875,11876],cubre:'chapa',barro:'#55595c',caida:.14,v:GRIS,hoja:'vidrio',puerta:'e',w:'H1.8',alta:'V1.4 M1.2#c9a23c V1 M1.2#b5603c'})
hilera([4013],F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:'blanco',hoja:'mallorquina',puerta:'e',w:'R1.2',alta:'V1.1 B2',baranda:'balaustre'})
villa(4014,F,{tone:'#ecdcb8',teja:'hip',alero:.7,barro:TEJA,v:'#8c4a35',hoja:'mallorquina',puerta:'s',w:'H1.8',alta:'V1.4',porche:'W3'})
villa(4015,E,{tone:'#8f3b3a',trim:BLANCO,teja:'ridge',barro:TEJA,puerta:'n',w:'R1.2',alta:'V1.2 B1.8'})
// Dos hileras de ladrillo claro con cuerpos grises y granates.
villa(4016,F,{tone:'#e2cfb0',trim:'#8d9193',obra:'liston',azotea:'#cfcac0',v:GRIS,hoja:'vidrio',puerta:'s',w:'H1.8 L1.4#a33b34',alta:'V1.8x.8 L1.4#7d8386 H1.4 L1.4#a33b34'})
villa(4098,F,{tone:BLANCO,trim:'#2f3335',franja:'#2f3335',azotea:'#cfcac0',v:GRIS,puerta:'n',w:'R1.4',alta:'R1.6 B2',hierro:'#2f3335'})
villa(4099,F,{tone:'#f7f6f1',trim:'#f7f6f1',liso:true,azotea:'#dedbd2',v:GRIS,hoja:'vidrio',puerta:'s',w:'H2.6',alta:'H2.4 L2#7a5a44'})

// ── Casilla −3,16
// Tres filas de casas blancas ibicencas con su torre redonda y dos solárium.
villa(3763,F,{tone:'#f7f5ee',trim:'#f7f5ee',azotea:'#d9b08a',v:'#a9743f',puerta:'n',w:'R1.2',alta:'V1.1 B1.6'})
villa(3764,F,{tone:'#f3efe2',azotea:'#d0a07c',v:'#a9743f',hoja:'mallorquina',puerta:'n',w:'R1.2',alta:'V1.1 B1.6',
 vol:{10114:{tone:'#a8503c'},10116:{tone:'#a8503c'},10121:{tone:'#e2bd72'},10126:{tone:'#a8503c'},10127:{tone:'#a8503c'}}})
const PLAZA={tone:'#eceae2',trim:'#eceae2',liso:true,azotea:'#cfcac0',teja:'ridge',caida:.35,barro:'#9a6a50',v:GRIS,hoja:'vidrio',hierro:'#a9b0b4',w:'H1.8',alta:'V1.6 H1.4'}
villa(3766,F,{...PLAZA,tone:'#f5f4ef',puerta:'o',tejas:[10170,10171,10173,10174,10177,10179]})
villa(3869,F,{tone:BLANCO,teja:'hip',alero:.6,barro:BARRO,v:PARDO,puerta:'n',w:'V1.4',alta:'V1.4 V1.4'})
// El Palmeral: hileras blancas en terrazas, con arcos y tejado a dos aguas.
villa(3870,F,{tone:'#f7f5ee',trim:'#e9e2d2',teja:'ridge',tejas:[11038,11047,11056],barro:TEJA,v:PARDO,hoja:'mallorquina',puerta:'s',w:'A1.8 V1',alta:'T2.6 V1',
 vol:cada([11045,11051,11046],{teja:undefined,lados:lados(r=>({b:r.length>2.6?'~A2.2':''}))})})
villa(3871,E,{tone:'#e0b75a',teja:'ridge',barro:TEJA,v:PARDO,puerta:'s'})
villa(3872,F,{tone:'#dba636',trim:BLANCO,azotea:'#c9a184',v:PARDO,puerta:'o',w:'V1.1'})
villa(3873,F,{tone:BLANCO,teja:'ridge',barro:'#b5674d',v:'#8c4a35',hoja:'mallorquina',puerta:'n'})
hilera([3874,3875,3876,3877],F,{tone:BLANCO,teja:'hip',barro:TEJA,v:PARDO,puerta:'s',w:'A1.6 R1.2',alero:.5},{3874:{puerta:'e',w:'R1.2'},3876:{barro:'#b5674d'},3877:{w:'R1.2 V1.2'}})
villa(3878,F,{tone:'#efe9db',teja:'hip',barro:TEJA,v:PARDO,puerta:'s'})
villa(3879,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:'#8c4a35',puerta:'e',w:'V1.2'})
villa(3881,F,{tone:'#e6b592',trim:'#f3dcc8',teja:'ridge',barro:TEJA,v:PARDO,puerta:'s',w:'A1.8 R1.1',alta:'V1.2 B2',baranda:'balaustre'})

// ── Casilla −3,17
villa(3630,F,{...PLAZA,puerta:'s',tejas:[9393,9395,9421,9423]})

// ── Casilla −4,15
villa(3768,F,{tone:'#e6bd4f',trim:BLANCO,teja:'ridge',caida:.14,barro:'#8d8a84',v:'#34507a',hierro:'#34507a',puerta:'o',w:'R1.4',alta:'V1.6 V1.2'})
villa(3769,F,{tone:'#d6b06a',trim:BLANCO,obra:'ladrillo',teja:'ridge',alero:.6,barro:'#b5674d',v:'#8c5a3a',puerta:'n',w:'V1.4'})
villa(3770,F,{tone:'#e6cfa0',trim:'#d98a72',franja:'#d98a72',teja:'ridge',barro:TEJA,v:PARDO,hoja:'mallorquina',puerta:'e',w:'R1.2',alta:'V1.2 B1.6'})
villa(3771,F,{tone:'#a87a5c',trim:'#8c4a35',obra:'ladrillo',teja:'hip',alero:.8,barro:'#b5705a',v:GRIS,puerta:'e',w:'H2',alta:'V1.8x.9',porche:'W3'})
villa(3773,F,{tone:'#dccbae',trim:'#dccbae',obra:'liston',liso:true,azotea:'#cfcac0',v:GRIS,puerta:'n',w:'R1.4',alta:'R1.2 R1.2',vol:{10284:{tone:'#6f7072',obra:'laja',lados:lados(r=>({b:r.length>4?'V1.6':''}))}}})
villa(3775,F,{tone:'#eacfa2',trim:'#f3ead9',franja:'#f3ead9',teja:'hip',alero:.7,barro:BARRO,puerta:'o',w:'R1.3',alta:'R1.2 V1'})
villa(3776,F,{tone:'#a9abaa',trim:'#4a4f53',liso:true,azotea:'#8d9193',v:GRIS,hoja:'vidrio',baranda:'vidrio',puerta:'o',w:'H2.2',alta:'V1.4 B2'})
villa(3777,F,{tone:BLANCO,teja:'ridge',barro:'#b98a68',puerta:'n',w:'V1.3',alta:'V1.4 V.8'})
hilera([3778,3779],F,{tone:BLANCO,teja:'ridge',barro:'#b5674d',v:PARDO,puerta:'e',w:'R1.2',alta:'V1.3 V.6'},{3779:{tone:'#f3e6c4',v:'#a9743f',alta:'B2 V1'}})
villa(3781,F,{tone:'#ecd98f',trim:BLANCO,teja:'ridge',barro:TEJA,v:'#c8cac6',puerta:'o',w:'R1.2',alta:'V1.2 V1.2'})
villa(3782,F,{tone:'#f3f3f0',trim:'#f3f3f0',liso:true,azotea:'#c9c8c2',v:'#2b2e31',hoja:'vidrio',puerta:'o',w:'L2#7a5a44 H1.6',alta:'V1.6x1.2',vol:cada([10361,10365,10367],{tone:'#2b2e31'})})
villa(3863,F,{tone:'#f3ead3',teja:'ridge',barro:TEJA,v:'#b0603c',hoja:'mallorquina',puerta:'o',w:'V1.2',alta:'V1.2 V1'})
villa(3865,F,{tone:'#e0a673',teja:'ridge',barro:'#b5674d',v:'blanco',hoja:'mallorquina',puerta:'o',w:'A1.6 V1',alta:'V1.2 V.6'})
// Adosados de color ocre y rosa, con solárium y chimeneas.
villa(3883,F,{tone:'#e0b48c',trim:'#f0dcc4',azotea:'#d0a07c',v:'#34507a',hierro:'#5f86a8',puerta:'o',w:'R1.2',alta:'V1.2 B1.6',
 vol:cada([11110,11114,11115,11118],{tone:'#e6c46a',teja:'ridge',caida:.12,barro:BARRO,lados:lados(r=>({b:'',a:r.length>5?'~V1.2':r.length>2.4?'V1':''}))})})
villa(3885,F,{tone:'#e6cf8a',teja:'ridge',barro:'#b5674d',v:PARDO,puerta:'o',alta:'V1.2 B1.8',vol:{11122:{tone:'#a33b34',trim:'#a33b34'}}})
villa(3886,F,{tone:BLANCO,trim:'#d9a83c',franja:'#d9a83c',teja:'ridge',barro:TEJA,v:PARDO,puerta:'o',w:'V1.2',alta:'V1.2 V1.2'})
villa(3888,F,{tone:'#e6cb9c',zocalo:['#8d8a84',.8,'mamposteria'],teja:'hip',alero:.8,barro:TEJA,v:'blanco',hoja:'mallorquina',puerta:'s',w:'V1.6 V1.2'})
villa(3889,F,{tone:'#f7f5ee',trim:'#f7f5ee',azotea:'#dedbd2',v:PARDO,puerta:'n',w:'V1.1',alta:'V.8x1.2',porche:'W2.4'})
villa(3890,F,{tone:'#efe2ae',bajo:['#8a7566',2.7,'ladrillo'],teja:'ridge',alero:.6,barro:BARRO,v:PARDO,puerta:'o',w:'V1.3',alta:'V1.5 V.9'})
villa(3891,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:'#a9743f',hoja:'mallorquina',puerta:'o',w:'R1.4',porche:'G2.6#a8503c'})
hilera([3892,3893],F,{tone:BLANCO,teja:'ridge',alero:.5,barro:'#c4784f',v:'#a9743f',hoja:'mallorquina',baranda:'balaustre',puerta:'n',w:'R1.3',alta:'B2 V1.3'},{3893:{puerta:'e'}})
villa(3894,F,{tone:'#f3efe6',teja:'ridge',barro:'#a89a8a',v:PARDO,puerta:'e',w:'V1.3',alta:'B2.6 V1.2',porche:'G2.4#e9e6dd'})
villa(3895,F,{tone:'#efece2',teja:'ridge',alero:.7,barro:TEJA,v:'#8c4a35',puerta:'s',w:'R1.4'})

// ── Casilla −4,16
// Urbanización de sesenta adosados color teja claro alrededor de la piscina.
villa(3637,F,{tone:'#e8bf87',trim:'#f0d9b4',teja:'ridge',caida:.18,barro:'#b98a68',v:PARDO,puerta:'e',w:'R1.2',alta:'V1.2 V.8'})
villa(3643,F,{tone:'#e6d9b0',trim:'#c9c3b4',azotea:'#8d9193',puerta:'e',w:'V1.2'})
// Parroquia: nave baja de ladrillo y teja, con porche.
villa(3762,F,{tone:'#8f4a3a',trim:BLANCO,obra:'ladrillo',teja:'hip',tejas:[10033],caida:.14,alero:.7,barro:'#9a4f3c',v:GRIS,hoja:'vidrio',puerta:'o',w:'V2.2x1'})
// Casas de cubierta muy inclinada, que baja casi hasta el jardín.
villa(3765,F,{tone:'#d1b06a',trim:'#a8503c',teja:'ridge',tejas:[10137,10138,10140,10142,10144,10146,10148],caida:.5,barro:'#8a6e54',azotea:'#a86a50',v:PARDO,puerta:'o',w:'H2 V1',alta:'V1.4'})
// Hileras de color arena con arcos en la planta alta y torreón.
villa(3767,F,{tone:'#ead7b2',trim:'#ead7b2',azotea:'#d0a07c',v:'#8c4a35',hoja:'mallorquina',baranda:'balaustre',puerta:'e',w:'A1.6 R1.1',alta:'A1.2 A1.2 V1',
 vol:cada([10202,10223,10224],{lados:lados(r=>({b:r.length>4?'~G2.4':''}))})})
villa(3780,F,{tone:'#a08670',trim:'#8a6e5a',obra:'ladrillo',teja:'hip',alero:.9,barro:'#a98a74',puerta:'o',w:'R1.4',alta:'V1.5 B2.4'})
villa(3861,F,{tone:'#f3f3ef',zocalo:['#7d7f82',1,'mamposteria'],teja:'ridge',barro:'#b5674d',hoja:'mallorquina',puerta:'o',w:'V1.3'})
villa(3862,F,{tone:'#f3ecda',teja:'ridge',alero:.5,barro:TEJA,v:PARDO,hoja:'mallorquina',puerta:'o',w:'V1.2 A1.8'})
villa(3880,F,{tone:'#e0a83c',zocalo:['#b7a68c',1.2,'mamposteria'],teja:'ridge',alero:.5,barro:TEJA,v:'#c09a7c',hoja:'mallorquina',puerta:'s',w:'R1.4',alta:'V1.4 V1.2'})
// El transformador de l'Alcora: paneles beis, tapa roja y dos puertas de chapa a la calle.
villa(4009,F,{planas:[11887],tone:'#d8cda6',trim:'#a8443c',azotea:'#a8443c',liso:true,puerta:'e',extra:{storeys:[1,2.6]},lados:{...lados({b:'',a:''}),e:{b:'S.8#a9aeb0 S1.1#a9aeb0',a:''}}})
