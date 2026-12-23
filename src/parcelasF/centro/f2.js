import {bloque,villa,hilera,vanos,entre,lados,cada,F,E} from './taller.js'
// Grupo 2 · Benlliure, Fleming, El Palmeral y la avenida de Mohíno.
const BLANCO='#f5f3ec',CREMA='#ecdcb8',ARENA='#e3cfa8',PARDO='#6b4430',OCRE='#a9683f',GRIS='#4a4f53',TEJA='#c98d6a',BARRO='#c08a66'
const corto=r=>r.length>1.8?{b:'',a:'V1x1.1'}:{b:'',a:''}

// ── Casilla −1,16
villa(3970,F,{tone:BLANCO,teja:'ridge',barro:'#b98a68',v:PARDO,hoja:'mallorquina',puerta:'e',porche:'W3'})
// Pareada: media casa crema y media blanca, con el mismo balcón de balaustres.
hilera([3972,3973],F,{tone:CREMA,teja:'ridge',barro:TEJA,v:'#8c4a35',hoja:'mallorquina',baranda:'balaustre',puerta:'o',alta:'V1.2 B2'},{3973:{tone:BLANCO,v:PARDO}})
villa(3974,F,{tone:BLANCO,teja:'ridge',barro:'#b5573f',v:OCRE,hoja:'mallorquina',hierro:'#9b3f36',puerta:'o',alta:'B1.8 V1.2',porche:'G2.6#7d2f35'})
villa(3975,F,{tone:CREMA,teja:'ridge',barro:TEJA,v:'#a9743f',puerta:'e',baranda:'balaustre'})
villa(3976,F,{tone:'#d9a83c',zocalo:['#b7a68c',.7,'mamposteria'],teja:'ridge',barro:'#c4a37c',v:PARDO,puerta:'e',porche:'W3'})
villa(3978,F,{tone:'#efe9db',trim:'#efe9db',liso:true,azotea:'#cfcac0',v:'#8d9193',puerta:'o',w:'V1.8x.6'})
villa(3985,F,{tone:'#f7f6f1',trim:'#f7f6f1',azotea:'#dedbd2',v:GRIS,puerta:'s',w:'R1.1',alta:'R1 N1.6'})
villa(3986,F,{tone:BLANCO,teja:'hip',barro:'#cfa27c',liso:true,puerta:'s',v:'#c8cccb',hoja:'vidrio',w:'H1.6'})
// Urbanización de adosados crema junto a la avenida.
villa(4053,F,{tone:'#ecd3b2',trim:'#f3ead9',teja:'ridge',barro:'#c4906e',v:PARDO,puerta:'e',w:'R1.2',alta:'V1.2 B1.8',baranda:'balaustre'})
// Torre de doce plantas a franjas crema y tostadas, con galería en la esquina.
bloque(4055,F,{tone:'#efe2c6',trim:'#efe2c6',bandas:['#d2a06c',.95,1.15],azotea:'#c9a184',hierro:'blanco',losa:'#b5674d',tapia:BLANCO,
 cara:r=>r.length>9?{b:'~N2.6',a:entre(r,'T2.8','V1.2 V1.2 L.9#blanco',4),hondo:1.2}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),
 terraza:{letra:'K',mirador:'blanco',slab:'#efe2c6',bandas:undefined}})
villa(4057,F,{tone:'#8f9698',trim:'#5d6366',obra:'laja',liso:true,azotea:'#4a4f53',v:GRIS,hoja:'vidrio',baranda:'vidrio',hierro:'#8d9193',puerta:'n',w:'V1.1',alta:'V1.8 B2.4'})
villa(4058,F,{tone:'#d3a23a',teja:'hip',barro:BARRO,v:'#b8bab6',puerta:'o',w:'V1.4',alta:'V1.4 H1.6'})
// Cinco casas en hilera, cada una de su color.
hilera([4059,4060,4061,4062,4063],F,{tone:'#cbbd82',teja:'ridge',caida:.12,barro:BARRO,v:'#c8cac6',puerta:'s',w:'R1.4',alta:'V1.9'},
 {4060:{tone:'#b5523f',alta:'B2 V1.6'},4061:{tone:'#8fb0c2',v:'blanco',hoja:'mallorquina',alta:'B2 V1.4'},4062:{tone:'#ead789'},4063:{tone:BLANCO,puerta:'o'}})
bloque(4064,F,{tone:'#d9a074',trim:'#b56a52',franja:'#b56a52',azotea:'#b98a6a',baranda:'rombos',hierro:'blanco',dentro:'#e8c4a0',tapia:'#d9a074',
 cara:r=>r.length>9?{b:'~N2.6',a:entre(r,'T3','V1.2 V.7x.9',4),hondo:1.4}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{letra:'K',mirador:'blanco',slab:'#b56a52'}})
bloque(4065,F,{tone:'#efe6c0',trim:'#e0d4a4',teja:'hip',tejas:[12398],barro:'#b5674d',caida:.22,azotea:TEJA,hierro:'#3f7a62',tapia:BLANCO,
 cara:r=>r.length>9?{b:'~R1.2',a:vanos('T',r,4.6,.3),hondo:1.5}:r.length>4?{b:'R1.1',a:'V1.2 V1.2'}:corto(r),terraza:{letra:'T'}})
villa(4066,F,{tone:BLANCO,zocalo:['#9a948a',1,'mamposteria'],teja:'ridge',barro:TEJA,baranda:'balaustre',puerta:'e',w:'R1.1',alta:'V1.1 B1.8',vol:cada([12399,12400,12407,12409],{zocalo:undefined,teja:undefined,lados:lados(r=>({b:r.length>2.4?'~A2':'',a:''}))})})
villa(4067,F,{tone:'#e4d8bd',teja:'ridge',barro:'#a98a6c',baranda:'balaustre',v:PARDO,puerta:'n',alta:'B2.4 V1.1',porche:'W3'})
villa(4068,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:'#8d9193',baranda:'balaustre',puerta:'n',alta:'B2.6 V1.4'})
villa(4069,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:PARDO,puerta:'n',alta:'B2.2 V1.6'})
villa(4070,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'s',alta:'V1.4 B1.8'})
villa(4071,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:PARDO,hoja:'mallorquina',zocalo:['#b7a68c',.9,'mamposteria'],puerta:'s'})
villa(4072,F,{tone:'#aaa19d',trim:'#d9d4cf',teja:'ridge',barro:TEJA,hoja:'mallorquina',baranda:'balaustre',puerta:'s'})
villa(4073,F,{tone:'#c4705a',trim:'#e8c9ba',teja:'ridge',barro:TEJA,hoja:'mallorquina',puerta:'s'})
villa(4080,F,{tone:'#c9a868',obra:'ladrillo',franja:'#9a4a42',teja:'hip',barro:'#a85c48',baranda:'balaustre',puerta:'e',alta:'B2.4 V1.2'})

// ── Casilla −1,17
villa(3761,F,{tone:'#d3c2ae',trim:BLANCO,azotea:'#cfc3b2',v:'#8a7a68',puerta:'e',w:'V1.2',alta:'B2.2 V1',vol:{}})
hilera([3825,3826],F,{tone:BLANCO,teja:'ridge',barro:BARRO,v:PARDO,puerta:'n',w:'R1.2',alta:'V1.1 B1.8',baranda:'balaustre'},{3826:{tone:'#efe7d4',v:'#8a5a3a'}})
villa(3833,F,{tone:BLANCO,teja:'hip',barro:TEJA,v:GRIS,w:'R1.6',baranda:'balaustre',puerta:'s',alta:'R1.2 B2'})
// Urbanización Santimar: quince casas iguales, con garaje, ventana y ventanuco.
hilera([3834,3835,3836,3837,3838,3839,3840,3841,3842,3843,3844,3845,3846],F,{tone:BLANCO,trim:'#4f6a55',teja:'ridge',caida:.16,barro:'#a98268',v:'#7a6a5c',w:'V1.3',alta:'V1.3 v.6',porche:'G2.4#e9e6dd'},
 {...cada([3834,3835,3836,3837,3838,3839],{puerta:'n',trim:BLANCO}),...cada([3840,3841,3842,3843,3845],{puerta:'s'}),3844:{puerta:'s',tone:'#efe4cf',trim:CREMA},3846:{puerta:'s',tone:'#dba93a',trim:BLANCO}})
villa(3848,F,{tone:BLANCO,teja:'ridge',caida:.16,barro:'#a98268',v:'#4a5a78',puerta:'s',w:'R1.2',alta:'V1.2 B1.8'})
villa(3851,F,{tone:'#ecd28a',trim:'#a85c48',teja:'ridge',tejas:[10703,10708],barro:'#a86a50',azotea:'#a86a50',baranda:'chapa',hierro:'blanco',v:PARDO,puerta:'n',w:'V1.2',alta:'B2.4 V1.1'})
villa(3853,F,{tone:BLANCO,teja:'hip',barro:'#b5674d',v:'#a9743f',hoja:'mallorquina',puerta:'s',porche:'G2.6#8c4a35',w:'V1.3'})
// Adosados blancos de petos escalonados.
villa(3854,F,{tone:'#f3f1ea',azotea:'#d9cfc0',v:'#8a5a3a',puerta:'e',w:'V1.2',alta:'V1.1 V1.1',remate:['peto',.7,7,'#f3f1ea']})
villa(3855,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'s',porche:'W3'})
villa(3965,F,{tone:'#c9925f',obra:'ladrillo',bajo:['#f3f1ea',2.8],teja:'hip',alero:.8,barro:'#a86a50',v:'#7a8f7c',hierro:'#8fae9a',puerta:'s',w:'N2.6',alta:'B3 V1.2'})
bloque(3966,F,{tone:'#f3f1ea',trim:'#c9d3da',teja:'ridge',tejas:[11638],caida:.2,barro:TEJA,azotea:TEJA,hierro:'#8fa9ba',dentro:'#a86a50',
 cara:r=>r.length>8?{b:'~N2.8',a:vanos('T',r,4.6,.3),hondo:1.6}:r.length>4?{b:'V1',a:'V1.2 V.8x.9'}:corto(r)})
villa(3968,F,{tone:'#f7f6f1',teja:'hip',alero:.7,barro:'#cfc3b2',hoja:'mallorquina',puerta:'s',w:'N2.4',alta:'B2.4 V1.4'})
// Torre de once plantas a franjas verdes, con terrazas en los extremos.
bloque(3969,F,{tone:'#f0e7c9',trim:'#f0e7c9',bandas:['#3f6b57',.9,1.25],azotea:'#c9b896',hierro:'#c9ccc9',losa:'#d9d3bd',tapia:BLANCO,
 cara:r=>r.length>9?{b:'~N2.6',a:entre(r,'T3','V1.3 V.7x.9',3.8),hondo:1.4}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{slab:'#f0e7c9',bandas:undefined}})
villa(3977,F,{tone:'#e9e6dc',trim:'#f3f1ea',obra:'ladrillo',azotea:'#cfcac0',hoja:'mallorquina',puerta:'n',w:'H2.4',alta:'V1.2x.8'})
villa(3979,F,{tone:'#e8dfcb',teja:'hip',alero:.6,barro:'#8d8a84',v:'#8d9193',puerta:'s',w:'V1.6'})
villa(3980,F,{tone:'#ecebe6',trim:'#ecebe6',liso:true,azotea:'#cfcdc6',v:'#2b2e31',hoja:'vidrio',baranda:'vidrio',hierro:'#2b2e31',puerta:'n',w:'G2.8#2b2e31',alta:'L2.6#2b2e31 H1.8'})
villa(3989,F,{tone:'#efece3',liso:true,azotea:'#d4d1c8',v:'#3b3f43',hoja:'vidrio',puerta:'s',w:'H2'})
villa(3990,F,{tone:'#efece3',liso:true,azotea:'#d4d1c8',v:'#3b3f43',hoja:'vidrio',puerta:'s',w:'H2'})

// ── Casilla −2,15
// Dos bloques largos de nueve plantas con terrazas verdes redondeadas.
bloque(4081,F,{tone:'#d3d4c6',trim:'#8aa58c',franja:'#8aa58c',azotea:'#c2bfae',baranda:'chapa',hierro:'#8aa58c',losa:'#5d6469',tapia:BLANCO,
 cara:r=>r.length>9?{b:'~N2.8',a:entre(r,'T3','V1.2 V1.2 T2.8',5.2),hondo:1.4}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{slab:'#8aa58c'}})
villa(4082,F,{tone:'#e3cd8c',teja:'ridge',barro:TEJA,v:'#c8cac6',puerta:'n',alta:'V1.4 B2'})
villa(4083,F,{tone:'#e8dca8',teja:'ridge',barro:'#b5674d',puerta:'n',w:'R1.3'})
villa(4084,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:'#b0703c',hoja:'mallorquina',puerta:'n'})
villa(4085,F,{tone:'#c47a5c',trim:BLANCO,teja:'ridge',barro:'#c4785a',puerta:'s',w:'R1.3',alta:'V1.4 V1'})
villa(4086,F,{tone:'#eee6b8',trim:'#4f6a55',teja:'ridge',barro:TEJA,puerta:'s',w:'R1.3',baranda:'barras'})
villa(4087,F,{tone:'#dcd6c8',teja:'ridge',barro:'#b5674d',puerta:'s'})
villa(4088,F,{tone:'#e0b48c',teja:'ridge',barro:TEJA,puerta:'s',w:'R1.3',baranda:'balaustre'})
bloque(4089,F,{tone:'#cfa277',trim:'#a8684f',obra:'ladrillo',franja:'#a8684f',teja:'hip',tejas:[12525],caida:.14,barro:'#a86a50',azotea:BARRO,hierro:'#4a3a30',dentro:'#d9b48c',tapia:'#cfa277',
 cara:r=>r.length>14?{b:'~N2.8',a:vanos('T',r,4.6,.3),hondo:1.7}:r.length>4?{b:'R1.1',a:'V1.2 V.5x.6 V1.2'}:corto(r),terraza:{slab:'#a8684f'}})
// Dos hileras de adosados color albero sobre Benlliure.
villa(4091,F,{tone:'#ecd0a0',trim:'#f0dcb8',teja:'ridge',barro:BARRO,puerta:'s',w:'R1.2',alta:'V1.2 B1.6',vol:{12549:{teja:undefined,lados:lados(r=>({b:r.length>4?'~V1.2':''}))}}})
villa(4093,F,{tone:'#e3b68a',teja:'hip',barro:BARRO,v:PARDO,puerta:'n',w:'R1.2',baranda:'balaustre',alta:'B2.4 V1.2'})
villa(4094,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:GRIS,puerta:'n',w:'R1.6',alta:'R1.8 R1.4'})
villa(4095,F,{tone:BLANCO,azotea:'#cbb09a',teja:'ridge',barro:TEJA,v:PARDO,puerta:'n',alta:'N1.8 V1.1'})
villa(4096,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:GRIS,zocalo:['#b7a68c',.8,'mamposteria'],puerta:'n',w:'R1.1',alta:'R1.1',porche:'A2.4'})
villa(4100,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:PARDO,puerta:'e',alta:'V1.2 V1.6'})
villa(4101,F,{tone:BLANCO,zocalo:['#b7a68c',.9,'mamposteria'],teja:'hip',alero:.6,barro:TEJA,v:OCRE,puerta:'e',alta:'B2.6 V1.2'})
villa(4239,F,{tone:BLANCO,teja:'hip',alero:.5,barro:'#cf9a5e',v:GRIS,puerta:'n',w:'R1.3',porche:'W2.6'})
villa(4240,F,{tone:BLANCO,zocalo:['#c9ab80',1,'mamposteria'],teja:'hip',alero:.5,barro:'#c4784f',v:GRIS,puerta:'s',w:'R1.2'})
// Tres torres de once y doce plantas, de ladrillo pardo y terrazas ocres.
bloque(4241,F,{tone:'#94796a',trim:'#d9ab5c',obra:'ladrillo',azotea:'#8d7a6c',baranda:'chapa',hierro:'#d9ab5c',dentro:'#6f5a4e',losa:'#7a6f66',tapia:'#a8684f',
 cara:r=>r.length>9?{b:'~N2.8',a:entre(r,'T3.2','V1.2 V1.2',3.6),hondo:1.4}:r.length>4?{b:'N2',a:'V1.2 V1'}:corto(r),terraza:{slab:'#d9ab5c'}})
villa(4262,F,{tone:'#dba94e',azotea:'#cfcac0',v:PARDO,puerta:'s',w:'V1.4'})
villa(4263,F,{tone:'#e2bd62',teja:'hip',barro:TEJA,puerta:'e',w:'R1.2'})
hilera([4264,4265,4266],F,{tone:BLANCO,teja:'hip',alero:.6,barro:'#c4784f',v:'#e9e6dd',puerta:'s',w:'R1.8',porche:'W3'},{4266:{v:GRIS,puerta:'n'}})

// ── Casilla −2,16
villa(3982,F,{tone:'#f0ebdf',zocalo:['#b08a68',.8,'ladrillo'],teja:'hip',barro:'#8a745c',v:'#8c4a35',hoja:'mallorquina',puerta:'n',w:'V1.2'})
villa(3983,F,{tone:'#f4efe4',trim:'#c98a5c',teja:'ridge',barro:TEJA,v:PARDO,puerta:'n',w:'R1.2',alta:'V1.2 B1.8',baranda:'balaustre'})
villa(3984,F,{tone:'#e6bd98',trim:'#f0dcc4',teja:'ridge',caida:.3,barro:'#d0a07c',v:OCRE,puerta:'e',w:'R1.2',alta:'V1.3 V1.3'})
villa(3987,F,{tone:BLANCO,teja:'hip',barro:'#b5674d',v:'#7d2f35',hierro:'#7d2f35',puerta:'e',w:'V1.2',alta:'V1.2 B2.2',porche:'G2.8#8a5a3a'})
villa(3988,F,{tone:'#f7f6f1',trim:'#f7f6f1',azotea:'#dedbd2',v:GRIS,hoja:'vidrio',puerta:'s',w:'H1.6'})
villa(3992,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:'#a9743f',hoja:'mallorquina',puerta:'s',w:'V1.1',alta:'V.8x1'})
villa(3993,F,{tone:'#f7f6f1',teja:'ridge',barro:TEJA,hoja:'mallorquina',puerta:'s',w:'H2.2',porche:'W3'})
villa(3994,F,{tone:BLANCO,bajo:['#a03c3a',2.7],teja:'ridge',alero:.7,barro:TEJA,v:PARDO,hierro:'#7fa3a0',puerta:'s',alta:'B2.8 V1.1'})
villa(3995,F,{tone:'#ece2cf',bajo:['#d9b48c',1.2,'mamposteria'],teja:'ridge',alero:.6,barro:TEJA,v:OCRE,hierro:'#7fa3a0',puerta:'s',alta:'V1.4 B2.2'})
villa(3996,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:PARDO,puerta:'n',porche:'W3'})
villa(3997,F,{tone:BLANCO,zocalo:['#a86a50',1,'ladrillo'],teja:'ridge',alero:.6,barro:TEJA,v:PARDO,puerta:'n',w:'V1.8'})
villa(3998,F,{tone:BLANCO,teja:'hip',barro:TEJA,puerta:'n',alta:'M3#blanco V1.1'})
villa(3999,F,{tone:BLANCO,bajo:['#a86a50',2.6,'ladrillo'],teja:'ridge',alero:.6,barro:TEJA,v:PARDO,puerta:'n',w:'V1.6',alta:'B2.4 V1.2'})
villa(4000,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:PARDO,puerta:'n',w:'R1.8'})
villa(4001,F,{tone:'#dda878',trim:'#f0dcc4',teja:'ridge',alero:.6,barro:TEJA,baranda:'balaustre',puerta:'n',w:'R1.4',alta:'B2.6 V1.4'})
villa(4002,F,{tone:'#e6bf94',bajo:['#a86a50',2.6,'ladrillo'],teja:'ridge',alero:.6,barro:TEJA,v:PARDO,hierro:'#34383a',puerta:'n',w:'R1.4',alta:'B2.8 V1.4'})
villa(4003,F,{tone:'#f3efe2',bajo:['#b5674d',2.6,'ladrillo'],teja:'ridge',alero:.6,barro:TEJA,v:PARDO,hierro:'#6f7a86',puerta:'n',w:'V1.6',alta:'R1.8 B2.6'})
villa(4004,F,{tone:'#f3f3f0',trim:'#f3f3f0',liso:true,azotea:'#c9c8c2',v:'#3b3f43',hoja:'vidrio',puerta:'s',w:'H2',alta:'V2.4x.8',vol:cada([11862,11863,11864],{tone:'#565b5e',lados:lados(r=>({b:r.length>4?'~H2.2':''}))})})
villa(4090,F,{tone:'#efdcae',teja:'hip',alero:.7,barro:TEJA,v:'#8a5a3a',hoja:'mallorquina',hierro:'#8d9193',puerta:'n',w:'N2.6',alta:'B2.8 V1.2'})

// ── Casilla −2,17
// Colegio: ladrillo rojo, carpintería granate y cubierta de chapa.
villa(3629,F,{tone:'#a5624c',trim:'#7d2f35',obra:'ladrillo',teja:'ridge',tejas:[9388],caida:.1,cubre:'chapa',barro:'#8f3b34',azotea:'#b98a6a',v:'#7d2f35',hoja:'vidrio',lados:lados(r=>r.length>5?{b:'~V1.6',a:'~V1.6'}:r.length>2?{b:'V1',a:'V1'}:{b:'',a:''}),
 vol:cada([9385,9386,9387],{teja:undefined,lados:lados(r=>r.length>5?{b:'~V1.6'}:{b:''})})})
villa(3856,F,{tone:'#ead9a8',teja:'ridge',barro:TEJA,v:GRIS,puerta:'s',w:'R1.2'})
villa(3857,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:PARDO,puerta:'s',porche:'W3'})
// Bloque de nueve plantas con galerías y arcos en las primeras y las últimas.
bloque(3858,F,{tone:'#e9dfcc',trim:'#d9c9ac',teja:'hip',tejas:[10750,10749,10759,10752],caida:.1,barro:'#a86a50',azotea:'#a86a50',hierro:'#4a4f53',dentro:'#cfc0a4',losa:'#a86a50',tapia:'#c98a6a',
 cara:r=>r.length>9?{b:'~A2.4',a:entre(r,'T3','K3 T3',6),hondo:1.5,mirador:'#cfd2cf'}:r.length>4?{b:'N2',a:'T2.6'}:corto(r),terraza:{letra:'K',mirador:'#cfd2cf',slab:'#d9c9ac'}})
villa(3859,F,{tone:'#f5f2e8',teja:'ridge',barro:BARRO,v:PARDO,puerta:'s',w:'R1.2',alta:'V1.2 V1'})
