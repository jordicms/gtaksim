import {finca} from './fachada.js'
// Casillas -3,-3 y -2,-3 · Jaume I, Font Pollosa, Violant de Casalduch,
// Agulles, Ullat Salat y Bonet Tárrega.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const teja={teja:'hip',caida:.17,alero:.5,minimo:.6}
const bajo={teja:'lean',caida:.12,alero:.3,remate:undefined,porche:2}

const cuna={tone:'#666b6d',trim:'#55595b',obra:'sillar',obraPatio:'sillar',canto:'#7c8285',cubierta:true,azotea:'#c9c8c2'}
finca(1314,F,{tone:'#dcae45',trim:'#e6c069',b:'V2.2x1.5 _1 V1.3x1.5',a:'V2.2x1.4 _1 V1.3x1.4',bb:'V1.6 D1.5 V1.6',aa:'~V1.3',bp:'~V1.3 P1',ap:'~V1.3',reja:'blanco',hoja:'media',zocalo:['#c5bfae',.95,'sillar'],...teja,bajos:{...bajo,tone:'#9a6448',obra:'ladrillo',b:'V1.6 D1.4',bp:'~V1.2'}})
finca(1198,'Catastro, foto de fachada de 2023 o posterior',{tone:'#f5f4f0',trim:'#f5f4f0',b:'~H3',bb:'~H2.6',a:'~L3#ocre',aa:'~L3#ocre',bp:'~H2.6',ap:'~L2.4#ocre',liso:true,hoja:'vidrio',v:'carbon',bajo:['#c1ab8d',3,'mamposteria'],azotea:'#dcdad3',bajos:{tone:'#b7a286',obra:'mamposteria',bajo:undefined,b:'~H2.6',bp:'~H2'}})
finca(1299,F,{tone:'#c5a483',trim:'#ead9b9',obra:'ladrillo',b:'V1.2 S3.2#pardo V1.2',bb:'~V1.2',a:'V1.2 B2.4 V1.2',aa:'~V1.2',bp:'~V1.2 P1',ap:'~V1.2',hoja:'mallorquina',puerta:'mallorquina',v:'#5b3a2a',baranda:'balaustre',hierro:'blanco',...teja,bajos:{...bajo,b:'S3#pardo V1.2'}})
finca(6200,F,{tone:'#f2efe6',trim:'#e4ddcd',b:'S2.8#pardo V1.3 P1',a:'B3.4 V1.3',bb:'~V1.3',aa:'~V1.3',bp:'~V1.3 P1',ap:'~V1.3',hoja:'mallorquina',puerta:'mallorquina',v:'#5f3a2a',hierro:'#6a4a36',...teja,teja:'ridge',bajos:{...bajo,teja:'hip',b:'W4 V1.4'}})
finca(1301,F,{tone:'#f3f0e6',trim:'#e2dac6',b:'~V1.7x1.2 P1.2',bb:'~V1.5 W3.4',bp:'~V1.4 P1',reja:'blanco',hoja:'media',v:'blanco',...teja,minimo:.45,caida:.12})
finca(1317,F,{tone:'#d98c69',trim:'#c97b58',b:'~V1.4 P1',bp:'~V1.2 P1',liso:true,azotea:'#6f7f6c'})
finca(1312,'Catastro, foto de fachada de 2025',{tone:'#f4f3f0',trim:'#dddcd8',b:'H3 L2#pardo',bb:'~H2.4',a:'H2.8#negro',aa:'~H2 V1.4',bp:'~H2.4',ap:'~V1.6',liso:true,hoja:'vidrio',v:'carbon',bajo:['#b7a58c',3,'mamposteria'],azotea:'#d8d6d0'})
finca(6198,F,{tone:'#eadbb9',trim:'#d9c597',b:'V1.4 P1#nogal V1.4',a:'~V1.3',bb:'~R1.3',aa:'~V1.3',bp:'~V1.3 P1',ap:'~V1.3',reja:'blanco',...teja,bajos:{...bajo,teja:'hip',b:'R1.4 P1#nogal'}})
finca(1300,F,{tone:'#d9ad9c',trim:'#e9d2c2',b:'V1.8 P1 V1.8',a:'V1.8 V1.2',bb:'~V1.4',aa:'~V1.4',bp:'~V1.4 P1',ap:'~V1.3',azotea:'#b26a50',bajos:{...bajo,tone:'#e8dcc4',teja:'hip',b:'W4'}})
finca(1309,F,{tone:'#f1efe8',trim:'#4a332b',b:'V1.8 V1.4 P1.6 V1.8',bb:'~V1.6 P1.2',a:'~V1.4',aa:'~V1.4',bp:'~V1.5 P1',ap:'~V1.3',hoja:'mallorquina',v:'#74262f',p:'#74262f',...teja,alero:.9,caida:.2,bajos:{...teja,alero:.9,caida:.18,b:'V1.6 S3#granate V1.6'}})
finca(1313,F,{tone:'#b9604a',trim:'#ecd3ac',b:'W5 V1.8 A1.6 V1.8',bb:'~V1.7 W4',a:'V2.4x.7 V1.4',aa:'~V1.4',bp:'~V1.5 P1',ap:'~V1.3',reja:'negro',hoja:'media',v:'#6d4230',dentro:'#c36b53',...teja,bajos:{...teja,caida:.14,b:'W5 V1.8 A1.6 V1.8'}})
finca(1200,F,{tone:'#e7e6e1',trim:'#8a8f93',b:'~H1.6',bb:'~H2.4',a:'v.5x1.7 _4',aa:'~H2',bp:'~H2.4',ap:'~V1.6',liso:true,hoja:'vidrio',v:'carbon',azotea:'#747b80',
 // La cuña de pizarra que da a Violant de Casalduch: alta al oeste, baja hacia la piscina.
 vol:{660:{...cuna,extra:{storeys:[2,7.4]},caras:{'660/0':{b:'H.7@.25',a:'H.7@.25'},'660/1':{b:'',a:'v.45x.6 v.45x.6 v.45x.6',extra:{lean:[3.5,1.3,undefined,'#c9c8c2','#7c8285']}},'660/2':{b:'V1.2',a:''},'660/3':{a:''}}},
  668:{...cuna,teja:'lean',caida:.36,tope:2.65,barro:'#c9c8c2',extra:{storeys:[1,4.75]},caras:{'668/0':{b:'H2.4 H2.4'},'668/1':{b:'H3.4'},'668/2':{b:''}}},667:{tone:'#7e8790',obra:'pizarra',b:'_6',a:'H1'},662:{tone:'#f0efeb'}}})
finca(1189,F,{barro:'#f2d5b5',tone:'#d1713e',trim:'#e7b07f',b:'V1.6 H1.8 V1.3',bb:'~V1.4 P1',a:'~V1.3',aa:'~V1.3',bp:'~V1.3 P1',ap:'~V1.3',reja:'blanco',hoja:'media',v:'blanco',...teja,bajos:{...bajo,b:'R1.6#blanco P1'}})
// Agulles 5: cuatro bloques de pizarra y revoco blanco con huecos ocres.
finca(1311,F,{tone:'#5d6369',trim:'#4b5156',obra:'pizarra',b:'~V2.6x.9#c98d3f V1.6x.9#c98d3f',bb:'~V1.8x.9#c98d3f',a:'~V2.6x1#c98d3f V1.6x1#c98d3f',aa:'~T3.4 V1.6#c98d3f',bp:'~V2.4x1#c98d3f T3.4',ap:'~T3.4 V2#c98d3f',liso:true,hoja:['vidrio','liston'],baranda:'mate',hierro:'#a7b6ba',dentro:'#d9d8d3',hondo:1.5,hueco:1.5,azotea:'#80838a',
 vol:Object.fromEntries([1058,1060,1062,1072].map(b=>[b,{tone:'#ecebe6',obra:undefined}]))})
finca(1310,F,{tone:'#b3a594',trim:'#a2937f',b:'~H2.2 V1.6',bb:'~H2.2',a:'~T3.6 V1.4',aa:'~V1.6x.9',bp:'~H2 V1.4',ap:'~T3.4 V1.5x.9',liso:true,hoja:'vidrio',v:'carbon',baranda:'mate',hierro:'#8fb4bf',dentro:'#cfc4b4',hondo:1.5,hueco:1.6,azotea:'#a7a096',franja:'#cbbfae',
 vol:Object.fromEntries([1038,1039,1040].map(b=>[b,{tone:'#544a45'}]))})
finca(1372,F,{tone:'#f1efea',trim:'#f1efea',b:'~N2.4 H2',bb:'~N2.4',a:'~V1.3x1.5#pardo',aa:'~T3.4 V1.2#pardo',bp:'~V1.4x1.5#pardo',ap:'~T3.4 V1.3#pardo',liso:true,hoja:'mallorquina',v:'#6b4a38',baranda:'mate',hierro:'#b9cdd2',dentro:'#e7e3da',hondo:1.5,aire:.75,hueco:1.3,bandas:['#c9b49b',.35,.1,.1]})
finca(1347,'Catastro, foto de fachada de 2018 o posterior',{tone:'#e5e1d7',trim:'#2f2f2d',b:'~H2.8',bb:'~H2.8',a:'~L1.8#c39d6d H1.5#negro',aa:'~L1.8#c39d6d H1.5#negro',bp:'~H2.4',ap:'~L1.7#c39d6d',liso:true,hoja:'vidrio',v:'carbon',aire:.35,hueco:.6,azotea:'#8f8f8b',
 extra:{}})
finca(1306,F,{tone:'#f1eee4',trim:'#ddd5c1',b:'~V1.5 P1',a:'V1.4 B3 V1.4',bb:'~V1.4',aa:'~V1.4',bp:'~V1.4 P1',ap:'~V1.3',baranda:'balaustre',hierro:'blanco',...teja,bajos:{teja:undefined,remate:['balaustre',.85,1,'blanco'],b:'W4 V1.4'}})
finca(1307,F,{tone:'#d58745',trim:'#f4efe2',b:'A1.6#blanco A1.6#blanco V1.4',a:'V.8 V1.6 V1.6',bb:'~V1.4',aa:'~V1.3',bp:'~V1.4 P1',ap:'~V1.3',marco:'blanco',v:'blanco',hoja:'mallorquina',...teja,bajos:{...bajo,b:'H3.6#blanco'}})
finca(1308,F,{tone:'#eadcb8',trim:'#d8c598',b:'V1.6 D1.4 V1.6',bb:'W4 V1.6',a:'~V1.3',bp:'~V1.4 P1',ap:'~V1.3',hoja:'mallorquina',v:'#6f4b34',...teja,bajos:{...teja,caida:.14,b:'V1.6 D1.4 V1.6'}})
finca(1334,F,{tone:'#f3f0e8',trim:'#e6dfcf',b:'V1.4 D1.9#nogal V1.4',a:'B2.6#a8693a v.9x.9 B2.6#a8693a',bb:'~V1.4',aa:'~V1.3',bp:'~V1.4 P1',ap:'~V1.3',hoja:'mallorquina',puerta:'mallorquina',v:'#a8693a',baranda:'mate',hierro:'#dedad0',...teja,alero:.7})
finca(1336,F,{tone:'#ead9a6',trim:'#d6c38b',b:'~V1.4 _1',bb:'~V1.4 P1',bp:'~V1.4 P1',hoja:'mallorquina',v:'#6b4a35',zocalo:['#b58e6c',1,'ladrillo'],...teja,caida:.14})
finca(1338,F,{tone:'#ece1c0',trim:'#d9caa0',b:'S3.4#blanco',a:'V1.3 _2 V1.3',bb:'~V1.3 P1',aa:'~V1.3',bp:'~V1.3 P1',ap:'~V1.3',hoja:'mallorquina',v:'#6b2f2a',...teja,teja:'ridge',bajos:{...bajo,teja:'hip',b:'V1.4 S3#blanco'}})
finca(1341,'Mismo chalé medido al sur de la calle',{tone:'#f3f0e8',trim:'#e4ddcd',b:'~V1.2',bp:'~V1.2',liso:true})
finca(1337,F,{tone:'#f6e2bf',trim:'#fff0d4',b:'~V1.4 P1',bp:'~V1.4 P1',hoja:'mallorquina',v:'#7c5039',...teja,caida:.12})
finca(1339,F,{tone:'#f3f0e8',trim:'#e4ddcd',b:'V1.8 S2.8#7f95a5 V1.8',bp:'~V1.4 P1',hoja:'mallorquina',v:'#6b4a35',...teja,caida:.12})
// Violant 4 a 10: casitas blancas de 1977 con teja anaranjada.
for(const cp of [1349,1350,1351,1352])finca(cp,F,{tone:'#f5f3ec',trim:'#e8e3d6',b:'V1.4 P1 V1.3',bb:'~V1.3 W2.4',a:'~V1.2',aa:'~V1.2',bp:'~V1.3 P1',ap:'~V1.1',hoja:'mallorquina',v:'#6e4631',p:'#6e4631',...teja,teja:'ridge',barro:'#f2d5b5',caida:.21,alero:.35,bajos:{teja:'ridge',caida:.18,alero:.3,b:'V1.4 P1 V1.3',minimo:.55}})
