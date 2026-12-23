import {finca,marquesina,casa,lados,cuarto,cada,F} from './taller.js'
// Casas con jardín, de Jaume I a la playa.
const BLANCO='#f5f3ec',PARDO='#6b4430',CIEGO=lados({b:''})
// Cuerpo bajo abierto: porche en los lados largos.
const porche=(w='~W3')=>lados(r=>r.length>2.4?{b:w}:{b:''})
const base={trim:'#e9e2cf',v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',alero:.35,caida:.2}
const villa=(cp,s)=>finca(cp,F,{...base,...s})

// ── Jaume I 235 a 243 y Almenara 10 a 16 (casilla -3,10)
villa(4527,{tone:BLANCO,teja:'ridge',tejas:[15171,15177,15176],barro:'#c4a48c',azotea:'#cbb09a',v:PARDO,hoja:'media',zocalo:['#b7a68c',.9,'laja'],p:'#7a5138',
 lados:casa('V1.3','oe',{d:'P1.1',alta:'V1.2'}),
 vol:{15173:{lados:porche('~W3.2'),zocalo:undefined},15172:cuarto('e','P1',{tone:BLANCO}),15174:{teja:'hip',tejas:[15174],lados:casa('V1.1','o')},15170:{teja:'lean',tejas:[15170]}}})
villa(4529,{tone:'#ead9ae',teja:'hip',tejas:[15185,15180],barro:'#c79274',azotea:'#c9a184',reja:'#2f3030',lados:casa('R1.2','eo',{alta:'V1.2',porche:'W3'}),
 vol:{15182:cuarto('s','P1 v.6',{tone:'#ead9ae'}),15181:{lados:porche('N1.8')}}})
villa(4530,{tone:'#ecdfbf',trim:'#f2ead6',teja:'hip',tejas:[15187],barro:'#4c535c',cubre:'pizarra',caida:.36,bajo:['#a5654a',2.7,'ladrillo'],azotea:'#c7b39b',v:'blanco',hoja:'media',
 lados:casa('V1.3','so',{alta:'V1.1'}),vol:{15187:{tone:'#70767c'},15186:{bajo:undefined,remate:['barras',.9,undefined,'blanco'],lados:porche('~N2.6')},15188:{bajo:undefined,lados:porche('N1.6')},15189:{bajo:undefined,teja:'hip',tejas:[15189],lados:{s:{b:'G2.6#6b4a36 G2.6#6b4a36'},n:{b:''},e:{b:'P1'},o:{b:''}}}}})
villa(4531,{tone:BLANCO,trim:BLANCO,liso:true,teja:'hip',tejas:[15192,15190,15191],barro:'#8c8f90',azotea:'#d4d3cd',v:'#3b3f43',hoja:'vidrio',p:'#3b3f43',
 lados:casa('V1.5','oe',{alta:'V1.4'}),vol:{15193:{lados:porche('~W3.4')},15194:{lados:CIEGO}}})
villa(4532,{tone:BLANCO,teja:'ridge',tejas:[15196],hilera:290,barro:'#c4a48c',azotea:'#d9c6ae',v:PARDO,hoja:'mallorquina',lados:casa('V1.3','n',{alta:'V1.2'}),
 vol:{15197:{teja:'lean',tejas:[15197],lados:{e:{b:'~N2.6'},n:{b:'G2.4#blanco'},s:{b:'N2'},o:{b:''}}},15195:cuarto('s','P1',{tone:BLANCO})}})
villa(4533,{tone:'#eee3c4',trim:'#f4eedd',teja:'hip',tejas:[15200],barro:'#cf9d7c',azotea:'#d3b196',baranda:'balaustre',v:'blanco',lados:casa('V1.4','s',{alta:'V1.3'}),
 vol:{15202:{remate:['barras',.95,undefined,'#f4eedd'],lados:porche('~N2.4')},15199:{teja:'hip',tejas:[15199]},15201:cuarto('e','P.9',{tone:'#eee3c4'})}})
villa(4534,{tone:BLANCO,teja:'hip',tejas:[15203],barro:'#b39682',v:PARDO,hoja:'mallorquina',azotea:'#d2b79e',hierro:'#5b3a2c',dentro:'#eee9dc',bw:1.8,
 lados:{e:r=>r.length>5?{b:'~W3 V1.2',a:'~T3.4',hondo:1.6}:{b:'V1',a:'V1'},...(({n,s,o})=>({n,s,o}))(casa('V1.3','o',{alta:'V1.2'}))},vol:{15204:cuarto('o','G2.4#blanco',{tone:BLANCO})}})
villa(4535,{tone:'#b3705a',trim:'#d9d2c2',obra:'ladrillo',azotea:'#b9bab6',v:'#e9e5da',lados:casa('V1.6','n',{d:'P1.1'}),vol:{15206:{lados:porche('~N3'),remate:['ático',.35,undefined,'#d9d2c2']}}})
villa(4536,{tone:BLANCO,teja:'hip',tejas:[15209,15208,15210],barro:'#c4a48c',azotea:'#cfae93',v:PARDO,hoja:'mallorquina',hierro:'#3b3d3f',
 lados:{...casa('V1.3','o',{alta:'V1.2'}),e:r=>r.length>4?{b:'~H2',a:'~B3.4'}:r.length>1.6?{b:'V1',a:'V1'}:{b:'',a:''}},vol:{15211:{lados:porche('N2.6')},15212:{lados:porche('N2.6')},15207:cuarto('n','P.9',{tone:BLANCO}),15213:cuarto('s','P1',{tone:BLANCO})}})
// Centro de transformación
villa(4635,{tone:'#aeb0ac',trim:'#9c9e9a',liso:true,azotea:'#b9bab6',lados:{n:{b:'P1.3#5e6468 L1.2#5e6468'},s:{b:'L1.2#5e6468'},e:{b:''},o:{b:''}}})

// ── La Punta 12 a 18
villa(4642,{tone:'#cf8672',trim:'#f4efe4',teja:'hip',tejas:[15466],barro:'#c4a48c',azotea:'#d4a792',lados:casa('V1.4','n',{porche:'W3'}),vol:{15467:{lados:porche('N2.6'),tone:'#f4efe4'},15465:cuarto('o','P.9',{tone:'#cf8672'})}})
villa(4643,{tone:'#efe9da',teja:'hip',tejas:[15468],barro:'#c4a48c',azotea:'#d2b79e',zocalo:['#b5a78e',1,'laja'],v:PARDO,hoja:'mallorquina',lados:casa('V1.4','n'),
 vol:{15470:{lados:porche('~W3'),teja:'lean',tejas:[15470]},15469:cuarto('n','G2.6#7a5138',{tone:'#efe9da',azotea:'#c9a184'})}})
villa(4644,{tone:'#f6f6f3',trim:'#f6f6f3',liso:true,azotea:'#d5d6d2',v:'#4a4f53',hoja:'vidrio',p:'#4a4f53',remate:['ático',.3,undefined,'#f6f6f3'],
 lados:{e:{b:'~H3'},o:r=>r.length>9?{b:'V1.6x.9 P1.2 V1.6x.9'}:{b:'V1.2'},n:{b:'~H3'},s:{b:'V1.8'}},vol:{15473:{lados:porche('~N3.4#8d9498')},15472:{lados:porche('~N3#8d9498')}}})
villa(4645,{tone:BLANCO,teja:'hip',tejas:[15474,15475,15476],barro:'#b08468',v:PARDO,hoja:'mallorquina',lados:casa('V1.3','oe',{alta:'V1.2'})})

// ── La Punta 4 a 10 (casilla -2,10)
villa(4638,{tone:BLANCO,teja:'hip',tejas:[15447],barro:'#bf7058',v:PARDO,hoja:'mallorquina',azotea:'#d2b79e',lados:casa('V1.3','ns'),vol:{15449:{lados:porche('~W2.8')},15448:{lados:{o:{b:'P1'},n:{b:''},s:{b:''},e:{b:''}}}}})
villa(4639,{tone:BLANCO,trim:'#7d9b86',azotea:'#cfc8ba',zocalo:['#b5a78e',.7,'laja'],v:'#8d9498',remate:['ático',.4,undefined,'#7d9b86'],lados:casa('V1.6','o'),vol:{15452:{lados:porche('~N2.8')},15451:cuarto('n','S2.3#8d9498',{tone:BLANCO})}})
villa(4641,{tone:'#d5d6d3',trim:'#eceae4',azotea:'#c9c5bb',v:'#4a4f53',hoja:'vidrio',lados:casa('V1.4','e',{alta:'V1.3'}),vol:{15460:{lados:porche('~N2.4')},15461:{tone:BLANCO,lados:{n:{b:'O2.4#9a6b46'},e:{b:'V1.1 V1.1 P1'},s:{b:''},o:{b:''}}},15462:{teja:'hip',tejas:[15462],barro:'#c4a48c'}}})
// Casa pequeña de la pizzería, en la misma finca que los locales.
finca(4637,F,{...base,tone:BLANCO,azotea:'#d2cfc6',cubierta:false,salta:[15441,15443,15446],lados:casa('V1.2','so',{alta:'V1.1'})})

// ── Paseo del mar, Ferrandis Salvador 125 a 133
villa(4663,{tone:'#e8dfc9',trim:'#c9a27c',teja:'hip',tejas:[15637],barro:'#6a5648',caida:.24,alero:.6,v:'#7a5138',hoja:'vidrio',lados:lados(r=>r.length>4?{b:'~H2.6#nogal'}:{b:r.length>2?'H1.8#nogal':''})})
villa(4665,{tone:BLANCO,teja:'hip',tejas:[15642,15640],barro:'#c4a48c',azotea:'#d2b79e',v:'#35638b',hoja:'mallorquina',lados:casa('V1.2','on'),vol:{15643:{lados:porche('~W3')},15641:{lados:{o:{b:'G2.2#blanco'},n:{b:''},s:{b:'V.8 P.9'},e:{b:''}}}}})
villa(4666,{tone:'#efe9da',teja:'hip',tejas:[15645],barro:'#cf9d7c',azotea:'#d2b79e',v:'#4a4f53',lados:casa('V1.5','s'),vol:{15646:{lados:{o:{b:'S2.6#8d9498'},n:{b:''},s:{b:''},e:{b:''}}},15647:{lados:porche('~N3')},15644:{lados:CIEGO}}})

// ── La Punta 45 y 47, Jaume I 268, Jaume Roig y Columbretes (casilla -4,10)
villa(4411,{tone:BLANCO,trim:'#eadcb8',azotea:'#d2b79e',v:'#47614c',hoja:'media',reja:'#47614c',zocalo:['#b5a78e',.9,'laja'],remate:['ático',.4,undefined,'#eadcb8'],lados:casa('R1.3','n',{porche:'W2.8'})})
villa(4412,{tone:'#f6f6f3',teja:'hip',tejas:[14583],barro:'#c9977a',azotea:'#d9d8d2',v:'#4a4f53',hoja:'vidrio',lados:casa('V1.8','n'),vol:{14585:{lados:porche('~N3.2')},14584:{lados:porche('N2.4')},14582:cuarto('e','P1',{tone:'#f6f6f3'})}})
villa(4413,{tone:'#eee3c4',trim:'#f4eedd',teja:'hip',tejas:[14589,14590],barro:'#c4a48c',azotea:'#cf9f82',baranda:'balaustre',v:PARDO,hoja:'media',lados:casa('V1.2','o',{alta:'V1.2'}),
 vol:{14587:{remate:['barras',.95,undefined,'#f4eedd'],lados:lados(r=>r.length>3?{b:'~A2#nogal'}:{b:''})},14586:cuarto('e','P1',{tone:'#eee3c4'})}})
villa(4414,{tone:BLANCO,teja:'hip',tejas:[14592],barro:'#c4a48c',zocalo:['#a5654a',.8,'ladrillo'],v:'blanco',azotea:'#cf9f82',lados:casa('V1.3','e',{alta:'V1.2'}),vol:{14591:{lados:{s:{b:'S2.4#blanco'},o:{b:'~V1.1'},n:{b:''},e:{b:''}}}}})
villa(4415,{tone:BLANCO,trim:'#b9583c',teja:'hip',tejas:[14596],barro:'#c07f66',azotea:'#cf9f82',v:'#47614c',hoja:'media',reja:'#2f3030',arco:.5,lados:casa('R1.6','n',{alta:'V1.3'}),
 vol:{14594:{remate:['ático',.7,undefined,'#b9583c'],lados:lados(r=>r.length>3?{b:'~A2.4#2f3030'}:{b:''})},14593:cuarto('e','P1',{tone:BLANCO})}})
villa(4416,{tone:BLANCO,teja:'ridge',barro:'#c4a48c',lados:{e:{b:'P1'},n:{b:''},s:{b:''},o:{b:''}}})
villa(4417,{tone:'#eadfbe',trim:'#f4eedd',teja:'hip',tejas:[14599],barro:'#c4a48c',azotea:'#d2a88b',baranda:'balaustre',v:PARDO,hoja:'media',lados:casa('V1.3','e',{alta:'V1.2'}),
 vol:{14598:{remate:['barras',.95,undefined,'#f4eedd'],lados:porche('~W3')},14600:{remate:['barras',.95,undefined,'#f4eedd'],lados:porche('~N2.6')}}})
villa(4419,{tone:BLANCO,teja:'hip',tejas:[14604,14605],barro:'#c4a48c',zocalo:['#b5a78e',.9,'laja'],v:PARDO,hoja:'mallorquina',azotea:'#d2b79e',lados:casa('V1.3','ns',{alta:'V1.2'}),vol:{14605:{lados:{n:{b:'S2.4#blanco V1.2'},e:{b:'V1.2'},o:{b:'V1'},s:{b:''}}}}})
villa(4420,{tone:'#e2d2ae',teja:'hip',tejas:[14606],barro:'#c4a48c',v:PARDO,hoja:'media',azotea:'#d2a88b',lados:casa('V1.3','ns',{alta:'V1.2'}),vol:{14607:{teja:'lean',tejas:[14607],lados:{e:{b:'A2#nogal A2#nogal'},n:{b:''},s:{b:'G2#6b4a36'},o:{b:''}}}}})
villa(4421,{tone:BLANCO,teja:'hip',tejas:[14608],barro:'#cf9d7c',v:PARDO,hoja:'mallorquina',lados:casa('V1.4','n',{porche:'W3'})})
villa(4422,{tone:BLANCO,teja:'hip',tejas:[14609,14610],caida:.12,barro:'#a9a49a',azotea:'#b4b2ac',v:PARDO,hoja:'mallorquina',lados:casa('V1.3','sn'),vol:{14611:{lados:{o:{b:'P1'},n:{b:''},s:{b:''},e:{b:''}}}}})
villa(4424,{tone:BLANCO,teja:'hip',tejas:[14613],barro:'#c4a48c',azotea:'#d2b79e',v:PARDO,hoja:'mallorquina',dentro:'#eee9dc',lados:{...casa('V1.3','n',{alta:'V1.2'}),s:r=>r.length>5?{b:'~W3',a:'~T3',hondo:1.4}:{b:'V1',a:'V1'}},
 vol:{14614:{lados:porche('~N2.6')},14612:{lados:porche('~W3')},14616:{lados:{n:{b:'G2.4#blanco'},e:{b:''},s:{b:''},o:{b:''}}},14617:{lados:{s:{b:'P1 V1'},n:{b:''},e:{b:''},o:{b:''}}},14615:{lados:CIEGO}}})
villa(4425,{tone:'#d9c6a0',teja:'hip',tejas:[14620,14622,14626,14627],barro:'#c0906e',azotea:'#cdb49a',v:PARDO,hoja:'media',hierro:'#3b3d3f',lados:casa('V1.3','s',{alta:'V1.2'}),
 vol:{...cada([14618,14621],{remate:['barras',.9,undefined,'#3b3d3f'],lados:porche('~W2.8')}),...cada([14624,14625],{lados:{s:{b:'G2.4#6b4a36'},n:{b:'P1'},e:{b:''},o:{b:''}}}),...cada([14619,14623],{lados:CIEGO})}})
villa(4426,{tone:BLANCO,teja:'hip',barro:'#c4a48c',baranda:'balaustre',arco:.45,v:PARDO,hoja:'mallorquina',dentro:'#eee9dc',lados:{...casa('V1.3','n',{alta:'V1.2'}),s:r=>r.length>4?{b:'~W3',a:'~T3',hondo:1.5}:{b:'V1',a:'V1'}}})
villa(4427,{tone:BLANCO,teja:'hip',tejas:[14629],barro:'#cf9d7c',v:PARDO,hoja:'mallorquina',azotea:'#d2b79e',lados:casa('V1.4','es',{porche:'W3'}),vol:{14630:cuarto('e','P1',{tone:BLANCO})}})
villa(4428,{tone:BLANCO,teja:'ridge',tejas:[14636],barro:'#b39682',azotea:'#d2b79e',v:PARDO,hoja:'mallorquina',lados:{s:r=>r.length>9?{b:'~W3 V1.2',a:'~V1.3'}:{b:'V1.2',a:'V1.2'},n:r=>({b:r.length>2.4?'V1 P1':'',a:r.length>2.4?'V1 v.6':''}),e:{b:'V1.1',a:'V1.2'},o:{b:'V1.1',a:'V1.2',tone:'#dfb0a2'}},
 vol:{14631:{lados:{s:{b:'V1.1 P1'},n:{b:''},e:{b:''},o:{b:''}},teja:'hip',tejas:[14631]},14633:{lados:porche('~W3'),remate:['barras',.9,undefined,'blanco']},...cada([14632,14634,14635],{lados:{n:{b:'P.9'},s:{b:''},e:{b:''},o:{b:''}}})}})
