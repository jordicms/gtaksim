import {finca} from './taller.js'
// Casilla -1,4 · Villas de Ferrandis Salvador entre la avenida y el paseo.
// Las tapias de la avenida ya las dibuja residential.js.
const F='Catastro, foto de fachada de 2017',G='Catastro, foto del 15 de enero de 2026'

const cinco=r=>Array(Math.max(1,Math.round(r.length/4.6))).fill('V1.25x1.8').join(' ')

// 61-63: villa larga de dos plantas, teja oscura y zócalo de piedra
finca(5445,F,{tone:'#ecdfc6',trim:'#f3ead8',bajo:['#d9ccb4',2.9,'travertino'],teja:'ridge',caida:.2,barro:'#5a5c60',alero:.5,
 baranda:'barras',hierro:'#3f4347',v:'#6c7175',hondo:1.7,vuelo:1.1,aire:2.6,
 lados:{o:{a:'~V1.3#6c7175 _2 V1.3#6c7175',b:'~V1.1#6c7175 _2'},e:{a:'~Q3.6 V1.4',b:'~H2.4#6c7175 V1.2'},n:{a:'V1.4 V1.1 B2.4',b:'~V1.2'},s:{a:'V1.4 V1.1 B2.4',b:'~V1.2'}}})
// 65: cubo de piedra sobre un bajo blanco, abierto al mar
finca(5444,F,{tone:'#e9d9b8',trim:'#e4d5b4',obra:'travertino',azotea:'#d8d5cc',liso:true,v:'#4a4f54',hoja:'vidrio',hierro:'#c9ced0',
 lados:{o:r=>({a:r.from?'':'H1.3x2#4a4f54@.62',b:''}),e:{a:'~H3.2#4a4f54',b:'~H3#4a4f54'},n:'',s:'V1.2#4a4f54'},
 vol:{19379:{tone:'#f4f2ec',obra:undefined},19376:{lados:{}}}})
// 67: villa baja de teja parda a varias aguas
finca(5443,F,{tone:'#f3efe4',trim:'#e6dcc8',teja:'hip',caida:.24,barro:'#b99b7c',alero:.55,reja:'negro',v:'#5d4635',hoja:'media',aire:2.4,porche:1.6,
 lados:{o:{b:'~R1.5'},e:{b:'~W3 V1.4'},n:{b:'~R1.4'},s:{b:'~R1.4 D1'}}})
// 71: villa blanca de cubierta plana con vuelo y zócalo de piedra
finca(5269,F,{tone:'#f6f4ee',trim:'#fbfaf6',azotea:'#d9d6cf',alero:.5,remate:['ático',.28,undefined,'#fbfaf6'],zocalo:['#d8c6ae',.55,'mamposteria'],v:'blanco',hoja:'persiana',aire:2.2,
 lados:{o:r=>({b:r.length>7?'V.6x.6 P1.2#blanco V2.6x1.2':'v.6'}),e:{b:'~H2.6#blanco'},n:{b:'~V1.4'},s:{b:'~H2.2#blanco'}}})
// 73: casa blanca restaurada, ventanas con cuarterones y cubierta metálica
finca(5268,G,{tone:'#f5f3ee',trim:'#e9e7e1',teja:'hip',tejas:[18540,18543],caida:.13,barro:'#9aa3a8',cubre:'persiana',alero:.18,v:'#2e3032',hoja:'vidrio',hierro:'#2e3032',
 lados:{o:r=>({a:cinco(r),b:cinco(r)}),e:{a:'~H1.4 _2',b:'~H2.2'},n:{a:'~V1.25x1.8',b:'~H1.4'},s:{a:'V1.25x1.8 V1.25x1.8',b:'~H1.4'}}})
