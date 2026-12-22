import {finca,F} from './taller.js'
// Casilla -1,2 · villas entre Ferrandis Salvador y la playa.
// Su cara principal mira al mar; por detrás abren a la avenida.
const teja={teja:'hip',caida:.17,alero:.5}
const cal='#f5f3ec'

// 5847: dos plantas, mirador de pavés y rampa con barandilla gris.
finca(5847,F,{mira:90,tone:cal,trim:'#e6e0d2',b:'H2.6#blanco V1.6#blanco P1#blanco H2.6#blanco',a:'B3.2 V1.3 B3.2',bb:'~R1.3#blanco P1#blanco',aa:'~V1.3#blanco',bp:'~V1.3#blanco P1#blanco',ap:'~V1.2#blanco',
 hoja:'persiana',reja:'blanco',hierro:'gris',vuelo:.6,...teja,bajos:{b:'~H2.2#blanco',teja:undefined,liso:true,azotea:'#c9a58a',remate:['barras',.85,1,'claro']}})
// 5848: porche de arcos, contraventanas blancas y teja.
finca(5848,F,{mira:90,tone:'#f2efe7',trim:'#e3ddcf',b:'A1.8 A1.8 A1.8',a:'V1.2#blanco V1.2#blanco',bb:'~V1.2#blanco P1#nogal',aa:'~V1.2#blanco',bp:'~V1.2#blanco P1#nogal',ap:'~V1.2#blanco',hoja:'mallorquina',v:'blanco',...teja,
 bajos:{b:'A2',teja:'lean',caida:.12,alero:.35}})
// 5849: antepecho de balaustres y terraza con barras blancas.
finca(5849,F,{mira:90,tone:cal,trim:'#ebe6da',b:'H2.2#blanco H2.2#blanco',a:'V1.3#blanco B3#blanco V1.3#blanco',bb:'~R1.3#blanco P1.1#blanco',aa:'~V1.3#blanco',bp:'~V1.3#blanco P1#blanco',ap:'~V1.2#blanco',reja:'blanco',hierro:'blanco',
 remate:['balaustre',.85,2,cal],azotea:'#d6cbb6',bajos:{b:'~V1.3#blanco',liso:true}})
// Villa Gloria, Villa Mato y Villa Antoñita: el mismo tipo de villa blanca
// con frontón curvo, cornisa y balaustres. El nombre va en el frontón.
const antigua=(cp,more={})=>finca(cp,F,{mira:90,tone:cal,trim:'#ffffff',b:'R1.3#blanco P1.8#blanco R1.3#blanco',bb:'R1.3#blanco P1.8#blanco R1.3#blanco',a:'H1.2#blanco H1.8#blanco H1.2#blanco',aa:'V1.2#blanco H1.5#blanco V1.2#blanco',
 bp:'~V1.2#blanco P1#blanco',ap:'~V1.2#blanco',reja:'blanco',marco:'#ffffff',marcoBajo:'#ffffff',remate:['balaustre',.9,1,'#ffffff'],zocalo:['#dcd8cd',.7],franja:'#ffffff',azotea:'#cbb79b',...more})
antigua(5850)
antigua(5851,{vol:{20897:{b:'A2 A2 A2',remate:['balaustre',.85,1,'#ffffff']}}})
antigua(5852,{vol:{20899:{b:'A2 A2 A2',remate:['balaustre',.85,1,'#ffffff']}}})
// 5853: casa moderna de ladrillo ocre, una planta, con pilastras.
finca(5853,F,{mira:270,tone:'#cf9f5c',trim:'#e9d9b4',obra:'ladrillo',b:'~V1.5#blanco D1.2#blanco',bb:'~H2.2#blanco',bp:'~V1.3#blanco P1#blanco',hoja:'persiana',azotea:'#c8ad84',franja:'#e9d9b4',remate:['ático',.55,1,'#cf9f5c'],
 vol:{20901:{b:'W7',bb:'W7',porche:2.6,remate:undefined}}})
