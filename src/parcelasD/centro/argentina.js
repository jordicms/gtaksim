import {finca} from './obra.js'
// Casillas -2,3 y -3,3 · Argentina, y las villas de Joanot Martorell entre
// Jaume I y Romerets.
const F='Catastro, foto de abril de 2017, ortofoto PNOA de 2024 y vista de calle de noviembre de 2024'
const blanca={tone:'#f2f0e9',trim:'#dcd9d0',v:'blanco',hoja:'persiana'}

// Vimura: seis plantas en salmón con pilastras y ventanas de persiana.
finca(5449,F,{tone:'#e2b59f',trim:'#eac6b2',b:'~V1.6x1#claro _1 N1.4',a:'~V1.6x1.1#claro V1x1.1#claro Q1#claro',bp:'~V1.4#claro N2',ap:'~T3.2 V1.3#claro',baranda:'balaustre',hierro:'#d6d2c8',hoja:'persiana',v:'claro',dentro:'#e8bfa9',hondo:1.313,aire:1.413,hueco:1.713,remate:['ático',.587],azotea:'#cda28c',
 caras:{'19392/5':{a:'V1.5#claro Q1.1#claro v.6',b:'V1.5#claro',ap:undefined}}})
// Villa de ladrillo con cubierta metálica clara, reformada hacia 2020.
finca(5448,'Catastro, foto sin fecha posterior a 2017, y vista de calle de noviembre de 2024',{tone:'#b4614a',trim:'#d8d9d8',obra:'ladrillo',b:'H3.2#carbon P1.2#carbon V2#carbon H1.6#carbon V1.6#carbon',bp:'~H2.6#carbon',hoja:'vidrio',v:'#33373a',teja:'hip',caida:.1,alero:.787,barro:'#d5d7d8',liso:true})
finca(5447,F,{tone:'#ddd9cf',trim:'#c9c5ba',b:'R1.4#pardo V1.2#pardo',a:'V1.3x1.2#pardo _2 V1.3x1.2#pardo',bb:'~R1.1#pardo',aa:'~V1.2x1.2#pardo',bp:'~R1.2#pardo',ap:'~V1.3x1.2#pardo',hoja:'media',v:'pardo',reja:'negro',mira:360,aire:1.8,hueco:1.8,liso:true,azotea:'#cbbfa9',remate:['ático',.387],
 caras:{'19387/2':{a:'',b:'',extra:{}},'19387/15':{a:'',b:''},
  '19387/5':{a:'B3.2#nogal',b:'N2.4',extra:{strips:[[.5,3.9,'#b6967c']]}},'19387/8':{a:'B3.6#nogal',b:'P1.4#carbon',extra:{strips:[[.5,4.2,'#b6967c']]}},'19387/12':{a:'B3.2#nogal',b:'N2.4',extra:{strips:[[.5,3.7,'#b6967c']]}}},baranda:'barras',hierro:'#c56a3f',vuelo:.787})
finca(5446,F,{...blanca,mira:270,b:'V2.6x1.2#granate _1 V2.4x1.2#granate',bb:'~V1.7#granate',bp:'~V1.6#granate P1#granate',v:'#4b2227',zocalo:['#a59f95',.8,'mamposteria'],visera:[.587,.613,'#f6f5f0'],liso:true,azotea:'#d8d5cb',vol:{19384:{tone:'#c39a62',obra:'ladrillo'}}})

// Colonia deportiva: pabellón blanco de dos plantas con impostas de piedra,
// naves largas de teja y vestuarios junto a la pista.
finca(5671,F,{tone:'#f3f2ee',trim:'#a9927a',b:'~R1.1x1.7#verde',a:'~V1.1x1.7#verde',bb:'~R1.1x1.7#verde',aa:'~V1.1x1.7#verde',bp:'~V1.2x1.6#verde',ap:'~V1.1x1.6#verde',reja:'blanco',hoja:'persiana',v:'#5b7a63',aire:1.713,hueco:2.013,liso:true,franja:'#a9927a',azotea:'#d6d2c8',
 bajos:{teja:'hip',caida:.15,alero:.387,barro:'#c98d68',b:'~V1.3x1.4#blanco',bb:'~V1.3x1.4#blanco',franja:undefined},
 vol:{20292:{teja:undefined,liso:true,b:'~H2.4#blanco',bb:'~H2.4#blanco',bp:'~V1.6#blanco',visera:[.387,.487,'#f3f2ee'],azotea:'#e2dfd7'},20293:{teja:undefined,liso:true,b:'~H2.2#blanco',bp:'~N3',azotea:'#e2dfd7'},20299:{teja:undefined,b:'~N3.4',bp:'~N3.4'},20303:{teja:undefined,liso:true}}})
