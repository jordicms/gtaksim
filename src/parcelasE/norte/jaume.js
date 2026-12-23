import {finca} from './taller.js'
// Casilla -3,7 · Gran Avinguda, el Faro, el Cid, Felip II, Eivissa y José
// Tárrega. La Ópera conserva la fachada y el cierre que ya tenía.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const varios=(ids,o)=>Object.fromEntries(ids.map(i=>[i,o]))

finca(4894,F,{mira:270,tone:'#f1efe9',trim:'#a4614c',b:'R1.7x1.9#blanco R1.7x1.9#blanco',bb:'P1.1#nogal R1.8x1.9#blanco R1.8x1.9#blanco',bp:'~V1.3x1.2#blanco',a:'V1.4x1.5#blanco V1.4x1.5#blanco',aa:'~V1.4x1.5#blanco',ap:'~V1.2x1.2#blanco',marco:'#a4614c',zocalo:['#a4614c',.7],reja:'blanco',hoja:'persiana',teja:'ridge',caida:.17,alero:.6,barro:'#dba289',
 bajos:{b:'W3.4',bb:'W3.2 W3.2',porche:1.9,marco:undefined,zocalo:undefined,teja:undefined,remate:['balaustre',.9,1,'blanco'],azotea:'#c4826a'},
 vol:{...varios([16672,16674],{b:'P.9#nogal V1x1#blanco',bb:'P.9#nogal V1x1#blanco',bp:'~V1#blanco',teja:'lean',caida:.14,remate:undefined}),...varios([16668,16671,16675],{b:'',bb:'',teja:'lean',caida:.2,remate:undefined}),...varios([16669,16673],{b:'~N2.6#6b6055',bb:'~N2.9#6b6055',a:'~T2.6',aa:'~T2.9',baranda:'balaustre',hierro:'blanco',hondo:1,marco:undefined,zocalo:undefined})}})
const par={tone:'#f1f0ec',trim:'#e4e0d6',b:'P1.3#5a4334 V1.5x1.4#5a4334',bb:'~V1.3x1.3#5a4334',bp:'~V1.2x1.2#5a4334',a:'V1.6x1.9#5a4334 V1.4x1.3#5a4334',aa:'~V1.3x1.2#5a4334',ap:'~V1.1x1.1#5a4334',hoja:'mallorquina',puerta:'mallorquina',v:'#5a4334',baranda:'barras',hierro:'negro',vuelo:1.1,teja:'ridge',caida:.17,alero:.5,barro:'#d9a68e'}
finca(4883,F,{...par,mira:0,bajos:{b:'N1.2#6d6258',bp:'~N2.6#6d6258',obra:'ladrillo',tone:'#b0775b',teja:undefined,remate:['barras',.9,1,'negro'],azotea:'#b5765b'}})
finca(4893,F,{...par,mira:180,trim:'#7c2f35',a:'B2.8#a8713f V1.3x1.3#a8713f',b:'P1.3#a8713f',v:'#a8713f',bajos:{b:'~N3.6#6d6258',bp:'~N1.4#6d6258',teja:undefined,remate:['barras',.9,1,'negro'],azotea:'#7c3a3a'}})

// Cuatro casas blancas con porche de pilares de piedra y balaustrada
finca(4859,F,{mira:0,tone:'#f2f1ed',trim:'#e6e2d9',b:'V1.3x1.9#6a3f2d V1.3x1.9#6a3f2d',bb:'~V1.3x1.2#6a3f2d',bp:'~V1.3x1.2#6a3f2d P1#6a3f2d',a:'V1.6x1.3#6a3f2d V1.6x1.3#6a3f2d',aa:'~V1.3x1.2#6a3f2d',ap:'~V1.2x1.2#6a3f2d',hoja:'mallorquina',v:'#6a3f2d',teja:'ridge',caida:.14,alero:.4,barro:'#b9a292',
 bajos:{b:'W3.4 W3.4',bb:'W2',porche:1.6,teja:undefined,obra:'mamposteria',tone:'#cfc0a4',remate:['balaustre',.9,1,'blanco'],azotea:'#a3846c'},
 vol:{...varios([16509,16511],{teja:undefined,azotea:'#a5a19a',remate:['ático',.4,2]}),16504:{b:'~V1.2#6a3f2d',bp:'~V1.2#6a3f2d',obra:undefined,tone:'#f2f1ed',teja:'lean',remate:undefined},16506:{b:'P1#6a3f2d',obra:undefined,tone:'#f2f1ed',teja:'lean',remate:undefined}}})
// Casa beige con esquinas de piedra y el garaje bajo a la avenida
finca(4858,F,{mira:270,tone:'#d5ad83',trim:'#8d6a4a',b:'P1#pardo V1.6x1.4#pardo',bb:'~V1.4x1.4#pardo',bp:'~V1.4x1.3#pardo',a:'V1.6x1.6#pardo V.8x1.1#pardo V1.4x1.3#pardo',aa:'~V1.3x1.3#pardo',ap:'~V1.2x1.2#pardo',zocalo:['#a28f74',.3,'mamposteria'],hoja:'persiana',teja:'ridge',caida:.17,alero:.5,barro:'#c3aa96',
 bajos:{teja:'lean',caida:.16},vol:{16499:{b:'S3#blanco V1.2x1.3#blanco',teja:'lean',caida:.18},16503:{b:'~N3.4#5f5245',bb:'~N2.2#5f5245',bp:'~N3.4#5f5245',teja:'lean'}}})
// La blanca de la avenida y la naranja de Felip II
finca(4846,F,{mira:0,tone:'#f3f2ee',trim:'#e6e1d6',b:'P1.1#nogal V1.6x1.2#blanco',bb:'~V1.5x1.2#blanco',bp:'~V1.5x1.3#blanco',a:'V1.4x1.2#blanco V1.4x1.2#blanco',aa:'~V1.4x1.2#blanco',ap:'~V1.2x1.2#blanco',hoja:'persiana',teja:'ridge',caida:.17,alero:.45,barro:'#cbae9b',
 vol:{16391:{b:'~N2.6#7b7366',bb:'~N2.6#7b7366',teja:'lean'},16392:{tone:'#c9743a',trim:'#a45a2c',b:'P1.1#nogal V1.4x1.2#nogal',bp:'~V1.4x1.2#nogal',a:'V1.4x1#nogal V1.4x1#nogal',ap:'~V1.3x1.1#nogal',hoja:'mallorquina'},...varios([16390,16393,16394],{tone:'#c9743a',trim:'#a45a2c',b:'~V1.4x1.2#nogal',bp:'~V1.3x1.2#nogal',hoja:'mallorquina',teja:'lean'})}})

// Dos hileras de cinco casas: ladrillo entre fajas crema, faldones de teja en
// cada planta y las mansardas arriba
finca(4857,F,{mira:180,tone:'#b0694e',trim:'#e3c79a',obra:'ladrillo',b:'~V1.6x1.3#blanco',bb:'~V1.4x1.2#blanco',bp:'~V1.3x1.2#blanco',a:'~V1.5x1.4#blanco',aa:'~V1.3x1.2#blanco',ap:'~V1.2x1.2#blanco',hoja:'persiana',franja:'#e3c79a',teja:'ridge',caida:.2,alero:.35,barro:'#dba88b',liso:false,
 bajos:{tone:'#dfc193',obra:undefined,b:'P1#blanco N3.4#6d5a48',bb:'~N1.4#6d5a48',bp:'~N1.4#6d5a48',teja:'lean',caida:.17,alero:.3},
 vol:{
  ...varios([16449,16450,16451,16452,16453,16454,16455,16456,16458,16459],{b:'',a:'H2.2x1.9#blanco',aa:'',ap:'',teja:'lean',caida:.2}),
  ...varios([16478,16479,16480,16481,16482,16483,16484,16485,16486,16487],{b:'',a:'V1.7x1.2#blanco',aa:'',ap:'',tone:'#dfc193',obra:undefined,teja:undefined,franja:undefined}),
  ...varios([16457,16488,16491,16492,16493,16494,16495,16496,16497,16498],{bp:'P1#blanco V1.4x1.2#blanco',ap:'V1.3x1.2#blanco V1.3x1.2#blanco',tone:'#dfc193',obra:undefined,teja:undefined,azotea:'#c08a69',remate:['barras',.8,2,'blanco']}),
  ...varios([16460,16461,16462,16463,16464,16465,16466,16467,16489,16490],{b:['~V1.4x1.3#blanco','','R1.3x.8#blanco R1.3x.8#blanco'],a:['','R1.3x.8#blanco R1.3x.8#blanco'],aa:['','V.9x1.2#blanco'],ap:['','V1.2x1#blanco V1.2x1#blanco'],reja:'blanco'})}})

// José Tárrega: villa baja de ladrillo ocre y teja
finca(4818,F,{mira:0,tone:'#d4b56f',trim:'#efe6cd',obra:'ladrillo',b:'R1.5x1.4#blanco V1.4x1.9#blanco R1.5x1.4#blanco',bb:'~R1.4x1.4#blanco',bp:'~V1.4x1.9#blanco',reja:'blanco',hoja:'mallorquina',v:'blanco',teja:'hip',caida:.14,alero:.95,barro:'#ddae91',
 vol:{16279:{b:'~N3#6b5d48',bp:'~N4.4#6b5d48',obra:undefined,teja:'hip',caida:.12,alero:.6}}})
