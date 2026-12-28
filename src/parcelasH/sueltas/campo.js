import {villa,F,E,lados,TEJA,ROJA,PARDA,NEGRO,PARDO,GRIS} from './taller.js'
// Casas y casetas del campo, a los dos lados de la autopista (casillas Z 20 a 27).
const mamp=(c='#d9cbab',h=.7)=>[c,h,'mamposteria'],nieve='#f6f5f1',cemento='#b9ab95',losa='#c9c2b6'
const porche={lados:lados(r=>r.length>2.4?{b:'~W3'}:{b:''})}
const lisa={lados:lados({b:'',a:''})}
// Caseta de riego: una puerta en el lado más corto que mira a `p` y un ventanuco.
const caseta=(p,puerta='P.9')=>lados(r=>({b:r.length>1.6?puerta:'',a:''}))[p]
const de=(p,resto={},puerta)=>({puerta:p,lados:{n:resto,e:resto,s:resto,o:resto,[p]:caseta(p,puerta)}})

// ── La Ralla: casas del pinar, al pie del monte
villa(26,F,{tone:nieve,teja:'ridge',barro:PARDA,w:'R1',alta:'V1.4',reja:NEGRO,v:NEGRO,puerta:'n',tejas:[4008],vol:{4010:{lados:lados(r=>r.length>4?{b:'R1',a:'T4'}:{b:'v.8',a:'T3'}),baranda:'barras',hierro:NEGRO}}})
villa(27,F,{tone:nieve,teja:'ridge',barro:ROJA,w:'R1',puerta:'n',reja:NEGRO,tejas:[4013,4014],vol:{4011:{azotea:'#e4e0d8',teja:undefined,lados:lados({b:'W3',a:'v.7'})},4012:{azotea:'#d9d3c8',teja:undefined,...porche},4014:{dentro:'#c98a63',lados:lados(r=>({b:r.length>5?'~W3.2':'V1'}))}}})
villa(28,E,{tone:'#e9e1d0',teja:'shed',barro:PARDA,w:'V1.1',alta:'V1.1',puerta:'n',tejas:[4015],vol:{4016:{azotea:'#d9b9a4',teja:undefined,...porche}}})
villa(123,F,{tone:'#c3c5c9',teja:'ridge',barro:TEJA,w:'V1.2',alta:'v.8',v:PARDO,puerta:'n',baranda:'balaustre',tejas:[3405],vol:{3403:{azotea:'#d8d2c6',...porche},3405:{lados:lados(r=>({b:r.length>6?'~W3':'V1.2'}))}}})
villa(124,F,{tone:'#ece8df',azotea:'#a9adad',w:'R1',puerta:'o',reja:NEGRO,p:NEGRO,vol:{3406:{azotea:'#d3b5a5',...lisa}}})
villa(155,F,{tone:'#c4a987',azotea:'#b9a68c',w:'',liso:true,zocalo:['#b39a7c',.4],...de('n',{b:''},'v.9')})

// ── Entre naranjos, de la Ralla a la Torre
// Las casetas de menos de 22 m² van en `planas`: si no, salen como un porche abierto.
villa(126,F,{planas:[3408],tone:'#cd9d6e',trim:'#b9694a',azotea:'#d5cbbd',liso:true,extra:{storeys:[1,2.5]},...de('s',{b:''},'S.9#8d9193')})
// Caseta tapada por la hiedra.
villa(129,F,{tone:'#64793f',azotea:'#5d713c',liso:true,puerta:'',...lisa})
villa(130,F,{tone:nieve,azotea:'#b0aeae',w:'V1.2',puerta:'s',p:NEGRO,v:NEGRO,alero:.3})
villa(135,F,{tone:nieve,azotea:'#dfe0de',w:'V1.2',alta:'V1.2',puerta:'n',zocalo:mamp('#d9cbab',.6),tejas:[3413],teja:'shed',barro:ROJA,planas:[3414],vol:{3414:{teja:undefined,azotea:'#e2e3e1'},3412:{azotea:'#c98f74',teja:undefined,...porche}}})
villa(136,F,{tone:nieve,teja:'ridge',barro:ROJA,w:'R1.2',alta:'R1.2',v:'#5b93c4',reja:'#5b93c4',hierro:'#5b93c4',baranda:'barras',puerta:'e',vol:{3416:{lados:lados(r=>r.length>2.4?{b:'V1',a:'T3'}:{b:'',a:''})}}})
villa(137,F,{tone:'#a5977d',azotea:'#a89c88',liso:true,p:PARDO,...de('s',{b:'v.8'})})
villa(872,F,{tone:'#97836b',trim:'#c0ab8b',azotea:'#b9b0a2',w:'v.8',puerta:'o',p:PARDO})
villa(886,F,{tone:'#b98a6b',azotea:'#b5aca0',w:'v.7',puerta:'e',p:PARDO,liso:true,vol:{3729:{azotea:'#a89f94',...porche}}})
villa(887,F,{tone:nieve,azotea:'#d2cdc4',w:'R1.2',puerta:'n',reja:NEGRO,vol:{3730:{azotea:'#d2cdc4',...porche},3732:{tone:'#d8cdb8',azotea:'#cbbfae',lados:lados({b:'P.8'})}}})
villa(888,F,{tone:cemento,azotea:losa,w:'v.8',puerta:'e',p:PARDO,liso:true})
villa(894,F,{tone:'#dccbab',teja:'ridge',barro:PARDA,w:'v.7',alta:'V.8',v:PARDO,p:PARDO,puerta:'s',zocalo:mamp('#c39a72',.6),tejas:[3734]})
// Alta por delante: un solo faldón que cae hacia el camino.
villa(898,F,{planas:[3736],puerta:'e',tone:'#ab9a80',trim:'#a08f76',liso:true,zocalo:['#b3b0a8',2.6],lados:{...lados({b:'',a:''}),e:{b:'S.9#a9b0b3 v.6#8a5a44',extra:{storeys:[1,4.5],lean:[4,1.2,undefined,PARDA]}}},extra:{storeys:[1,4.5]}})
villa(903,F,{tone:'#d3a98a',azotea:'#b5a99c',w:'V1',puerta:'e',p:PARDO})
// Pabellones blancos con franja verde y, al lado de la nacional, la casa roja.
villa(905,F,{tone:nieve,azotea:'#d8c1ad',w:'V1.6',alta:'V1.6',hoja:'vidrio',puerta:'e',v:GRIS,p:'#2f7a4d',zocalo:['#7fb08a',.9],vol:{
 3738:{azotea:'#dcdcd8',lados:lados({b:'~V1.2'})},3741:{azotea:'#d99a6c'},3746:{azotea:'#d9a27a'},3742:{azotea:'#c3c8ca',lados:lados(r=>({b:r.length>8?'~W3.4':'P1'}))},3743:{azotea:'#dcdcd8',lados:lados({b:'P.9'})},
 3744:{azotea:'#a5746a'},3745:{azotea:'#a5746a'},3740:{azotea:'#a5746a',zocalo:mamp('#d8cdb8',.7),lados:lados(r=>({b:'~V1.2 P1',a:'~V1.2'}))}}})
villa(910,F,{tone:cemento,azotea:'#cfae98',w:'V1.2',puerta:'s',v:'#dfe3e4',p:'#dfe3e4',vol:{3747:{azotea:'#8c8f78',...porche}}})
villa(926,F,{tone:'#c9c4b9',azotea:'#c2bcb0',w:'',puerta:'o',p:PARDO,liso:true})
villa(930,F,{tone:'#c6bfb2',azotea:'#cfc8bb',w:'',puerta:'n',liso:true,g:'#3b3d3f',lados:{n:{b:'G3.4'},e:{b:'v.7'},s:{b:''},o:{b:'v.7'}}})
villa(934,F,{tone:nieve,azotea:'#a7a8aa',w:'V1.2',puerta:'e',v:'#aebfd0',p:'#aebfd0',vol:{3753:{azotea:'#a7a8aa',...porche}}})
villa(938,F,{tone:'#7a5548',teja:'shed',barro:TEJA,w:'',liso:true,p:PARDO,...de('s',{b:''},'P1')})
villa(941,F,{tone:'#d1b48c',azotea:'#c98f74',liso:true,p:'#c9d3da',...de('e')})
villa(954,F,{tone:'#cfc3ad',teja:'ridge',barro:ROJA,w:'R1.2',puerta:'s',reja:PARDO,v:PARDO,vol:{3771:{teja:'lean',barro:ROJA,baranda:'celosia',...porche}},tejas:[3771]})
// La caseta de ladrillo junto a la nacional, sin sus pintadas.
villa(974,F,{planas:[3773],tejas:[3773],tone:'#c98a66',teja:'ridge',barro:ROJA,obra:'ladrillo',zocalo:['#a65a3c',.6,'ladrillo'],liso:true,p:PARDO,...de('o',{b:'v.6'})})
// Caseta de bloque: ventanuco al camino y la puerta al costado.
villa(1003,F,{planas:[3774],tone:'#cdbb98',azotea:'#a99b84',liso:true,p:PARDO,puerta:'',lados:{...lados({b:''}),e:{b:'v.7'},s:{b:'P.9'}}})
villa(1007,F,{tone:'#e6c97c',trim:nieve,teja:'ridge',barro:TEJA,w:'R1.3',alta:'R1.3',reja:PARDO,v:PARDO,baranda:'balaustre',hierro:'blanco',puerta:'s',tejas:[3775],vol:{3777:{azotea:'#d9a98c',...porche},3775:{lados:lados(r=>({b:r.length>5?'~W3':'v.8'}))}}})
villa(1009,F,{tone:'#efe7d4',azotea:'#b9b4ab',w:'R1',puerta:'e',reja:GRIS,p:GRIS})
