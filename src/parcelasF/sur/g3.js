import {villa,hilera,lados,por,F} from './taller.js'
// Grupo 3 · hacia dentro, de la avenida de Mohíno a Pintor Porcar.
const BLANCO='#f5f3ec',CREMA='#ecdfc0',PARDO='#6b4430',NEGRO='#3b3a38',GRIS='#8d9193',TEJA='#cfae96',TEJA2='#c4b0a4',PIEDRA=['#efe7d8',.8,'mamposteria']

// ── Junto a Mohíno y el Serradal (casilla 0,18)
villa(3601,F,{tone:'#f7f5ef',teja:'ridge',barro:TEJA,puerta:'s',v:'#a5663f',porche:'W3',cocheras:[8762]})
villa(3602,F,{tone:'#cf9a8c',trim:BLANCO,teja:'ridge',barro:TEJA2,puerta:'s',v:'blanco',porche:'W3',vol:{8770:{tone:'#b9bcbc'}}})
// Casa sobre pilotis, crema y azul, con la escalera por fuera.
villa(3617,F,{tone:'#ece3c4',trim:'#6f8fae',franja:'#6f8fae',azotea:'#c9b8a2',hierro:'#6f8fae',v:PARDO,
 lados:lados(r=>r.length>6?{b:'~N2.8',a:'V1.6 B1.8 V.9'}:r.length>4?{b:'~N2.8',a:'V1.6'}:{b:'N1.8',a:'V.9'})})
villa(3703,F,{tone:BLANCO,teja:'ridge',barro:'#8d7a6c',puerta:'e',baranda:'balaustre',alta:'T3 V1.1',zocalo:PIEDRA})
villa(3729,F,{tone:BLANCO,teja:'ridge',barro:TEJA,zocalo:['#efe7d8',2.2,'mamposteria'],puerta:'n',v:'#4a4038',hierro:NEGRO,w:'G2.4#7a4a34',alta:'V1.6x1.3'})
villa(3731,F,{tone:BLANCO,teja:'ridge',barro:TEJA,zocalo:PIEDRA,puerta:'n',v:PARDO,hoja:'mallorquina',alta:'V1.1 B1.6'})
villa(3732,F,{tone:'#d9c2a4',obra:'ladrillo',trim:'#c79f8b',teja:'hip',barro:'#c79f8b',puerta:'n',v:'blanco',hoja:'rejilla',cocheras:[9861]})
villa(3733,F,{tone:'#f7f7f4',trim:'#f7f7f4',teja:'ridge',barro:'#a99a90',puerta:'s',v:NEGRO,hierro:NEGRO,porche:'H2.6',w:'V1.6',alta:'V1.8x1.2'})
// Conjunto de adosados blancos en dos filas, con viseras y remates de teja.
villa(3734,F,{tone:'#f7f5ef',trim:'#d9a58c',teja:undefined,tejas:[],planas:por(3734,v=>v.area>=22),azotea:'#c9a893',v:'blanco',hoja:'persiana',hierro:'blanco',
 lados:lados(r=>r.length>4?{b:'P1 R1.2',a:'B1.6 V.9'}:r.length>2.4?{b:'R1',a:'V.9'}:{b:'',a:''})})
villa(3736,F,{tone:BLANCO,teja:'ridge',barro:TEJA,zocalo:PIEDRA,puerta:'s',v:PARDO,hoja:'persiana',cocheras:[9900]})
villa(3737,F,{tone:'#ecd9a0',teja:'hip',barro:TEJA,puerta:'s',v:PARDO,hoja:'mallorquina',hierro:PARDO,alta:'K2.8 V1.1'})
villa(3738,F,{tone:'#ecdcb4',trim:'#6e5a4c',teja:'ridge',barro:TEJA2,zocalo:['#efe7d8',2.4,'mamposteria'],puerta:'s',v:'blanco',hoja:'mallorquina',porche:'A2.2',hierro:NEGRO})
villa(3739,F,{tone:'#ecd9a0',trim:'#c79f8b',teja:'ridge',barro:'#c79f8b',puerta:'s',v:'blanco',alta:'T3 V1.1'})
// Pabellón nuevo, blanco con el peto negro, abierto a la piscina.
villa(3740,F,{tone:'#f7f7f4',trim:'#3f4143',franja:'#3f4143',azotea:'#a9a7a2',puerta:'s',v:NEGRO,hoja:'vidrio',porche:'H3',w:'V1.4x1.2'})
// Once adosados blancos de alero de teja parda, con cochera y mirador.
hilera([3813,3814,3815,3816,3817,3818,3819,3820,3821,3822,3823],F,{tone:'#f7f5ef',trim:'#f7f5ef',teja:'ridge',barro:'#a99384',caida:.22,v:'#6e6660',hoja:'persiana',hierro:'#5a4a3e',
 lados:lados(r=>r.length>5?{b:'P1#6b4430 G2.2#4a4038',a:'V1.3x1.1 V.6x.8'}:r.length>3?{b:'R1.4',a:'V1.2x1.1'}:{b:'',a:''})},
 {3821:{tone:'#efe8c8'},3820:{hierro:'blanco'},3823:{zocalo:PIEDRA}})
villa(3960,F,{tone:'#f7f5ef',trim:'#c4917c',teja:'ridge',barro:'#c4917c',puerta:'s',porche:'N3',v:'#8f5a44',hierro:NEGRO,alta:'K3 V1.3'})
villa(3961,F,{tone:'#e9dfb2',teja:'ridge',barro:TEJA,puerta:'s',v:'blanco',hoja:'mallorquina',hierro:PARDO,alta:'T3 V.9'})
villa(3962,F,{tone:'#f7f5ef',trim:'#a65a5e',teja:'hip',barro:'#b58c80',puerta:'s',porche:'N3',hierro:'blanco',v:'blanco',alta:'K3 V1.1'})
villa(3971,F,{tone:'#f7f7f4',trim:'#5b86b8',franja:'#5b86b8',azotea:'#cfd3d4',puerta:'n',v:'blanco',w:'v1.4'})

// ── Pintor Porcar y Sorolla (casilla 0,19)
villa(3687,F,{tone:'#ead3a0',trim:'#b58c80',teja:'ridge',barro:TEJA,puerta:'s',v:PARDO,hierro:NEGRO})
// Piedra gris y dos galerías curvas en la esquina.
villa(3698,F,{tone:'#d6d3cb',obra:'mamposteria',trim:CREMA,teja:'ridge',barro:TEJA2,dentro:'#ead9b0',v:GRIS,hierro:NEGRO,puerta:'s',alta:'V1.1x1.4',
 lados:lados(r=>r.length>4?{b:'~R1.1',a:'~V1.1x1.4 V.8'}:r.length>2.4?{b:'N2',a:'T2',hondo:1.2}:{b:'',a:''})})
villa(3700,F,{planas:[9765],tone:'#f7f5ef',trim:TEJA,azotea:'#d8cbb8',liso:true,extra:{storeys:[1,2.6]},lados:{...lados({b:''}),e:{b:'S.9#b9bdbe S.9#b9bdbe'}}})
villa(3701,F,{tone:'#f7f5ef',teja:'ridge',barro:TEJA2,puerta:'n',porche:'A2.2',v:GRIS,zocalo:['#d8b9a4',.4]})
villa(3702,F,{tone:'#e4c8c0',trim:'#cfa79f',teja:'ridge',barro:'#c79f8b',zocalo:PIEDRA,puerta:'n',v:'blanco',hoja:'mallorquina',hierro:PARDO})
villa(3704,F,{tone:'#f5f1e4',trim:'#d9bd84',teja:'ridge',barro:TEJA,zocalo:PIEDRA,puerta:'n',v:'blanco',hierro:'blanco'})
villa(3706,F,{tone:'#ece3bc',trim:'#d2b27c',teja:'ridge',barro:TEJA2,puerta:'s',porche:'W3',v:'#5d6469',hierro:NEGRO})
villa(3707,F,{tone:'#dfbdb6',trim:'#ead6d0',teja:'ridge',tejas:por(3707,v=>v.levels>1),barro:TEJA,puerta:'s',v:'blanco',w:'V1.1',alta:'V1.2 V.8x.9'})

// ── Marjal Blanca (casilla −1,18)
villa(3607,F,{tone:BLANCO,trim:GRIS,teja:'ridge',barro:'#c79f8b',puerta:'n',porche:'A2.4',baranda:'balaustre',v:NEGRO})
villa(3608,F,{tone:'#c9957e',trim:'#e6d5b4',teja:'ridge',barro:TEJA,puerta:'n',v:'blanco',hierro:NEGRO,vol:{9029:{tone:BLANCO}}})
villa(3609,F,{tone:'#ead9a8',teja:'ridge',barro:TEJA,zocalo:['#d2b99a',.9],puerta:'n',baranda:'balaustre',alta:'T3 V1.1'})
villa(3610,F,{tone:'#f7f5ef',trim:'#8f4a48',franja:'#8f4a48',azotea:'#c9b8a2',puerta:'n',hierro:NEGRO,v:'blanco',porche:'N3',alta:'K3 V1.1',extra:{strips:[[.2,.9,'#a65a5e']]}})
villa(3611,F,{tone:'#a4a8aa',trim:'#f7f5ef',franja:'#f7f5ef',azotea:'#b9b8b2',puerta:'n',v:'blanco',porche:'N3',alta:'K3 V1.4x1.6'})
villa(3612,F,{tone:'#e6cba6',teja:'hip',barro:TEJA,puerta:'n',baranda:'balaustre',v:'blanco',alta:'B1.8 V1.1'})
villa(3613,F,{tone:BLANCO,teja:'ridge',barro:TEJA2,zocalo:PIEDRA,puerta:'n',v:'#a9784f',hoja:'mallorquina'})
villa(3614,F,{tone:'#f7f5ef',trim:'#a07c6e',franja:'#a07c6e',teja:'ridge',barro:'#c79f8b',zocalo:PIEDRA,puerta:'n',v:PARDO,hoja:'mallorquina',w:'G2.4#4a4038',alta:'V1.1'})
villa(3615,F,{tone:'#e6cd98',teja:'ridge',barro:TEJA,puerta:'n',porche:'W3',v:'#8f4a3c'})
// Tres cubos blancos con paños granate.
villa(3616,F,{tone:'#f7f7f4',trim:'#f7f7f4',liso:true,azotea:'#d4d3cd',puerta:'n',v:'#6f2b31',hoja:'vidrio',w:'H1.6',alta:'V2x1.1'})
villa(3753,F,{tone:'#ece0b8',trim:CREMA,teja:'hip',barro:'#a99384',puerta:'s',v:NEGRO,extra:{strips:[[.42,.58,'#b98672']]}})
villa(3754,F,{tone:'#ecdfc0',teja:'hip',barro:TEJA,puerta:'s',baranda:'balaustre',porche:'H2.4',v:'blanco',alta:'B1.8 V1.1'})
hilera([3755,3756],F,{tone:'#efdcd0',trim:'#f3ece2',teja:'ridge',tejas:[9969,9971,9974,9977],barro:TEJA2,puerta:'s',v:'#8a5f48',hoja:'mallorquina',hierro:NEGRO,alta:'Q2.4'})
villa(3758,F,{tone:'#f7f5ef',trim:CREMA,teja:'hip',barro:TEJA,puerta:'s',porche:'A2.2',v:'#5d6469',hierro:NEGRO,alta:'K3 V1.1',extra:{strips:[[.35,.65,'#a8605a']]}})

// ── Carrer del Jardí (casilla −1,18)
villa(3619,F,{tone:'#f7f5ef',teja:'ridge',barro:TEJA,puerta:'s',porche:'N3',hierro:NEGRO,alta:'K2.6 V1.3'})
villa(3620,F,{tone:'#f7f5ef',trim:'#ecdcb4',teja:'hip',barro:TEJA,puerta:'s',baranda:'balaustre',v:GRIS,alta:'T3 V1.2'})
villa(3621,F,{tone:'#f0e2db',trim:'#f0e2db',liso:true,teja:'ridge',barro:'#a99a90',puerta:'s',porche:'H2.8',v:'#5d6469',baranda:'vidrio',hierro:GRIS,alta:'B2 V1.2'})
villa(3622,F,{tone:'#f7f5ef',teja:'ridge',barro:TEJA,puerta:'s',porche:'A2.4',v:PARDO,hoja:'mallorquina'})
// Tres casas iguales en fila, de ladrillo y ocre.
villa(3623,F,{tone:'#dfbb92',trim:'#c9a184',teja:'hip',barro:'#b9998a',puerta:'s',v:'blanco',baranda:'vidrio',hierro:'#c9a184',alta:'T3 V1',vol:{9087:{tone:'#c99880',obra:'ladrillo'}}})
villa(3624,F,{tone:'#f7f5ef',teja:'ridge',barro:TEJA,puerta:'s',porche:'A2.4',v:PARDO})
villa(3625,F,{tone:'#cf9f8a',teja:'ridge',barro:TEJA2,zocalo:PIEDRA,puerta:'s',porche:'W3',v:PARDO,hoja:'mallorquina'})
villa(3722,F,{tone:'#dfc29e',teja:'ridge',barro:TEJA,zocalo:['#efe7d8',1,'mamposteria'],puerta:'n',v:'blanco',hoja:'mallorquina'})
villa(3724,F,{tone:'#f5f3ec',trim:'#7f9a88',teja:'ridge',barro:TEJA,zocalo:['#efe7d8',.5,'mamposteria'],puerta:'n',v:'blanco',hierro:'blanco'})
villa(3726,F,{tone:'#f7f2ea',trim:'#e0c48c',teja:'ridge',barro:TEJA,zocalo:PIEDRA,puerta:'n',w:'G2.4#4a4038',alta:'V.9',v:'blanco'})
villa(3727,F,{tone:'#f3ead6',teja:'ridge',barro:TEJA,puerta:'n',v:'blanco',cocheras:[9843]})
villa(3728,F,{tone:'#ead3a8',trim:'#d2b08c',teja:'hip',barro:TEJA2,puerta:'n',porche:'W3',v:'#a9784f'})
villa(3730,F,{tone:'#f7f5ef',trim:'#5f8574',franja:'#5f8574',azotea:'#b58c80',puerta:'n',porche:'N3',v:'blanco',hierro:NEGRO,extra:{strips:[[.4,.6,'#b98672']]},
 // El porche suelto del jardín se abre solo hacia la casa: a la calle da de espaldas.
 vol:{9852:{lados:lados(r=>({b:r.edges[0]===1?'~W3':''}))}}})
