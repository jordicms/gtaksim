import {finca} from './obra.js'
// Casillas -3,9, -4,9 y -5,9 · Gimeno Tomás, Severo Ochoa, Sant Roc y Almenara.
const F='Catastro, foto de abril de 2017, y ortofoto PNOA de 2024'
const blanca={tone:'#f3f1ea',trim:'#dedcd4',v:'blanco',hoja:'persiana'}
const parda='#a9a7a4'

// ─── -3,9 ───
// Dos casas de tres plantas, amarilla y blanca, con tejadillo sobre el porche.
finca(4650,F,{tone:'#ecc06a',trim:'#f3ead2',mira:270,b:'V1.4#blanco D1.1#nogal',a:'~Q2.6#blanco',bb:'~V1.2#blanco',aa:'~V1.1#blanco',bp:'~V1.2#blanco D.9#blanco',ap:'~V1.1#blanco',baranda:'barras',hierro:'blanco',teja:'hip',caida:.18,alero:.52,barro:'#d9a585',tejas:[15499],
 vol:{15496:{b:'S2.6#blanco',tone:'#f3f1ea'},15499:{rumbos:{O:{b:'~V1.4#blanco D1.1#nogal',a:'~Q2.6#blanco'},N:{b:'~V1.2#blanco',a:'~V1.1#blanco'},S:{b:'~V1.2#blanco',a:'~V1.1#blanco'},E:{b:'~V1.2#blanco',a:'~V1.1#blanco'}}},15497:{rumbos:{O:{b:'N2.6',a:'T2.8'},S:{b:'',a:''}},tone:'#f3f1ea'},15502:{rumbos:{O:{b:'N2.6',a:'T2.8'},S:{b:'',a:''}},tone:'#f3f1ea'}}})
// Villa Rosa: blanco y crema con bandas negras y carpintería oscura.
const banda={courses:['#35373a',0,.34,0]}
finca(4675,F,{tone:'#efece2',trim:'#35373a',mira:180,liso:true,v:'carbon',hoja:'vidrio',baranda:'mate',hierro:'#aebcbc',dentro:'#ddd8ca',hondo:1.4,azotea:'#c9c6bc',bandas:['#35373a',0,.34,0],
 b:'~H2.4#carbon',a:'~T4.2',bb:'~V1.4x1.7#carbon',aa:'~V1.2x1.8#carbon L1.6#carbon',bp:'~V1.4x1.6#carbon P1.2#carbon',ap:'~V1.2x1.7#carbon',p:'carbon',
 vol:{15663:{bandas:undefined,b:'P1#carbon',bb:'P1#carbon',visera:[.2,.2,'#efece2']},15664:{bandas:undefined,b:'P1#carbon',bb:'',bp:'',visera:[.2,.2,'#efece2']},15669:{bandas:undefined,b:'',bb:'',visera:[.26,.3,'#efece2']},
  ...Object.fromEntries([15662,15668,15671,15676].map(bu=>[bu,{bandas:undefined,b:'~H2.4#carbon',bb:'~H2.4#carbon',visera:[.24,.3,'#35373a']}]))},
 extra:banda,cocheras:{15666:{chapa:'#4a4e52',postes:'#3b3d3f',paso:5.2},15670:{chapa:'#4a4e52',postes:'#3b3d3f',paso:5.2}}})
// Tres plantas blancas bajo un solo hastial, contraventanas y aleros pardos.
finca(4693,F,{...blanca,mira:270,b:'~V1.3#nogal',a:'~V1.1x1.4#nogal',bp:'~V1.2#nogal P1.1#nogal',ap:'V1.4x1.2#nogal _2 V1.1#nogal',hoja:'mallorquina',v:'nogal',teja:'ridge',caida:.22,alero:.66,barro:'#b9a08e',tejas:[15775]})
finca(4826,F,{tone:'#efdf9f',trim:'#f3ead2',mira:90,b:'V2#blanco _1 V1.6#blanco',bb:'~V1.6#blanco P1.1#blanco',bp:'~V1.5#blanco',hoja:'persiana',v:'blanco',teja:'hip',caida:.15,alero:.5,barro:'#dba27e',cocheras:{16312:{chapa:'#b8694a',postes:'#8a6a50',n:3}}})
finca(4827,F,{...blanca,cocheras:{16313:{chapa:'#c9c9c4',postes:'#8d9092',paso:5.1,top:2.5}}})

// ─── -4,9 ───
// Azul muy claro de revoco rugoso, machones de piedra y losas blancas en vuelta.
finca(4410,F,{tone:'#d3dfe6',trim:'#f3f4f2',mira:45,b:'V1.1#nogal V1.1#nogal _1 P1.2#nogal V1.6#nogal V1.6#nogal S2.8#carbon',bb:'~V1.5#nogal',a:'V1.2#nogal _1 V1.2x.9#nogal _1 V1.2#nogal',aa:'~V1.3#nogal',bp:'~V1.5#nogal',ap:'~V1.3#nogal',hoja:'mallorquina',v:'nogal',visera:[.34,.86,'#f3f4f2'],azotea:'#a9adad',liso:true,
 vol:{14579:{zocalo:['#b3a489',1.2,'mamposteria'],b:'V1.4#nogal _1 S2.8#carbon'}}})
// Hastiales blancos, chimenea ancha, rejas negras y garaje oscuro.
finca(4418,F,{...blanca,mira:180,b:'R1.7#nogal D1.2#nogal R1.7#nogal',bb:'~R1.5#nogal',bp:'~R1.5#nogal',reja:'negro',v:'nogal',hoja:'media',teja:'ridge',caida:.21,alero:.42,barro:parda,vol:{14601:{bp:'S2.7#2f3b36 _1 R1.5#nogal'}}})
finca(4429,F,{tone:'#ede2bd',trim:'#e6d8ae',mira:45,b:'V1.7#nogal D1.2#nogal',bb:'~V1.6#nogal',bp:'~V1.6#nogal',hoja:'mallorquina',v:'nogal',teja:'hip',caida:.17,alero:.7,barro:parda,vol:{14637:{bp:'~N3.2',teja:undefined,azotea:'#e2ded2'},14642:{b:'O2#nogal',bp:'',teja:undefined},14641:{b:'',bp:'',teja:undefined}}})
finca(4627,F,{...blanca,mira:270,b:'R1.6#blanco _1 D1.1#blanco R1.8#blanco',bb:'~R1.6#blanco',bp:'~V1.6#blanco H2.2#blanco',reja:'blanco',teja:'hip',caida:.16,alero:.72,barro:'#b9a08e',zocalo:['#a9a294',.5,'mamposteria']})
// Caja de hormigón visto con persianas blancas.
finca(4628,F,{tone:'#b9b6ae',trim:'#c4c1b9',mira:270,b:'V1.3#blanco V1.1x1#blanco V1.4#blanco v.7#blanco',bb:'~V1.3#blanco',bp:'~H2.6#blanco',hoja:'persiana',v:'blanco',azotea:'#eceae4',liso:true,remate:['ático',.3,1],vol:{15400:{tone:'#f3f1ea',b:'',bb:'O1.6#gris',bp:''},15397:{b:'D.9#gris',bb:'',bp:'~v.6'},15399:{b:'N2.4',bp:'~N3.4',tone:'#eceae4',remate:undefined}}})
finca(4629,F,{tone:'#ecc56a',trim:'#f3ead2',mira:0,b:'V1.5#nogal D1.2#nogal V1.5#nogal',a:'~V1.3#nogal',bp:'~V1.4#nogal',ap:'~V1.2#nogal',hoja:'mallorquina',v:'nogal',teja:'hip',caida:.17,alero:.46,barro:'#cfa386',bajos:{bp:'~A1.7#nogal',teja:'hip',caida:.14},cocheras:{15404:{chapa:'#4f86b5',postes:'#8d9092',n:2}}})
// Salmón de dos plantas con ventanas de medio punto y peto de balaustres.
finca(4630,F,{tone:'#e2a583',trim:'#f3ead8',mira:0,b:'R1.6#blanco D1.1#blanco',a:'A2.1#blanco',bp:'~R1.6#blanco',ap:'~V1.5x1.1#blanco',reja:'blanco',v:'blanco',hoja:'media',azotea:'#a7abab',remate:['balaustre',.85,1,'#f3ead8'],aire:.9,bajos:{b:'~A1.8#blanco',remate:undefined,azotea:'#d9d6cd'}})
const largo='~T3.7',ala={tone:'#f3e8cd',trim:'#fbf4e2',dentro:'#f3e8cd',baranda:'barras',hierro:'#3a3734',v:'#3f3a36',hoja:'vidrio',hondo:1.2,aire:.15,teja:undefined,tejas:undefined,azotea:'#c9b8a2',
 b:'~H2.6#carbon',bb:'~H2.6#carbon',bp:'~H2.6#carbon',a:largo,aa:largo,ap:largo,extra:{slab:'#fbf4e2'}}
// Hotel Orange: la marquesina y los salones ya estaban hechos. Las alas llevan
// balcón corrido crema con baranda negra fina (vista pública de 2024) y se
// rematan los dos almacenes del fondo.
finca(4631,F,{tone:'#ece2cb',trim:'#dcd0b4',mira:315,b:'~V1.6#carbon',bp:'~V1.6#carbon O2.6#nogal',hoja:'media',v:'nogal',teja:'hip',caida:.12,barro:parda,
 vol:Object.fromEntries([15411,15419,15420,15421,15424].map(b=>[b,ala])),
 salta:[15408,15409,15410,15412,15413,15414,15416,15418,15422,15423,15425,15426]})
finca(4632,F,{tone:'#c98663',trim:'#e6cdb2',mira:180,b:'~A2.6#nogal',bp:'~V1.5#nogal',hoja:'mallorquina',v:'nogal',teja:'hip',caida:.17,alero:.55,barro:'#d99a76',caras:{'15427/0':{b:'~N2.6'},'15427/2':{b:'~N2.6'}}})
finca(4633,F,{...blanca,mira:180,b:'V2#carbon _1 N3.2 V1.4#carbon',bb:'~V1.6#nogal',bp:'~V1.6#nogal',hoja:'media',v:'nogal',teja:'ridge',caida:.2,alero:.45,barro:'#c9b49a',vol:{15429:{bp:'~N2.4',teja:'hip'}}})

// ─── -5,9 ───
// Casas gris claro de cajas a distinta altura, una revestida de piedra parda.
const moderna={trim:'#a9a498',hoja:'vidrio',v:'plomo',liso:true,azotea:'#b9b6ae',baranda:'mate',hierro:'#c3cccc',hondo:1.2,aire:1.3,hueco:1.5}
finca(4392,F,{...moderna,tone:'#c9c3b4',mira:0,b:'V1.6x1#plomo P1.1#carbon',bb:'~V1.6#plomo',a:'~V1.8x.9#plomo',aa:'~V1.5x1#plomo',bp:'~H2.4#plomo',ap:'~V1.6#plomo',remate:['ático',.4,2],bajos:{tone:'#9a7e6a',obra:'laja',remate:undefined,b:'~V1.4x.8#plomo',bp:'~H2.4#plomo'},vol:{14469:{obra:undefined,tone:'#c9c3b4',b:'S2.8#gris'},14470:{obra:undefined,tone:'#c9c3b4',b:'S2.8#gris'}}})
finca(4401,F,{...blanca,mira:90,b:'V1.4x.8#nogal _2 O3.2#nogal',a:'~R1.4x1.4#nogal',bb:'W4.4 R1.5#nogal',bp:'~V1.5#nogal',ap:'~R1.4x1.4#nogal',hoja:'mallorquina',v:'nogal',reja:'negro',porche:2,teja:'ridge',caida:.17,alero:.42,barro:'#c4b2a0',bajos:{b:'~W4 R1.4#nogal',teja:'hip',caida:.15}})
finca(4402,F,{...blanca,mira:90,b:'~R1.6#blanco P1.1#nogal R1.6#blanco',bp:'~V1.5#blanco',reja:'blanco',teja:'hip',caida:.17,alero:.5,barro:'#b9a08e'})
// Ocho parcelas del llano: villas crema de teja al sur y pareadas grises al norte.
const gris=Object.fromEntries([14515,14516,14552,14553].map(bu=>[bu,{...moderna,tone:'#cfc9bb',teja:undefined,remate:['ático',.45,2],bp:'~H2.2#plomo V1.4#plomo',ap:'~V1.6x1.1#plomo',b:'~V1.5#plomo',bb:'~V1.5#plomo',a:'~V1.5x1.1#plomo',aa:'~V1.5x1.1#plomo',bajo:undefined}]).concat(
 [14512,14513,14535,14536,14537,14538,14546,14547,14548,14549,14550,14551,14542,14543,14544,14545].map(bu=>[bu,{...moderna,tone:'#a48c79',obra:'laja',teja:undefined,b:'V1.2#plomo',bb:'V1.2#plomo',bp:'~V1.3#plomo',ap:'~V1.3x1.1#plomo',remate:undefined}])))
finca(4407,F,{tone:'#f0dfa9',trim:'#e6cf9a',mira:225,b:'~V1.4#blanco H1.8#blanco',a:'~Q2.2#blanco V1.2#blanco',bb:'~V1.4#blanco',aa:'~V1.2#blanco',bp:'~V1.4#blanco',ap:'~V1.2#blanco',hoja:'mallorquina',v:'blanco',baranda:'barras',hierro:'negro',teja:'hip',caida:.19,alero:.6,barro:'#c9a08a',hueco:1.6,
 bajos:{b:'~N2.4',bb:'~N2.4',bp:'~N2.4',teja:'lean',caida:.17},
 vol:{...gris,...Object.fromEntries([14521,14558,14514].map(bu=>[bu,{tone:'#efe6d6'}]))}})
// Cuatro hileras blancas de dos plantas: porche, terraza y teja corrida.
const hilera={tone:'#f4f2ec',trim:'#e6e3da',mira:135,b:'~N2.6 D1#nogal',a:'~T2.6 V1.1#blanco',bp:'~N2.6 D1#nogal',ap:'~T2.6 V1.1#blanco',hoja:'persiana',v:'blanco',baranda:'barras',hierro:'#8d8f90',hondo:1.2,hueco:.8,aire:.9,teja:'ridge',caida:.17,alero:.4,barro:'#d9a585'}
const cara={SE:{b:'~N2.6 D1#nogal',a:'~T2.6 V1.1#blanco'},NO:{b:'~V1.3#blanco D1#nogal V1#blanco',a:'~V1.2#blanco V1.2#blanco'},NE:{b:'~V1.2#nogal',a:'~V1.1#nogal'},SO:{b:'~V1.2#nogal',a:'~V1.1#nogal'}}
finca(4409,F,{...hilera,rumbos:cara,vol:{14568:{rumbos:undefined,b:'O2.2#nogal',bb:'O2.2#nogal',bp:'~v.6',teja:'hip'}}})
