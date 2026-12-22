import {finca} from './obra.js'
// Casilla -4,3 · Romerets, Alcalà del Júcar y Nou d'Octubre.
const F='Catastro, foto de abril de 2017, ortofoto PNOA de 2024 y vista de calle de noviembre de 2024'
const blanca={tone:'#f2f0e9',trim:'#dcd9d0',v:'blanco',hoja:'persiana'}

finca(5004,F,{tone:'#c28e80',trim:'#e8d9b2',b:'V1.6x1.4#blanco P1.1#nogal V1.4x1.4#blanco',a:'V1.1x1.2#blanco V1.3x1.2#blanco V1.1x1.2#blanco',bb:'S4#carbon',aa:'V1.1x1.2#blanco',bp:'~V1.4#blanco',ap:'~V1.2x1.2#blanco',marco:'#e8d9b2',reja:'negro',hoja:'media',teja:'hip',caida:.17,alero:.587,barro:'#bb9374',
 bajos:{teja:'hip',caida:.14,alero:.387,b:'~N2.4'},vol:{17181:{b:'S4#carbon v.7',bp:'R1.4x.6#blanco R1.1x.6#blanco v.5',teja:'ridge',caida:.17,alero:.313}}})
finca(5005,F,{tone:'#efeeea',trim:'#d9d7d0',b:'R1.1x1.2#blanco R1.1x1.2#blanco',bb:'~R1.1x1.2#blanco',bp:'~V1.6#blanco P1#nogal',liso:true,zocalo:['#a3937f',.4,'mamposteria'],remate:['ático',.313],azotea:'#d8d6cf'})
finca(5006,F,{tone:'#dfae8b',trim:'#c07c62',b:'A2.2#blanco R1.4#blanco',bb:'~A2.2#blanco',bp:'~A2.2#blanco V1.4#blanco',reja:'blanco',hoja:'media',teja:'hip',caida:.17,alero:.413,barro:'#c98562'})
finca(5007,F,{tone:'#e5bb62',trim:'#b8693f',b:'S3.4#gris V.5x2#blanco',a:'V1.1#blanco V1#pardo',bp:'~V1.3#pardo S2.8#gris',ap:'~V1.1#pardo',hoja:'media',v:'pardo',teja:'hip',caida:.15,alero:.413,barro:'#b8785a'})
finca(5008,F,{...blanca,b:'A3#nogal V1.2#nogal',a:'V1.4#nogal V1.2#nogal',bp:'~V1.4#nogal',ap:'~V1.2#nogal',hoja:'mallorquina',v:'#7a4a34',teja:'ridge',caida:.17,alero:.387,barro:'#c4704f',vol:{17190:{b:'N3.2',bp:'~N3.4',teja:'hip',caida:.14}}})
finca(5010,F,{...blanca,b:'A2.6#nogal V1.4#nogal',bp:'~V1.4#nogal',hoja:'mallorquina',v:'#6b4636',teja:'hip',caida:.17,alero:.413,barro:'#c08a6d'})
finca(5038,F,{tone:'#e4cf9c',trim:'#d1ac72',b:'V1.6#blanco W4.4 V1.6#blanco V1.6#blanco',bb:'~V1.7#blanco',bp:'~V1.6#blanco H2#blanco',porche:2.413,dentro:'#e7c98c',hoja:'mallorquina',v:'blanco',teja:'hip',caida:.15,alero:.713,barro:'#c9a071',hueco:2.413})

// Cuatro pareadas blancas con porche y dos tejados escalonados.
finca(5189,F,{...blanca,mira:180,b:'W5',bb:'v.6 V1.2#nogal',a:'V1.3x1.1#nogal V1.3x1.1#nogal',aa:'v.6 V1#nogal',bp:'v.6 V1.3#nogal',ap:'~V1.2x1.1#nogal',porche:2.213,hoja:'mallorquina',v:'#8a4f2c',teja:'ridge',caida:.2,alero:.413,barro:'#b98a6c',
 bajos:{b:'W4.6',bb:'W4.6',bp:'S2.6#gris V1.2#nogal',teja:'hip',caida:.13,alero:.387}})
// Tres pareadas iguales, una crema, una ocre y una rosada.
finca(5190,F,{tone:'#dcc99f',trim:'#efe6d2',mira:270,b:'S2.8#blanco V1.8#blanco',a:'V1.3x1.5#blanco V1.1#blanco',bp:'~V1.6#blanco P1#nogal',ap:'~V1.2#blanco',hoja:'mallorquina',v:'blanco',reja:'negro',teja:'hip',caida:.19,alero:.387,barro:'#b3805f',
 bajos:{b:'R2.2x1.4#blanco',teja:'hip',caida:.14,alero:.313},vol:{18142:{tone:'#e2b981'},18141:{tone:'#e2b981',teja:'hip',caida:.13},18140:{tone:'#e2b981'},18144:{tone:'#e2b981',teja:'hip',caida:.13},18145:{tone:'#ddbca8'},18143:{tone:'#ddbca8',teja:'hip',caida:.13},18146:{tone:'#ddbca8',teja:'hip',caida:.13},18147:{tone:'#ddbca8'}}})

finca(5119,F,{...blanca,mira:90,b:'V1.6#blanco P1#blanco V1.6#blanco',a:'V1.4#blanco',bb:'~V1.4#blanco',aa:'V1.2#blanco',bp:'~V1.5x1.2#blanco',ap:'~V1.3x1.2#blanco',hoja:'mallorquina',teja:'ridge',caida:.2,alero:.487,barro:'#a58a7a',bajos:{teja:'lean',caida:.15,alero:.387}})
finca(5121,F,{tone:'#ecd3b8',trim:'#d9a988',mira:90,b:'P1.1#nogal V1.5#pardo',a:'V1.5#pardo V1.3#pardo',bb:'S2.8#pardo V1.4#pardo',aa:'~V1.3#pardo',bp:'~V1.5#pardo',ap:'~V1.3#pardo',hoja:'persiana',v:'#8a6a50',teja:'hip',caida:.17,alero:.487,barro:'#b7805e',
 bajos:{b:'W5',bb:'~N2.8',teja:'hip',caida:.13},vol:{17693:{tone:'#d89a78'},17692:{tone:'#d89a78',teja:'hip',caida:.13},17694:{tone:'#d89a78',teja:'hip',caida:.13}}})
finca(5122,F,{tone:'#d9a57f',trim:'#f1eee6',obra:'ladrillo',mira:90,b:'V1.6#blanco P1.1#blanco V1.4#blanco',a:'V1.4#blanco Q1.6#blanco',bb:'~V1.4#blanco',aa:'~V1.3#blanco',bp:'~V1.4#blanco',ap:'~V1.2#blanco',baranda:'barras',hierro:'blanco',hoja:'persiana',teja:'hip',caida:.15,alero:.587,barro:'#a77e66',
 vol:{17695:{tone:'#f1eee6',obra:undefined,liso:true,teja:undefined},17696:{b:'W5.6 V1.6#blanco',porche:2.013},17699:{tone:'#f1eee6',obra:undefined,teja:undefined},17700:{tone:'#f1eee6',obra:undefined,teja:undefined},17701:{tone:'#f1eee6',obra:undefined,teja:undefined},17702:{tone:'#f1eee6',obra:undefined,teja:undefined}}})
