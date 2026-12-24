import {villa,F,E,lados,TEJA,ROJA,PARDA,BLANCO,CREMA,NEGRO,PARDO,GRIS} from './taller.js'
// Casas sueltas entre naranjos y olivos, a los dos lados de la autopista
// (casillas X −12 a −10).
const MAL='mallorquina',mamp=(c='#d9cbab',h=.7)=>[c,h,'mamposteria'],nieve='#f6f5f1'
const porche={lados:lados(r=>r.length>2.4?{b:'~W3'}:{b:''})}
const sombra=c=>({azotea:c,teja:undefined,...porche})
const nave=(c,h)=>({tone:c,azotea:h,teja:undefined,lados:lados(r=>({b:r.length>5&&r.length<11?'O2.6':'~v.8',a:''}))})

villa(686,F,{tone:nieve,teja:'ridge',barro:ROJA,w:'V1.1',puerta:'n',zocalo:mamp('#c7a68f',.6)})
villa(688,E,{tone:'#cbbca6',azotea:'#a89a8c',w:'v.6',puerta:'e'})
villa(860,F,{tone:'#e2bf74',trim:'#e9d9a8',teja:'ridge',barro:TEJA,w:'V1.3',alta:'V1.2',v:PARDO,baranda:'balaustre',cocheras:[3706],tejas:[3706,3708],vol:{3708:{...porche}}})
villa(689,F,{tone:'#cdb99c',teja:'shed',barro:TEJA,w:'v.7',puerta:'s'})
villa(30,F,{tone:nieve,azotea:'#d3cfc8',liso:true,w:'V1',alta:'v.8',p:'#7f9db0'})
// Depósito de agua: vaso verde semienterrado y la caseta alta de las llaves.
villa(31,F,{tone:'#93a898',azotea:'#96a89d',liso:true,ciegos:[5735],vol:{5735:{azotea:'#96a89d',lados:lados({b:'',a:''})},5736:{azotea:'#7f9a86',lados:lados(r=>({b:r.length>2&&r.length<4?'P.9':'',a:''}))}}})
villa(920,F,{tone:'#cbbda6',teja:'shed',barro:TEJA,w:'v.7',puerta:'s',p:PARDO})
villa(861,F,{tone:nieve,trim:'#97a3b8',teja:'ridge',barro:TEJA,w:'V1.4',alta:'V1.2',v:PARDO,tejas:[3713],vol:{3711:{azotea:'#c9b3a6',lados:lados({b:'~V1.4'})},3715:{azotea:'#cfc7c2',lados:lados(r=>({b:r.length>6?'~G2.4':''}))}}})
villa(691,F,{tone:'#aaa296',teja:'ridge',barro:TEJA,w:'',puerta:'s',p:PARDO})
villa(859,F,{tone:nieve,trim:'#c98f74',teja:'hip',barro:TEJA,w:'R1.4',alta:'V1.2',reja:'blanco',tejas:[3702,3704],vol:{3704:{...porche}}})
villa(862,F,{tone:'#b3c0a4',trim:nieve,teja:'ridge',barro:TEJA,w:'R1.2',alta:'V1.2',reja:'blanco',tejas:[3716,3718,3719],vol:{3718:{...porche}}})
villa(948,F,{tone:nieve,azotea:'#96848a',w:'A2',vol:{3756:{azotea:'#7c8470',...porche}}})
villa(949,F,{tone:nieve,azotea:'#e0dedb',liso:true,w:'V1.3',v:NEGRO,vol:{3759:{teja:'shed',barro:ROJA,...porche}},teja:undefined})
// Chalé de piedra clara, cubierta plana y pista cubierta al fondo del jardín.
villa(950,F,{tone:'#ded0b2',trim:'#c79a86',azotea:'#dad9d6',zocalo:mamp('#d8c7a4',.9),w:'V1.6',alta:'V1.4',v:NEGRO,vol:{3761:{azotea:'#cdbdaf',zocalo:undefined,lados:lados({b:''})},3762:{azotea:'#9a9da1',zocalo:undefined,tone:'#e9e6de',lados:lados({b:'~V1.8'})},3764:sombra('#6c755e'),3763:{...porche}}})
villa(706,F,{tone:'#bfa98a',teja:'ridge',barro:TEJA,w:'v.8 V1',alta:'V.9',v:'#6f8a7c',puerta:'o',p:PARDO,tejas:[3649],vol:{3649:{...nave('#c9b696','#c2bcb0'),teja:'ridge',barro:TEJA}}})
// Palacete neogótico de cornisa recta entre dos almacenes
// de ladrillo encalado, con su columnata al camino.
villa(708,F,{tone:'#ddd3bd',trim:'#ebe3d0',azotea:'#c0ad9a',w:'A1.1',alta:'A1.1',p:PARDO,v:'#5e5a52',puerta:'e',teja:'ridge',barro:TEJA,planas:[3658,3660,3657],tejas:[3652],hierro:NEGRO,vol:{
 3653:{azotea:'#cbbfae',teja:undefined,lados:lados(r=>r.length>2.4?{b:'~W2.4'}:{b:''})},
 3658:{teja:undefined,azotea:'#c0ad9a',zocalo:['#cfc3aa',.6]},3660:{teja:undefined,azotea:'#c9bba8',lados:lados({b:'',a:'A.9'})},
 3659:{tone:'#d9cbb2',lados:lados(r=>({b:r.length>6&&r.length<14?'O3.2':'~v.8',a:r.length>6&&r.length<14?'v.7':''}))},3656:{tone:'#d9cbb2',lados:lados(r=>({b:r.length>6&&r.length<14?'O3.2':'~v.8',a:r.length>6&&r.length<14?'v.7':''}))},
 3655:nave('#cdc0aa','#b3b0aa'),3657:nave('#cdc0aa','#b3827a'),3654:nave('#d3c8b4','#c9c7c2'),3652:{...nave('#cdc0aa','#c0b4a0'),teja:'ridge',barro:TEJA}}})
villa(694,F,{tone:'#cbb7a2',teja:'shed',barro:TEJA,w:'v.7',puerta:'o',p:PARDO})
villa(695,F,{tone:nieve,teja:'ridge',barro:TEJA,w:'V1.4',alta:'V1.1',cocheras:[3636],tejas:[3639],vol:{3639:{...porche}}})
villa(702,F,{tone:nieve,teja:'ridge',barro:TEJA,w:'V1.8',alta:'V1.4',v:PARDO,tejas:[],cocheras:[3643],vol:{3642:{azotea:'#cbbeb2',lados:lados({b:'~V1.3'})},3647:nave('#d8d2c4','#8a8a7c'),3645:sombra('#8f7c6c'),3648:nave('#e6e0d2','#c4bab0')}})
villa(32,F,{tone:'#dcb184',teja:'hip',barro:TEJA,w:'V1.2',obra:'ladrillo',v:PARDO,puerta:'e',tejas:[5738],vol:{5738:{...porche}}})
villa(33,F,{tone:nieve,teja:'hip',barro:TEJA,w:'V1.1',zocalo:mamp('#d3bf9c',.7),puerta:'e',vol:{5740:{azotea:'#d6d6d3',...porche}}})
villa(34,F,{tone:nieve,trim:'#b9785c',azotea:'#e2e0dc',liso:true,w:'V1.1',puerta:'n',vol:{5743:{teja:'shed',barro:ROJA,...porche}}})
villa(35,F,{tone:'#9b605a',trim:'#e6d3b4',teja:'ridge',barro:TEJA,w:'G2.4 V1.1',alta:'V1.5 A1.4',baranda:'balaustre',tejas:[5744,5745],zocalo:mamp('#cfc0a0',.9)})
// La Masía de la finca 1034 y su portalón de ladrillo con cubierta de teja.
villa(1034,F,{tone:'#d8c3a0',trim:'#e9dcc2',teja:'ridge',barro:PARDA,w:'V1.3',alta:'V1.2',v:PARDO,hoja:MAL,hierro:NEGRO,tejas:[3781,3784,3787],vol:{3787:{tone:'#c79a78',obra:'ladrillo',...porche},3782:nave('#e2d6be','#c4bcb0'),3786:nave('#e2d6be','#c6c6c0'),3785:{azotea:'#c4b4a2'},3788:sombra('#93917e')}})
villa(1035,F,{tone:'#dccfae',trim:'#e9dfc6',teja:'hip',barro:PARDA,w:'V1.6',alta:'V1.4',v:PARDO,hierro:NEGRO,tejas:[3797,3795,3789,3794],zocalo:mamp('#d8c7a4',.9),vol:{3793:{azotea:'#a9aba9',zocalo:undefined,...porche},3798:{azotea:'#b6a698',zocalo:undefined,...porche}}})
