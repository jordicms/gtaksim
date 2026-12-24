import {villa,finca,F,E,lados,TEJA,ROJA,PARDA,CLARA,BLANCO,CREMA,AMARILLO,NEGRO,PARDO,GRIS,PIEDRA,LADRILLO,roca} from './taller.js'
// Riu Sil, Menut, Molta Pau y el lado de Riu Ebre (casilla −17,17). El 2204, el 2205 y
// el 2214 son las casas de src/ebreHouses.js.
villa(2199,F,{tone:'#eedf9f',teja:'hip',barro:PARDA,w:'V1.3',alta:'V1.2 V.8',cocheras:[5261],tejas:[5261,5260,5266],zocalo:roca(.8,'#8f6f5c')})
villa(2200,F,{tone:BLANCO,azotea:'#b9b7b0',liso:true,w:'H3',alta:'V1.8 V.9 V.9',porche:'W5',baranda:'vidrio',hierro:GRIS,v:'gris',cocheras:[5272]})
// Siete casas iguales con su terraza cubierta.
villa(2202,F,{tone:'#f0e3bf',teja:'hip',barro:TEJA,w:'V1.4',porche:'W3.4',alta:'T2.8 T2.8',hierro:NEGRO,zocalo:roca(1.1,'#a08a76'),tejas:[5273,5296,5299,5300,5301,5302,5303]})
villa(2217,F,{tone:'#e9e7e0',azotea:'#a9a7a0',liso:true,w:'H2.4',alta:'V1.6',porche:'W5',hierro:GRIS,v:'gris',g:'plomo',vol:{5370:{lados:lados('~W3')}}})
villa(2218,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'V1.4#pardo',tejas:[5378,5379]})
villa(2219,F,{tone:BLANCO,azotea:'#c2bfb7',liso:true,w:'V1.6',porche:'H2.4 V1.4 V1.4',v:'negro',p:'negro',ciegos:[5381]})
villa(2220,F,{tone:BLANCO,teja:'ridge',barro:PARDA,w:'V1.3#pardo',porche:'W6',tejas:[5384,5385,5386]})
villa(2221,F,{tone:'#f4eedf',teja:'hip',barro:PARDA,w:'R1.3#pardo',porche:'W5',hierro:NEGRO,tejas:[5388,5390],zocalo:roca(.8)})
villa(2222,F,{tone:BLANCO,teja:'ridge',barro:PARDA,w:'V1.4',porche:'A2.4 A2.4 G3#5a3f38'})
villa(2223,F,{tone:'#f1e5dc',teja:'hip',barro:ROJA,w:'V1.4#e0d2a0',alta:'V1.4#e0d2a0',porche:'G2.8#46586a',hierro:NEGRO})
villa(2225,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'R1.3#pardo',porche:'A2.2 A2.2',alta:'V1.2#pardo',tejas:[5401]})
villa(2226,F,{tone:'#d4b295',trim:BLANCO,obra:'ladrillo',teja:'hip',barro:TEJA,w:'V1.4',porche:'W4',alta:'V1.2 B2.6',baranda:'balaustre',zocalo:['#5d5550',.8],tejas:[5403,5405,5407],cocheras:[5407]})
// Torre del transformador.
finca(2294,F,{tone:'#cfc6b4',azotea:GRIS,lados:{n:'',e:'',s:{b:'P1.4#a9a190'},o:''}})
villa(2295,F,{tone:'#d3b68d',trim:CREMA,obra:'ladrillo',teja:'hip',barro:ROJA,w:'V1.8',porche:'G2.6 V1.8',alta:'V1.4 B2.6 V1.4',baranda:'mate',hierro:'#8d4a3a'})
villa(2299,F,{tone:'#efd9bf',trim:'#efd9bf',teja:'hip',barro:TEJA,w:'V1.4',porche:'W5',alta:'V1.4 B3',baranda:'vidrio',hierro:'#6d4b40',bajo:['#b9705a',3,'ladrillo'],tejas:[5659,5661,5663]})
villa(2300,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'V1.4#granate',porche:'A2.2 V1.3#granate A2.2',alta:'V1.2#granate',hoja:'lamas',tejas:[5668,5670,5673]})
villa(2301,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'V1.3',porche:'N4',alta:'V1.6#c2853f V1.4',tejas:[5674,5677,5678],cocheras:[5674]})
villa(2305,F,{tone:'#c9ca97',trim:CREMA,teja:'hip',barro:TEJA,w:'V1.4',porche:'W5',alta:'V1.4',baranda:'balaustre',tejas:[5696,5694],zocalo:roca(.8,'#a5856f')})
