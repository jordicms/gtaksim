import {bloque,villa,hilera,vanos,entre,lados,ciego,F,E} from './taller.js'
// Grupo 1 · el frente de mar y las villas de Mas dels Andreus.
const BLANCO='#f5f3ec',CREMA='#ecdcb8',PARDO='#6b4430',AZOTEA='#c07a63',ACERO='#8d9193'
const corto=r=>r.length>1.8?{b:'',a:'V1x1.1'}:{b:'',a:''}
// Lado largo con terrazas y ventanas, testero con dos huecos.
const mar=(t,v='V1.2',bajo='~N2.6',paso=4)=>r=>r.length>9?{b:bajo,a:entre(r,t,v,paso),hondo:1.3}:r.length>4?{b:'R1.1',a:`${v} v.6`}:corto(r)
const corrida=(ancho=4,bajo='~N2.8')=>r=>r.length>7?{b:bajo,a:vanos('T',r,ancho,.3),hondo:1.5}:r.length>4?{b:'N2.4',a:'V1.2 v.6'}:corto(r)

// ── La playa (casilla −1,11)
villa(4604,F,{tone:BLANCO,teja:'hip',barro:'#b47b62',puerta:'e',w:'A1.8',alta:'V1.2',baranda:'barras'})
villa(4605,F,{tone:'#efe6d2',trim:BLANCO,zocalo:['#b7a68c',.9,'mamposteria'],azotea:'#d8d3c6',puerta:'o',w:'H2.2',salta:[15255]})

// ── Del Mas d'en Gil al Sigalero (casilla −1,12)
// Villa moderna con zócalo de laja y un antepecho de mármol a lo ancho.
villa(4352,F,{tone:BLANCO,trim:'#d9d5cb',franja:'#d9d5cb',liso:true,bajo:['#8d8478',2.7,'laja'],azotea:'#c9c3b4',hierro:ACERO,puerta:'s',w:'R1.6',alta:'V1.6 L1.4#d9d5cb'})
// Restaurantes de la esquina: toldos azules y cristaleras sobre un zócalo blanco.
villa(4353,F,{salta:[14267,14268],tone:BLANCO,trim:'#2f64a8',franja:'#2f64a8',azotea:'#cfcac0',v:'#2f64a8',puerta:'e',w:'H2.6',alta:'V1.4',
 vol:Object.fromEntries([14265,14266].map(b=>[b,{azotea:'#eceae4',lados:lados(r=>({b:r.length>3?'~N2.6':''}))}]))})
// Torre crema de once plantas y, delante, un bloque blanco con fajas de ladrillo.
const FAJAS={tone:'#f4f1ea',trim:'#f4f1ea',franja:undefined,azotea:AZOTEA,hierro:'#3b3f43',dentro:'#e6ded0'}
bloque(4354,F,{tone:'#efe3bd',trim:'#f3eee0',azotea:AZOTEA,hierro:'blanco',losa:'#8fa8a4',cara:mar('K3','V1.3 V.8x.9'),terraza:{letra:'K',mirador:'blanco',slab:'#f3eee0'},
 vol:{14287:{...FAJAS,lados:lados(r=>r.length>6?{b:'~N2.4',a:'~V1.3 T2.8',hondo:1.2,extra:{strips:[[.18,1.6,'#a5523f'],[.82,1.6,'#a5523f']]}}:corto(r))},
  ...Object.fromEntries([14271,14274,14288].map(b=>[b,{...FAJAS,lados:lados(r=>r.length>2?{b:'N1.8',a:vanos('Q',r,3.4,.1),extra:{slab:'#f4f1ea'}}:{b:'',a:''})}])),
  14281:{...FAJAS,lados:ciego},14283:{...FAJAS,tone:'#a5523f',lados:ciego},14282:{lados:ciego}}})
// Torre blanca y gris con las terrazas en voladizo por las cuatro caras.
bloque(4355,F,{tone:'#dfe1df',trim:'#f6f6f2',azotea:AZOTEA,hierro:'blanco',dentro:'#b9806a',losa:'#6f9a92',cara:mar('T3.2','V1.3 L.8#blanco'),terraza:{letra:'K',mirador:'blanco',slab:'#f6f6f2',tone:'#c9cecd'}})
// Dos torres gemelas de ladrillo claro, de trece y seis plantas.
bloque(4487,F,{tone:'#dccb9c',trim:'#f3f0e6',obra:'ladrillo',azotea:'#a98f92',hierro:'blanco',losa:'#f0eee6',cara:r=>r.length>9?{b:'~N2.8',a:vanos('T',r,4.2,.4),hondo:1.5}:r.length>4?{b:'R1.1',a:'T3 v.6'}:corto(r),
 vol:{15021:{lados:ciego,remate:undefined,bajo:undefined}}})

// ── Del Sigalero a Palafrugell (casilla −1,13)
// Torres de arena con las terrazas verde oscuro y una tira negra por esquina.
bloque(4303,F,{tone:'#d6cdb8',trim:'#45574e',azotea:'#d3d0c6',baranda:'chapa',hierro:'#4d6157',losa:'#b98f6c',dentro:'#b9b19c',cara:r=>r.length>7?{b:'~N2.6',a:entre(r,'T2.8','V1.2',3.6),hondo:1.2,extra:{strips:[[.04,.7,'#33393a']]}}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),
 terraza:{letra:'Q',slab:'#45574e',baranda:'chapa'},locales:[13939],anejo:{tone:'#d6cdb8',hueco:'~N2.6'}})
villa(4304,E,{tone:BLANCO,azotea:'#cfcac0',puerta:'s'})
// Doerin: cuerpos blancos cosidos por bandas rojas y paños de celosía.
bloque(4305,F,{tone:BLANCO,trim:'#b04a3e',franja:'#b04a3e',azotea:AZOTEA,hierro:'blanco',dentro:'#f1e7d2',cara:r=>r.length>3.3?{b:'N2.2',a:'V1.3'}:r.length>2?{b:'',a:'L1.4#e6d3a4'}:{b:'',a:''},terraza:{letra:'Q',slab:'#b04a3e'}})
bloque(4306,F,{tone:'#e7dfce',trim:'#f6f4ee',azotea:'#d6d2c7',hierro:'blanco',cara:mar('T3','V1.2 V.7x.9'),terraza:{slab:'#f6f4ee'}})
// Ladrillo naranja, terrazas acristaladas y un alero de teja oscura.
bloque(4307,F,{tone:'#c18a5e',trim:'#e3cba6',obra:'ladrillo',azotea:'#a9694e',hierro:'#3b332d',dentro:'#e3cba6',remate:['ático',.6,6,'#8a4e38'],cara:mar('T3.2','V1.2#6b4430 V.8x1#6b4430'),terraza:{slab:'#e3cba6'}})
// Bloque negro de cristal con los cantos de acero.
bloque(4356,F,{tone:'#3a3f43',trim:'#c4c9cb',liso:true,azotea:'#c9c8c2',baranda:'vidrio',hierro:'#c4c9cb',v:'#23282c',hoja:'vidrio',dentro:'#4a5054',
 cara:r=>r.length>8?{b:'~H2.4',a:vanos('T',r,4.4,.2),hondo:1.3}:r.length>4?{b:'H2.2',a:'H2.2'}:{b:'',a:r.length>2?'V1.2':''},vol:{14309:{...FAJAS,tone:'#e9e7e0',lados:lados(r=>({b:r.length>4?'~N2.4':''}))}}})
bloque(4357,F,{tone:'#e8cd7e',trim:'#e8cd7e',azotea:AZOTEA,hierro:'#4a4038',dentro:'#f0dfae',cara:mar('T3.2','V1.2'),terraza:{slab:'#e8cd7e',tone:'#f0dfae'}})

// ── De Palafrugell a Ribalta (casilla −1,14)
bloque(4244,F,{tone:'#f3f0e8',trim:'#f3f0e8',azotea:AZOTEA,hierro:'#b13a40',dentro:'#cfa95c',losa:'#b9b6ab',cara:r=>r.length>7?{b:'~N2.6',a:entre(r,'T3','V1.3 V1.3',3.8),hondo:1.2,extra:{strips:[[.5,3.2,'#cba458']]}}:r.length>4?{b:'R1.1',a:'V1.2'}:corto(r),terraza:{slab:'#f3f0e8'}})
bloque(4245,F,{tone:'#dfc7a4',trim:'#ede3d0',azotea:'#b98a6a',hierro:'blanco',cara:r=>r.length>6?{b:'~N2.4',a:'~V1.2 T2.8 V.8x1',hondo:1.1,extra:{strips:[[.05,1,'#a5583f'],[.95,1,'#a5583f']]}}:r.length>4?{b:'R1.1',a:'V1.2'}:corto(r),terraza:{letra:'K',mirador:'blanco',slab:'#ede3d0'}})
bloque(4246,F,{tone:'#8a5647',trim:'#efe6d2',obra:'ladrillo',azotea:AZOTEA,hierro:'blanco',dentro:'#e3d6bd',cara:r=>r.length>7?{b:'~N2.6',a:entre(r,'T3','V1.2 V1.2',3.6),hondo:1.3}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{letra:'Q',slab:'#efe6d2',tone:'#efe6d2',obra:undefined}})
// Apartamentos Canarias.
bloque(4267,F,{tone:'#80503f',trim:'#e6d3b4',azotea:'#b98a6a',baranda:'mate',hierro:'#e6d3b4',dentro:'#6a3f33',cara:r=>r.length>9?{b:'~N2.8',a:entre(r,'T3','V1.2#6b2f2a L.9#d9a08a',3.8),hondo:1.3}:r.length>4?{b:'N2.2',a:'T2.8 v.6'}:corto(r),terraza:{letra:'Q',slab:'#e6d3b4'}})
bloque(4308,F,{tone:'#9c5240',trim:'#f4f1ea',obra:'ladrillo',franja:'#f4f1ea',azotea:AZOTEA,hierro:'blanco',dentro:'#f4f1ea',cara:r=>r.length>7?{b:'~N2.8',a:vanos('T',r,4,.35),hondo:1.4}:r.length>4?{b:'R1.1',a:'V1.2 V1.2'}:corto(r),terraza:{slab:'#f4f1ea'}})
bloque(4309,F,{tone:'#dedac0',trim:'#ebe8d2',azotea:'#c98a70',hierro:'#c9cbc4',dentro:'#b8977a',cara:mar('T3','V1.2#6b4430 V.8x1#6b4430'),terraza:{letra:'Q',slab:'#ebe8d2'}})
bloque(4310,F,{tone:'#f2f0ea',trim:'#f2f0ea',azotea:'#cfcac0',franja:'#b9894f',hierro:'blanco',cara:r=>r.length>6?{b:'~H2',a:'~V1.8 Q2.6'}:r.length>4?{b:'R1.1',a:'V1.6'}:corto(r)})
// Cuatro plantas crema sobre pilares, con terrazas de rombos.
bloque(4311,F,{tone:'#ecdfae',trim:'#d9c48c',azotea:'#c9b391',hierro:'#a9b0ae',cara:r=>r.length>5?{b:vanos('N',r,3,.3),a:'~V1.3 Q2.6'}:r.length>3?{b:'N2.4',a:'V1.2'}:corto(r),terraza:{slab:'#d9c48c'}})
bloque(4312,F,{tone:'#b98d63',trim:'#f4f3ee',obra:'ladrillo',azotea:AZOTEA,hierro:'blanco',dentro:'#e6e2d6',losa:'#4d5a52',cara:mar('T3.2','V1.2 V1.2'),terraza:{letra:'Q',slab:'#f4f3ee',tone:'#e6e2d6',obra:undefined}})
bloque(4313,E,{tone:BLANCO,trim:BLANCO,azotea:'#cfcac0',cara:r=>({b:r.length>5?'G2.4':'',a:''}),cocheras:[13991]})

// ── De Mas dels Andreus al Palmeral (casilla −2,13)
villa(4270,F,{tone:'#ecd9a8',teja:'hip',barro:'#b6846b',puerta:'e',baranda:'balaustre',alta:'V1.2 B2'})
villa(4271,F,{tone:BLANCO,teja:'hip',barro:'#c8a585',v:PARDO,hoja:'mallorquina',puerta:'o'})
villa(4272,F,{tone:BLANCO,teja:'hip',barro:'#c5a485',zocalo:['#9d978c',1.1,'mamposteria'],puerta:'o',w:'R1.3',alta:'M1.6#2f3030 V1.2'})
villa(4273,F,{tone:'#f6f5f1',teja:'ridge',caida:.2,barro:'#a58c79',tejas:[13630,13631,13633],puerta:'e',w:'R1.4',vol:{13630:{},13631:{}},zocalo:['#9a8f7f',1,'mamposteria']})
villa(4276,F,{tone:BLANCO,teja:'hip',alero:.8,barro:'#c5a485',puerta:'o',w:'R1.2',alta:'V1.2 L1.6#blanco'})
villa(4277,F,{tone:BLANCO,teja:'hip',alero:.8,barro:'#c8a585',puerta:'n',w:'R1.4',tejas:[13642],vol:{13642:{},13646:{teja:'ridge',barro:'#bf856c',tejas:undefined,lados:lados(r=>({b:r.length>10?'~N3':''}))}}})
// Casa blanca con un muro de piedra y lamas de madera.
villa(4278,F,{tone:'#f3f3f1',trim:'#f3f3f1',liso:true,azotea:'#dcdbd5',baranda:'vidrio',hierro:'#2f3030',v:'#2f3336',hoja:'vidrio',puerta:'n',d:'P1#6b4430',w:'H2.4',alta:'V2 L1.6#7a4534'})
// Cuatro casas del Palmeral con porche y galería a ras de la fachada.
const PALMERAL={tone:BLANCO,trim:'#f1ede2',teja:'shed',barro:'#b47d63',puerta:'e',hierro:'#2f3030',v:'#3f3a36',w:'R1.4',
 lados:lados(r=>r.length>6?{b:'P1 R1.6',a:vanos('T',r,3.7,.3),hondo:1.4}:{b:'',a:r.length>4?'V.8':''})}
hilera([4279,4280,4282],F,PALMERAL,{4282:{zocalo:['#a5583f',1.1,'ladrillo']}})
villa(4281,F,{tone:'#f3f1ea',teja:'shed',barro:'#b47d63',v:ACERO,liso:true,lados:lados(r=>r.length>6?{b:'H3 P1',a:'V1.8 V1.8'}:{b:'',a:''})})
// Seis casas en diente de sierra, blancas y de ladrillo.
bloque(4283,F,{tone:BLANCO,trim:'#c9977a',azotea:'#b98f7c',hierro:'#2f3030',bajo:['#b8684c',1.3,'ladrillo'],v:'blanco',cara:r=>r.length>4?{b:'P1 R1.2',a:'V1.2 V1.2'}:r.length>2.4?{b:'V.8',a:'V.8'}:{b:'',a:''}})
// Cuatro chalés de ladrillo claro con la teja a un agua.
villa(4284,F,{tone:'#dcc690',trim:'#efe2bd',obra:'ladrillo',teja:'ridge',barro:'#b48972',tejas:[13671,13676,13680,13684],caida:.24,v:'#5b2a30',hierro:'#5b2a30',puerta:'e',d:'P1#5b2a30',w:'V1.3#5b2a30'})
villa(4285,E,{tone:BLANCO,teja:'hip',barro:'#c59b7d',puerta:'e',porche:'W3',zocalo:['#d9c79c',.9,'laja']})
bloque(4288,F,{tone:'#d9b8a4',trim:'#f3f1ec',azotea:AZOTEA,hierro:'blanco',dentro:'#c08d78',losa:'#dcdad2',cara:r=>r.length>6?{b:'~N2.4',a:vanos('T',r,3.9,.3),hondo:1.3}:r.length>3?{b:'',a:'V1.1'}:corto(r),terraza:{letra:'Q',slab:'#f3f1ec'}})
villa(4292,F,{tone:'#d6d8c2',trim:'#efe9da',teja:'ridge',caida:.3,barro:'#b4866d',puerta:'o',tejas:[13714],cocheras:[13711],vol:{13712:{teja:'shed',barro:'#b4866d',lados:lados(r=>({b:r.length>5?'G2.6#8d9193':''}))}}})
bloque(4302,F,{tone:'#ded3bc',trim:'#ebe3d0',azotea:'#cf9a7c',baranda:'balaustre',hierro:'#ebe3d0',losa:'#55685c',cara:mar('T3','V1.2 V.7x.9'),terraza:{letra:'Q',slab:'#ebe3d0'}})
villa(4372,F,{tone:'#e6cf98',teja:'hip',barro:'#c8a585',v:'#a5633f',hoja:'mallorquina',puerta:'n',d:'O2.2',tejas:[14388],vol:{14388:{}}})
villa(4377,E,{tone:BLANCO,teja:'shed',barro:'#bf987b',puerta:'s'})

// ── Las villas de Penyagolosa y Enric Valor (casilla −2,14)
// Tres casas iguales de una planta, de teja a dos aguas y zócalo de piedra.
const TRES={teja:'ridge',caida:.22,alero:.5,barro:'#ba8e73',zocalo:['#a9a294',.5,'mamposteria'],puerta:'o'}
villa(4171,F,{...TRES,tone:'#f1efe8',w:'R1.2',tejas:[13080]})
villa(4172,F,{...TRES,tone:'#e3b0a6',trim:'#e3b0a6',v:PARDO,hoja:'mallorquina',w:'V1.3',tejas:[13082]})
villa(4173,F,{...TRES,tone:'#f3f2ec',hoja:'mallorquina',w:'V1.2 v.6',tejas:[13084]})
villa(4174,F,{tone:'#d8c193',trim:'#efeee8',bajo:['#cfbb93',2.7,'mamposteria'],azotea:'#c9c2b4',v:PARDO,puerta:'n',d:'O1.8',w:'H1.4'})
villa(4175,F,{tone:'#e4dfd4',teja:'hip',barro:'#c88e6c',v:ACERO,puerta:'n',porche:'W3',w:'V1.4'})
villa(4176,F,{tone:'#e6b588',teja:'ridge',barro:'#bf8a6c',hoja:'mallorquina',puerta:'n',w:'V1.3',alta:'V1.3'})
villa(4177,F,{tone:BLANCO,trim:'#b0504a',azotea:'#b96a5a',puerta:'e',w:'R1.4'})
villa(4178,F,{tone:'#efe3bf',trim:'#dfa63f',azotea:'#b5604c',hierro:'#8fb08f',puerta:'e',w:'R1.4',alta:'V1.3',vol:{13099:{trim:'#dfa63f',lados:lados(r=>r.length>5?{b:'~N2.4',a:vanos('Q',r,2.8,.15),extra:{slab:'#dfa63f'}}:{b:'',a:''})}}})
villa(4179,F,{tone:'#f4f3ee',teja:'ridge',barro:'#c5896b',v:PARDO,hierro:'#dcdcd6',puerta:'e',w:'R1.2',tejas:[13105],vol:{13101:{teja:'ridge',barro:'#c5896b',lados:lados(r=>({b:r.length>4?'R1.2':''}))}}})
villa(4180,F,{tone:BLANCO,teja:'hip',alero:.6,barro:'#ba9a82',v:PARDO,puerta:'e',d:'D1',w:'V1.3#6b4430',tejas:[13108],vol:{13107:{teja:undefined,azotea:'#a98f7c'},13109:{dentro:'#efe6d2',lados:lados(r=>({b:r.length>2.4?'~W3':''}))}}})
villa(4181,F,{tone:'#f3f3f0',trim:'#f3f3f0',liso:true,bajo:['#8b8f90',2.7,'laja'],azotea:'#d6d3ca',v:'#4a4f53',puerta:'e',w:'H1.8',alta:'V2'})
villa(4182,E,{tone:'#f3f3f0',trim:'#e1e0da',azotea:'#efeeea',puerta:'e',w:'V1.4',vol:{13115:{lados:lados(r=>r.length>5?{b:'~N2.6',a:vanos('Q',r,4,.2)}:{b:'',a:''})},13116:{lados:lados(r=>r.length>5?{b:'~N2.6',a:vanos('Q',r,4,.2)}:{b:'',a:''})}}})
villa(4183,F,{tone:BLANCO,teja:'hip',barro:'#c88965',puerta:'e',w:'V1.2',alta:'V1.2',tejas:[13119,13120],vol:{13120:{lados:lados(r=>r.length>5?{b:'A2 P1 V1.2'}:{b:r.length>3?'V1':''})}}})
villa(4184,F,{tone:'#eadfc6',teja:'hip',barro:'#c58f70',zocalo:['#c4b08a',1.2,'mamposteria'],puerta:'e',w:'V1.3'})
villa(4185,F,{tone:'#f0e8d2',teja:'hip',barro:'#c58c6d',baranda:'balaustre',puerta:'s',w:'V1.2',zocalo:['#c4b08a',1,'mamposteria'],vol:{13128:{lados:lados(r=>r.length>3.6?{b:'~N2.6',a:vanos('Q',r,3.6,.45)}:{b:'',a:''})}}})
villa(4186,F,{tone:'#dfab4c',teja:'hip',alero:.6,barro:'#bd886d',puerta:'o',w:'V1.3',tejas:[13134],vol:{13134:{}}})
villa(4187,F,{tone:'#efdca0',teja:'hip',barro:'#bd886d',puerta:'o',w:'V1.2',vol:{13135:{teja:'shed',barro:'#bd886d',lados:lados(r=>({b:r.length>4?'P1 V1.2':r.length>2.4?'V1':''}))}}})
// Dos casas gemelas, blanca y crema, con la misma barandilla de madera.
hilera([4188,4189],F,{tone:BLANCO,teja:'shed',barro:'#ba987b',v:PARDO,hierro:PARDO,puerta:'o',w:'V1.3#6b4430',alta:'Q2.4 V1#6b4430'},{4188:{tone:'#efe0a8'}})
villa(4190,F,{tone:'#f3f0e4',teja:'ridge',barro:'#bf947a',v:PARDO,puerta:'e',w:'L1.6#blanco V1.2#6b4430',alta:'V1.4#6b4430'})
// Bloque de ladrillo gris con los balcones salmón y la escalera de hierro amarilla.
bloque(4242,F,{tone:'#b9a386',trim:'#e0b29a',obra:'ladrillo',azotea:AZOTEA,hierro:'blanco',dentro:'#d9c7a8',losa:'#d9d6cb',cara:r=>r.length>9?{b:'~N2.8#b56a58',a:'~V1.2 B2.4 V1.2'}:r.length>4?{b:'R1.1',a:'V1.2 v.6'}:corto(r),terraza:{slab:'#e0b29a'},
 vol:{13480:{lados:ciego}}})
bloque(4243,F,{tone:'#b0664b',trim:'#f1efe9',obra:'ladrillo',azotea:AZOTEA,hierro:'blanco',dentro:'#e6e0d3',losa:'#a9674c',cara:mar('T3.2','V1.3 V.8x1'),terraza:{letra:'Q',slab:'#f1efe9',tone:'#e6e0d3',obra:undefined}})
villa(4287,F,{tone:'#ecd3ae',teja:'ridge',barro:'#b6927b',puerta:'s',w:'V1.1',alta:'V1.1'})
bloque(4301,F,{tone:'#d8d0bf',trim:'#e6d3a4',azotea:'#d08f7e',baranda:'mate',hierro:'#e6d3a4',dentro:'#a5654a',losa:'#dcdad2',cara:r=>r.length>7?{b:'~N2.6',a:entre(r,'T2.8','V1.2',3.4),hondo:1.2,extra:{strips:[[.5,1.2,'#e6d3a4']]}}:r.length>4?{b:'R1.1',a:'V1.2'}:corto(r),terraza:{letra:'Q',slab:'#e6d3a4'}})
