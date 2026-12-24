import {villa,finca,marquesina,F,E,lados,ciego,TEJA,NUEVA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,MIEL,GRANATE,GRIS,PIEDRA,roca,madera} from './taller.js'
// La entrada desde la carretera del Desert: Mas del Roig, Creuetes, Mas de Xiva y
// Cirerer de Pastor (casillas −25,13, −25,14 y −26,13).

// Depósito de agua blanco y una caseta sin techo.
finca(56,E,{tone:'#ecebe6',trim:'#dcdad3',azotea:'#d2d5d4',lados:lados(r=>({b:r.length>7?'P.9#8d9193':''})),vol:{3372:{tone:'#b8ab98',obra:'mamposteria',azotea:'#a99f92',lados:lados(r=>({b:r.length>4?'N1':''}))}}})
// Casa en A: la teja baja casi hasta el suelo entre vigas granates.
villa(1850,F,{tone:BLANCO,trim:GRANATE,teja:'ridge',barro:PARDA,caida:.42,alero:.7,w:'V1.2',v:GRANATE,hoja:'mallorquina',marco:GRANATE,vol:{4241:{lados:ciego}}})
villa(1833,F,{tone:'#e3d3b8',trim:'#b9775f',teja:'hip',barro:PARDA,w:'H1.1',alta:'H1.1',zocalo:['#b9775f',1,'ladrillo'],cocheras:[4205],vol:{4204:{azotea:'#c9bba9',remate:['barras',.9,1,GRANATE],lados:lados(r=>({b:r.length>4?'V1.4 V1.4':''}))}}})
villa(1834,F,{tone:'#c9805c',trim:'#a9a7a1',teja:'hip',barro:NUEVA,w:'V1.2',v:'#e0b94e',tejas:[4207,4208],vol:{4208:{lados:lados(r=>({b:r.length>4?'~W3':''}))}}})
villa(1835,F,{tone:'#a9aba4',trim:'#c9cac5',teja:'hip',barro:PARDA,w:'V1.2',tejas:[4209,4210,4211],vol:{4212:{tone:'#7f8f62',lados:ciego}}})
// Muro alto de piedra con el garaje gris y las vigas granates.
villa(1836,F,{tone:CREMA,trim:GRANATE,teja:'hip',barro:PARDA,w:'A1.5#fff6e0 V1.2',tejas:[4215],cocheras:[4216],vol:{4216:{tone:PIEDRA,obra:'mamposteria',azotea:'#a9a297'}}})
villa(1837,F,{tone:BLANCO,trim:'#e6c65e',marco:'#e6c65e',teja:'hip',barro:NUEVA,w:'V1.2',alta:'V1.2 B1.8',porche:'W3',tejas:[4220,4221,4224],zocalo:roca(1),hierro:NEGRO,vol:{4225:{azotea:'#d5c9c6',lados:lados(r=>({b:r.length>3?'~W2.4':''}))}}})
villa(1845,F,{tone:BLANCO,trim:'#d9b45a',teja:'hip',barro:NUEVA,w:'A1.5#ffffff V1.2',alta:'V1.2',tejas:[4226,4227,4230,4229],zocalo:roca(1.1)})
villa(1847,F,madera('#c07a42',{teja:'ridge',barro:OSCURA,alero:.6,w:'V1.2',alta:'V1.2 B2',hierro:MIEL,zocalo:roca(.8),salta:[4231]}))
// Cubo blanco moderno, de cubierta clara.
villa(1848,F,{tone:'#f4f5f3',trim:'#dfe1e0',azotea:'#d9dcdc',liso:true,w:'H2.4',porche:'W4',v:NEGRO,p:NEGRO,vol:{4234:{lados:ciego}}})
villa(1849,F,{tone:BLANCO,trim:'#c98e74',marco:'#c98e74',teja:'hip',barro:NUEVA,w:'V1.2',porche:'W3.4',tejas:[4236,4238],zocalo:['#b9775f',.7,'ladrillo']})
villa(1851,F,{tone:'#d9c3a0',trim:'#efe2c8',teja:'hip',barro:PARDA,w:'V1.2',tejas:[4242,4243],planas:[4245],zocalo:['#b9775f',1.2,'ladrillo'],cocheras:[4244],vol:{4244:{azotea:'#c9c6bb'},4245:{azotea:'#8f9a72',lados:lados(r=>({b:r.length>5?'V1.2 V1.2':''}))}}})
villa(1852,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2 B2',cocheras:[4246],vol:{4246:{azotea:'#dfe2e0'}},zocalo:roca(.8)})
villa(1853,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'R1.2',alta:'V1.2',reja:NEGRO,tejas:[4249]})
finca(1854,F,{tone:PIEDRA,trim:'#cbb79c',obra:'mamposteria',teja:'lean',barro:TEJA,lados:lados(r=>({b:r.c==='s'&&r.length>3?'G2.4#34383a':''}))})
villa(1855,F,madera('#9a4f38',{teja:'ridge',barro:ROJA,alero:.55,w:'V1.1',porche:'W3',tejas:[4254]}))
// Garaje bajo la terraza de losa rojiza.
finca(1856,F,{tone:'#dcb277',trim:'#efe0bd',azotea:'#b58a7e',remate:['balaustre',.8,1],zocalo:roca(1.2),lados:lados(r=>({b:r.c==='s'&&r.length>5?'V1.2 G2.6#8d9193':r.length>5?'V1.2 V1.2 P1':r.length>3?'V1.2':''}))})

// ── Creuetes y Cirerer de Pastor (casilla −25,14)
finca(1857,F,{tone:'#d9b3a4',trim:'#efe0d6',obra:'mamposteria',azotea:'#a89c8c',lados:lados(r=>({b:r.length>4?'G2.4#8fc0a0':r.length>2.6?'v.6':'',a:r.length>2.4?'V1':''}))})
finca(1858,F,{tone:'#d9b3a4',trim:'#efe0d6',obra:'mamposteria',teja:'hip',barro:TEJA,lados:lados(r=>({b:r.length>1.8?'P.8':''}))})
villa(1859,F,{tone:'#9fb0bb',trim:BLANCO,teja:'lean',barro:'#8f4a40',w:'A1.5#ffffff',alta:'T2.6 V1.2',baranda:'barras',hierro:'blanco',tejas:[4260,4262],vol:{4261:{teja:'hip',caida:.1}}})
finca(1860,F,madera('#d9b04e',{teja:'ridge',barro:PARDA,lados:lados(r=>({b:r.length>2.4?'P.9':''}))}))
villa(1865,F,{tone:'#9a9c98',trim:BLANCO,obra:'liston',teja:'hip',cubre:'pizarra',barro:'#6d7478',w:'V1.2',zocalo:[BLANCO,1.5]})
villa(1867,F,{tone:'#ecc65a',trim:BLANCO,franja:BLANCO,azotea:'#b5a596',w:'V1.3',alta:'T2.8 V1.2',baranda:'barras',hierro:'blanco',vol:{4269:{azotea:'#b5a596'}}})
villa(1868,F,{tone:CREMA,trim:BLANCO,teja:'hip',barro:NUEVA,w:'R1.2',alta:'V1.2 B2',reja:'blanco',hierro:'blanco',tejas:[4272],cocheras:[4271]})

// ── Mas del Roig, a mano derecha
villa(1904,E,{tone:'#e3c6b4',trim:BLANCO,marco:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2 B2',tejas:[4420,4424],cocheras:[4423]})
// Lona de paneles solares sobre pies de madera.
marquesina(1847,F,[4231],{losa:'#54616b',poste:MIEL,paso:4})
