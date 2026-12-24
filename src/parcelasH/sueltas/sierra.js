import {villa,F,E,lados,TEJA,ROJA,PARDA,NEGRO,PARDO} from './taller.js'
// Masías y casas de la sierra, entre la carretera del Desert y Vilarroig (Z −4 a 3).
const mamp=(c='#d9cbab',h=.7)=>[c,h,'mamposteria'],nieve='#f6f5f1'
const porche={lados:lados(r=>r.length>2.4?{b:'~W3'}:{b:''})}
const arco={lados:lados(r=>r.length>2.6?{b:'~A1.8'}:{b:''})}

villa(41,F,{tone:'#d9c19a',teja:'ridge',barro:PARDA,w:'V1',alta:'V1',v:PARDO,p:PARDO,puerta:'s',zocalo:mamp('#c9a987',.8),tejas:[7559],vol:{7558:{azotea:'#b3a48e',teja:undefined,lados:lados({b:'v.7'})}}})
villa(42,F,{tone:'#d6b18a',teja:'hip',barro:'#6c6f73',w:'V1.4',alta:'V1.4',v:PARDO,puerta:'s',zocalo:mamp('#d0c1a2',.8),planas:[13370,13371],vol:{13369:{azotea:'#c0a78f',lados:lados({b:'P.9'})},13370:{azotea:'#d9b9a4'},13371:{azotea:'#d9b9a4'}}})
// Villa Santa Maria: palacete ocre con mirador, arcos y tejado de teja a cuatro aguas.
villa(289,F,{tone:'#dcbf85',trim:'#ead9b2',teja:'hip',barro:ROJA,w:'V1.2',alta:'A1',v:'#7a4a34',p:PARDO,puerta:'n',baranda:'balaustre',hierro:'#ead9b2',vol:{
 3533:{azotea:'#a9adae',...arco},3534:{azotea:'#d8c8a4',...arco},3536:{azotea:'#a9adae',lados:lados({b:'~V1'})},
 3531:{azotea:'#d8c5a2',lados:lados(r=>({b:r.length>8?'~V1':'P1'}))},3532:{azotea:'#d2c0a0',lados:lados({b:'P1'})},3530:{azotea:'#c4775c',lados:lados({b:''})}}})
// Masía de la Comba: la casa grande, la de los masoveros y la caseta del camino.
villa(292,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.1',v:PARDO,p:PARDO,puerta:'n',tejas:[3537,3539,3542],vol:{3538:{azotea:'#c9b59c',...porche},3540:{azotea:'#c9b59c',...porche},3541:{tone:'#e6dcc6',azotea:'#cbbda6',lados:lados({b:'v.8'})}}})
villa(331,F,{tone:nieve,teja:'ridge',barro:'#b9bcbe',w:'v.8',g:'#2f6f5b',lados:lados(r=>({b:r.length<12?'G3.4':'~v.8',a:''}))})
villa(347,F,{tone:nieve,teja:'shed',barro:TEJA,w:'v.8',puerta:'e',v:'#3f8276',p:'#3f8276',zocalo:['#e3b852',1]})
villa(558,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'V1.2',alta:'v.8',v:PARDO,p:PARDO,puerta:'o',vol:{3599:{azotea:'#8c8f78',...porche},3600:{teja:undefined,azotea:'#e2ddd2'}},tejas:[3598]})
villa(582,F,{tone:'#e2b963',teja:'shed',barro:ROJA,w:'V1',puerta:'e',v:'#36526f',p:'#36526f',vol:{3603:{azotea:'#e2c078',teja:undefined,...porche}}})
villa(586,F,{tone:'#8fbd86',azotea:'#c6c4bf',liso:true,g:'#c9cccb',lados:lados(r=>({b:r.length<8?'G3':''}))})
