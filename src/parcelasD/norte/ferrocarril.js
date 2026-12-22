import {finca,F} from './taller.js'
// Casilla -5,2 · Martos, Querol y Passeig del Ferrocarril.

// 5311 · Villa Victoria, blanca, de una planta y con porche. Las catorce casas
// en hilera de Cremaller (18759 a 18801) ya las dibuja patioRows.js desde
// vistas de calle, y se quedan como están.
finca(5311,F,{mira:90,salta:Array.from({length:43},(_,i)=>18759+i),tone:'#f5f3ec',trim:'#e2dac8',v:'pardo',hierro:'negro',hoja:'persiana',teja:'hip',caida:.2,alero:.5,b:'W4 V1.4#pardo',bb:'~V1.4#pardo W3',bp:'~V1.3#pardo P1#nogal',
 vol:{18758:{b:'W3',bb:'W3'}}})

// 5312 · hilera de Ferrocarril: la casa del extremo, ocre con arcos y
// balaustres; el resto sigue la misma fachada.
finca(5312,F,{tone:'#e2c596',trim:'#f3ecdc',b:'~A2.2#blanco V1.4#blanco D1.1#blanco',a:'~H1.5#blanco V1.3#blanco',bb:'~V1.4#blanco',aa:'~V1.3#blanco',bp:'~V1.3#blanco P1#blanco',ap:'~V1.2#blanco',hoja:'persiana',teja:'ridge',caida:.17,alero:.4,hilera:270,
 bajos:{b:'W5',bb:'W5',teja:undefined,remate:['balaustre',.85,1,'#f3ecdc'],liso:true,azotea:'#c98f6b'}})
