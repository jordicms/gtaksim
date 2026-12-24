import {villa,finca,F,E,lados,ciego,TEJA,NUEVA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,MIEL,GRANATE,GRIS,PIEDRA,roca,madera} from './taller.js'
// Mas del Puro, Safanoriero y Cantereres (casillas −25,11, −24,11 y −26,11).

villa(2076,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'V1.2',alta:'V1.2',v:GRANATE,hoja:'mallorquina',tejas:[4906,4907,4908],vol:{4905:{azotea:'#c9c8c0',lados:ciego}},zocalo:roca(.8)})
villa(2077,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'H1.1x2.6',alta:'H1.1',p:NEGRO,tejas:[4911,4914],cocheras:[4915],vol:{4912:{azotea:'#7f8f62',lados:ciego}}})
villa(2078,F,{tone:'#c8694a',trim:'#e6b09a',teja:'hip',barro:OSCURA,w:'V1.2',alta:'V1.2 B2',hierro:'blanco',tejas:[4919],vol:{4917:{azotea:'#b9b1ab'}}})
// Cuerpo bajo gris con la terraza a la calle.
finca(2087,F,{tone:'#b9bab6',trim:'#c8694a',azotea:'#cbc7c1',remate:['barras',.9,1,'blanco'],lados:lados(r=>({b:r.c==='s'&&r.length>5?'V1.4 P1#ffffff V1.4':r.length>5?'~V1.4 _2':''}))})
finca(2079,F,{tone:'#b9775f',trim:'#d3a596',obra:'ladrillo',teja:'hip',barro:TEJA,lados:lados(r=>({b:r.length>1.6?'P.8':''}))})
villa(2094,F,{tone:BLANCO,teja:'ridge',barro:NUEVA,w:'A2#ffffff V1.2',alta:'B2.2 V1.1',hierro:NEGRO,tejas:[4957,4959],vol:{4956:{azotea:'#e6e9ea',lados:lados(r=>({b:r.length>3?'V1.2':''}))}}})
villa(2095,F,{tone:'#f1eee4',trim:'#c98e74',teja:'hip',barro:NUEVA,w:'V1.2',alta:'V1.2 B2',hierro:'blanco',porche:'W3.4',tejas:[4962,4963,4965],zocalo:roca(1.1),cocheras:[4960]})
villa(2096,F,{tone:BLANCO,trim:'#dcb877',teja:'hip',barro:NUEVA,w:'V1.2',alta:'V1.2 T2.6',hierro:'blanco',zocalo:['#dcb877',2.6,'ladrillo']})
// Cabaña de troncos, de tejado gris muy inclinado, y dos casetas ocres.
villa(2097,F,madera('#5e4230',{teja:'ridge',cubre:'pizarra',barro:'#6e777b',caida:.45,alero:.6,w:'V1.1',alta:'V1.1',vol:{4967:{obra:undefined,tone:'#d9a85c',azotea:'#a19a80',lados:lados(r=>({b:r.length>2.6?'P.9':''}))},4969:{obra:undefined,tone:'#d9a85c',azotea:'#a19a80',lados:lados(r=>({b:r.length>2.6?'P.9':''}))}}}))
villa(2264,F,{tone:'#c9cac7',trim:'#6f6055',azotea:'#c3c1bc',liso:true,w:'H2',alta:'H2.4 L1.4#6f6055',baranda:'vidrio',hierro:GRIS,v:NEGRO,zocalo:['#6f6055',2.8]})
villa(2271,F,{tone:'#b8a287',trim:BLANCO,obra:'mamposteria',franja:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',tejas:[5554],vol:{5552:{obra:undefined,tone:GRANATE,lados:lados(r=>({b:r.length>2?'~W2.4':''}))},5553:{lados:ciego}}})
villa(2272,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'A1.6#ffffff V1.2',alta:'V1.2',v:PARDO,hoja:'mallorquina',tejas:[5557],cocheras:[5555],zocalo:roca(.9)})
villa(2273,F,{tone:BLANCO,teja:'hip',barro:OSCURA,w:'V1.2',alta:'T2.8',hierro:PARDO,tejas:[5560],cocheras:[5559],zocalo:roca(1)})
// Una planta alrededor de un patio, color terracota.
villa(2274,F,{tone:'#cf8260',trim:'#ecc3ab',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.1',tejas:[5562,5563,5566],cocheras:[5565],vol:{5561:{azotea:'#cbcdca',lados:lados(r=>({b:r.length>4?'~W3':''}))}}})
villa(2276,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'B2.6 V1.1',hierro:NEGRO,alero:.5,tejas:[5573],zocalo:roca(1)})
villa(2279,F,{tone:BLANCO,trim:'#b9775f',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2',tejas:[5577],cocheras:[5575],vol:{5577:{tone:'#b9775f',obra:'ladrillo',lados:lados(r=>({b:r.length>3?'~A1.6#f0e2d6':''}))}}})
