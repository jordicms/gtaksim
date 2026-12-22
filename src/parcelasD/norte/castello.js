import {finca,conserva,cuerpos,F,E} from './taller.js'
// Casillas -6,2 y -7,2 · Avinguda de Castelló, Bodolz, Pere el Cerimoniós,
// Corts Valencianes, el institut y el convent.

// 5069 · Castelló 13. gualHomes.js ya dibuja los frentes de Gual y de la
// avenida; faltaban el chaflán con terrazas, el lado sur y el ático gris.
finca(5069,F,{tone:'#f7f6f1',trim:'#ffffff',b:'~V1.6x2.1#carbon',bb:'~V1.6x2.1#carbon',a:'~V1.5x1.7#carbon',aa:'~V1.5x1.7#carbon',bp:'~V1.3#carbon',ap:'~V1.3#carbon',hoja:['vidrio','persiana'],baranda:'mate',hierro:'#5b6266',azotea:'#a9a9a4',
 vol:{17430:{tone:'#8a8d8d',a:'~H2.2#carbon',aa:'~H2.2#carbon',ap:'V1.4#carbon',liso:true},17431:{tone:'#8a8d8d',a:'',ap:''}},
 caras:{'17429/13':{a:'T7.2',b:'H1.2#carbon E3',tone:'#6b7072',extra:{trim:'#3e4447'}},
 '17429/15':{b:'V1.5x2.1#carbon V1.5x2.1#amarillo V1.5x2.1#carbon V1.5x2.1#7f9db3 V1.5x2.1#carbon V1.5x2.1#rojo',a:['','V1.5x1.7#7f9db3 V1.5x1.7#carbon V1.5x1.7#amarillo V1.5x1.7#carbon V1.5x1.7#rojo V1.5x1.7#carbon','V1.5x1.7#carbon V1.5x1.7#rojo V1.5x1.7#carbon V1.5x1.7#7f9db3 V1.5x1.7#carbon V1.5x1.7#amarillo','V1.5x1.7#amarillo V1.5x1.7#carbon V1.5x1.7#7f9db3 V1.5x1.7#carbon V1.5x1.7#rojo V1.5x1.7#carbon']}}})
conserva(17429,[13,15])

// 5072 · Castelló 11: zócalo gris, plantas claras, terrazas blancas con
// vidrio, miradores acristalados y ático retirado.
const vidrio={baranda:'mate',hierro:'#dfe7e6'}
finca(5072,F,{tone:'#c3bbae',trim:'#eeece5',b:'~V1.4x1.5#blanco P1.2#aluminio',bb:'~R1.4x1.5#blanco P1.2#aluminio G2.6#claro',a:'~B3.2#blanco V1.4#blanco V1.4#blanco',aa:'~B3.2#blanco V1.4#blanco V1.4#blanco',bp:'~V1.3#blanco',ap:'~V1.3#blanco',
 ...vidrio,vuelo:.95,bajo:['#8f887e',3.2],mirador:'#f4f3ee',vuela:'~V1.5x1.7#blanco',azotea:'#a7998b',franja:'#dcd6cb',v:'blanco',hoja:'persiana',salta:[17439],
 caras:{'17433/54':{a:'B5#blanco'},'17433/56':{a:'B4.4#blanco'},'17433/59':{a:'B5.6#blanco'},'17433/1':{a:'~V1.4#blanco B3#blanco'},'17433/7':{a:'B6#blanco'}},
 vol:{17435:{tone:'#d8d2c6',a:'~H2.4#blanco V1.3#blanco',aa:'~H2.4#blanco V1.3#blanco',bajo:undefined,franja:undefined,remate:['mate',.9,1,'#dfe7e6'],liso:true},...cuerpos([17440,17442,17445,17446,17450],{tone:'#d8d2c6',a:'',ap:'V.9#blanco',bajo:undefined,liso:true})}})

// 5123 · quiosco bar de Corts Valencianes. La terraza y el rótulo son del local.
finca(5123,F,{tone:'#3f6fa8',trim:'#8a8f92',b:'~E2.4#gris',bb:'~V1.8x1.2#gris',bp:'~V1.4x1#gris',liso:true,pared:'#b9a8c9',azotea:'#8d9396',remate:['ático',.5,1,'#6d7478'],extra:{ledges:[[.5,10,2.95,.22,2.4,'#6d7478']]}})

// 4918 · institut: ladrillo tostado, huecos pequeños oscuros y alero metálico.
finca(4918,F,{tone:'#b98058',trim:'#8d8f8c',obra:'ladrillo',b:'~V1.2x1.1#negro',bb:'~V1.2x1.1#negro',a:'~V1.2x1.1#negro',aa:'~V1.2x1.1#negro',bp:'~V1.2x1.1#negro',ap:'~V1.2x1.1#negro',obraPatio:'ladrillo',aire:1.9,hueco:1.9,hoja:'media',alero:.8,azotea:'#8f8f8a',
 caras:{'16845/29':{b:'~V1.8x1.5#negro',a:'~V1.8x1.5#negro',extra:{eave:.9}},'16845/22':{b:'P3#carbon',a:'V3x2#negro'}},
 vol:{16847:{b:'~L3.2x1.1#5d6467',bp:'~L3.2x1.1#5d6467',tone:'#c4bcae',obra:undefined,obraPatio:undefined,extra:{storeys:[1,7.2]},azotea:'#7f8b8f'},16844:{b:'G3#gris P1.2#gris',bb:'G3#gris P1.2#gris'}}})

// 4933 · villa blanca con porche de arco y faldones de teja.
finca(4933,F,{tone:'#f5f2ea',trim:'#e8e0cf',b:'V1.6#nogal V1.6#nogal',bb:'~V1.5#nogal',bp:'~V1.3#nogal P1#nogal',hoja:'mallorquina',teja:'ridge',caida:.24,alero:.7,
 vol:{16853:{b:'V1.4#nogal P1.1#nogal',bb:'V1.4#nogal P1.1#nogal'},16854:{b:'W7.4',bb:'W7.4',porche:2.6,arco:.55,dentro:'#f5f2ea'}}})

// 4934 · convent. bodegaView.js y su local dibujan los frentes de la plaza.
finca(4934,F,{tone:'#ecdfbd',trim:'#f2ead2',b:'~V1.2x1.6#pardo',bb:'~V1.2x1.6#pardo',a:'~V1.1x1.5#pardo',aa:'~V1.1x1.5#pardo',bp:'~V1.2x1.5#pardo P1.2#nogal',ap:'~V1.1x1.4#pardo',aire:2.4,hueco:2.6,hoja:'media',zocalo:['#c9bfa8',.7],azotea:'#b5734f',
 vol:{16859:{teja:'ridge',caida:.2,alero:.4},16858:{teja:'hip',caida:.17,alero:.4}}})
conserva(16857)

// 43 · taller y vivienda junto a Corts, casilla -7,3. Sin foto útil.
finca(43,E,{tone:'#e4ddcd',trim:'#cfc6b3',b:'~V1.3#gris',bb:'~V1.3#gris',a:'~V1.3#gris',bp:'~V1.4x1#gris',ap:'~V1.2#gris',hueco:2.8,hoja:'media',azotea:'#a9a69c'})
for(const bu of [13871,13872,13874])conserva(bu)
