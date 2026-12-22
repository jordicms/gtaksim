import {finca,cuerpos,F} from './taller.js'
// Casillas -4,2 y -4,3 · Romerets, Nou d'Octubre y Querol: casas en grupo.
const teja={teja:'hip',caida:.18,alero:.5}

// 5456 · amarillas, aleros naranja y balcones de cañizo.
finca(5456,F,{tone:'#ecd48f',trim:'#c9703c',b:'V1.4#pardo D1.1#nogal',a:'B2.4#pardo V1.1#pardo',bb:'~V1.4#pardo',aa:'~B2.2#pardo V1.1#pardo',bp:'~V1.3#pardo P1#nogal',ap:'~V1.2#pardo',baranda:'liston',hierro:'#8a5a38',hoja:'mallorquina',...teja,
 bajos:{b:'W4',bb:'W3.4',teja:'lean',caida:.14,alero:.35},vol:{19426:{teja:'hip',a:'V1#pardo',aa:'V1#pardo',ap:'V1#pardo'}}})
// 5458 · ladrillo claro con gran faldón, junto a las rosadas ya medidas.
finca(5458,F,{tone:'#d8b48a',trim:'#efe2c9',obra:'ladrillo',b:'V1.6#blanco P1.1#nogal',a:'B2.6#blanco V1.2#blanco',bb:'~V1.4#blanco',aa:'~V1.3#blanco',bp:'~V1.3#blanco P1#nogal',ap:'~V1.2#blanco',hierro:'pardo',...teja,caida:.21,
 bajos:{b:'W3',bb:'W3',teja:'lean',caida:.15},vol:cuerpos([19459,19461,19462],{tone:'#dba597',obra:undefined})})
// 5187 · parejas blancas con teja y persianas marrones.
finca(5187,F,{tone:'#f3f0e7',trim:'#dccfb6',b:'V1.6#pardo',a:'H1.6#pardo V1.1#pardo',bb:'V1.6#pardo',aa:'H1.6#pardo V1.1#pardo',bp:'~V1.3#pardo P1#nogal',ap:'~V1.2#pardo',hoja:'mallorquina',...teja,
 bajos:{b:'W4',bb:'W4',bp:'W3',teja:'lean',caida:.14,alero:.35}})
// 5282 · crema, aleros marrones, teja oscura y paños de ladrillo.
finca(5282,F,{tone:'#ead9b3',trim:'#6e4a37',b:'V1.6#pardo P1.1#pardo',a:'B2.4#pardo V1.2#pardo',bb:'V1.6#pardo P1.1#pardo',aa:'B2.4#pardo V1.2#pardo',bp:'~V1.3#pardo P1#pardo',ap:'~V1.2#pardo',zocalo:['#8f6048',1,'ladrillo'],hierro:'pardo',hoja:'mallorquina',barro:'#9c7257',...teja,alero:.55,
 bajos:{b:'W3.6',bb:'W3.6',teja:'lean',caida:.14,alero:.35,zocalo:undefined}})
