import {finca,conserva,cuerpos,F} from './taller.js'
// Casillas -6,2 y -5,2 · Camp de Farja, Carles Salvador y Guillén.
const teja={teja:'hip',caida:.16,alero:.45}

finca(5192,F,{tone:'#e9d6ae',trim:'#d8bf90',b:'V1.6#7a3b2c V1.6#7a3b2c',a:'V1.4#7a3b2c',bb:'~V1.5#7a3b2c',aa:'~V1.4#7a3b2c',bp:'~V1.4#7a3b2c P1#7a3b2c',ap:'~V1.2#7a3b2c',hoja:'mallorquina',remate:['ático',.55,1],azotea:'#b98a66'})
finca(5193,F,{tone:'#cfab7a',trim:'#a97a45',b:'E2.4#pardo P1.2#pardo E2.4#pardo',a:'V1.3#blanco _2 V1.3#blanco',bb:'~V1.4#blanco',aa:'V1.3#blanco V1.3#blanco V1.5#blanco',bp:'~V1.4#blanco P1#pardo',ap:'~V1.2#blanco',bajo:['#8a6a4c',3],hoja:'persiana',...teja,bajos:{b:'W3',teja:'lean',caida:.14,tone:'#8a6a4c'}})
// 5194 · Centre de Salut: el rótulo y la puerta de Farja son del local.
finca(5194,F,{tone:'#f4f4f0',trim:'#d5d6d2',b:'H2.6#carbon H2.6#carbon P2.4#carbon',a:'~V2.6x1.4#carbon',bb:'~V2.4x1.4#carbon',aa:'~V2.6x1.4#carbon',bp:'~V1.6x1.2#carbon',ap:'~V1.6x1.2#carbon',hoja:'vidrio',aire:.55,liso:true,azotea:'#8a8d8c',
 vol:{18168:{alero:1.1,teja:undefined,extra:{eave:1.15,trim:'#4c4f50'}},18165:{b:'~V2.4x1.4#carbon',bb:'~V2.4x1.4#carbon'},18166:{a:'v1.2 v1.2',aa:'v1.2 v1.2',ap:'~v1'},18167:{b:'N4 V1.6#carbon',bb:'~V1.6x1.2#carbon'}}})
conserva(18164)
finca(5195,F,{tone:'#e0bd5e',trim:'#c99c26',b:'~V1.5#blanco',a:'~V1.3#blanco',bb:'~V1.5#blanco',aa:'~V1.3#blanco',bp:'~V1.4#blanco P1#aluminio',ap:'~V1.3#blanco',reja:'blanco',liso:true,azotea:'#b98a66'})

// 5197 · Carles Salvador con Farja: esquina curva de bandas acristaladas
// verde oscuro, revoco ocre y bajos de piedra clara.
const verde='#2f4a3e',banda=(w=3.2)=>`~V${w}x1.55#2f4a3e`
finca(5197,F,{tone:'#d6b184',trim:'#e3c8a1',b:'~E2.4#gris P1.2#gris',bb:'~E2.4#gris P1.2#gris',a:'V1.3#blanco M2.2#2f4a3e V1.3#blanco V1.3#blanco M2.2#2f4a3e V1.3#blanco',aa:'~M2.2#2f4a3e V1.3#blanco',bp:'~V1.3#blanco',ap:'~V1.3#blanco',
 bajo:['#e4dbc8',3.3,'sillar'],vuela:banda(1.2),mirador:'#d6b184',hoja:'media',azotea:'#a9805c',remate:['ático',1,4],
 caras:{...Object.fromEntries([['18183/27',4.8],['18183/11',4],['18183/10',7],['18183/3',3.4],['18183/8',4.2],['18183/2',5.6]].map(([k,w])=>[k,{a:banda(w),aire:.2}]))},
 vol:{18184:{bajo:undefined,a:'~V1.3#blanco',aa:'~V1.3#blanco V1.8#2f4a3e',teja:'alero',vueloAlero:.45,remate:undefined},...cuerpos([18178,18191],{bajo:undefined,a:'',aa:'',ap:'V1.2#blanco',remate:undefined,liso:true})}})
finca(5198,F,{tone:'#d9c4a1',trim:'#e9ddc4',obra:'ladrillo',b:'V1.2#blanco',a:'V1.2#blanco',azotea:'#a9805c'})
finca(5310,F,{tone:'#d9d5cb',trim:'#c9c4b8',b:'v.9',bp:'P1#aluminio',liso:true,azotea:'#a9a59b'})
