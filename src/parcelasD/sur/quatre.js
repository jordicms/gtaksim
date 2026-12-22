import {finca} from './taller.js'
// Casilla -4,5 · Frares entre la glorieta de Ferrocarril y Albacete, y Quatre
// Vents. Y las casetas del Tossalet, sin foto de calle.
const F='Catastro, foto de fachada, y ortofoto PNOA'

// Dos conjuntos iguales de villas mostaza con bandas crema y teja oscura
const villas={tone:'#b7935c',trim:'#efe6c8',b:'V1.4x1.4#blanco V1.2x1.4#blanco',bb:'~V1.3x1.4#blanco',bp:'~V1.2x1.3#blanco P1#blanco',a:'V1.3x1.4#blanco V1.1x1.4#blanco',aa:'~V1.2x1.4#blanco',ap:'~V1.1x1.3#blanco',
 bandas:['#ead9a6',.0,.95,.42,1,2],zocalo:['#55575a',.5],hoja:'mallorquina',v:'blanco',p:'blanco',teja:'hip',caida:.17,alero:.5,barro:'#6b655f',
 bajos:{b:'W5.8',bb:'N2.8#6a5c45',bp:'~V.8x.9#blanco',bandas:undefined,teja:undefined,zocalo:undefined,porche:2.2,remate:['barras',.9,1,'#efe6c8'],azotea:'#c0a77c',tone:'#efe3bd'}}
finca(5036,F,{...villas,mira:180})
finca(5049,F,{...villas,mira:180,vol:Object.fromEntries([17345,17346,17347,17348,17363,17365,17366,17367,17368].map(i=>[i,{b:'V.9x.8#blanco',bb:'V.9x.8#blanco',teja:'hip',caida:.14,remate:undefined,tone:'#b7935c'}]))})
finca(5040,F,{mira:90,tone:'#ede6d8',trim:'#f3eee2',b:'V1.3x1.3#a8823f H2.6#8a7f5c P1.1#8a7f5c',bb:'~V1.3x1.3#a8823f',bp:'~V1.2x1.2#a8823f P1#a8823f',a:'V1.4x1.3#a8823f B2#a8823f',aa:'~V1.3x1.3#a8823f',ap:'~V1.2x1.2#a8823f',baranda:'madera',hierro:'#b98f52',hoja:'mallorquina',v:'#a8823f',teja:'hip',caida:.17,alero:.75,barro:'#d59a7a',
 bajos:{b:'~S2.4#b1a06a',bb:'~S2.4#b1a06a',teja:'hip',caida:.13},vol:{17320:{tone:'#e8d3c5'}}})
finca(5035,F,{mira:180,tone:'#d3a374',trim:'#e7caa3',b:'V2.2x1.4#8a5a3f W5.4 V2.2x1.4#8a5a3f',bb:'~V1.8x1.4#8a5a3f',bp:'~V1.6x1.3#8a5a3f P1#8a5a3f',porche:2.2,hoja:'mallorquina',v:'#8a5a3f',p:'#5a3f30',teja:'hip',caida:.16,alero:.8,barro:'#dcae84'})
finca(868,'Ortofoto PNOA; sin foto de calle',{tone:'#d9d0bd',trim:'#c9bfab',bp:'~v.7 P1#pardo',teja:'hip',caida:.12,barro:'#c79a80'})
