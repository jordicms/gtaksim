import {finca} from './taller.js'
import {torre,marquesina} from './torres.js'
// Casilla -2,6 · Castell Sufera, Lluís Vives, els Terrers, Vallet Chornet y
// el Faro.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const terr=(ids,o={})=>Object.fromEntries(ids.map(i=>[i,{...o}]))
const tira=(t,w,c,name,lo,hi)=>[t,w,c,name,lo,hi]

// Castell Sufera y Lluís Vives
torre(4992,F,{tone:'#cf6e55',trim:'#eee2cf',b:'~V1.2x1.15#blanco',a:'~V1.15x1.15#blanco',aire:1.6,hoja:['persiana','media'],bandas:['#eee2cf',0,.26,.01],marco:'#eee2cf',hierro:'blanco',hondo:1.5,peto:.12,dentro:'#e9d3bb',azotea:'#a4503f',
 terrazas:terr([17026,17027,17028,17029,17031,17032,17033,17037]),cerradas:[2,3,6],
 marquesinas:{17022:marquesina('#7d2f35'),17023:marquesina('#7d2f35'),17025:marquesina('#7d2f35'),17024:{b:'~V1.1#blanco',bandas:undefined}},
 // Las galerías corridas de acceso, al norte
 cada:(v,r,m)=>v.bu===17036&&m==='N'?{a:'T16.6',hondo:1,peto:.1}:v.bu===17030&&m==='N'?{a:'T4.6',hondo:.8}:undefined})
torre(4993,F,{tone:'#f1f1ee',trim:'#e2e2de',b:'~N2.6#4c5055',a:'~V1.3x1.35#5a5e62 V.9x1.35#5a5e62',aire:1.5,hoja:'media',hierro:'#3b3f45',baranda:'barras',hondo:1.7,peto:.42,dentro:'#e8e8e4',azotea:'#a5523f',remate:['ático',.7,6,'#f1f1ee'],
 marquesinas:{17038:marquesina('#d6d6d2'),17039:marquesina('#d6d6d2'),17040:marquesina('#d6d6d2'),17041:marquesina('#d6d6d2')},
 cada:(v,r,m)=>[17042,17044].includes(v.bu)?r.length>20?{a:'~T7.6',aire:.5,hondo:1.9}:{a:r.length>1.9?'T'+(r.length-.4).toFixed(2):'',hondo:1.6}:
   v.bu===17043&&r.length>4?{extra:{ownTerraces:true,patches:[1,2,3,4,5].map(k=>[.5,r.length*.86,k*3.17+.18,.62,'#aab6c2'])}}:undefined})
torre(4988,F,{tone:'#b9a48c',trim:'#cbb89f',obra:'ladrillo',b:'~N2.6#57504a',a:'~V1.2x1.2#4a332a V1.2x1.9#4a332a',aire:1.5,hoja:'media',hierro:'#7fb0b8',baranda:'mate',hondo:1.5,dentro:'#c9b79e',azotea:'#a8937c',
 vol:{16989:{b:'~V1#4a332a'}},
 cada:(v,r,m)=>[16987,16993].includes(v.bu)&&r.length>9?{a:'T4.2 V1.2x1.2#4a332a V1.2x1.2#4a332a T4.2'}:v.bu>=16988&&(m==='S'||m==='N')&&r.length>4?{a:'V1.1x1.2#4a332a V1.3x1.9#4a332a',extra:{ownTerraces:true,patches:[1,2,3,4].map(k=>[.36,r.length*.52,k*3.17+.7,1.65,'#5d4a40'])}}:undefined})

// Els Terrers, lado norte
torre(4987,F,{tone:'#97999b',trim:'#e6d8b8',b:'~N2.4#4f5052',a:'~V1.15x1.15#blanco',aire:1.6,hoja:['persiana','media'],bandas:['#e2d3b2',.02,.3,.22],hierro:'#77303a',hondo:1.7,peto:.16,dentro:'#a5a6a7',azotea:'#8d8f91',remate:['ático',.6,6,'#97999b'],
 terrazas:terr([16980,16981,16982,16983,16986]),cerradas:[6],
 marquesinas:{16979:marquesina('#b9bbb9')}})
finca(4986,F,{tone:'#e6ddc6',trim:'#d3c7ab',b:'G1.3#c9c6bb',bb:'v.7x.5',bp:'v.7x.5',teja:'hip',caida:.2,alero:.2,barro:'#c99a7c'})
finca(4989,F,{tone:'#ecc59b',trim:'#f3eee2',b:'V1.7x1.2#blanco W3.4 V1.5x1.2#blanco',bb:'~V1.5x1.2#blanco',bp:'~V1.4x1.2#blanco P1#blanco',a:'B3#blanco B3#blanco',aa:'~V1.3x1.2#blanco',ap:'~V1.2x1.2#blanco',puerta:'mallorquina',hoja:'mallorquina',v:'blanco',p:'blanco',hierro:'#3c4650',vuelo:.8,franja:'#f3eee2',teja:'hip',caida:.17,alero:.5,barro:'#4f7d78',
 bajos:{b:'W5',teja:undefined,porche:2,franja:undefined,remate:['baranda',.95,1,'#3c4650'],azotea:'#c9a98b'}})
torre(4984,F,{tone:'#a9bccb',trim:'#eff1f0',b:'~N2.4#59626a',a:'~V1.15x1.15#blanco',aire:1.3,hoja:['persiana','media'],bandas:['#f0f2f1',.02,.42,.3],hierro:'blanco',hondo:1.8,peto:.14,dentro:'#cdd8df',azotea:'#a3503f',
 marquesinas:{16970:marquesina('#dfe1de'),16971:marquesina('#d9dbd8'),16972:marquesina('#d9dbd8'),16973:marquesina('#d9dbd8')},
 cada:(v,r,m)=>v.bu===16966&&r.length>4&&m!=='O'&&m!=='E'||v.bu===16966&&(m==='E'||m==='O')&&r.length>11?{a:r.length>11?'T5.4 V1#blanco T5.4':Array.from({length:11},(_,k)=>[4,7].includes(k)?`V${(r.length-.6).toFixed(1)}x1.45#claro`:`T${(r.length-.5).toFixed(1)}`)}:undefined})
torre(4990,F,{tone:'#e6d9ba',trim:'#d7c8a5',obra:'ladrillo',b:'~V1.4#carbon',a:'~V1.2x1.3#carbon',aire:1.4,hoja:'media',hierro:'claro',hondo:1.5,dentro:'#e6d9ba',azotea:'#cfc4aa',
 vol:{17000:{a:''},17004:{a:''},17009:{b:'P1#carbon'},17012:{a:''}},
 // Paños corredizos de lamas rojizas en bastidor blanco
 cada:(v,r)=>r.length>4&&[16998,16999,17001,17002,17003,17005,17006,17007,17010,17011].includes(v.bu)?{a:'~L1.5x2.2#9c5a44',aire:.16,obra:undefined,extra:{ownTerraces:true,belt:'#7a3f34'}}:undefined})
// Els Terrers y Vallet Chornet: las dos torres verdes
torre(4903,F,{tone:'#efe9cf',trim:'#7f8f52',b:'~N2.4#55584a',a:'~V1.15x1.15#blanco',aire:1.4,hoja:['persiana','media'],bandas:['#7f8f52',.03,.42,.62],hierro:'#59653a',hondo:1.7,peto:.5,dentro:'#ece6cc',azotea:'#a8503e',
 terrazas:terr([16742,16746,16747,16749,16750,16752,16753,16754,16739,16740],{tone:'#7f8f52',bandas:undefined}),cerradas:[2,5,9],
 marquesinas:Object.fromEntries([16732,16733,16734,16735,16736,16737,16738,16741,16755].map(i=>[i,marquesina('#ecece8')])),
 cada:(v,r)=>v.bu===16748&&r.length>4.4||v.bu===16744&&r.length>7?{extra:{ownTerraces:true,strips:[tira(.9,.7,'#b9ab86','celosia',1,11)]}}:undefined})
finca(4902,F,{tone:'#f3f2ee',trim:'#e3e1da',b:'~H2.2#carbon',bb:'~V1.2#carbon',bp:'~V1.2#carbon P1#carbon',a:'~L1.1x2.1#4b3a30 H2#carbon',aa:'~L1.1x2.1#4b3a30',ap:'~V1.1#carbon',hoja:'vidrio',v:'carbon',liso:false,extra:{eave:.6},azotea:'#c9c5ba',remate:['ático',.4,2],
 bajos:{remate:['barras',.95,1,'#3b3d3f'],azotea:'#b7a996',b:'~H2.2#carbon'}})
finca(4906,F,{tone:'#ece7da',trim:'#e1dbcc',obra:'ladrillo',b:'~H2.4#8e9296',bb:'~R1.5#8e9296',bp:'~H2#8e9296 V1.2#8e9296',a:'~V1.4#8e9296',aa:'~V1.3#8e9296',ap:'~V1.2#8e9296',hoja:'media',reja:'gris',azotea:'#c7c1b4',remate:['ático',.4,2],
 vol:{16778:{b:'N6#6b6e70 H2.4#8e9296',bp:'N6#6b6e70 H2.4#8e9296'},16776:{b:'~V1.2#8e9296'}}})
finca(4905,F,{tone:'#dccaa8',trim:'#cdbb99',b:'V1.4x1.5#6f6a64 v.6x1.6 P1#6f6a64',bb:'~V1.3x1.4#6f6a64',bp:'~H1.8#6f6a64 V1#6f6a64',a:'~V1.1x1.4#6f6a64',aa:'~V1.1x1.4#6f6a64',ap:'~V1.1x1.4#6f6a64',zocalo:['#8b8077',.9],hoja:'persiana',azotea:'#c2b79f',remate:['ático',.35,2],
 vol:{...Object.fromEntries([16765,16768].map(i=>[i,{b:'N4.4#4f5356 N4.4#4f5356',bb:'N4.4#4f5356 N4.4#4f5356',bp:'~N4.4#4f5356',zocalo:undefined,tone:'#e6ddc8',remate:undefined}])),
  ...Object.fromEntries([16760,16761,16763,16764,16767,16769,16771].map(i=>[i,{obra:'ladrillo',tone:'#d9c49a',zocalo:undefined}]))},
 caras:{'16773/18':{a:'V1.4x2.4#9fb7b9',hoja:'azulejo',extra:{}},'16774/12':{a:'V1.4x2.4#9fb7b9',hoja:'azulejo'}}})
finca(4904,F,{tone:'#e3cfc6',trim:'#cfc3b2',b:'G2.6#5a4438 V1.1#8a4e38',bb:'~V1.1#8a4e38',bp:'~V1.1#8a4e38 P1#8a4e38',a:'V1.2#8a4e38 B2.2#8a4e38 V1.2#8a4e38 B2.2#8a4e38 V1.2#8a4e38',aa:'~V1.1#8a4e38',ap:'~V1.1#8a4e38',baranda:'rombos',hierro:'#4a3c34',hoja:'persiana',marco:'#efe6da',liso:false,extra:{eave:.7},azotea:'#a89a88',
 bajos:{b:'G2.8#5a4438',remate:['rombos',.85,1,'#4a3c34'],extra:{eave:.5}},vol:{16759:{obra:'laja',tone:'#c2a883',b:'V1.6#8a4e38 V1.2#8a4e38'}}})
// Vallet Chornet y el Faro, lado sur
finca(4896,F,{mira:180,tone:'#d9bd84',trim:'#2f4a41',obra:'ladrillo',b:'P1#3b2b26 V1.6#8a6a50 N3#4f4a3e',bb:'~V1.6#8a6a50',bp:'~V1.4#8a6a50 P1#3b2b26',v:'#8a6a50',hoja:'persiana',remate:['ático',.55,1,'#2f4a41'],extra:{eave:.8},azotea:'#8d9396'})
finca(4900,F,{tone:'#efebe0',trim:'#e1dac9',b:'O2.8#a8713f V1.6#8a5a3a',bb:'~V1.6#8a5a3a',bp:'~V1.5#8a5a3a P1#8a5a3a',a:'V1.8#8a5a3a _2 V1.8#8a5a3a',aa:'~V1.5#8a5a3a',ap:'~V1.4#8a5a3a',hoja:'mallorquina',v:'#8a5a3a',teja:'ridge',caida:.18,alero:.7,barro:'#cdb59c',
 bajos:{teja:'lean',caida:.17}})
finca(4897,F,{mira:180,tone:'#e0c69a',trim:'#f1eee6',obra:'ladrillo',b:'S3#blanco',bb:'P1#blanco V1.4#blanco',bp:'~V1.3#blanco P1#blanco',hoja:'mallorquina',v:'blanco',remate:['ático',.4,1,'#f1eee6'],extra:{eave:.55},azotea:'#8e9498',
 vol:{16684:{b:'~N1.4#6c675e',bb:'~N1.4#6c675e'},16686:{obra:undefined,tone:'#f2f0ea',b:'N4#6a675f V1.2#blanco'}}})
finca(4899,'Catastro, foto de fachada de 2023 o posterior, y ortofoto PNOA',{tone:'#f5f5f2',trim:'#e9e9e5',b:'H2.6#carbon H1.8#carbon',bb:'~H2.2#carbon',bp:'~V1.4#carbon P1#carbon',a:'H1.5x2.1#carbon H1.5x2.1#carbon',aa:'~H1.6x2.1#carbon',ap:'~V1.2#carbon',hoja:'vidrio',v:'carbon',liso:true,azotea:'#e2e0d9',remate:['ático',.35,2],
 vol:{...Object.fromEntries([16706,16707,16713,16715].map(i=>[i,{b:'N2.8#4b4f52',bb:'N2.8#4b4f52',a:'T3',aa:'T3',baranda:'mate',hierro:'#cfe0e2',hondo:1.1}])),...Object.fromEntries([16704,16709,16711,16714].map(i=>[i,{b:'~N2.8#54585b',bb:'~N2.8#54585b',bp:'~N4.6#54585b',remate:undefined}]))}})
finca(4898,F,{tone:'#e9e5dc',trim:'#5b3a33',obra:'ladrillo',b:'V1.6#blanco P1#blanco V1.6#blanco',bb:'~V1.4#blanco',bp:'~V1.3#blanco P1#blanco',a:'B3.2#blanco B3.2#blanco',aa:'~B2.6#blanco',ap:'~V1.2#blanco',hoja:'mallorquina',puerta:'mallorquina',v:'blanco',hierro:'blanco',vuelo:.8,franja:'#5b3a33',teja:'ridge',caida:.2,alero:.5,barro:'#c39c83',
 bajos:{b:'~V1.4#blanco',teja:undefined,azotea:'#a9705a',franja:'#5b3a33'},vol:{16687:{b:'N1#5d564e'},16688:{b:'N1#5d564e'},16689:{b:'N1#5d564e'},16693:{a:'',b:'P1.1#pardo'},16702:{a:'',b:'P1#pardo'}}})
