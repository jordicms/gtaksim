import {villa,finca,marquesina,F,E,lados,ciego,TEJA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,GRIS,PIEDRA} from './taller.js'
// La entrada, el primer tramo de la avenida y Alfons XIII (casillas −10,2, −11,2 y −10,3).

// Depósitos de agua, verde oscuro y sin huecos. El volumen 9 es su jardín
// (civic.js lo deja abierto).
const VERDE='#4d6656',deposito={tone:VERDE,trim:'#5d7565',azotea:'#a3a39d',lados:ciego}
finca(46,F,deposito);finca(567,F,deposito)
finca(47,F,{...deposito,vol:{13878:{lados:lados(r=>({b:r.length>3.4?'P1.2#8d9193':''}))}}})
marquesina(527,F,[3578],{losa:'#a5443a',poste:'#8d9193',paso:4})
finca(538,F,{tone:BLANCO,azotea:'#c4bfb8',lados:lados(r=>({b:r.length>5?'V1 P.9 V1':r.length>2.4?'v.6':''}))})

villa(4698,F,{tone:'#e3b3a6',trim:BLANCO,azotea:'#a9584a',w:'V1.3',alta:'M3 V1.2',mirador:'blanco'})
villa(4699,F,{tone:'#b0614a',trim:BLANCO,teja:'hip',cubre:'pizarra',barro:'#77787a',obra:'ladrillo',w:'V1.4',zocalo:[PIEDRA,1,'mamposteria']})
villa(4700,F,{tone:BLANCO,teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.2 B2',hierro:NEGRO,cocheras:[],vol:{15785:{tone:'#cf9f5c'}},tejas:[15785,15786]})
villa(4701,F,{tone:CREMA,teja:'hip',barro:TEJA,w:'V1.2',tejas:[15790,15791,15794,15797],alta:'V1.1',cocheras:[15792],hierro:NEGRO})
finca(4702,F,{tone:'#e0c070',trim:'#a9aaa6',teja:'hip',barro:TEJA,lados:lados(r=>({b:r.mira>200?'P1.1#8d9193':'v.6'}))})
villa(4703,F,{tone:BLANCO,azotea:'#bcbbb7',liso:true,w:'H2',alta:'H2.4 V1.2',baranda:'vidrio',hierro:GRIS,zocalo:['#d3c2a2',2.8],vol:{15802:{azotea:'#c4c3be',lados:lados(r=>({b:r.length>5?'W4':''}))}}})
villa(4706,F,{tone:'#b3b1aa',teja:'hip',barro:PARDA,w:'N2 V1.2',baranda:'balaustre'})
villa(4707,F,{tone:'#aebdc6',trim:BLANCO,teja:'hip',barro:ROJA,w:'V1.2',porche:'W4.4',alta:'V1.2 T2.4',cocheras:[15805]})
villa(4731,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.1',tejas:[15877,15878],cocheras:[15881]})
villa(4732,F,{tone:'#ddcdb0',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'K3 V1.2',mirador:'blanco',cocheras:[15883]})
villa(4733,F,{tone:CREMA,trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'T3',baranda:'balaustre',cocheras:[15885]})
// Dos casas pareadas de piedra con la teja muy oscura.
villa(4734,F,{tone:'#bfae90',trim:'#d8cdb6',teja:'hip',barro:ROJA,obra:'mamposteria',w:'V1.2',alta:'V1.2 B2',hierro:NEGRO,gira:'s',cocheras:[15892,15893],tejas:[15890,15891,15894,15895]})
villa(4736,F,{tone:'#e0a673',trim:CREMA,teja:'hip',barro:TEJA,w:'V1.2',tejas:[15896,15897],porche:'W4'})
villa(4737,F,{tone:BLANCO,teja:'hip',barro:'#c27c56',w:'A1.6#ffffff V1.2',cocheras:[15899]})
villa(4738,F,{tone:BLANCO,azotea:'#e2e2de',liso:true,w:'V1.2',alta:'V1',baranda:'barras',vol:{15904:{lados:lados({b:'~V1.4'})}}})
finca(4739,F,{tone:BLANCO,teja:'ridge',barro:TEJA,lados:lados(r=>({b:r.length>5?'V1 P.9':'L1.4#f3f0e6'}))})
villa(4740,F,{tone:'#e8cf8c',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.3',alta:'V1.2 T3',baranda:'balaustre',vol:Object.fromEntries([15909,15910].map(b=>[b,{azotea:'#e6ebee',lados:lados({b:'~N2.2'})}]))})
villa(4741,F,{tone:CREMA,teja:'hip',barro:TEJA,w:'V1.2',tejas:[15911,15912],zocalo:[PIEDRA,1,'mamposteria']})
villa(4742,F,{tone:'#b9bab6',trim:'#6c7073',azotea:'#bdbab4',liso:true,w:'L2.4#3b3d3f H2',baranda:'vidrio',hierro:NEGRO})
villa(4743,F,{tone:CREMA,azotea:'#d8d4cc',w:'V1.2',alta:'V1.2 T2.4',vol:{15915:{lados:lados({b:'~V1.3'})}},teja:'hip',barro:OSCURA,tejas:[15917]})
villa(4767,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'T2.8 V1.2',cocheras:[15975]})
villa(4768,F,{tone:'#e9cf86',trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'M2.4 V1.2',mirador:'blanco',tejas:[15977,15978],baranda:'balaustre'})
villa(4773,F,{tone:'#cfcfca',trim:BLANCO,teja:'hip',barro:PARDA,w:'A1.4#ffffff',alta:'V1.2 B2',baranda:'balaustre',tejas:[15982,15986,15984],cocheras:[15979]})
villa(4774,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2',porche:'W4',baranda:'balaustre',tejas:[15988,15992],cocheras:[15987]})
villa(4775,F,{tone:'#bcd0dc',trim:BLANCO,azotea:'#cdd3d5',w:'V1.2',alta:'T3 V1.2',baranda:'barras',teja:'hip',barro:OSCURA,tejas:[15993]})
villa(4776,F,{tone:'#d9b27a',trim:'#f0dfae',teja:'hip',barro:PARDA,obra:'ladrillo',w:'V1.2',alta:'V1.2 B2',hierro:NEGRO,cocheras:[15997]})
villa(4781,F,{tone:CREMA,teja:'hip',barro:ROJA,w:'V1.2',alta:'M2.6 V1.2',mirador:CREMA,tejas:[16029,16030,16031],hierro:NEGRO})
