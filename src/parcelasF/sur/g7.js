import {villa,hilera,lados,por,cada,F} from './taller.js'
// Grupo 7 · las casas a los dos lados del Serradal, de Murillo a Portugal
// (casillas 0,20 a 0,24, 1,21 a 1,24, −1,22 y −1,23).
const BLANCO='#f7f5ef',CREMA='#ecdfc0',PARDO='#6b4430',NEGRO='#3b3a38',GRIS='#8d9193',TEJA='#cfa184',TEJA2='#c4b0a4',PIEDRA=['#efe7d8',.8,'mamposteria']
const base={tone:BLANCO,trim:BLANCO,teja:'ridge',caida:.22,barro:TEJA,v:PARDO,hoja:'persiana',hierro:'blanco',porche:'W3',w:'R1.3',alta:'V1.2'}
const plana={tone:BLANCO,trim:BLANCO,azotea:'#cbb09a',v:'blanco',hoja:'persiana',hierro:'blanco',w:'R1.3',alta:'V1.2'}

// ── Murillo, Soler Blasco y Zuloaga
villa(3386,F,{...base,tone:'#8f4a42',trim:'#efe6d0',puerta:'n',v:'blanco',alta:'V1.2 B1.6'})
villa(3390,F,{...base,tone:'#efe2b8',puerta:'n'})
villa(3393,F,{...base,tone:'#cfc5b2',trim:GRIS,puerta:'s',v:GRIS})
villa(3394,F,{...base,tone:'#dda878',trim:'#efe6d0',puerta:'s',v:'blanco',hierro:NEGRO,alta:'V1.2 B1.6'})
villa(3265,F,{...base,tone:'#c9a883',trim:'#e9dcc4',teja:'ridge',puerta:'n',v:'blanco',w:'R1.3',alta:'V1.2'})
villa(3266,F,{...base,tone:'#e0bd6c',trim:BLANCO,puerta:'n',v:'blanco',vol:{7763:{azotea:'#cbb09a',baranda:'barras',lados:{n:{b:'~A2#475057'},e:{b:'~A2#475057'},s:{b:'~A2#475057'},o:{b:'~A2#475057'}}}}})
villa(3270,F,{...base,tone:'#dba597',trim:BLANCO,puerta:'n',zocalo:['#efe7d8',2.4,'mamposteria'],baranda:'balaustre',tejas:[7768,7770],alta:'V1.2 B1.4'})

// ── Tenerife y Sainz de la Maza. 3359 son cinco casas juntas con su porche.
villa(3359,F,{...base,tone:'#ecdcae',trim:BLANCO,puerta:'n',tejas:por(3359,v=>v.levels===2),alta:'V1.2 V.9',
 vol:{8033:{tone:'#dcb878'},8035:{tone:'#dcb878'},...cada(por(3359,v=>v.levels===1&&v.area<14),{lados:lados(r=>r.length>2.4?{b:'N1.8'}:{b:''})})}})
villa(3476,F,{...base,puerta:'s',zocalo:['#c79f8b',.7,'ladrillo']})
villa(3478,F,{...base,puerta:'s',tejas:[8393]})
// Casa escalonada, azul muy clara y de cubiertas planas.
villa(3479,F,{...plana,tone:'#d5e0e6',puerta:'s',alta:'V1.4 V1'})

// ── Las hileras abandonadas de Torralba y Alcudia: tres plantas blancas, con
// los huecos tapiados, los balcones sin puertas y el alero de teja parda.
const ruina={tone:'#e4e0d6',trim:'#cfcac0',teja:'ridge',caida:.2,alero:.3,barro:'#8a6f60',v:'#a9acad',p:'#a9acad',hoja:'lacado',hierro:NEGRO,puerta:undefined,
 lados:lados(r=>r.length>4?{b:'D1#a9acad V1.1',a:'V1.1 V1.1'}:r.length>2.4?{b:'D1.2#a9acad',a:'B1.6'}:{b:'',a:''})}
for(const cp of [2981,2982,2983,2984,2985,2986,2987,2988,2990,2991,2992,2993,2994,2995,2996,2997])
 villa(cp,F,{...ruina,tejas:por(cp,v=>v.area>25),vol:cada(por(cp,v=>v.levels===3&&v.area<12),{teja:undefined,azotea:'#8a6f60',puerta:'lacado',lados:lados(r=>r.length>3?{b:'D1.6#a9acad',a:'B2'}:{b:'',a:''})})})
// ── Villamalur
villa(3009,F,{...base,tone:'#dcb06c',puerta:'n',vol:{7356:{azotea:'#cbb09a',lados:lados(r=>r.length>2.4?{b:'~E2.2'}:{b:''})}}})
villa(3010,F,{...base,puerta:'n',tejas:[7358],w:'R1.3 G2.4#7a4a34'})

// ── Catí, Càlig y Orpesa. Las casas 3113 a 3117 salen del mismo plano.
villa(3108,F,{...base,puerta:'n',porche:'A2',tejas:[7449,7452],vol:{7451:{azotea:'#cbb09a',lados:lados(r=>r.length>2.4?{b:'~A2#475057',a:'~K2.4'}:{b:'',a:''})}}})
villa(3109,F,{...base,puerta:'n',zocalo:['#c79f8b',.7,'ladrillo']})
villa(3110,F,{...base,tone:'#8a5f48',trim:'#6b4a36',obra:undefined,barro:'#cf8f68',puerta:'n',v:'blanco',porche:'W3'})
villa(3112,F,{...base,puerta:'s',tejas:[7461],vol:{7460:{azotea:'#cbb09a'}}})
hilera([3113,3114,3115,3116,3117],F,{...base,puerta:'s'},{
 3113:{tone:'#dcb06c'},3114:{},
 // Dos de ellas están sobre pilares, con el coche debajo.
 3115:{tone:'#b9bcbc',trim:BLANCO,hierro:'#a5483c',alta:'V1.2 B1.6',vol:{7468:{lados:lados(r=>r.length>2.4?{b:'~N2.6',a:'~K2.6'}:{b:'',a:''})}}},
 3116:{tone:'#6d7276',trim:BLANCO,v:'blanco'},
 3117:{tone:'#f0ebdf',hierro:'#a5483c',alta:'V1.2 B1.6',vol:{7476:{lados:lados(r=>r.length>2.4?{b:'~N2.6',a:'~K2.6'}:{b:'',a:''})}}}})
villa(3098,F,{...base,tone:'#dc9a62',trim:'#efe6d0',puerta:'n',zocalo:['#efe7d8',2.4,'mamposteria'],tejas:[7430,7431],alta:'V1.2 B1.4'})
// Casa de madera azul con tejado gris a cuatro aguas.
villa(3097,F,{...base,tone:'#7f9db3',trim:BLANCO,teja:'hip',barro:'#7d8386',puerta:'n',v:'blanco',hoja:'mallorquina'})

// ── Montanejos y Costur
villa(3085,F,{...base,puerta:'n',tejas:[7395,7396]})
villa(3086,F,{...base,puerta:'n',tejas:[7400],barro:TEJA2,v:GRIS})
villa(3088,F,{...base,tone:'#d9c39c',trim:BLANCO,puerta:'n',tejas:[7401,7402]})
villa(3089,F,{...base,tone:CREMA,puerta:'n',tejas:[7407]})
villa(3099,F,{...base,tone:'#efe2c0',puerta:'s',hierro:NEGRO,tejas:[7433],alta:'V1.2 B1.6'})
villa(3100,F,{...base,tone:'#b9bcbc',trim:BLANCO,puerta:'s',v:'blanco',tejas:[7436],alta:'V1.2 B1.8'})
villa(3101,F,{...base,puerta:'s',tejas:[7439],alta:'V1.4 B1.6'})
villa(3102,F,{...base,tone:'#5f4a3e',trim:'#8d9193',barro:'#7d8386',tejas:[7440,7441],puerta:'s',v:'blanco',porche:'W3'})
villa(3103,F,{...base,tone:'#ecd795',trim:BLANCO,puerta:'s',tejas:[7443],v:'blanco',w:'R1.3 G2.4',alta:'V1.2'})
villa(3104,F,{...base,barro:'#b5604a',puerta:'s',tejas:[7445,7446]})
villa(3090,F,{...base,tone:'#efe2c0',trim:GRIS,puerta:'s',tejas:[7412],v:GRIS,zocalo:['#b9bcbc',.8]})
villa(3091,F,{...plana,tone:'#6d7276',trim:'#8d9193',puerta:'s',v:NEGRO,hoja:'vidrio',hierro:NEGRO})
villa(3092,F,{...base,tone:'#b5735a',obra:'ladrillo',trim:BLANCO,franja:BLANCO,puerta:'s',v:'blanco',tejas:[7423],zocalo:PIEDRA})

// ── Granados y Moreno Torroba
villa(3080,F,{...base,tone:'#d98f52',trim:BLANCO,puerta:'n',zocalo:['#efe7d8',1.2,'mamposteria'],v:'blanco',alta:'V1.2 B1.4'})
villa(3081,F,{...base,trim:'#7d9a72',puerta:'n',tejas:[7394,7391],v:'blanco',vol:{7391:{lados:lados(r=>r.length>4.5?{b:'~A2#a5654a'}:r.length>2.4?{b:'R1.2'}:{b:''})}}})
villa(3065,F,{...plana,tone:'#a87a52',trim:'#efe6d0',puerta:'s',v:NEGRO,hoja:'vidrio',hierro:GRIS,alta:'V1.4 B1.6'})
villa(3075,F,{...base,puerta:'s',tejas:[7383],alta:'V1.2 B1.6'})

// ── Sorita, el final del Serradal y Portugal
villa(2765,F,{...plana,tone:'#d9b06a',puerta:'n',w:'R1.3 G2.4',alta:'V1.2 V.9'})
villa(2766,F,{...base,tone:'#e8c96c',trim:BLANCO,puerta:'n',zocalo:['#c79f8b',.7,'ladrillo'],tejas:[7119],baranda:'balaustre',vol:{7120:{azotea:'#cbb09a',lados:lados(r=>r.length>2.4?{b:'~N2.6',a:'~K2.6'}:{b:'',a:''})}}})
villa(2767,F,{...base,puerta:'e',tejas:[7123],vol:{7122:{azotea:'#cbb09a',lados:lados(r=>r.length>2.4?{b:'~N2.4',a:'~K2.4'}:{b:'',a:''})}}})
villa(2768,F,{...base,puerta:'e',hierro:'#3f6b57',tejas:[7128,7126]})
villa(2917,F,{...base,barro:'#8a6f60',puerta:'o',tejas:[7297,7298],hierro:NEGRO,zocalo:PIEDRA})
// Ocho viviendas de tres plantas, rosas, ocres y con las terrazas oscuras.
villa(2923,F,{tone:'#dba597',trim:BLANCO,azotea:'#cbb09a',v:'blanco',hoja:'persiana',hierro:NEGRO,dentro:'#4a4038',tejas:[],
 lados:lados(r=>r.length>5?{b:'P1 R1.3',a:'T2.4 V.9'}:r.length>2.6?{b:'R1.2',a:'V1.1'}:{b:'',a:''}),
 vol:{...cada([7303,7306,7309],{tone:'#d9b06a'})}})
