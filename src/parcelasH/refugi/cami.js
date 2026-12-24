import {villa,finca,F,E,lados,ciego,vanos,TEJA,NUEVA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,MIEL,GRIS,roca} from './taller.js'
// Camí Vell y Mas de Ferrer, la parte baja (casillas −24,13 y −24,14).

villa(1972,F,{tone:BLANCO,trim:'#c98e74',teja:'hip',barro:NUEVA,w:'V1.2',zocalo:['#b9775f',.9,'ladrillo'],cocheras:[4684],vol:{4685:{lados:lados(r=>({b:r.length>2?'N1.6':''}))}}})
villa(1973,F,{tone:'#c4755a',trim:'#d9a088',obra:'ladrillo',azotea:'#b9a58c',teja:'hip',barro:TEJA,w:'V1.4',alta:'T3 V1.2',hierro:GRIS,tejas:[4687]})
villa(1974,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'T2.6',hierro:'#3f5a48',v:PARDO,tejas:[4690],zocalo:roca(.8)})
villa(1975,F,{tone:BLANCO,trim:'#c98e74',teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.2 B2',hierro:'#4f6b57',tejas:[4694],zocalo:['#b9775f',1,'ladrillo'],cocheras:[4692],
 vol:{4692:{tone:BLANCO,azotea:'#dfe1e0'},4693:{lados:ciego}}})
// Garaje blanco con puertas de madera y la celosía crema encima.
villa(1976,F,{tone:BLANCO,teja:'ridge',barro:TEJA,w:'V1.2',alta:'A1.6 A1.6',porche:'W3',v:PARDO,hoja:'mallorquina',tejas:[4698],zocalo:roca(1),
 vol:{4700:{teja:undefined,azotea:'#d9c4ae',remate:['celosia',.8,1,CREMA],lados:lados(r=>({b:r.c==='s'&&r.length>4?'O2.4#a8703a O2.4#a8703a':''}))}}})
villa(1977,F,{tone:'#ecd08a',trim:BLANCO,teja:'hip',barro:TEJA,w:'A1.5#ffffff',alta:'T2.6',tejas:[4704],baranda:'balaustre',cocheras:[4703],zocalo:roca(1),vol:{4702:{lados:lados(r=>({b:r.length>2?'N1.6':'',a:'V1'}))}}})
villa(1978,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'A1.6#ffffff V1.2',alta:'T2.6 V1.2',v:PARDO,cocheras:[4707],zocalo:roca(1),vol:{4707:{tone:BLANCO,azotea:'#cfcdc6'}}})
villa(2055,F,{tone:BLANCO,trim:'#c98e74',teja:'hip',barro:ROJA,w:'V1.2',alta:'T2.6 V1.2',hierro:PARDO,tejas:[4837],cocheras:[4835],marco:'#c98e74'})
finca(2057,F,{tone:'#e9e7e0',trim:'#d3d0c6',azotea:'#dadcdb',g:'#f1efe8',lados:lados(r=>({b:r.length>5.4?'G2.6':r.length>3?'v.6':''}))})
villa(2058,F,{tone:BLANCO,teja:'hip',barro:NUEVA,w:'V1.2',zocalo:roca(1.6),v:PARDO,porche:'W3'})
villa(2059,E,{tone:'#e0bd7c',trim:'#efdcae',obra:'ladrillo',teja:'hip',barro:NUEVA,w:'V1.2',tejas:[4844],cocheras:[4845],vol:{4843:{lados:lados(r=>({b:r.length>3?'W2.4':''}))}}})
// Crema anaranjada, con torre de tejado rojo y terrazas a distinta altura.
villa(2062,F,{tone:'#ecc99a',trim:'#f6ecd8',teja:'hip',barro:NUEVA,w:'V1.2',alta:'T2.4 V1.2',baranda:'balaustre',tejas:[4860,4859,4856],cocheras:[4853],
 caras:{'4857/7':{a:'V.5 V.5 V.5'},'4857/15':{a:'V.5 V.5'},'4857/2':{a:'V1.4'},'4857/1':{a:'V1.1'},'4857/0':{a:'V1.1'}},
 vol:{4854:{azotea:'#cbbfb2',remate:['balaustre',.8,1],lados:lados(r=>({b:r.length>4?'~N2':''}))},4861:{azotea:'#e6e8e6',lados:lados(r=>r.length>3?{b:'V1.4',a:'V1.4'}:{b:'',a:''})},4858:{lados:lados(r=>({b:r.length>2.4?'N1.8':''}))}}})

// ── Fondo de Mas de Ferrer, ya hacia el barranco (casilla −24,14)
villa(2049,F,{tone:BLANCO,trim:'#8e9aa0',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2 T2',zocalo:['#9aa3a6',2.6,'mamposteria'],tejas:[4831],vol:{4832:{azotea:'#c7c3b8',lados:lados(r=>({b:r.length>4?'~W3':''}))}}})
villa(1861,F,{tone:'#8a5a3c',trim:'#cbb79c',obra:'liston',azotea:'#9da1a3',w:'V1.1',alta:'V1.1',teja:'ridge',cubre:'pizarra',barro:'#9da1a3',tejas:[4265,4266],zocalo:roca(2.4)})
villa(1982,F,{tone:'#b56a4e',trim:'#dca696',obra:'ladrillo',teja:'hip',barro:OSCURA,w:'A1.5#e8c0b2',alta:'V1.2',bajo:['#dca696',2.9],tejas:[4709]})
