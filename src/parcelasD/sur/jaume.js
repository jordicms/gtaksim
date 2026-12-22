import {finca} from './taller.js'
import {torre} from './torres.js'
// Casillas -3,5 y -3,6 · Jaume I, Albacete, Sant Pasqual, Frares, els Terrers
// y Vallet Chornet.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const terr=(ids,o={})=>Object.fromEntries(ids.map(i=>[i,{...o}]))
const varios=(ids,o)=>Object.fromEntries(ids.map(i=>[i,o]))

// Villas pareadas de la glorieta, unas crema y otras salmón
finca(4911,F,{mira:270,tone:'#d9c9a3',trim:'#efe8d6',b:'V1.5x1.2#blanco P1#blanco V1.4x1.2#blanco',bb:'~V1.4x1.2#blanco',bp:'~V1.3x1.2#blanco P1#blanco',a:'V1.3x1.2#blanco B2.6#blanco V1.2x1.2#blanco',aa:'~V1.2x1.2#blanco',ap:'~V1.2x1.2#blanco',hoja:'persiana',v:'blanco',hierro:'#5b5148',franja:'#efe8d6',teja:'ridge',caida:.2,alero:.5,barro:'#cf9d80',
 bajos:{b:'~N3.4#5e564a',bb:'~N3.4#5e564a',bp:'~V1.1#blanco',teja:undefined,franja:undefined,remate:['barras',.9,1,'#5b5148'],azotea:'#b5785a'},
 vol:{16806:{tone:'#dcb391'},16810:{tone:'#dcb391'},...varios([16802,16803,16805,16807,16808,16809,16812,16815,16816,16818,16819],{b:'V.9x.9#blanco',bb:'V.9x.9#blanco',teja:'hip',caida:.16,remate:undefined})}})
finca(4913,F,{mira:0,tone:'#9d533f',trim:'#efece4',obra:'ladrillo',b:'V1.9x1.4#blanco N5#5a4a40 P1.2#blanco',bb:'V1.6x1.3#blanco H1.8#blanco V1.4x1.3#blanco',bp:'~V1.4x1.2#blanco P1#blanco',hoja:'media',v:'blanco',teja:'ridge',caida:.17,alero:.8,barro:'#c79a80',
 // La casa de detrás es blanca y plana
 vol:{16827:{obra:undefined,tone:'#efeee9',teja:undefined,b:'~H2#carbon',bb:'~H2#carbon',bp:'~H1.8#carbon V1.2#carbon',a:'~H1.8#carbon',aa:'~H1.8#carbon',ap:'~V1.4#carbon',azotea:'#d8d6cf',remate:['ático',.4,2,'#efeee9'],hoja:'vidrio'},16824:{obra:undefined,tone:'#efeee9',teja:undefined,b:'~N3.6#54585a',bb:'~N3.6#54585a',bp:'~V1.4#carbon',azotea:'#d8d6cf'}}})
finca(4998,F,{mira:180,tone:'#f3f2ee',trim:'#e4e1da',b:'V1.1x1.2#gris N2.6#7a6b5b V1.1x1.2#gris',bb:'~V1.3x1.2#gris',bp:'V1.1x1.2#gris N4.6#6e6256 V1.1x1.2#gris',a:'V1.1x1.4#gris V.9x.8#gris',aa:'~V1.1x1.2#gris',ap:'T4.6 V1.1x1.4#gris',baranda:'mate',hierro:'#cfe0e2',hondo:2,dentro:'#eceae4',hoja:'media',teja:'ridge',caida:.17,alero:.55,barro:'#d8a184',
 bajos:{teja:undefined,b:'P.9#claro',bb:'P.9#claro',bp:'P.9#claro',azotea:'#d8d3c8'}})
// Cuatro casas de ladrillo blanco con columnas azules y vigas marino
finca(4999,F,{mira:180,tone:'#e9e6de',trim:'#d9d6cd',obra:'ladrillo',b:'~H1.9#6c7073',bb:'~V1.4x1.3#6c7073 P1#6c7073',bp:'~V1.2x1.2#6c7073',a:'T4.2 V1.2x1.2#6c7073',aa:'~V1.3x1.2#6c7073',ap:'~V1.1x1.1#6c7073',baranda:'rejilla',hierro:'#b9bcb4',hondo:1.6,dentro:'#e4e1d8',hoja:'mallorquina',azotea:'#aeb0ad',remate:['ático',.4,2],liso:true,
 bajos:{obra:undefined,tone:'#7f9ab8',b:'S2.6#blanco',bb:'S2.6#blanco',bp:'~N2.4#4f5a66',remate:['rejilla',.95,1,'#b9bcb4'],azotea:'#c9c6bc'},
 vol:{17114:{b:'N2.8#59636c',a:'T2.9',tone:'#8aa3bd',obra:undefined},17115:{b:'N2.8#59636c',a:'T2.9',tone:'#8aa3bd',obra:undefined}}})
finca(5001,F,{mira:90,tone:'#cfa273',trim:'#ecd9bd',b:'R1.5x1.3#blanco N1.6#8c6f52 P1.2#blanco R1.5x1.3#blanco',bb:'~R1.4x1.3#blanco',bp:'~V1.4x1.2#blanco P1#blanco',a:'R1.5x1.3#blanco V2.4x1#blanco R1.5x1.3#blanco',aa:'~R1.4x1.2#blanco',ap:'~V1.3x1.2#blanco',marco:'#f0e2cb',zocalo:['#a5543c',.32],hoja:'media',teja:'hip',caida:.17,alero:.75,barro:'#c79c7f',
 caras:{'17149/21':{b:'R1.4x1.3#blanco',a:'R1.4x1.3#blanco'},'17149/13':{b:'R1.4x1.3#blanco',a:'R1.4x1.3#blanco'}},
 vol:{17147:{b:'~N3.4#6b5a49 P1#blanco'},17152:{b:'P1.2#blanco H2#blanco',teja:'hip',caida:.14},17153:{b:'S2.8#blanco',bb:'S2.8#blanco',a:''},17148:{b:'V.8#blanco',a:'V.8#blanco'},17150:{b:'V.8#blanco',a:'V.8#blanco'}}})
finca(5106,F,{mira:180,tone:'#f3f1ec',trim:'#a5603f',b:'V1.5x1.5#5a3b2c V1.5x1.5#5a3b2c A3#8a5a3f',bb:'~V1.4x1.4#5a3b2c',bp:'~V1.3x1.3#5a3b2c P1#5a3b2c',a:'V1.5x1.5#5a3b2c V1.5x1.5#5a3b2c B3#5a3b2c',aa:'~V1.4x1.4#5a3b2c',ap:'~V1.2x1.2#5a3b2c',marco:'#a55c42',baranda:'balaustre',hierro:'blanco',hoja:'media',teja:'hip',caida:.17,alero:.6,barro:'#d3946f',zocalo:['#cbbfa9',.35],
 vol:{17646:{tone:'#a9664b',obra:'ladrillo',b:'V.9x.9#carbon',bb:'S2.6#blanco',teja:'ridge',caida:.2,zocalo:undefined,alero:.25},17648:{tone:'#a9664b',obra:'ladrillo',b:'V.9x.9#carbon',bb:'P1#carbon',teja:'lean',zocalo:undefined},17647:{b:'N4#6b5847',bb:'N1.6#6b5847',teja:'lean',zocalo:undefined}}})
finca(5107,F,{mira:90,tone:'#f3f0e9',trim:'#e4ddcf',b:'~W4',bb:'~W4',bp:'~V1.4x1.3#8a3f35',a:'V1.7x1.3#8a3f35 V1.7x1.3#8a3f35 V1.7x1.3#8a3f35',aa:'~V1.5x1.3#8a3f35',ap:'~V1.4x1.3#8a3f35',hoja:'mallorquina',v:'#8a3f35',p:'#8a3f35',porche:2.2,teja:'hip',caida:.17,alero:.55,barro:'#c98a6d',
 bajos:{teja:'lean',caida:.12,alero:.4}})
finca(5096,F,{mira:270,tone:'#f2f0ec',trim:'#e0dcd2',b:'V1.6x1.3#7a4a34 N3#8a7a66 V1.6x1.3#7a4a34',bb:'~V1.5x1.3#7a4a34',bp:'~V1.5x1.3#7a4a34 P1#7a4a34',zocalo:['#a59c8f',.6,'laja'],hoja:'mallorquina',v:'#7a4a34',teja:'hip',caida:.13,alero:.7,barro:'#8d7a6e',
 vol:{17508:{b:'N4#6f665a',teja:undefined,zocalo:undefined}}})

// Albacete, lado oeste
finca(5029,F,{mira:90,tone:'#f3f2ee',trim:'#e4e2da',obra:'ladrillo',b:'~H2.2#carbon',bb:'~V1.4#carbon',bp:'~V1.4#carbon P1#carbon',a:'V1.8x1.2#gris T3.6 V1.8x1.2#gris',aa:'~V1.5x1.2#gris',ap:'~V1.3x1.2#gris',baranda:'mate',hierro:'#cfe0e2',hondo:1.7,hoja:'vidrio',v:'carbon',teja:'hip',caida:.14,alero:.45,barro:'#5c5f66',
 // Frontón con columnas hacia el jardín
 caras:{'17244/11':{b:'V.9#carbon'}},
 vol:{17249:{b:'~N3#4f5458',bb:'~N3#4f5458',teja:undefined,remate:['ático',.5,1],azotea:'#cfcdc6'},17245:{b:'',a:['','','~V1.6x.8#gris'],aa:['','','~V1.6x.8#gris'],ap:['','','~V1.6x.8#gris'],obra:undefined},
  ...varios([17246,17247,17248,17250,17251,17252],{b:'~V1.1#carbon',bb:'~V1.1#carbon',teja:undefined,obra:undefined,azotea:'#cfcdc6'})}})
// Tres casas gemelas de arcos blancos, con el garaje a un lado
const gemela=g=>({mira:90,tone:'#f3f1eb',trim:'#e6e0d3',b:`A2 A2.6 A1.6`,bb:'~V1.2x1.2#blanco',bp:'~V1.2x1.1#blanco P1#7a4a34',a:'V1.2x1.2#blanco Q3#blanco',aa:'~V1.2x1.1#blanco',ap:'~V1.1x1.1#blanco',baranda:g?'balaustre':'barras',hierro:'blanco',hoja:'persiana',teja:'hip',caida:.17,alero:.3,barro:'#d89273',
 bajos:{b:'~A2.2#6b4634',bb:'~A2.2#6b4634',bp:'S2.4'+(g??'#f4f3ef'),teja:'lean',caida:.14}})
finca(5030,F,{...gemela('#2f5140'),caras:{'17256/3':{b:'S2.4#2f5140'}}})
finca(5031,F,{...gemela(),caras:{'17260/3':{b:'S2.5#f4f3ef'}}})
finca(5032,F,{...gemela(),caras:{'17264/3':{b:'S2.4#f4f3ef'}}})
finca(5034,F,{mira:180,tone:'#f1efe9',trim:'#e6e1d6',b:'~V1.3x1.1#blanco',bp:'~V1.3x1.1#blanco P1#blanco',a:'~V1.3x1.1#blanco',ap:'~V1.3x1.1#blanco',hoja:'media',teja:'hip',caida:.16,alero:.45,barro:'#dc9d7d'})
finca(5033,F,{mira:180,tone:'#f2f0ea',trim:'#e6e1d6',b:'A2.6#8a6a50 A2#8a6a50',bb:'~A2.2#8a6a50',bp:'~V1.3x1.1#blanco P1#7a4a34',a:'~V1.3x1.1#blanco',ap:'~V1.3x1.1#blanco',hoja:'persiana',teja:'hip',caida:.17,alero:.35,barro:'#d89273'})

// Jaume I de Sant Pasqual hacia el norte
finca(4914,F,{mira:90,tone:'#ebe8e0',trim:'#d9d5ca',obra:'ladrillo',b:'V1.5x1.3#blanco H1.8#blanco V1.4x1.3#blanco',bb:'~V1.4x1.3#blanco',bp:'~V1.3x1.2#blanco P1#blanco',a:'V1.4x1.2#blanco B2.2#blanco',aa:'~V1.4x1.2#blanco',ap:'~V1.2x1.1#blanco',hoja:'persiana',v:'blanco',hierro:'claro',teja:'hip',caida:.17,alero:.45,barro:'#5f6a70',
 bajos:{teja:'hip',caida:.1,b:'~N3.2#5b6063',bb:'~N3.2#5b6063'},vol:{16828:{b:'P1#blanco',bb:'P1#blanco',teja:undefined,azotea:'#cfcbc0'}}})
// Cuatro ibicencas blancas de revoco áspero; una ya reformada
const ibiza=c=>({tone:'#f3f1ec',trim:'#e9e5dc',b:`V1.4x1.3${c} V1.4x1.3${c}`,bb:`~V1.4x1.3${c}`,bp:`~V1.2x1.2${c} P1${c}`,a:`V1.4x1.2${c} V1.1x1.2${c}`,aa:`~V1.3x1.2${c}`,ap:`~V1.1x1.1${c}`,hoja:'mallorquina',v:c,liso:true,azotea:'#b8705a',remate:['ático',.55,2,'#f3f1ec'],
 bajos:{b:'~N3#6d6459',bb:'~N3#6d6459',bp:'~N2.6#6d6459',remate:['ático',.5,1,'#f3f1ec'],azotea:'#b8705a'}})
finca(4912,F,{...ibiza('#4a382e'),mira:270})
finca(4915,F,{...ibiza('#e6e6e2'),mira:90,reja:'negro'})
finca(4916,F,{...ibiza('#4a382e'),mira:90})
finca(4917,'Catastro, foto de fachada de 2023 o posterior, y ortofoto PNOA',{tone:'#f1f1ee',trim:'#e3e3df',b:'~H1.8#carbon',bb:'~V1.4#carbon',bp:'~V1.3#carbon P1#carbon',a:'V1.2x1.2#carbon V1.2x1.2#carbon',aa:'V1.2x1.2#carbon V1.2x1.2#carbon',ap:'~V1.2x1.2#carbon',hoja:'lamas',v:'carbon',liso:true,azotea:'#c9c7c0',remate:['ático',.5,2],
 vol:{16841:{tone:'#7a5a43',obra:undefined,b:'~V1.2#carbon'},16843:{b:'S2.4#carbon',remate:undefined}},
 caras:{'16842/2':{extra:{patches:[[.5,4.1,3.35,2.55,'#7a5a43','liston']]}},'16841/4':{extra:{patches:[[.5,5.9,3.35,2.55,'#7a5a43','liston']]}}}})
finca(4910,F,{mira:270,tone:'#f4f2ed',trim:'#e6e2d8',b:'S2.4#blanco R1.3x1.1#8a4e32 R1.1x1#8a4e32 P1.1#8a4e32',bb:'~V1.4x1.2#8a4e32',bp:'~V1.3x1.1#8a4e32 P1#8a4e32',a:'V1.6x1.2#8a4e32 V1.4x1.2#8a4e32',aa:'~V1.4x1.2#8a4e32',ap:'~V1.2x1.1#8a4e32',reja:'claro',zocalo:['#a59d90',.4,'laja'],hoja:'persiana',v:'#8a4e32',teja:'hip',caida:.18,alero:.5,barro:'#dd9b78'})
finca(4909,F,{mira:180,tone:'#ece5d3',trim:'#d9d2bf',b:'V1.6x1.6#blanco P1#blanco V1.4x1.6#blanco A2.4#c7bda6',bb:'~R1.5x1.5#blanco',bp:'~V1.3x1.3#blanco P1#blanco',a:'V1.9x1.2#blanco V1.4x1.2#blanco',aa:'~V1.5x1.2#blanco',ap:'~V1.2x1.1#blanco',bajo:['#efeae0',3,'ladrillo'],reja:'blanco',hoja:'persiana',teja:'hip',caida:.16,alero:.6,barro:'#b98f78',
 vol:{16795:{b:'A2.4#c7bda6 V1.6x1.6#blanco V1.6x1.6#blanco P1#blanco',a:'V1.6x1.2#blanco V1.6x1.2#blanco V1.6x1.2#blanco V1.6x1.2#blanco',teja:undefined,azotea:'#b98f78'},16790:{b:'~N2.2#5a544b',bb:'~N2.2#5a544b',teja:undefined,azotea:'#6f8a5a',bajo:undefined}}})
// Tres casas modernas de ladrillo claro con paños de madera y antracita
const moderna={tone:'#ebe4ce',trim:'#d6cfba',obra:'ladrillo',b:'V1.5x1.3#aluminio V1.5x1.3#aluminio',bb:'~V1.4x1.3#aluminio',bp:'~V1.3x1.2#aluminio P1#carbon',a:'V1.5x1.3#aluminio V1.2x1.3#aluminio',aa:'~V1.3x1.3#aluminio',ap:'~V1.2x1.2#aluminio',hoja:'persiana',v:'aluminio',azotea:'#c3beb0',remate:['ático',.4,2],liso:true,
 bajos:{b:'~N2.8#5a5148',bb:'~N2.8#5a5148',bp:'~N2.4#5a5148',obra:undefined,tone:'#8f9598',azotea:'#b9b7b0'}}
finca(4901,F,{...moderna,mira:0,caras:{'16726/3':{b:'V1.5x1.3#aluminio P1.1#carbon V1.4x1.3#aluminio',a:'V.8x1.1#aluminio V1.2x1.3#aluminio V1.4x1.6#aluminio',extra:{patches:[[.62,1.5,.1,6,'#7d4e35','liston'],[.38,2.2,2.6,1.2,'#7d4e35','liston'],[.08,1.9,3.1,3.3,'#3d434a']]}},'16726/2':{extra:{patches:[[.5,2.3,3.1,3.3,'#3d434a']]}}}})
finca(4907,F,{...moderna,mira:180,caras:{'16781/0':{a:'V2x2#8c9093',extra:{}},'16781/4':{a:'V1.6x1.3#aluminio _3 V1.6x1.3#aluminio V1.4x1.1#aluminio',extra:{patches:[[.5,3.4,3.5,1.5,'#7d4e35','liston']]}}}})
finca(4908,F,{...moderna,mira:270,caras:{'16789/1':{a:'V.6x1.7#carbon V1.4x1.3#aluminio',extra:{patches:[[.86,1.2,3.1,3.3,'#3d434a']]}},'16789/5':{a:'V1.6x1.3#aluminio',extra:{patches:[[.4,2.6,.2,2.9,'#7d4e35','liston']]}}},vol:{16785:{b:'N5.4#5a5148',bb:'N2.4#5a5148',remate:['mate',1,1,'#cfe0dd']},16788:{remate:['mate',1,1,'#cfe0dd']}}})
// Torre crema de pilares y remates rojo teja
torre(4895,F,{tone:'#ece4cd',trim:'#efe8d6',b:'~N2.4#59524a',a:'~V1.2x1.2#7d3b34',aire:1.4,hoja:['persiana','media'],hierro:'#3f3a38',hondo:1.8,peto:.12,dentro:'#e9dfc6',azotea:'#b0533f',remate:['ático',1.1,8,'#b0483c'],
 terrazas:terr([16676,16677,16679,16681,16682]),cerradas:[3,5],
 cada:(v,r,m)=>v.bu===16680&&r.length>8?{a:r.length>12?'T4.6 V1.1x1.2#7d3b34 T4.6':'T3.6 V1.1x1.2#7d3b34 T3',extra:{ownTerraces:true,strips:[[.03,.5,'#b0483c',undefined,0,8],[.97,.5,'#b0483c',undefined,0,8],[.5,.45,'#b0483c',undefined,0,8]]}}:
   [16676,16679,16681,16682].includes(v.bu)&&r.length>5?{extra:{ownTerraces:true,strips:[[.02,.34,'#b0483c',undefined,0,8],[.98,.34,'#b0483c',undefined,0,8]]}}:undefined})
// Polideportivo municipal
finca(4809,F,{tone:'#d3a542',trim:'#c79434',b:'',bp:'~v.6x.6#5f4326 V1.6x.8#5f4326',a:'',ap:'~V.4x1.7#5f4326 V.4x1.7#5f4326',hoja:'lamas',aire:3,hueco:1.4,teja:'hip',caida:.12,barro:'#cf9f82'})
