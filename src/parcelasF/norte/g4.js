import {villa,hilera,vanos,lados,F,E} from './taller.js'
import {AGUSTINA,POU,TERRAZAS} from './g3.js'
// Grupo 4 · de Pou dels Andreus a la Avinguda del Ferrocarril y el camí del Cigaler.
const BLANCO='#f3f1ea',PARDO='#6b4430',MADERA='#a5633f',GRIS='#4a4f53'
const TEJA='#c39877',CLARA='#c7a88c',ROJA='#b97f66',OSCURA='#8d7a6c'
const PIEDRA=['#b7a68c',.9,'mamposteria']
const varios=(ids,v)=>Object.fromEntries(ids.map(b=>[b,v]))

// ── Vicent Fuentes, la Sénia y Alcalà de Xivert (casilla −5,11)
villa(4153,F,{tone:'#ecc4a4',trim:'#d9a48c',teja:'hip',barro:CLARA,baranda:'balaustre',puerta:'n',w:'V1.4',alta:'V1.4 B2',vol:varios([12954,12955,12957,12958,12961,12964,12967],{tone:'#e6c874'})})
villa(4154,F,{tone:'#b98f74',obra:'ladrillo',trim:'#f1ece0',teja:'hip',barro:CLARA,baranda:'balaustre',puerta:'s',w:'V1.4',alta:'V1.4 B2.2'})
// Dos hileras de 2005 en gris perla con el ático y los testeros verdes.
villa(4297,F,{tone:'#ddd3c2',trim:'#c9beaa',liso:true,azotea:'#cfcac0',v:GRIS,baranda:'vidrio',hierro:'#a9b3b0',puerta:'n',w:'H1.6',alta:'V1.4 Q2.2',
 vol:varios([13723,13724,13725,13726,13727,13730,13731,13734,13736,13739,13741,13743,13745,13746,13750,13753,13754,13756],{tone:'#7d8a72',lados:lados(r=>r.length>3?{b:'H1.6',a:'V1.4'}:{b:'',a:''})})})
// Casi cuarenta casas pareadas, amarillas y blancas.
villa(4300,F,{tone:'#ecd58c',trim:'#f3efe2',teja:'hip',barro:CLARA,baranda:'balaustre',puerta:'n',w:'V1.4',alta:'V1.3 B2.2',vol:varios([13805,13808,13812,13817,13822,13827,13841,13848,13849,13852,13856],{tone:'#f1efe8'})})
villa(4445,F,{salta:[14706],tone:'#ecd8a0',trim:'#f1ece0',teja:'ridge',barro:CLARA,hoja:'mallorquina',puerta:'n',w:'V1.3',alta:'V1.2',tejas:[14696,14699,14700,14703,14704],vol:{14704:{tone:'#c99a6c'},14696:{tone:'#ecc9a4'}}})
villa(4472,F,{tone:'#f3f2ee',teja:'ridge',barro:CLARA,puerta:'n',w:'V1.4',alta:'V1.4',tejas:[14863,14869,14870,14871],vol:varios([14869],{tone:'#8a4038'})})
villa(4473,F,{tone:'#6b4632',trim:'#4a3226',obra:'liston',teja:'ridge',caida:.25,barro:'#6d5a4e',v:PARDO,puerta:'s',d:'D1.2',w:'V1.2',tejas:[14879],vol:{14879:{}}})
villa(4474,F,{tone:'#ecd06c',trim:'#f1ece0',teja:'hip',barro:CLARA,baranda:'balaustre',puerta:'n',w:'V1.4',alta:'V1.3 B2',vol:{...varios([14882,14883],{tone:'#cfd9b4'}),...varios([14889,14891,14892],{tone:'#d49a94'}),...varios([14898,14897],{tone:'#f1efe8'})}})
villa(4475,F,{tone:'#cfd9b0',trim:'#f3f1ec',teja:'hip',barro:CLARA,puerta:'n',w:'V1.4',alta:'V1.2 B2.2',vol:varios([14907,14908],{tone:'#f3f1ec'})})
villa(4479,F,{tone:'#ecd08c',trim:'#f1ece0',teja:'ridge',barro:OSCURA,puerta:'n',w:'V1.4',alta:'V1.4 B2',vol:varios([14948,14949],{tone:'#dca45c'})})
villa(4481,F,{tone:'#f3f3f0',teja:'ridge',barro:CLARA,puerta:'n',w:'V1.2',alta:'V1.1',salta:[14963]})

// ── Francisco de Quevedo y Pou dels Andreus (casilla −5,12)
villa(4152,F,{tone:'#ecc994',trim:'#e0b47c',teja:'hip',barro:CLARA,puerta:'n',w:'V1.4',alta:'V1.4 B2',vol:varios([12931,12939],{tone:'#ecd9a8'})})
villa(4155,F,{tone:'#d9905c',trim:'#ecc49c',teja:'hip',barro:ROJA,puerta:'n',w:'H1.8',alta:'V1.8 B2.4',vol:varios([12984,12990],{tone:'#b5564e'})})
villa(4391,F,{tone:'#ecd06c',trim:'#f3efe2',teja:'hip',alero:.6,barro:OSCURA,baranda:'balaustre',puerta:'s',w:'V1.4',alta:'V1.3 B2.4'})
villa(4394,F,{...POU,cocheras:[14485,14491]})
hilera([4395,4396],F,{tone:'#f3f1ec',teja:'ridge',caida:.2,barro:TEJA,v:MADERA,puerta:'s',w:'V1.4'},{4395:{tejas:[14492],cocheras:[14493]},4396:{tejas:[14497],cocheras:[14496]}})
villa(4397,E,{tone:'#f1efe8',teja:'hip',alero:.6,barro:TEJA,v:PARDO,puerta:'s',w:'V1.5',tejas:[14498,14500],vol:{14500:{}}})
villa(4398,F,{tone:'#f3f3f1',trim:'#f3f3f1',liso:true,azotea:'#dcdbd5',v:'#3b4048',hoja:'vidrio',puerta:'s',w:'H2.2',alta:'V1.8',planas:[14501],vol:{14501:{}}})
villa(4448,F,{tone:'#ecd9a0',trim:'#f1ece0',teja:'hip',alero:.6,barro:CLARA,puerta:'n',w:'V1.4',alta:'V1.4'})
// Seis casas en hilera, blancas y amarillas, con un tejadillo sobre el portal.
hilera([4449,4450,4451,4452,4453,4454],F,{tone:'#f3f1ec',teja:'ridge',alero:.6,barro:ROJA,hoja:'mallorquina',puerta:'o',w:'N2.2',alta:'V1.3 V.8'},{4451:{tone:'#ecc86c',v:MADERA},4452:{tone:'#ecc86c',v:PARDO},4453:{hoja:'persiana'},4454:{v:MADERA}})
villa(4455,F,{tone:'#f3f2ee',teja:'hip',alero:.6,barro:ROJA,puerta:'s',w:'V1.3',alta:'V1.3 M2#blanco'})
villa(4456,F,{tone:'#f1efe8',teja:'hip',alero:.6,barro:TEJA,v:PARDO,zocalo:['#a9a294',.8,'mamposteria'],puerta:'o',w:'V1.4',tejas:[14774]})
// Diez pareadas salmón con porche a la Gran Avinguda.
villa(4465,F,{tone:'#e6b98c',trim:'#d9a478',teja:'hip',alero:.5,barro:CLARA,puerta:'n',w:'N2.4',alta:'V1.4 B2'})
villa(4466,F,{tone:'#f3f1ec',teja:'ridge',caida:.2,barro:TEJA,v:MADERA,puerta:'s',w:'V1.4',tejas:[14840],cocheras:[14838]})
// Salmón con torreones curvos, en Vicent Fuentes.
hilera([4468,4482,4483],F,{tone:'#e3c0a0',trim:'#f1e6d6',teja:'hip',barro:CLARA,baranda:'balaustre',puerta:'n',w:'V1.4',alta:'V1.4 B1.8'},{4468:{tone:'#d6b494'}})
villa(4471,F,{tone:'#f1eeea',trim:'#f1eeea',liso:true,azotea:'#e2e0da',puerta:'s',w:'V1.6',planas:[14862]})
villa(4485,F,TERRAZAS)
villa(4484,F,{tone:'#ecd0a0',trim:'#e3bd8c',teja:'shed',caida:.14,barro:CLARA,puerta:'s',w:'V1.4',alta:'V1.4 B2.2'})

// ── La Avinguda del Ferrocarril (casillas −6,12 y −6,13)
villa(4150,F,{tone:'#ecd8a4',trim:'#f1ece0',teja:'hip',barro:OSCURA,baranda:'balaustre',puerta:'o',w:'V1.4',alta:'V1.2 B2'})
villa(4151,F,{tone:'#ecdcb0',trim:'#f1ece0',teja:'ridge',barro:CLARA,puerta:'o',w:'V1.4',alta:'V1.3',vol:varios([12846,12852,12870,12871],{tone:'#a5443c'}),tejas:[12846,12852,12858,12864,12871]})
villa(3898,F,{tone:'#dcb46c',obra:'ladrillo',trim:'#a5604a',teja:'ridge',alero:.6,barro:ROJA,hierro:'blanco',puerta:'e',w:'N2.6',alta:'V1.2 Q2.6'})
hilera([3903,3904],F,AGUSTINA,{3903:{hierro:'#e6dcc4',baranda:'madera'},3904:{tone:'#e9dfbc',hierro:'negro'}})
villa(3905,F,{tone:'#e9d9a4',trim:'#f1ece0',teja:'hip',alero:.7,barro:CLARA,v:MADERA,hoja:'mallorquina',baranda:'balaustre',puerta:'n',w:'N2.6',alta:'B3 V1.3'})
const BAILEN={teja:'ridge',alero:.4,barro:ROJA,puerta:'e',hierro:'negro',v:'blanco',w:'V1.3',lados:lados(r=>r.length>9?{b:'V1.4 P1 V1.4',a:'~V1.3 V.8'}:r.length>5?{b:'N2.6',a:vanos('Q',r,3.2,.3)}:{b:'',a:r.length>2?'V1':''})}
hilera([3906,3907,3908,3909,3910,3911],F,{...BAILEN,tone:'#f3f3f0'},{3906:{v:'#3b4048'},3907:{tone:'#e6c878'},3908:{tone:'#dfe6d0'},3909:{tone:'#dc9f3e'},3910:{tone:'#ecd3ac'},3911:{tone:'#ecb898'}})
villa(3897,F,{tone:'#a98f6c',trim:'#a98f6c',azotea:'#8d8f90',puerta:'n',d:'P1.4#gris',w:''})
hilera([3948],F,{tone:'#ece4d0',teja:'hip',alero:.6,barro:CLARA,baranda:'mate',puerta:'e',w:'A2.4',alta:'B3 V1.3'})
villa(3949,F,{tone:'#ece9e0',teja:'shed',barro:CLARA,puerta:'e',w:'v.8'})
villa(4149,F,{tone:'#ecdc9c',trim:'#f3efe2',teja:'hip',alero:.6,barro:CLARA,baranda:'balaustre',puerta:'o',w:'V1.3',alta:'V1.3 V.8',tejas:[12823,12827,12831,12835]})
villa(4156,F,{tone:'#e6ab8c',trim:'#f1ece0',teja:'hip',barro:OSCURA,puerta:'n',w:'V1.4',alta:'V1.4 V1.4',vol:{13008:{tone:'#ecd9b4'}}})
villa(4158,F,{tone:'#ece6d2',teja:'hip',barro:CLARA,puerta:'s',w:'V1.3',alta:'V1.4 B2.2',cocheras:[13014]})

// ── Méchain y les Salines de Santa Pola (casilla −6,14)
// Unas setenta casas de ladrillo con el cuerpo alto amarillo.
const LADRILLO={tone:'#a5583f',obra:'ladrillo'}
villa(3933,F,{tone:'#ecd58c',trim:'#a5604a',teja:'hip',barro:CLARA,baranda:'mate',hierro:'#e6cf8c',puerta:'n',w:'H1.8',alta:'V1.4 B2.2',vol:varios([11283,11284,11286,11287,11295,11297,11300,11343,11345,11346,11348,11349,11352,11361,11378,11380,11382,11386,11388,11390,11392,11405],LADRILLO)})
villa(3947,F,{tone:'#ecd58c',trim:'#a5604a',teja:'hip',barro:CLARA,baranda:'mate',hierro:'#e6cf8c',puerta:'n',w:'H1.8',alta:'V1.4 B2.2',vol:varios([11483,11485,11486,11493,11494,11496,11499,11501,11509,11512,11514,11515],LADRILLO)})
villa(3939,F,{tone:'#e6a870',teja:'ridge',alero:.5,barro:ROJA,v:PARDO,hierro:PARDO,puerta:'e',w:'N2.6',alta:'R1.8 V1.2'})
villa(3940,F,{tone:'#f3f3f1',trim:'#f3f3f1',liso:true,azotea:'#dcdbd5',v:'#3b4048',hoja:'vidrio',hierro:'blanco',puerta:'n',w:'H2',alta:'V.8x1.8 V1.6x.6'})
// Escuela infantil El Faro: hormigón visto, casi sin huecos a la calle.
villa(3943,F,{tone:'#c9c6bf',trim:'#b5b2aa',liso:true,azotea:'#cfcac0',v:GRIS,hoja:'vidrio',puerta:'n',d:'N4',w:'H2.4',planas:[11474,11475,11476,11477,11478],vol:varios([11474,11475,11476,11477,11478],{})})

// ── El camí del Cigaler (casillas −7,12 y −7,13)
hilera([4575,4577,4578],E,{tone:'#cdbfa4',obra:'pelado',teja:'shed',barro:CLARA,puerta:'s',w:'v.8'})
// Depuradora: blanca con el canto azul.
villa(3583,F,{tone:'#f1f1ee',trim:'#2f7ab8',franja:'#2f7ab8',azotea:'#dcdbd5',v:'#8d9193',puerta:'n',w:'V1.8x1',alta:'V1.8x1',planas:[8669,8670,8672],vol:varios([8669,8670,8672],{lados:lados(r=>({b:r.length>6?'~V2x.9':''}))})})
villa(3589,E,{tone:'#cdc6b8',azotea:'#b9b2a4',puerta:'s',w:''})
villa(4574,F,{tone:'#e3b48c',trim:'#f1efe8',azotea:'#cfcac0',puerta:'n',w:'V2',planas:[15224],vol:{15224:{}}})
