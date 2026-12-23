import {bloque,villa,vanos,entre,lados,ciego,cada,lotes,F,E} from './taller.js'
// Grupo 1 · del paseo al Carrer Ribalta.
const BLANCO='#f5f3ec',CREMA='#ecdcb8',ARENA='#e3cfa8',PARDO='#6b4430',VERDE='#6f917c',GRANATE='#a4594d'
const corto=r=>r.length>1.8?{b:'',a:'V1x1.1'}:{b:'',a:''}

// ── Ribalta y el paseo (casillas 0,15 y −1,15)
villa(4235,F,{tone:BLANCO,teja:'hip',barro:'#c98d6a',puerta:'o',w:'V1.3'})
// Dos torres blancas de once plantas con bandas de ladrillo y galerías.
bloque(4238,F,{tone:'#f3f0e8',trim:'#f3f0e8',franja:'#b5573f',azotea:'#c98a63',hierro:'blanco',losa:'#e8e6df',
 cara:r=>r.length>9?{b:entre(r,'N3','R1.1',3),a:entre(r,'T3','V1.3 V.7x.9',4.6),hondo:1.3}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),
 terraza:{letra:'K',mirador:'blanco',slab:'#b5573f'}})
// Torre Heliópolis: ladrillo oscuro y terrazas largas de barandilla.
bloque(4247,F,{tone:'#6b5a52',trim:'#d8d2c6',losa:'#e9e4d9',azotea:'#a39c92',hierro:'#dcd8cf',dentro:'#8a7a70',v:'#dcd8cf',remate:['barras',.9,17,'#dcd8cf'],
 cara:r=>r.length>9?{b:'~N3',a:vanos('T',r,5,.35),hondo:1.5}:r.length>4?{b:'N2.4',a:'T3.2'}:corto(r),
 terraza:{letra:'Q',slab:'#e9e4d9'},locales:[13521,13519],anejo:{tone:'#cbb798',obra:'laja',hueco:'~N2.6'}})
// Ribalta: bloque salmón con bandas verdes y celosía blanca.
bloque(4076,F,{tone:'#dfa184',trim:'#eadfcd',franja:VERDE,azotea:'#c08a6d',hierro:'blanco',
 cara:r=>r.length>9?{b:'~N2.6 R1.1',a:entre(r,'T2.8','V1.2 L.8#blanco',3.8),hondo:1.2}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{slab:VERDE}})
bloque(4077,F,{tone:'#c79f7c',trim:'#efe6d4',obra:'ladrillo',azotea:'#b98a6a',hierro:'blanco',dentro:'#efe6d4',tapia:'#f4f1e8',
 cara:r=>r.length>9?{b:entre(r,'N3','N2.4',3.4),a:entre(r,'T3.2','V1.3 V.8x1',4),hondo:1.5}:r.length>4?{b:'N2.4',a:'T3 v.6'}:corto(r),terraza:{tone:'#efe6d4',obra:undefined}})
bloque(4078,F,{tone:'#a8684f',trim:'#e9dcc8',franja:'#e9dcc8',azotea:'#b98a6a',hierro:'blanco',tapia:BLANCO,
 cara:r=>r.length>9?{b:'~N2.8',a:entre(r,'T2.8','V1.3 L.7#blanco',3.8),hondo:1.2}:r.length>4?{b:'N2.4',a:'V1.2 V1.2'}:corto(r),terraza:{slab:'#e9dcc8'}})
// Villas de Ribalta y Apòstol Santiago.
villa(4249,F,{tone:'#b0684f',trim:BLANCO,obra:'ladrillo',teja:'hip',barro:'#c4835e',vol:{13532:{tone:BLANCO,obra:undefined}},puerta:'s'})
villa(4251,F,{tone:BLANCO,teja:'ridge',barro:'#c98d6a',v:PARDO,hoja:'mallorquina',puerta:'e',alta:'V1.1'})
villa(4252,F,{tone:BLANCO,teja:'ridge',barro:'#c98d6a',v:PARDO,hoja:'persiana',puerta:'e'})
villa(4253,F,{tone:BLANCO,teja:'hip',barro:'#c08a66',zocalo:['#b7a68c',1,'mamposteria'],puerta:'n',porche:'W3'})
villa(4254,F,{tone:BLANCO,teja:'hip',barro:'#c98d6a',puerta:'n'})
villa(4255,F,{tone:'#d9a95e',teja:'hip',barro:'#c08a66',puerta:'n'})
villa(4256,F,{tone:'#d9a95e',bajo:['#a86a50',2.7,'ladrillo'],teja:'hip',barro:'#c08a66',baranda:'balaustre',puerta:'n'})
villa(4257,F,{tone:'#eccf7c',teja:'hip',barro:'#c08a66',v:PARDO,hoja:'mallorquina',puerta:'n',cocheras:[13552]})
villa(4258,F,{tone:BLANCO,teja:'ridge',barro:'#c4785a',puerta:'n'})
villa(4259,F,{tone:'#e0cba8',trim:BLANCO,teja:'hip',barro:'#c08a66',baranda:'balaustre',puerta:'n',alta:'B2.2 V1.1'})
villa(4260,F,{tone:BLANCO,zocalo:['#b7a68c',2.6,'mamposteria'],teja:'hip',barro:'#c08a66',baranda:'balaustre',puerta:'n'})
villa(4261,F,{tone:BLANCO,teja:'ridge',barro:'#c98d6a',puerta:'n',alta:'B2.4 V1',cocheras:[13562]})
villa(4268,E,{tone:'#ece2cc',teja:'hip',barro:'#c08a66',puerta:'s'})

// ── Doctor Fleming, Delicias y Xert (casillas 0,16 y 1,17)
// La Panderola: ocho bloques blancos escalonados con teja a dos aguas y
// persianas de madera sobre un muro de ladrillo.
bloque(4056,F,{tone:'#f4f0e6',trim:'#f4f0e6',teja:'ridge',tejas:lotes.get(4056).filter(v=>v.area>90).map(v=>v.bu),caida:.2,barro:'#c4875f',azotea:'#c4875f',v:'#a9683f',hierro:'#8a5a3a',dentro:'#ece4d4',zocalo:['#a86a50',1,'ladrillo'],
 cara:r=>r.length>9?{b:'~N2.4 R1.1',a:entre(r,'T2.8','V1.2',3),hondo:1.3}:r.length>4?{b:'R1.1',a:'V1.2'}:corto(r),terraza:{slab:'#f4f0e6'}})
// Tombatossals: dos cuerpos amarillo pálido con bandas melocotón y teja.
bloque(4050,F,{tone:'#efe0ae',trim:'#e8b48e',franja:'#e8b48e',teja:'ridge',tejas:[12118,12119],caida:.2,barro:'#c4835e',azotea:'#c4835e',hierro:'blanco',losa:'#d5b59a',tapia:'#efe0ae',
 cara:r=>r.length>9?{b:'~N2.6 R1.1',a:'~V1.3 T3 V.7x.9',hondo:1.2}:r.length>4?{b:'R1.1',a:'V1.2 V1.2'}:corto(r),terraza:{slab:'#e8b48e'}})
villa(4051,F,{tone:BLANCO,teja:'hip',barro:'#c08a66',v:'#4a4f53',puerta:'s'})
const DOS='#e9c3a2'
bloque(4048,F,{tone:'#efe2c6',trim:DOS,franja:DOS,azotea:'#c4906e',baranda:'balaustre',hierro:'blanco',tapia:BLANCO,
 cara:r=>r.length>9?{b:'~N2.6',a:entre(r,'T3','V1.2 V.7x.9',4),hondo:1.3}:r.length>4?{b:'N2',a:'T2.6 v.6'}:corto(r),terraza:{slab:DOS}})
bloque(4047,F,{tone:'#ece0c0',trim:VERDE,franja:VERDE,azotea:'#b98a6a',baranda:'chapa',hierro:'#5f8a70',tapia:BLANCO,
 cara:r=>r.length>8?{b:'~N2.4 R1.1',a:entre(r,'T3','V1.2 V.7x.9',4),hondo:1.2}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{slab:VERDE}})
bloque(4046,F,{tone:'#e6cbb8',trim:'#a3745c',franja:'#a3745c',azotea:'#b58a72',hierro:'#a3745c',losa:'#cfd2cf',tapia:BLANCO,
 cara:r=>r.length>8?{b:'~N2.6',a:'~V1.3 L.8#blanco V1.3',extra:{}}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{slab:'#a3745c'}})
villa(4162,F,{tone:'#efe2c4',trim:'#dfa184',teja:'hip',barro:'#c98d6a',puerta:'s',cocheras:[13037],w:'V1.3'})
bloque(4041,F,{tone:'#ead8b4',trim:'#cdb48c',azotea:'#b98a6a',bandas:[GRANATE,.95,1.15],hierro:GRANATE,tapia:BLANCO,
 cara:r=>r.length>8?{b:'~N2.6',a:'~V1.3#a4594d L.8#blanco V1.3#a4594d'}:r.length>4?{b:'R1.1',a:'V1.2#a4594d v.6'}:corto(r),terraza:{slab:GRANATE,bandas:undefined}})
bloque(4042,F,{tone:'#e3d2b0',trim:BLANCO,azotea:'#c98a63',hierro:'blanco',dentro:BLANCO,tapia:BLANCO,remate:['ático',.6,6,'#c4835e'],
 cara:r=>r.length>12?{b:'~N2.6 R1.1',a:'~V1.3 T2.8 V.7x.9',hondo:1.2}:r.length>7?{b:'~N3',a:vanos('T',r,4,.2),hondo:1.5}:r.length>4?{b:'N2',a:'V1.2 V1.2'}:corto(r)})
bloque(4165,F,{tone:'#f3f3f0',trim:'#c9cccb',liso:true,azotea:'#c9c8c2',baranda:'vidrio',hierro:'#8d9193',v:'#5d6469',hoja:'vidrio',dentro:'#d9dbd9',
 cara:r=>r.length>8?{b:'~N2.8',a:vanos('T',r,4.4,.4),hondo:1.5}:r.length>4?{b:'N2.4',a:'H1.8 V1.1'}:corto(r),vol:{13053:{lados:lados(r=>({b:'',a:r.length>5?'~H2':''}))}},locales:[13050]})
bloque(4161,F,{tone:'#eadcbc',trim:'#8a5f48',azotea:'#b98a6a',hierro:'#8a5f48',dentro:'#d9c49c',tapia:'#eadcbc',
 cara:r=>r.length>9?{b:'~R1.3 N2.4',a:entre(r,'T3.2','V1.2 V.7x.9',4),hondo:1.4,extra:{strips:[[.5,1.4,'#8a5f48']]}}:r.length>4?{b:'R1.1',a:'V1.2 V1.2'}:corto(r),
 terraza:{slab:'#8a5f48'},locales:[13027,13026],anejo:{tone:'#eadcbc',hueco:'~N2.6'}})
const AZUL='#33507c'
bloque(4167,F,{tone:'#f2f1ec',trim:'#d8d7d1',azotea:'#b98a6a',hierro:'#8d9193',tapia:BLANCO,
 cara:r=>r.length>9?{b:'~N2.6',a:'~V1.3#33507c T2.8 L.8#blanco',hondo:1.3,extra:{strips:[[.12,1.1,AZUL],[.88,1.1,AZUL]]}}:r.length>4?{b:'R1.1',a:'V1.2#33507c v.6'}:corto(r),terraza:{slab:AZUL},locales:[13054]})
villa(4160,F,{tone:'#ecdcb8',teja:'hip',barro:'#c98d6a',puerta:'o',vol:{13019:{lados:lados(r=>({b:r.length>2.4?'~A2':''}))}}})
bloque(4163,F,{tone:BLANCO,trim:'#b5473d',azotea:'#d9d6cc',cara:r=>r.length>6?{b:'~G2.6#5c7f66'}:{b:''},cocheras:[13044,13045,13046]})
villa(4164,F,{tone:'#ecdfc2',teja:'ridge',barro:'#c98d6a',puerta:'o'})
villa(4035,F,{tone:'#ecdfc2',bajos:{},obra:undefined,zocalo:['#a86a50',1.1,'ladrillo'],azotea:'#c9a184',puerta:'n',w:'V1.5'})
villa(4043,F,{tone:'#efe6d2',zocalo:['#b7a68c',1,'mamposteria'],teja:'hip',barro:'#c08a66',puerta:'n',porche:'W3'})
villa(4044,F,{tone:BLANCO,teja:'hip',alero:.7,barro:'#c98d6a',puerta:'s',w:'V1.5'})
bloque(4054,F,{tone:'#ecdcb8',trim:BLANCO,azotea:'#cfcac0',cara:r=>r.length>6?{b:'~N2.6'}:{b:r.length>2?'P.9':''},cocheras:[12296],locales:[12295,12294],anejo:{tone:'#ecdcb8',hueco:'~N2.6'}})

// ── Pobla Tornesa y Mohíno (casilla 0,17)
villa(3827,F,{tone:'#f6f5f0',teja:'ridge',caida:.62,barro:'#4c535c',cubre:'pizarra',v:PARDO,hoja:'media',lados:lados(r=>r.length>7?{b:'G2.4#6b4430 G2.4#6b4430 P1',a:'~V1.3'}:r.length>3?{b:'V1.2',a:'V1.2'}:{b:'',a:''})})
villa(3828,F,{tone:BLANCO,teja:'ridge',barro:'#c4875f',v:'#4a4f53',hoja:'persiana',lados:lados(r=>r.length>4?{b:'P1#3b3f43 R1.2',a:'B2.2 V1'}:r.length>2?{b:'',a:'V.9'}:{b:'',a:''})})
villa(3829,F,{tone:'#f5f5f2',trim:'#f5f5f2',liso:true,azotea:'#d4d3cd',v:'#3b3f43',hoja:'vidrio',baranda:'vidrio',hierro:'#8d9193',puerta:'o',w:'H2.2',alta:'V1.8',planas:[10632]})
villa(3830,F,{tone:'#ecdcb8',teja:'hip',barro:'#c08a66',puerta:'n',baranda:'balaustre',alta:'V1.2 B1.8',vol:{10639:{tone:'#a86a50',obra:'ladrillo'}}})
villa(3831,F,{tone:BLANCO,teja:'ridge',barro:'#c98d6a',v:PARDO,hoja:'mallorquina',puerta:'o'})
villa(3832,F,{tone:BLANCO,teja:'ridge',barro:'#c98d6a',puerta:'s',porche:'W3'})
villa(3849,F,{tone:'#d9a95e',teja:'hip',barro:'#c08a66',puerta:'s',luz:'#f4efe2'})
villa(3956,F,{tone:BLANCO,teja:'ridge',barro:'#c98d6a',puerta:'n',v:'#4a4f53'})
villa(3957,F,{tone:'#ecdcb8',teja:'hip',barro:'#c08a66',puerta:'o',v:PARDO,vol:{11614:{tone:'#a86a50',obra:'ladrillo'}},cocheras:[11616]})
villa(3958,F,{tone:'#ecdcb8',bajo:['#a86a50',2.7,'ladrillo'],zocalo:['#b7a68c',.8,'mamposteria'],teja:'hip',barro:'#c08a66',puerta:'o',cocheras:[11617]})
villa(3959,F,{tone:'#c4785a',trim:BLANCO,teja:'hip',barro:'#c08a66',puerta:'o',alta:'B2.2 V1.1'})
villa(3967,F,{tone:'#e2c3ac',teja:'ridge',barro:'#c08a66',puerta:'n',cocheras:[11641]})
