import {finca} from './obra.js'
// Casilla -1,3 y borde de -2,3 · Ferrandis Salvador, villas de primera línea
// y su acera de enfrente.
const F='Catastro, foto de abril de 2017, ortofoto PNOA de 2024 y vista de calle de noviembre de 2024'
const blanca={tone:'#f3f1ea',trim:'#dedcd4',v:'blanco',hoja:'persiana'}

// 50 · villa crema de dos cuerpos con losas de hormigón y zócalo de piedra.
finca(5662,F,{...blanca,mira:270,tone:'#ece6d6',trim:'#c9c4b8',b:'L2.6#granate P1.1#nogal V1.6#granate',a:'~V1.7x1#pardo',bb:'~H2.8#blanco',aa:'~H2.2#blanco',bp:'~V1.5#granate',ap:'~V1.2#granate',
 zocalo:['#b7a78d',.7,'ladrillo'],visera:[.387,.713,'#b9b7b1'],liso:true,azotea:'#e4e1da',extra:{solar:undefined},bajos:{b:'L2.6#granate V1.4',bb:'~H3#blanco',tone:'#cdbda0',obra:'ladrillo',visera:[.387,.713,'#b9b7b1']}})
// 48 · dos alturas sobre el garaje, teja a cuatro aguas.
finca(5663,F,{...blanca,mira:270,reja:'blanco',b:'S3.9#aluminio',a:'R1.2x1.6#claro R1.2x1.6#claro',bb:'~H2.4#blanco',aa:'~V1.6#blanco',bp:'~V1.3#blanco',ap:'~V1.2#blanco',teja:'hip',caida:.2,alero:.613,barro:'#c9855c',
 bajos:{b:'R1.4#blanco D1.1#nogal R1.4#blanco',teja:'hip',caida:.16,alero:.587}})
// 53 · frente de losa verde con puerta de garaje ancha.
finca(5664,F,{...blanca,mira:270,b:'S4.4#aluminio',a:'R1.9x1.7#blanco',bb:'~H2.8#blanco',aa:'~H2.4#blanco',bp:'~V1.4#blanco',ap:'~V1.2#blanco',reja:'blanco',hierro:'blanco',visera:[.413,.587,'#93a58c'],liso:true,azotea:'#a9b5a2',
 bajos:{b:'R1.6#blanco D1.2#granate R1.6#blanco',visera:[.387,.713,'#93a58c'],zocalo:['#b08a74',.7,'mamposteria']}})
// 42 · cubierta blanca volada sobre columnas, marcos grises y piscina.
finca(5665,F,{...blanca,mira:270,tone:'#eeeeea',trim:'#a5a7a5',b:'R1x2#blanco H1.4#claro P1.3#carbon',a:'V.9x1.3#blanco V2.4x1.6#claro',bb:'~H3#blanco',aa:'~H2.4#blanco',bp:'~V1.4#blanco',ap:'~V1.2#blanco',marco:'#a5a7a5',visera:[.487,1.213,'#f1f1ee'],liso:true,azotea:'#f1f1ee',
 bajos:{visera:[.387,.613,'#e8e8e4']}})
// Explanada municipal: cuerpo bajo blanco con azotea transitable y barandilla.
finca(5666,F,{...blanca,mira:270,tone:'#efeeea',b:'v.6 R.9#blanco R.9#blanco _4 P1#carbon _4 v.6 R.9#blanco _4 v.6',bb:'~V1.8#blanco _2 P1.1#carbon',a:'~V1.4#blanco',aa:'~H2#blanco',bp:'~v.6 R.9#blanco',ap:'~V1.2#blanco',reja:'blanco',aire:3.1,hueco:3.1,liso:true,azotea:'#d9d7d0',
 bajos:{remate:['barras',.987,1,'#b9bdbf']}})

// Acera de tierra. 5450 y 5451 forman la esquina con Argentina.
finca(5276,F,{...blanca,mira:90,b:'V1.8#pardo P1.1#nogal V1.4#pardo',bp:'~V1.4#pardo',teja:'hip',caida:.14,alero:.687,barro:'#c8916a',zocalo:['#a7694e',.8,'ladrillo'],hoja:'media',
 cocheras:{18575:{chapa:'#c8916a',postes:'#f3f1ea',n:2}}})
finca(5275,F,{...blanca,mira:90,b:'V2.2#nogal H1.6#nogal',bb:'H1.8#nogal H1.8#nogal _1 V2.4#nogal',bp:'~V1.5#nogal',hoja:'mallorquina',v:'#8a4a2c',teja:'ridge',caida:.15,alero:.713,barro:'#cf9c78',zocalo:['#b9a78c',.6,'mamposteria']})
finca(5451,F,{...blanca,mira:90,b:'V1.8#nogal V1.4#nogal P1.1#nogal',a:'V1.3#nogal V1.1x1.8#nogal',bb:'~V1.7#nogal',aa:'~V1.3#nogal',bp:'~V1.4#nogal',ap:'~V1.2#nogal',hoja:'mallorquina',v:'#a0602f',teja:'ridge',caida:.19,alero:.513,barro:'#8d7c6c',zocalo:['#b3a58c',.9,'mamposteria'],
 bajos:{b:'O2.6#nogal V1.5#nogal',teja:'hip',caida:.12}})

// Torre de 1990 en la esquina: ladrillo crema, balcones a ras con barandilla
// blanca hacia Argentina y terrazas corridas hacia el mar.
finca(5450,F,{tone:'#dccfb0',trim:'#efe8d4',b:'~N2.2 V1.4',a:'~Q1.1#claro V1.5#blanco',bp:'~N2.2 V1.4',ap:'~V1.5#blanco Q1.1#claro',baranda:'barras',hierro:'blanco',hoja:'persiana',v:'claro',franja:'#efe8d4',aire:1.313,hueco:1.313,azotea:'#cfc6ae',liso:false,
 vol:{19401:{b:'~N2.4',a:'~T3.6',bb:'~N2.4',aa:'~T3.6',ap:'T2.1',hondo:1.613,dentro:'#e9e2cd',baranda:'barras',hierro:'blanco'},19402:{liso:true,b:'',bb:''},19396:{ap:'~T3.4 V1.3',hondo:1.413},19399:{ap:'T2.7',aa:'T2.3',hondo:1.413},19400:{liso:true},19398:{remate:['ático',.9]}}})
