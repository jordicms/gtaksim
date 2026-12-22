import {finca} from './obra.js'
// Casillas -4,8 y -5,8 · Las cuatro urbanizaciones entre Jordi de Sant Jordi,
// Xarq Al-Andalus y les Barraques, y la caseta del camino.
const F='Catastro, foto de abril de 2017, y ortofoto PNOA de 2024'
const blanca={tone:'#f3f1ea',trim:'#dedcd4',v:'blanco',hoja:'persiana'}
const parda='#a9a7a4'

// Seis casas pareadas: ladrillo pardo abajo, hastial blanco y teja parda.
finca(4657,F,{...blanca,mira:270,b:'~V1.4#blanco',a:'~V1.2#blanco',hoja:'mallorquina',teja:'ridge',caida:.19,alero:.38,barro:parda,bajo:['#a9795f',3.1,'ladrillo'],aire:1.3,hueco:1.5,
 rumbos:{O:{b:'~H1.8#nogal V1.3#blanco',a:'~V1.3#blanco'},E:{b:'~V1.4#blanco P1.1#nogal',a:'~V1.3#blanco'},N:{b:'~V1.3#blanco',a:'V1.2x1.1#blanco _1 v.6'},S:{b:'~V1.3#blanco',a:'V1.2x1.1#blanco _1 v.6'}},
 bajos:{bajo:undefined,obra:'ladrillo',tone:'#a9795f',rumbos:{O:{b:'~N2.4'},E:{b:'D1.1#nogal V1.1#blanco'},N:{b:'N2'},S:{b:'N2'}},teja:'lean',caida:.16}})
// Trece villas salmón claro con chimenea alta y teja, alrededor de dos calles
// interiores que Catastro cuenta como cuerpos de una planta.
finca(4658,F,{tone:'#f0dcc2',trim:'#f3e6d2',mira:0,b:'~V1.3#blanco',a:'~V1.2#blanco',hoja:'persiana',v:'blanco',teja:'hip',caida:.17,alero:.44,barro:'#dcb796',marco:'#f7efe2',aire:1.2,hueco:1.6,baranda:'barras',hierro:'blanco',
 rumbos:{E:{b:'~H2#blanco V1.2#blanco',a:'~Q1.8#blanco V1.2#blanco'},O:{b:'~V1.3#blanco',a:'~V1.2#blanco'},N:{b:'~V1.4#blanco',a:'~V1.2#blanco'},S:{b:'~V1.4#blanco D1.1#nogal',a:'~V1.3#blanco'}},
 bajos:{rumbos:{E:{b:'S2.5#blanco'},O:{b:'S2.5#blanco'},N:{b:'~N2'},S:{b:'~N2'}},teja:'lean',caida:.15,azotea:'#d3a98a'},suelos:[15574,15588]})
// Tres casas distintas en una finca: la de ladrillo y aleros, la blanca de
// planta redonda y la de teja parda del fondo.
finca(4659,F,{tone:'#ece0b8',trim:'#f3f1ea',mira:0,b:'V1.2x2#blanco P1.2#nogal _1 V1.2#blanco',a:'V1.2x1.9#blanco _1 V3x.7#blanco',bp:'~V1.5#blanco',ap:'~V1.4#blanco',hoja:'media',teja:'hip',caida:.17,alero:.78,barro:parda,
 vol:{15626:{caras:{'15626/9':{b:'',a:'V2.9x.6#aluminio',tone:'#a98873',extra:{finish:'ladrillo'}},'15626/12':{tone:'#a98873',b:'V1.4#blanco',a:'V1.4#blanco',extra:{finish:'ladrillo'}}}},15629:{teja:'hip'},15620:{teja:'lean'},15618:{teja:undefined},
  ...Object.fromEntries([15627,15628,15622,15623].map(bu=>[bu,{tone:'#f6f5f1',trim:'#e6e5e0',teja:undefined,liso:true,hoja:'vidrio',v:'plomo',bp:'~H2.4#plomo',ap:'~V2.4x1.2#plomo',visera:[.3,.36,'#f6f5f1'],azotea:'#c4c6c5'}])),
  15621:{b:'~V1.4#nogal',ap:'~V1.3#nogal',bp:'~V1.4#nogal'},15625:{bp:'~H2#nogal V1.4#nogal'}},
 cocheras:{15624:{chapa:'#39445c',postes:'#8b8d8c',n:2}}})
// Cubos blancos de revoco rugoso con contraventanas pardas y toldos crema.
finca(4816,F,{tone:'#f4f2ec',trim:'#f4f2ec',mira:180,b:'~V1.2#pardo',a:'~V1.3x1.1#pardo',hoja:'mallorquina',v:'pardo',liso:true,azotea:'#b9bab7',remate:['ático',.42,2],aire:1.6,hueco:1.9,
 rumbos:{S:{b:'~V1.5#pardo H1.8#pardo',a:'V1.3x1.1#pardo _1 V1.3x1.1#pardo'},N:{b:'~V1.1#pardo D1#pardo',a:'~V1.2x1.1#pardo'},E:{b:'~V1.2#pardo',a:'~V1.1x1#pardo'},O:{b:'~V1.2#pardo',a:'~V1.1x1#pardo'}},
 bajos:{remate:undefined,azotea:'#c98f6c',rumbos:{S:{b:'~N2.2'},N:{b:'~V1#pardo'},E:{b:'~N2.2'},O:{b:'~V1#pardo'}}},
 vol:{16248:{azotea:'#4a4f59'},16247:{azotea:'#e9e7e0'},16259:{azotea:'#e9e7e0'}}})
// Dos villas crema de tres alturas con teja naranja y torre de escalera.
finca(4831,F,{tone:'#f0dfa8',trim:'#f6eed6',mira:180,b:'~H1.8#blanco V1.3#blanco',a:'~Q1.9#blanco V1.2#blanco',bp:'~V1.3#blanco',ap:'~V1.2#blanco',bb:'~V1.4#blanco',aa:'~V1.3#blanco',hoja:'persiana',v:'blanco',baranda:'balaustre',hierro:'blanco',teja:'hip',caida:.16,alero:.5,barro:'#dba27e',
 vol:Object.fromEntries([16319,16325,16326].map(bu=>[bu,{teja:undefined,azotea:'#cf9d7f',ap:'V1.1#blanco'}]))})

// Caseta blanca abandonada entre eucaliptos, cubierta plana y hiedra. La
// pintada de la foto no se copia.
finca(4400,F,{tone:'#e3e0d8',trim:'#cfcbc1',mira:45,b:'V1.7x.7#humo _2 v.6#humo _3 v.6#humo',bb:'v.6#humo _2 N1.2',bp:'~v.6#humo',v:'humo',hoja:'carbon',visera:[.2,.24,'#8f9a72'],azotea:'#7f8a5f'})
// CP 4829. Caseta eléctrica en el jardín común: ciega, con dos puertas
// metálicas y remate granate. Su parcela es la propia planta de la caseta y el
// plano la reparte a la finca que la rodea, por eso se escribe a mano.
const caseta=[[-616.6,1445.8],[-613.9,1446.4],[-614.7,1450.3],[-617.5,1449.8]]
export const casetaElectrica=caseta.map((p,i)=>[16314,i,p+'/'+caseta[(i+1)%4]+'/1','Catastro, foto de abril de 2017',{tone:'#eceae2',trim:'#8d5a50',roofTone:'#a89c94',ground:i===1?[[.3,1.2,'lacado',.06,2.25,'#c9cdcd',null],[.78,.8,'lacado',.06,2.1,'#c9cdcd',null]]:[],upper:[],plain:true,lightJoinery:true}])
