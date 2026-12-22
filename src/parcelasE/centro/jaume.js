import {finca} from './obra.js'
// Casilla -3,8 · Jaume I, l'Azahar, Xarq Al-Andalus y el arranque de les Barraques.
const F='Catastro, foto de abril de 2017, y ortofoto PNOA de 2024'
const blanca={tone:'#f3f1ea',trim:'#dedcd4',v:'blanco',hoja:'persiana'}
// La teja vieja de esta zona es parda: tinte frío sobre la teja del juego.
const parda='#a9a7a4'

// Hotel Bersoca y les Barraques: balcones, letreros y techos de paja ya
// estaban hechos. Se dibujan los cuerpos de servicio, que eran cajas lisas.
finca(4676,F,{...blanca,mira:90,tone:'#f2efe6',b:'~V1.6#claro',bb:'~V1.6#claro P1.1#nogal',bp:'~V1.5#claro',ap:'~V1.2#claro',teja:undefined,
 salta:[15677,15679,15681,15683,15684,15688],deja:['15687/7'],
 vol:{15682:{bp:'~V1.8x1.2#claro P1.1#gris',teja:'lean',caida:.16,barro:'#cf9268'},15686:{b:'S2.6#aluminio',bp:'~V1.2#claro'},15685:{b:'~V1.4#claro'},15680:{b:'~V1.6#claro'},
  15678:{b:'V1.2#nogal P1#nogal',tone:'#e7dcc6',azotea:'#c98a63',teja:'hip',caida:.15,barro:'#c98a63'},15687:{bb:'~V1.3x1#pardo P1.1#nogal V1.3x1#pardo',bp:'~V1.3x1#pardo',v:'pardo'}}})
// Villa blanca de faldones largos: aguas a distinta altura y porche hundido.
finca(4794,F,{...blanca,mira:180,tone:'#f4f3ee',b:'V1.6#carbon _2 H2.6#carbon _2 V1.4#carbon',bb:'~V1.5#carbon P1.2#nogal',a:'~V1.2#carbon',aa:'V1.3x1.1#carbon _2 V.9x1.1#carbon',bp:'~V1.6#carbon',ap:'~V1.2#carbon',hoja:'vidrio',teja:'ridge',caida:.17,alero:.46,barro:parda,zocalo:['#a9a294',.7,'mamposteria'],
 vol:{16040:{b:'~N3 H2.4#carbon',teja:'hip',caida:.14,barro:parda},16042:{b:'',bp:'P1#blanco _3 v.6',teja:'lean',barro:parda}}})
// Dos hileras de adosados de tres plantas pintadas a tramos: crema, rosa y ocre.
const casas=['#ecd9a8','#e6c5ae','#efe4cf','#e2b465','#e9cda0','#efe6d6','#dfae78'],tramos=(n,w,h=9.2)=>({patches:casas.slice(0,n).map((c,i)=>[(i+.5)/n,w/n-.04,.1,h,c])})
finca(4795,F,{tone:'#ecdcb6',trim:'#e6d8bf',mira:180,v:'nogal',hoja:'mallorquina',baranda:'barras',hierro:'negro',teja:'ridge',caida:.2,alero:.42,barro:'#d9b394',tejas:[16045,16046],aire:.9,hueco:.9,
 b:'~D1.1#nogal V1.5#nogal',a:['~Q2.2#nogal V1#nogal','~Q2.2#nogal V1#nogal','~V1.5x1#nogal T2.1'],bp:'~D1.1#nogal V1.5#nogal',ap:['~V1.3#nogal V1.3#nogal','~V1.3#nogal V1.3#nogal','~V1.4x1#nogal'],bb:'~V1#nogal',aa:'~V.9x1.1#nogal',
 vol:{16045:{rumbos:{S:{b:'~D1.1#nogal V1.5#nogal',a:'~V1.4x1.1#nogal T2',extra:tramos(7,40.5)},N:{b:'~V1.4#nogal',a:'~V1.3x1.1#nogal Q1.6#nogal',extra:tramos(7,40.1)}}},
  16046:{rumbos:{S:{b:'~D1.1#nogal V1.5#nogal',a:'~V1.4x1.1#nogal T2',extra:tramos(7,37.9)},N:{b:'~V1.4#nogal',a:'~V1.3x1.1#nogal Q1.6#nogal',extra:tramos(7,38.1)}}},
  ...Object.fromEntries([16043,16047].map(bu=>[bu,{rumbos:{S:{b:'~W2.4 V1.4#nogal',a:'~T2.6 V1.1#nogal',extra:tramos(7,bu===16043?38:40.5,6.2)}},remate:['barras',.85,1,'#6b4a36'],hondo:.7,porche:.7}])),
  ...Object.fromEntries([16044,16048].map(bu=>[bu,{rumbos:{N:{b:'~D1#nogal V1.3#nogal',a:'~V1.3#nogal V1.1#nogal',extra:tramos(7,bu===16044?38.1:40.1,6.2)}},remate:['barras',.85,1,'#6b4a36']}]))}})
// Villa de ladrillo tostado con mirador alto y aleros blancos muy volados.
finca(4806,F,{tone:'#b3967a',trim:'#f3f1ea',mira:180,obra:'ladrillo',b:'V1.7#blanco _2 V1.7#blanco',a:'A2.1#blanco',bb:'~V1.6#blanco',aa:'~V1.5#blanco',bp:'~V1.6#blanco',ap:'~V1.3#blanco',hoja:'mallorquina',v:'blanco',teja:'hip',caida:.17,alero:.92,barro:parda,marco:'#f3f1ea',
 bajos:{b:'V1.6#blanco',teja:'hip',caida:.12,alero:.86}})
// Casa baja de mampostería parda entre losas blancas voladas.
finca(4820,F,{tone:'#cbb797',trim:'#f3f1ea',mira:90,obra:'mamposteria',b:'~H2.2#pardo V1.5#pardo',bb:'~H2.4#pardo',bp:'~V1.4#pardo',hoja:'mallorquina',v:'pardo',visera:[.36,1.05,'#f3f1ea'],liso:true,azotea:'#d8d6cf',
 vol:{16281:{obra:undefined,tone:'#f3f1ea',b:'S2.7#blanco',bb:'S2.7#blanco',visera:[.24,.3,'#f3f1ea']},16283:{obra:undefined,tone:'#f3f1ea',bp:'~V1#blanco',visera:undefined,teja:'lean',barro:'#c98a63'}}})
// Art on you · casa levantada sobre el garaje. El frente del estudio ya
// estaba hecho y se conserva; se completan las otras caras.
finca(4821,F,{tone:'#d9c79d',trim:'#f3f1ea',mira:180,obra:'ladrillo',b:'S2.7#blanco',bb:'S2.6#blanco',a:'V1.9x1.7#blanco _1 H2.6#blanco',aa:'~V1.9#blanco Q2.4#blanco',bp:'~V1.3#blanco P1#nogal',ap:'~V1.5#blanco Q2.2#blanco',baranda:'barras',hierro:'blanco',v:'blanco',teja:'hip',caida:.15,alero:.95,barro:'#d9a585',deja:['16284/0']})
finca(4822,F,{...blanca,mira:180,b:'H2.2#nogal _1 P1.1#nogal',bb:'~V1.4#nogal',bp:'~V1.4#nogal',hoja:'mallorquina',v:'nogal',teja:'ridge',caida:.24,alero:.36,barro:'#d9a585'})
// Ladrillo naranja, cubierta alta de teja clara y rejas blancas de cuadrícula.
finca(4823,F,{tone:'#b9724d',trim:'#f3f1ea',mira:180,obra:'ladrillo',b:'~R1.7#blanco',bb:'R1.6#blanco D1.1#blanco R1.6#blanco',a:'~V1.3x.8#blanco',aa:'~V1.2x.8#blanco',bp:'~R1.5#blanco',ap:'~V1.2x.8#blanco',reja:'blanco',hoja:'media',teja:'hip',caida:.3,alero:.62,barro:'#e6b999',zocalo:['#9d9b95',.55,'mamposteria'],
 bajos:{b:'~R1.7#blanco',bb:'R1.6#blanco D1.1#blanco R1.6#blanco',teja:'hip',caida:.26,alero:.62}})
// Porche corrido de pilares crema con contraventanas de madera.
finca(4824,F,{tone:'#ecdfae',trim:'#e6d7a4',mira:90,b:'W5.4 L4.4#b5683c _1 W5.4',bb:'~V1.7#b5683c',bp:'~V1.5#b5683c',hoja:'mallorquina',v:'#b5683c',porche:1.9,dentro:'#ecdfae',teja:'hip',caida:.13,alero:.72,barro:parda})
// Residencial nuevo: volúmenes crema, carpintería oscura y áticos retranqueados.
const nuevo=(ids)=>Object.fromEntries(ids.map(bu=>[bu,{rumbos:{S:{b:'~H2.4#carbon',a:'~T4'},E:{b:'~V1.2#carbon',a:'T1.6 V1.2x1.6#carbon V1.2x1.6#carbon'},O:{b:'~V1.2#carbon',a:'T1.6 V1.2x1.6#carbon V1.2x1.6#carbon'},N:{b:'~V1.4#carbon',a:'~V1.2x1.6#carbon'}}}]))
finca(4825,F,{tone:'#e6dcc6',trim:'#3b3d3f',mira:180,liso:true,hoja:'vidrio',v:'carbon',baranda:'mate',hierro:'#c9d3d3',dentro:'#d9cfb8',hondo:1.3,azotea:'#c9c4b6',
 b:'~H2.6#carbon',a:'~V1.6x1.6#carbon',bp:'~H2.4#carbon',ap:'~T3.2 V1.2x1.6#carbon',
 rumbos:{S:{b:'~H2.6#carbon',a:'~T4.4'},N:{b:'~V1.4#carbon P1.2#carbon',a:'~V1.2x1.6#carbon V.8x1.6#carbon'},E:{b:'~V1.2#carbon',a:'~V1.2x1.6#carbon'},O:{b:'~V1.2#carbon',a:'~V1.2x1.6#carbon'}},
 vol:{...nuevo([16290,16298,16301,16306,16292,16293,16294,16296,16303,16304]),16309:{rumbos:undefined,b:'P1#carbon',bp:'~v.6',tone:'#eceae4'},16310:{rumbos:undefined,b:'P1#carbon',bp:'v.6',tone:'#eceae4'}},
 cocheras:{16295:{chapa:'#4a4e52',postes:'#3b3d3f',paso:5.2},...Object.fromEntries([16299,16300,16307].map(bu=>[bu,{vigas:10,chapa:'#3b3d3f',postes:'#3b3d3f',n:2,top:2.6}]))},suelos:[16308]})
// Dos plantas blancas con teja, rejas negras y cuerpo bajo alrededor.
finca(4841,F,{...blanca,mira:0,b:'~R1.3#blanco',bb:'~R1.6#blanco',a:'R1.4x1.2#aluminio R1.2x1.1#aluminio R1.2x1.1#aluminio',aa:'~V1.4#aluminio',bp:'~R1.2#blanco',ap:'~V1.3#aluminio',reja:'negro',teja:'hip',caida:.17,alero:.56,barro:'#c9a08a',
 bajos:{b:'~R1.4#blanco',bb:'~H2.2#aluminio',teja:'lean',caida:.17,alero:.42}})
finca(4842,F,{...blanca,mira:0,b:'V1.6#blanco P1.2#nogal V1.6#blanco V1.6#blanco',bb:'~H2.2#aluminio',bp:'~V1.6#blanco',teja:'hip',caida:.17,alero:.62,barro:'#d48a72',zocalo:['#b9704e',.6,'ladrillo']})

// ─── les Barraques, acera de tierra ───
// Villa rosada de teja parda con frontón sobre la entrada.
finca(4660,F,{tone:'#eed9cb',trim:'#f6f1ea',mira:0,b:'V1.6#nogal _1 A1.9#nogal _1 V1.6#nogal',bp:'~V1.6#nogal H2.2#nogal',v:'nogal',hoja:'media',teja:'hip',caida:.2,alero:.66,barro:parda,
 bajos:{},vol:{15632:{b:'~N2.4',bp:'~N2.6'},15631:{bp:'~H2.4#nogal'}}})
// Serviverd: el invernadero de venta ya estaba hecho. Quedan el umbráculo
// verde y el lavadero de coches, que es una cubierta abierta.
finca(4661,F,{tone:'#4f8a6b',trim:'#d6dcd4',mira:0,b:'~N3',bp:'~L2.6#5f9a7c',p:'#5f9a7c',liso:true,salta:[15635],teja:'ridge',caida:.2,alero:.2,barro:'#5aa58a',
 cocheras:{15636:{chapa:'#9aa39c',postes:'#2f7a4c',paso:5.6,top:3.1,tilt:0}}})
