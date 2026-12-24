import {villa,finca,F,E,lados,ciego,TEJA,ROJA,PARDA,CLARA,OSCURA,BLANCO,CREMA,AMARILLO,OCRE,NEGRO,PARDO,GRIS,PIEDRA,LADRILLO,roca} from './taller.js'
// Xúquer, Turia y Segura, junto a la Parreta (casilla −17,16). El 2215 es de
// src/ebreHouses.js.
villa(2287,F,{tone:'#b8755a',trim:'#d9a45c',obra:'ladrillo',teja:'ridge',barro:CLARA,w:'V1.6#efece2',porche:'W3 W3',tejas:[5605,5607]})
villa(2289,F,{tone:'#cdbfae',trim:'#e4e6e2',obra:'ladrillo',azotea:'#d8d6cf',liso:true,w:'V1.6',porche:'S2.8 V.8 H3',alta:'V1.8',v:'negro',vol:{5615:{lados:lados(r=>({b:'',a:'~V1.1'}))}}})
villa(2290,F,{tone:'#d7936f',trim:CREMA,teja:'hip',barro:TEJA,w:'V1.4',porche:'W4 V1.4',alta:'V1.4 V.8',hierro:NEGRO,tejas:[5619,5620],cocheras:[5617]})
villa(2291,F,{tone:'#dad8cf',obra:'ladrillo',azotea:'#b3b5b3',liso:true,w:'V1.6#3f4a55',porche:'S5 V1.6#3f4a55'})
villa(2292,F,{tone:'#cda473',teja:'hip',barro:ROJA,w:'V1.4',porche:'P1#5b4038 V1.4 V1.8',alta:'V1.4 V1.2',zocalo:['#aeb0b0',.7],tejas:[5623,5626]})
villa(2293,F,{tone:BLANCO,teja:'hip',barro:CLARA,w:'V1.4#c08a45',porche:'W4 V1.4#6b3f34',alta:'V1.4#c08a45',tejas:[5627,5631,5630,5632],cocheras:[5628]})
villa(2296,F,{tone:'#d9b47c',teja:'hip',barro:CLARA,w:'V1.4#6b4a36',porche:'W4',alta:'V1.4#6b4a36',tejas:[5642,5644,5646,5647],cocheras:[5642],vol:{5642:{tone:'#a5705c',obra:'mamposteria'}}})
villa(2297,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'V1.2#a9702f',porche:'V1.2#a9702f T2.6 V1.2#a9702f',hierro:NEGRO,zocalo:roca(.7),tejas:[5650,5651]})
villa(2298,F,{tone:'#eadbb4',teja:'hip',barro:ROJA,w:'V1.4',porche:'W3 W3 W3',alta:'V1.4',baranda:'balaustre',tejas:[5652,5656,5657],cocheras:[5654]})
villa(2306,F,{tone:'#dfc277',trim:CREMA,teja:'hip',barro:PARDA,w:'V1.2',porche:'P1#5b4038 V1.2',alta:'V1.2 V.8',zocalo:roca(1),tejas:[5698,5701]})
villa(2308,E,{tone:'#ddd2b8',teja:'ridge',barro:ROJA,w:'V1.2',porche:'W4 W4',planas:[5702],tejas:[5703],vol:{5702:{azotea:'#b9b4aa'}}})
villa(2363,F,{tone:BLANCO,trim:GRIS,azotea:'#b0aca3',w:'V1.4',porche:'S2.8#7e8a93 V1.4',vol:{5768:{azotea:'#a5655a'}}})
villa(2398,F,{tone:'#e6dcc4',trim:'#cda56f',azotea:'#a9aaa8',w:'V1.4#5b4038',porche:'V1.4#5b4038 N3 N3',alta:'V1.4#5b4038 T4',hierro:'#7a4a30',zocalo:roca(.7)})
villa(2399,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'V1.2#5b4038',porche:'G2.6#6b4436 L2',hierro:'#6b4a36',tejas:[5888,5889]})
// Bar y vestuarios de la antigua piscina, cerrados.
villa(2400,F,{tone:'#dedcd4',azotea:'#a19d94',w:'V1',porche:'S2.8#6d706c V1.4',ciegos:[5892,5894]})
