import {finca} from './taller.js'
import {torre,marquesina} from './torres.js'
// Casilla -2,7 · Felip II, el Cid, el Faro, Eivissa y Astoria.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const varios=(ids,o)=>Object.fromEntries(ids.map(i=>[i,o]))
const tira=(t,w,c,name,lo,hi)=>[t,w,c,name,lo,hi]

// Dos bloques gemelos de testeros blancos, con el frente de ladrillo abierto
// en terrazas corridas
torre(4885,F,{tone:'#f1f0ec',trim:'#c98f74',b:'~N2.4#5d5650',a:'~V1.15x1.25#blanco',aire:2.2,hoja:['persiana','media'],hierro:'#3a3a3a',hondo:1.3,peto:.08,dentro:'#a35540',azotea:'#d2b295',
 vol:{16641:{b:'~V1.2#blanco P1#blanco',azotea:'#a65d4c'},16647:{b:'P1#blanco'}},
 cada:(v,r,m)=>[16640,16643].includes(v.bu)&&r.length>18?{a:'~T6.6',aire:.35,bandas:['#d39c80',.02,.2,.16]}:undefined})
finca(4886,F,{mira:0,tone:'#f3f2ee',trim:'#a5533f',b:'V3.6x1.8#blanco V3.6x1.8#blanco',bb:'~V2.4x1.6#blanco P1#blanco',bp:'~V1.4x1.3#blanco',a:'V2.8x1.8#blanco V2.8x1.8#blanco',aa:'~V2.2x1.5#blanco',ap:'~V1.3x1.2#blanco',hoja:'persiana',franja:'#a5533f',remate:['ático',.28,2,'#a5533f'],liso:false,extra:{eave:.6},azotea:'#cfcdc6',
 vol:varios([16649,16650],{b:'T2.6',a:'T2.6',baranda:'barras',hierro:'#8a4a3a',hondo:1.4})})
finca(4887,F,{mira:180,tone:'#f3f2ef',trim:'#e4e2dc',b:'~V1.5x1.2#blanco',bb:'~V1.3x1.1#blanco',bp:'~V1.3x1.1#blanco',zocalo:['#a28d74',.6,'mamposteria'],hoja:'persiana',remate:['ático',.4,1,'#f3f2ef'],azotea:'#c19a84',
 vol:{16652:{b:'~N3.4#77706a P1#blanco',bb:'~N3.8#77706a P1#blanco',bp:'~N3.8#77706a',zocalo:undefined,azotea:'#efeeea',extra:{eave:.35}}}})
finca(4888,F,{mira:0,tone:'#f2f1ed',trim:'#e6e3da',b:'V1.6x1.3#blanco W4.6',bb:'~R1.4x1.3#blanco',bp:'~R1.4x1.5#blanco',porche:2,reja:'blanco',hoja:'persiana',v:'blanco',p:'blanco',azotea:'#a9a7a1',extra:{eave:.5},
 vol:{16654:{b:'W5.2',bb:'N1.2#7b6c5c',bp:'N3.6#7b6c5c N3.6#7b6c5c',extra:{eave:.6,belt:'#c98a3e'}}}})
finca(4889,F,{mira:180,tone:'#d3b873',trim:'#efeee9',obra:'ladrillo',b:'V1.2x1.2#8a4a38 P1#8a4a38',bb:'~V1x1.1#8a4a38',bp:'~V1x1.1#8a4a38 P1#blanco',a:'V.9x1.1#8a4a38 V.9x1.1#8a4a38',aa:'~V.9x1.1#8a4a38',ap:'~V.9x1.1#8a4a38',hoja:'mallorquina',remate:['barras',.85,1,'blanco'],azotea:'#a9594a'})
finca(4890,F,{mira:180,tone:'#f2f0eb',trim:'#e6e2d8',b:'~V1.4x1.2#blanco P1#nogal',bb:'~V1.4x1.2#blanco',bp:'~V1.2x1.1#blanco',hoja:'persiana',teja:'hip',caida:.14,alero:.45,barro:'#ba8179',
 vol:{16659:{b:'N2.2#6d5140',bb:'N2.2#6d5140',bp:'N3.2#6d5140 N3.2#6d5140',obra:'ladrillo',tone:'#b8805c',teja:'lean'},16657:{b:'',bp:'',teja:undefined}}})
finca(4891,F,{mira:0,tone:'#f3f2ee',trim:'#e7e4db',b:'R1.4x1.2#blanco R1.2x1.2#blanco P1#blanco',bb:'~R1.3x1.2#blanco',bp:'~V1.2x1.1#blanco',reja:'blanco',hoja:'persiana',teja:'ridge',caida:.14,alero:.45,barro:'#d39a84',
 vol:{16661:{b:'N2.2#6d6258',bb:'N2.2#6d6258',bp:'N4#6d6258 N4#6d6258',teja:'lean'},...varios([16662,16663],{b:'N3.8#594c42',bb:'N3.8#594c42',bp:'N3.2#594c42',obra:'ladrillo',tone:'#a9785a',teja:'ridge',caida:.22,barro:'#dda388'})}})
// Casas pareadas de revoco áspero y contraventanas pardas, a un lado y otro
// de la linde con la casilla vecina
const par={tone:'#f1f0ec',trim:'#e4e0d6',b:'P1.3#5a4334 V1.5x1.4#5a4334',bb:'~V1.3x1.3#5a4334',bp:'~V1.2x1.2#5a4334',a:'B3.6#5a4334 V1.4x1.3#5a4334',aa:'~V1.3x1.2#5a4334',ap:'~V1.1x1.1#5a4334',hoja:'mallorquina',puerta:'mallorquina',v:'#5a4334',baranda:'barras',hierro:'negro',vuelo:1.1,teja:'ridge',caida:.17,alero:.5,barro:'#d9a68e'}
finca(4884,F,{...par,mira:0,bajos:{b:'N3.2#6d6258',bb:'N3.2#6d6258',teja:'lean',caida:.14}})
finca(4892,F,{...par,mira:180,bajos:{b:'N1.6#6d6258',bb:'N1.6#6d6258',bp:'~N3#6d6258',teja:undefined,remate:['barras',.9,1,'negro'],azotea:'#b5765b'}})

// El Cid: bloque de galerías con postes verdes y la escalera blanca
torre(4861,F,{tone:'#f0efea',trim:'#5f7a5a',b:'~v1.4x.45',a:'~V1.2x1.2#claro',aire:1.2,hoja:'media',hierro:'#3f5b45',baranda:'barras',hondo:1.5,peto:.06,dentro:'#efede6',azotea:'#a1483d',
 vol:{16547:{b:'P1#8d3a33 V1.2#blanco',tone:'#a85a4c'},16548:{b:'~V1.2#blanco',tone:'#a85a4c'},16569:{a:'',b:''},16570:{a:'',b:'P1#claro'}},
 cada:(v,r)=>[16553,16559].includes(v.bu)&&r.length>20?{a:'~T3.5',aire:.12,hoja:'media',dentro:'#d9d2c5',bandas:['#47624a',.02,.24,.12]}:
  v.bu>=16561&&v.bu<=16568&&r.length>2.6?{a:'T'+(r.length-.3).toFixed(2),bandas:['#c9c4b8',.02,.2,.12]}:undefined})
// Torre de ladrillo naranja con impostas crema y terrazas blancas
torre(4862,F,{tone:'#b5633f',trim:'#eadfc4',obra:'ladrillo',b:'~V1.6x1.1#blanco',a:'~V1.15x1.1#blanco',aire:1.3,hoja:['persiana','media'],bandas:['#eadfc4',.04,.42,.03],hierro:'#f0efe9',hondo:1.7,peto:.12,dentro:'#b5633f',azotea:'#b27858',
 marquesinas:{16571:marquesina('#d7d5cd'),16572:{...marquesina('#c79a7a'),teja:'lean',caida:.06}},
 cada:(v,r,m)=>v.bu===16573?(m==='E'||m==='O')?{a:Array.from({length:6},(_,k)=>k%3===2?'V4.6x1.5#blanco V1x1.1#blanco T4.6':'T4.7 V1x1.1#blanco T4.7')}:
  {a:r.length>20?'T5 '+'V1.15x1.1#blanco '.repeat(6)+'T5':'~V1.15x1.1#blanco'}:undefined})

// Eivissa: el bloque largo de nueve plantas con las terrazas crema
torre(4860,F,{tone:'#ddc79c',trim:'#efe2c2',obra:'ladrillo',b:'~V1.4x1.2#blanco P1#pardo',a:'~T4.6',aire:.55,hoja:['persiana','media'],bandas:['#efe2c2',.03,.26,.12],hierro:'#c9b89a',baranda:'barras',hondo:1.7,peto:.3,dentro:'#e6d4ac',azotea:'#c98f6d',cerradas:[3,6,8],
 marquesinas:{16514:marquesina('#d6d4cd'),16515:marquesina('#d6d4cd'),16517:marquesina('#d6d4cd'),16543:marquesina('#d6d4cd'),16546:marquesina('#d2cfc6')},
 caras:{'16546/0':{b:'',tone:'#d3bd92',obra:'ladrillo',extra:{patches:Array.from({length:19},(_,k)=>[(k+.5)/19,4.5,2.24,.62,'#4c4841']).concat(Array.from({length:19},(_,k)=>[(k+.5)/19,4.05,1.34,.86,'#8d6f54','rejilla']))}}},
 vol:{16516:{b:'P1#pardo',bandas:undefined},16528:{a:''},16542:{a:''},...varios([16518,16538,16545],{b:'~V1.6#blanco',a:'~T4.4',azotea:'#cda383'})},
 cada:(v,r,m)=>[16519,16533].includes(v.bu)&&r.length>4.9&&r.length<6.2?{a:Array.from({length:9},(_,k)=>[3,6,7].includes(k)?'V'+(r.length-.6).toFixed(1)+'x1.45#blanco':'T'+(r.length-.4).toFixed(1))}:undefined})
// Villas entre Eivissa y Astoria
finca(4847,F,{mira:0,tone:'#c9a86c',trim:'#efe7d3',obra:'ladrillo',b:'V2x1.3#blanco P1.2#nogal V2x1.3#blanco',bb:'~V1.6x1.3#blanco',bp:'~V1.5x1.3#blanco P1#blanco',a:'B4.6#blanco V1.8x1.3#blanco',aa:'~V1.5x1.3#blanco',ap:'~V1.4x1.2#blanco T3.4',hoja:'persiana',hierro:'#8a7a5c',vuelo:1.1,hondo:1.5,bandas:['#efe7d3',.02,.32,.06],remate:['ático',.5,2,'#efe7d3'],liso:false,azotea:'#cdb79a',
 bajos:{remate:['barras',.9,1,'#8a7a5c'],azotea:'#cbb294',b:'S2.4#blanco',bb:'~V1.2#blanco'}})
finca(4848,F,{mira:0,tone:'#d9a83f',trim:'#f1e6c8',b:'V1.5x1.3#blanco P1.1#nogal V1.4x1.3#blanco',bb:'~V1.4x1.3#blanco',bp:'~V1.4x1.2#blanco P1#blanco',a:'V1.3x1.2#blanco B2.2#blanco',aa:'~V1.2x1.2#blanco',ap:'~V1.2x1.2#blanco',baranda:'balaustre',hierro:'#f1e6c8',hoja:'persiana',marco:'#f1e6c8',teja:'ridge',caida:.19,alero:.45,barro:'#e2ad8c',
 bajos:{b:'N3.4#6d5f4a',bb:'~N3.4#6d5f4a',bp:'V1.1#blanco',teja:'lean',caida:.14}})
finca(4849,'Catastro, foto de fachada, y ortofoto PNOA',{mira:180,tone:'#f1efe8',trim:'#a05d44',b:'~N3#6a5f54',bb:'~V1.3x1.2#negro',bp:'~N2.8#6a5f54 P1#negro',a:'~R1.4x1.2#negro',aa:'~V1.2x1.2#negro',ap:'~R1.3x1.2#negro',reja:'negro',hoja:'persiana',teja:undefined,remate:['ático',.4,2,'#f1efe8'],azotea:'#8d8f91',
 bajos:{b:'~N2.6#6a5f54',bp:'~N2.6#6a5f54',bb:'~N2.6#6a5f54',remate:['barras',.9,1,'negro'],azotea:'#b9a18c'}})
finca(4850,F,{mira:0,tone:'#f2f1ed',trim:'#7c2f33',b:'V1.8x1.3#pardo P1.1#pardo',bb:'~V1.6x1.3#pardo',bp:'~V1.4x1.2#pardo',a:'B3.4#pardo V1.4x1.2#pardo',aa:'~V1.4x1.2#pardo',ap:'~V1.2x1.2#pardo',vuelo:1.2,baranda:'barras',hierro:'#6b4d3d',hoja:'persiana',bandas:['#7c2f33',.02,.22,.05],teja:'ridge',caida:.13,alero:.4,barro:'#c09082',
 bajos:{b:'S2.6#pardo',bb:'S2.6#pardo',bp:'~V1.1#pardo',teja:'lean',caida:.12}})
finca(4851,F,{mira:0,tone:'#f3f3f0',trim:'#e2e2de',b:'~H2.6#carbon',bb:'~H3#carbon',bp:'~H2.8#carbon P1#carbon',a:'~H2.6x2#carbon',aa:'~H3x2#carbon',ap:'V3x1.9#carbon V3x1.9#carbon',hoja:'vidrio',v:'carbon',liso:true,azotea:'#d9d7d0',remate:['ático',.4,2],
 bajos:{b:'~H2.4#carbon',bb:'~H2.4#carbon',bp:'~H2.2#carbon',remate:['mate',.95,1,'#cfe0e2'],azotea:'#cdcac1'}})
// Astoria: torre arenosa sobre la terraza de ladrillo, con los dos arcos arriba
torre(4854,F,{tone:'#cfa07f',trim:'#d9ae8e',b:'~N2.4#5f463c',a:'~V1.1x1.2#4a3a34',aire:1.2,hoja:['persiana','media'],hierro:'#33302f',baranda:'barras',hondo:1.7,peto:.36,dentro:'#d5a886',azotea:'#c3a68c',remate:['ático',.7,6,'#cfa07f'],cerradas:[1,5],
 marquesinas:{16419:marquesina('#d9d6cd'),16428:marquesina('#d9d6cd'),16420:marquesina('#d9d6cd'),16421:{tone:'#a85f43',obra:'ladrillo',b:'~N2.6#5b3d33 P1.1#pardo',bb:'~N2.6#5b3d33 P1.1#pardo',bp:'~N2.6#5b3d33',a:'',azotea:'#c9a184',remate:['barras',.9,1,'#33302f']},16424:{tone:'#a85f43',obra:'ladrillo',b:'~V1.4x.7#carbon',bb:'~V1.4x.7#carbon',remate:['barras',.9,1,'#33302f'],azotea:'#c9a184'}},
 terrazas:Object.fromEntries([16427,16429].map(i=>[i,{}])),
 cada:(v,r)=>v.bu===16423&&r.length>5?{a:Array.from({length:6},(_,k)=>`T${Math.min(5,r.length*.45).toFixed(1)} V1.1x1.2#4a3a34`+(r.length>9?' L.9x1.6#4a3a34':''))}:v.bu===16422&&r.length>3?{a:'T'+(r.length-.4).toFixed(1)}:undefined})
// Bloque crema con pilares pardos vistos
torre(4855,F,{tone:'#d9c08a',trim:'#5d4436',b:'~N2.6#5b5044',a:'~V1.2x1.2#blanco',aire:1.4,hoja:['persiana','media'],hierro:'#5d4436',baranda:'barras',hondo:1.7,peto:.1,dentro:'#d9bf83',azotea:'#c98d68',cerradas:[2,5],
 vol:varios([16431,16432,16433],{a:''}),
 cada:(v,r,m)=>v.bu!==16430?undefined:m==='S'&&r.length>4?{a:'~T4.3',aire:.3,bandas:['#5d4436',.02,.18,.16]}:(m==='E'||m==='O')?{a:'T4.5 V.9x1.2#blanco T3',extra:{ownTerraces:true,strips:[tira(.62,1.2,'#cfb67f','celosia',1,6)]}}:undefined})
// Dos parejas de casas rosadas con balaustrada blanca
finca(4856,F,{mira:180,tone:'#dfb09a',trim:'#f3efe7',b:'~A2.4#blanco',bb:'~V1.2x1.2#blanco P1#blanco',bp:'~V1.2x1.2#blanco P1#blanco',a:'V1.4x1.9#blanco V1.3x1.2#blanco',aa:'~V1.2x1.2#blanco',ap:'~V1.1x1.1#blanco',hoja:'persiana',marco:'#f3efe7',teja:'hip',caida:.17,alero:.35,barro:'#d9b6a2',
 bajos:{teja:undefined,b:'~A2.4#blanco',bp:'~V1.2#blanco',remate:['balaustre',.9,1,'blanco'],azotea:'#c4825f'},
 vol:{16434:{b:'S2.6#blanco',bb:'S2.6#blanco',teja:'hip',caida:.18,remate:undefined}}})
