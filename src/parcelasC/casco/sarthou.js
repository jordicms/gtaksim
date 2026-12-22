import {finca} from './fachada.js'
// Casillas -4,-4 y -3,-4 · Albocàsser, Balma, Sarthou Carreres y Jaume I.
const F='Catastro, foto de fachada de abril de 2017, y ortofoto PNOA'
const teja={teja:'hip',caida:.17,alero:.5}

// Albocàsser 2 a 18: adosados con porche hondo y dos aleros de teja.
const albo=(cp,tone,more={})=>finca(cp,F,{tone,trim:tone,b:'W4.4',a:'V1.6x.9 V1.4x.9',bp:'V1.6#nogal P1#nogal',ap:'~V1.2',porche:1.9,hoja:'mallorquina',v:'#7d4a30',dentro:tone,extra:{ledges:[[.5,5.2,3.6,.3,.22,'#c58b6a']]},hilera:true,teja:'ridge',caida:.17,alero:.35,bajos:{b:'W4.2',teja:'lean',caida:.12,alero:.3,porche:2},...more})
albo(1227,'#f1eee5');albo(1228,'#d79a22');albo(1229,'#a9d6a3');albo(1230,'#f2f0e8');albo(1231,'#ead9b4');albo(1232,'#f3f1ea')
albo(1233,'#f3f1ea',{b:'H4.4#blanco',bajos:{b:'H4.2#blanco',teja:'lean',caida:.12,alero:.3}})
albo(1234,'#ece9e8',{b:'R1.8x2.2#blanco R1.8x2.2#blanco',reja:'blanco',bajos:{b:'H1.8#blanco H1.8#blanco',teja:'lean',caida:.12,alero:.3}})
albo(1235,'#f1efea',{bb:'~V1.4 P1#nogal',vol:{768:{b:'W5',teja:undefined,liso:true,azotea:'#dfe4e4'}}})

// Mare de Déu de la Balma: hilera de 1984 con terraza corrida en la primera.
const balma=(cp,tone,more={})=>finca(cp,F,{tone,trim:'#f1ece2',b:'V2.4#blanco P1#nogal',a:'V1.5x1.2 V1.5x1.2',bp:'V1.6 P1',ap:'~V1.2',hoja:'mallorquina',puerta:'mallorquina',v:'blanco',hilera:true,teja:'ridge',caida:.16,alero:.35,
 bajos:{b:'W4',porche:1.5,teja:undefined,remate:['barras',.75,1,'blanco']},...more})
balma(1210,'#f2f0e9',{b:'V1.8#nogal P1#nogal',v:'#8a6238',bb:'~V1.3',aa:'~V1.3'})
balma(1209,'#f1eee7',{v:'#8a5a3a'})
for(const cp of [1208,1207,1206])balma(cp,'#e6bfa0')
balma(1205,'#dcab9b',{b:'M4#pardo',mirador:'#6b4a36'})
balma(1204,'#e6dbbb',{b:'P1#blanco V2.6#blanco',zocalo:['#a79f8b',.9,'mamposteria']})
balma(1203,'#d58d86',{b:'M4.2#blanco P.9#blanco',mirador:'#eceae6',bb:'~V1.2',aa:'~V1.2'})

finca(1187,F,{tone:'#d6dde6',trim:'#8c9bab',b:'v.5x1.7 v.5x1.7 H2.4',a:'V1.7x1 V1.7x1',bb:'~v.5x1.6 H2.2',aa:'~V1.5x1',bp:'~V1.4 H2',ap:'~V1.4x1',hoja:'media',liso:true,azotea:'#7f8a94'})
finca(1195,'Catastro, foto de fachada de 2017 o posterior',{tone:'#c4636c',trim:'#ecdcb9',b:'V1.6x1.6#granate D1.6#nogal V1.6x1.6#granate',a:'V1.3x1.5#granate B2.2 V1.3x1.5#granate',bb:'~V1.5#granate',aa:'~V1.3x1.5#granate',bp:'~V1.4#granate P1',ap:'~V1.2#granate',marco:'#ecdcb9',bajo:['#cdb68d',3.1,'sillar'],hoja:'persiana',barro:'#8f7f78',...teja,alero:.7,franja:'#ecdcb9'})
finca(1186,F,{tone:'#a9694b',trim:'#ddb65c',obra:'ladrillo',b:'R2.6x1.4#blanco D1.2#blanco R1.6x1.6#blanco',a:'V1.3#blanco B2.4#blanco V1.3#blanco',bb:'~R1.5#blanco',aa:'~V1.3#blanco',bp:'~V1.4#blanco P1#blanco',ap:'~V1.3#blanco',reja:'blanco',baranda:'balaustre',hierro:'blanco',...teja,bajos:{b:'W4.4',tone:'#ddb65c',obra:undefined,porche:2.4,teja:'hip',caida:.14,alero:.45}})
finca(1194,F,{tone:'#d9a22e',trim:'#c58f22',b:'A2.2#pardo V1.5',a:'~V1.3#pardo',bb:'~V1.4#pardo W3',aa:'~V1.3#pardo',bp:'~V1.4#pardo P1',ap:'~V1.2#pardo',azotea:'#c9a55e',remate:['ático',.6],bajos:{b:'W3.4',teja:'lean',caida:.12,remate:undefined}})
finca(1191,F,{tone:'#ecd7a6',trim:'#d8bf86',b:'V1.4#pardo P1#nogal V1.4#pardo',a:'~V1.3#pardo',bp:'~V1.4#pardo P1',ap:'~V1.2#pardo',hoja:'mallorquina',...teja,teja:'ridge',vol:{596:{b:'W6',tone:'#a4533c',obra:'ladrillo',teja:'ridge',caida:.2,barro:'#e3a596',porche:4}}})
finca(1192,F,{tone:'#bfd6cb',trim:'#eef0ea',b:'V1.4#blanco P1#blanco V1.4#blanco',a:'V1.2#blanco V1.2#blanco',bb:'~V1.3#blanco',aa:'~V1.2#blanco',bp:'~V1.3#blanco P1#blanco',ap:'~V1.2#blanco',hoja:'mallorquina',v:'blanco',zocalo:['#a88f7b',.75,'mamposteria'],...teja,teja:'ridge',bajos:{b:'V1.3#blanco P1#blanco',teja:'lean',caida:.14,alero:.35}})
finca(1193,F,{tone:'#ecebe7',trim:'#d3d2cd',b:'~H3',a:'B3.4 L2#carbon',bb:'~H2.4',aa:'~V1.6#carbon',bp:'~H2.4',ap:'~V1.6#carbon',baranda:'mate',hierro:'#a9c4cc',hoja:'vidrio',v:'carbon',liso:true,azotea:'#b8b8b4',vol:{614:{tone:'#53585c',obra:'pizarra'},616:{tone:'#4b4f53',b:'G4.6#carbon'},613:{tone:'#53585c',obra:'pizarra'}}})
finca(1185,F,{tone:'#f0eee8',trim:'#dcd8cd',b:'V1.4x1.1#pardo V1#pardo A1.5#pardo',a:'V1.2x1.1#pardo _2 V1.6x1.2#blanco',bb:'~V1.3#pardo',aa:'~V1.3#pardo',bp:'~V1.3#pardo P1',ap:'~V1.2#pardo',liso:true,azotea:'#c9a98f'})

finca(1358,F,{tone:'#e2a273',trim:'#efdcb8',b:'R2.2#blanco D1.4#nogal R1.6#blanco',a:'T3 V1.6#blanco',bb:'~R1.6#blanco W3.4',aa:'~V1.4#blanco',bp:'~V1.4#blanco P1',ap:'~V1.3#blanco',baranda:'balaustre',hierro:'blanco',reja:'blanco',dentro:'#e2a273',...teja,bajos:{tone:'#ab7253',obra:'ladrillo',b:'R1.8#blanco',teja:'hip',caida:.13,alero:.45,vol:{}},vol:{1313:{tone:'#ab7253',obra:'ladrillo',teja:undefined,b:'~R1.8#blanco',remate:['balaustre',.85,1,'blanco']}}})
finca(1406,F,{tone:'#d39355',trim:'#c58548',b:'~N2.4 V1.4',bb:'~V1.3 N2.4',a:'~V1.7x1.1#claro',aa:'~T3.6 V1.4#claro',bp:'~V1.3x1#claro',ap:'~T3.4 V1.4x1.1#claro',baranda:'mate',hierro:'#bcd0d0',dentro:'#e8d5b4',hondo:1.4,aire:1.6,hueco:1.6,hoja:'media',liso:true,azotea:'#c9a27a',vol:{1684:{tone:'#a13d38',b:'W8',porche:4,azotea:'#a53f3a'},1690:{b:'~N2.4',azotea:'#b9a893'}}})
finca(1315,'Catastro, foto de fachada de 2020 o posterior',{tone:'#ecebe8',trim:'#cfcfcc',b:'~H3.4#carbon',bb:'~H2.6#carbon',a:'~T4',aa:'~v.7x1.8 T3',bp:'~H2.4#carbon v.6',ap:'~v.7x1.8 V1.6#carbon',baranda:'mate',hierro:'#9db3bd',dentro:'#4e5a68',hondo:1.3,hoja:'vidrio',v:'carbon',liso:true,aire:.8,hueco:1.8,azotea:'#d2d1cc'})
finca(1397,F,{tone:'#b49a78',trim:'#cbb391',obra:'mamposteria',b:'V1x1.3#pardo A1.5#pardo V1x1.3#pardo',a:'~V.9x1.3#pardo',bb:'~V.9x1.2#pardo',aa:'~V.9x1.2#pardo',bp:'~V.9#pardo P1.1#pardo',ap:'~V.8#pardo',liso:true,hoja:'mallorquina',v:'#6b4d38',aire:2.4,hueco:2.6,obraPatio:'mamposteria',teja:'ridge',caida:.17,alero:.25,vol:{1628:{remate:['ático',.7]}}})
for(const [cp,tone,trim]of [[1197,'#cf7a44','#dd9a5e'],[1199,'#e3bf55','#f0dca0']])finca(cp,F,{tone,trim,b:'S5#blanco _1 V1.4x2#claro',a:'B3#blanco V1.3x1.8#claro',bb:'~V1.6 D1.3#nogal',aa:'~V1.4#blanco',bp:'~V1.5 P1',ap:'~V1.3#blanco',bajo:['#9b6147',3.1,'ladrillo'],hoja:'persiana',hierro:'claro',...teja,alero:.75,caida:.13,bajos:{...teja,b:'W4 V1.4',tone:'#a5694c',obra:'ladrillo',bajo:undefined,caida:.12,alero:.5,porche:2.2}})
finca(1354,F,{tone:'#b8434a',trim:'#eceae4',b:'W10',a:'~V1.3#blanco',bb:'~V1.6 H2.4',aa:'~V1.3#blanco',bp:'~V1.6x.9 P1',ap:'~V1.3#blanco',hoja:'mallorquina',v:'blanco',porche:2.6,dentro:'#b8434a',liso:false,azotea:'#e3dfd6',barro:'#e3b7a5',teja:'hip',caida:.1,alero:.6,bajos:{teja:undefined,liso:true,b:'W10',bb:'~V1.8x1',bp:'~V1.6x.9 P1'}})
finca(1196,F,{tone:'#a4694c',trim:'#e0b869',obra:'ladrillo',b:'D1.2#blanco V1.1x1.7#blanco H1.8#blanco',a:'V1.7x2#blanco V1#blanco V1.7x2#blanco',bb:'~V1.4#blanco',aa:'~V1.3#blanco',bp:'~V1.4#blanco P1#blanco',ap:'~V1.3#blanco',hoja:'mallorquina',v:'blanco',franja:'#e0b869',...teja,alero:.65,bajos:{b:'W3.6',tone:'#e0b869',obra:undefined,porche:2.4,teja:'hip',caida:.13,alero:.45}})
