import {villa,hilera,lados,cada,F,E} from './taller.js'
// Grupo 4 · La Gran Avinguda, Santa Elena, el Lledó, Santa Llúcia y els Ports.
const BLANCO='#f5f3ec',PARDO='#6b4430',GRIS='#4a4f53',TEJA='#c98d6a',BARRO='#c08a66',MIEL='#a9743f'
// Casas blancas o de color con las esquinas redondeadas, de dos en dos.
const CURVA={trim:'#f3efe6',liso:true,azotea:'#cbb09a',v:'blanco',hoja:'mallorquina',baranda:'balaustre',w:'V1.2',alta:'V1.2 B1.6'}
// Casa nueva: volúmenes blancos lisos, vidrio grande y lamas.
const NUEVA={tone:'#f5f5f2',trim:'#f5f5f2',liso:true,azotea:'#cfcac0',v:GRIS,hoja:'vidrio',baranda:'vidrio',w:'H2.2',alta:'V1.6 H1.6'}

// ── Casilla −5,15
villa(3649,F,{tone:BLANCO,zocalo:['#a8583f',.8,'ladrillo'],teja:'ridge',barro:TEJA,v:PARDO,hoja:'mallorquina',puerta:'n',w:'V1.1'})
villa(3650,F,{tone:'#efdfa6',trim:'#f3ead0',teja:'hip',alero:.5,barro:'#b98a68',v:PARDO,hoja:'mallorquina',baranda:'balaustre',puerta:'n',w:'A2.6 A2.6',alta:'V1.2 B2.4'})
villa(3651,F,{tone:'#ecdcc0',trim:'#a8674a',teja:'hip',barro:'#a89a8a',v:'blanco',hoja:'mallorquina',baranda:'rombos',puerta:'e',w:'W3 V1.3',alta:'T3'})
hilera([3652,3653],F,{tone:BLANCO,trim:'#8f3b34',franja:'#8f3b34',teja:'ridge',barro:'#b5674d',v:MIEL,hoja:'mallorquina',puerta:'s',w:'V1.2',alta:'V1.2 V1.2'})
villa(3665,F,{tone:'#ecd9a2',teja:'ridge',barro:'#a85a40',v:PARDO,baranda:'liston',hierro:PARDO,puerta:'n',w:'A1.8 R1',alta:'R1 B2'})
villa(3667,F,{tone:BLANCO,teja:'ridge',barro:BARRO,v:GRIS,puerta:'s',w:'V1.2',alta:'T3',porche:'W3'})
hilera([3668,3669],F,{tone:'#d9b48a',trim:BLANCO,teja:'ridge',barro:BARRO,v:'blanco',baranda:'balaustre',puerta:'s',w:'V1.3 G2.2',alta:'V1.3 B2.4'},
 {3669:{tone:'#ebe4d3',v:PARDO,hoja:'mallorquina'}})
villa(3783,F,{tone:'#ecdfc0',trim:'#f3efe2',teja:'hip',alero:.7,barro:'#a07a5e',v:'blanco',puerta:'o',w:'R1.4',alta:'R1.3 R1.3'})
villa(3784,F,{tone:'#e6b57e',trim:'#f0dcb8',teja:'ridge',barro:BARRO,v:PARDO,hoja:'mallorquina',puerta:'n',w:'V1.2 G2.4#7d8386',alta:'V1.1 B2'})
// Catorce adosados alrededor de su patio, con cubiertas a varias alturas.
villa(3785,F,{tone:'#ecd3a0',trim:'#c4905e',teja:'hip',alero:.6,barro:'#b98a68',v:PARDO,puerta:'e',w:'R1.2',alta:'V1.2 V1'})
villa(3786,F,{tone:'#ecd9a0',teja:'ridge',barro:'#a07a5e',v:PARDO,baranda:'balaustre',puerta:'e',w:'V2',alta:'V1.6 V1',cocheras:[10386]})
villa(3787,F,{...NUEVA,puerta:'e',w:'H2.6 V.6x2',alta:'H2.4 V.6x1.6'})
villa(3789,F,{tone:'#ecdfb6',trim:'#d9bf82',teja:'hip',alero:.6,barro:'#c4835c',v:'blanco',puerta:'o',w:'V1.3',alta:'V1.3 V1.3'})
villa(3790,F,{tone:'#f3f1ea',teja:'ridge',caida:.18,alero:.8,barro:'#a89278',v:MIEL,hoja:'mallorquina',puerta:'o',w:'V1.8',alta:'V1.6'})
villa(3791,E,{tone:'#e6dcc4',teja:'ridge',barro:'#a07a5e',v:PARDO,puerta:'o',w:'V1.2'})
villa(3795,F,{...CURVA,tone:BLANCO,puerta:'e',w:'V1.4'})
villa(3796,F,{...CURVA,tone:'#dba23c',puerta:'e'})
villa(3797,F,{...CURVA,tone:'#8f3034',trim:'#8f3034',baranda:'barras',puerta:'e'})
villa(3798,F,{...CURVA,tone:'#a8524a',trim:'#a8524a',azotea:'#a8524a',puerta:'s',w:'V1.2 W2.6'})
// Edificio de locales, blanco y con escaleras en la cubierta. Los rótulos los pone la tienda.
villa(3799,F,{tone:'#f5f5f2',trim:'#e4e4df',liso:true,azotea:'#b9b9b4',v:GRIS,hoja:'vidrio',puerta:'n',w:'V1.4',alta:'V2.2x.9 V1.4',
 salta:[10453,10459]})
villa(3934,F,{tone:BLANCO,teja:'hip',alero:.6,barro:'#a07a5e',v:PARDO,puerta:'s',w:'V1.3',porche:'W3'})
hilera([3935,3950],F,{...NUEVA,trim:'#c4c3bd',puerta:'s',alta:'V1.6 V1 V1.6'},{3935:{tone:'#f3f2ee',vol:{11445:{tone:'#a07a58'}}},3950:{franja:'#a9a8a2'}})
villa(3936,F,{tone:'#dba04a',bajo:[BLANCO,2.8],teja:'ridge',barro:TEJA,v:'blanco',baranda:'barras',hierro:'#4a3a30',puerta:'s',w:'R1.4 A2.2',alta:'V1.8 T2.8'})

// ── Casilla −5,16
villa(3427,F,{tone:BLANCO,teja:'ridge',barro:TEJA,v:'blanco',hierro:PARDO,puerta:'e',w:'V1.2',alta:'V1.4 B2.6'})
villa(3632,F,{tone:'#ecdfd0',trim:'#f7f3ea',teja:'hip',alero:.5,barro:'#8a7a68',v:'blanco',baranda:'balaustre',puerta:'o',w:'S2.8 V1.2',alta:'A1.6 A1.6 B2'})
villa(3633,F,{tone:BLANCO,zocalo:['#a8957a',.6,'mamposteria'],teja:'ridge',barro:TEJA,v:MIEL,hoja:'mallorquina',puerta:'o',w:'V1 V1'})
villa(3634,F,{tone:'#efe6c8',trim:'#d9b45e',zocalo:['#b9aa92',.5,'mamposteria'],teja:'hip',alero:.7,barro:'#b5674d',v:PARDO,puerta:'n',w:'S2.8 V1',alta:'V1.1 V1.1'})
hilera([3635],F,{tone:'#f3f1ea',teja:'ridge',caida:.35,barro:'#8a7a68',v:PARDO,puerta:'n',w:'V1.2',alta:'V1.2 B2'})
villa(3636,F,{tone:'#9b3038',trim:BLANCO,zocalo:['#b9aa92',.6,'mamposteria'],teja:'ridge',barro:TEJA,v:'blanco',puerta:'n',w:'R1.3',alta:'R1.3 V.8'})
// Casas blancas de tejado bajo alrededor de l'Azuébar, con su piscina común.
hilera([3638,3639,3641],F,{tone:BLANCO,teja:'ridge',barro:'#9a8068',v:PARDO,puerta:'s',w:'R1.2',alta:'R1.2 V1.2'},
 {3639:{puerta:'o',vol:cada([9550,9555],{tone:'#7d9a72'})},3641:{puerta:'e',w:'V1.2'}})
villa(3640,F,{tone:BLANCO,teja:'hip',barro:'#9a8068',v:PARDO,puerta:'e',w:'V1.2',alta:'V1.2 V1'})
villa(3642,F,{...NUEVA,puerta:'s',bajo:['#4a4f58',3],alta:'H2.6',vol:cada([9609,9610,9613],{tone:'#4a4f58',lados:lados(r=>({b:r.length>3?'G2.6#4a4f58':''}))})})
villa(3788,F,{tone:BLANCO,teja:'hip',alero:.5,barro:'#a07a5e',v:PARDO,hierro:'#34383a',puerta:'s',w:'A1.8 V1.2',alta:'V1.4 B2.6'})

// ── Casilla −6,15
villa(3422,F,{tone:'#f7f7f4',trim:'#f7f7f4',liso:true,azotea:'#cf9a80',v:GRIS,puerta:'o',w:'V1.3',alta:'V1'})
// Seis chalets de la misma promoción: torre redonda de la escalera y tejado a cuatro aguas.
const TORRE={trim:BLANCO,teja:'hip',alero:.5,barro:'#c4835c',v:'blanco',baranda:'balaustre',w:'R1.3',alta:'R1.5 V.7x1.8'}
hilera([3423,3435,3437],F,{...TORRE,puerta:'n'},{3423:{tone:'#5d5a58',trim:'#e4e0d8',vol:{8134:{tone:'#ece2bc',trim:'#34507a'}}},3435:{tone:'#ddcfc0'},3437:{tone:'#a8343a'}})
villa(3424,F,{tone:'#8a4a2c',obra:'liston',v:MIEL,puerta:'n',w:'V1',azotea:'#8a7a68'})
villa(3425,F,{tone:'#c4a072',trim:'#a8443a',obra:'laja',teja:'ridge',barro:'#b5674d',v:MIEL,puerta:'n',w:'R1.1 G2.4#e9e6dd'})
villa(3436,F,{tone:'#d9c690',trim:'#ece2c4',obra:'ladrillo',teja:'ridge',barro:TEJA,v:PARDO,hierro:'#34383a',puerta:'n',w:'R1.6 D.9#2f8a72',alta:'V1.4'})
villa(3644,F,{tone:'#ecdfb8',teja:'ridge',barro:'#c08a5c',v:'blanco',puerta:'n',w:'R1.4'})
villa(3645,F,{tone:BLANCO,bajo:['#a8583f',2.7,'ladrillo'],teja:'ridge',barro:'#a07a5e',v:PARDO,puerta:'n',w:'V1',alta:'V1.1'})
villa(3646,F,{tone:'#d9ab3c',trim:'#a8674a',teja:'ridge',alero:.6,barro:'#a89a8a',v:PARDO,puerta:'n',w:'V1.2',alta:'V1.1 V1.1'})
villa(3648,F,{tone:BLANCO,zocalo:['#a8583f',.8,'ladrillo'],teja:'ridge',barro:'#c4784f',v:MIEL,hoja:'mallorquina',puerta:'n',w:'V1.1',porche:'A2.2'})
villa(3654,F,{tone:BLANCO,teja:'ridge',barro:'#a89278',v:'blanco',hoja:'mallorquina',puerta:'s',w:'V1.2 G2.4#a9b0b4'})
// Casa levantada sobre pilares, con la cochera abierta debajo.
villa(3655,F,{tone:'#f3f1ea',trim:'#f3f1ea',teja:'ridge',caida:.14,alero:.6,barro:'#c4835c',v:'blanco',hierro:'#4a3a30',puerta:'s',w:'W3',alta:'R2.4 B2'})
villa(3656,F,{tone:BLANCO,teja:'ridge',caida:.18,barro:'#c4a07c',v:'#8d9193',puerta:'s',w:'V1.4',alta:'V1.4 V1'})
villa(3657,F,{tone:'#c4917a',trim:'#d9a83c',obra:'ladrillo',teja:'ridge',alero:.7,barro:'#a07058',v:'blanco',puerta:'s',w:'V1.4',alta:'M1.8 V.8'})
villa(3660,F,{tone:'#f5f5f2',azotea:'#dedbd2',v:'blanco',puerta:'n',w:'V1'})
villa(3661,F,{tone:'#f3efe2',teja:'hip',alero:.6,barro:'#c4835c',v:'blanco',puerta:'n',w:'R1.3'})
villa(3662,F,{tone:BLANCO,trim:'#4a4440',teja:'ridge',alero:.6,barro:'#8a7360',v:PARDO,puerta:'n',w:'V1.4',alta:'V1.4 B2.4',baranda:'liston',hierro:'#a07a58'})
villa(3663,F,{tone:BLANCO,teja:'ridge',caida:.26,barro:'#b5785c',v:PARDO,puerta:'n',w:'V1.6 A1.8'})
villa(3664,F,{tone:'#f7f5ee',zocalo:['#b9aa92',.8,'mamposteria'],teja:'ridge',barro:'#a89278',v:GRIS,hierro:'#34383a',puerta:'n',w:'R1.6',alta:'R1 V1'})
villa(3670,F,{tone:'#ecdcb2',teja:'ridge',barro:'#c4835c',v:'blanco',puerta:'s',w:'R1.3 A1.8',alta:'V1.2 B2.4'})
villa(3671,F,{tone:'#ecdca8',trim:'#f0e4bc',bajo:['#a9acae',2.7],teja:'ridge',caida:.24,barro:'#b08a68',v:'blanco',puerta:'s',w:'V1.6',alta:'R1.2 B2.6'})
villa(3672,F,{tone:BLANCO,zocalo:['#a8957a',.5,'mamposteria'],teja:'ridge',caida:.3,alero:.6,barro:'#b5785c',v:PARDO,puerta:'s',w:'V1.6',porche:'A2.6'})
villa(3673,F,{tone:'#b0623f',trim:BLANCO,obra:'ladrillo',teja:'ridge',barro:'#b5674d',v:PARDO,hierro:'#34383a',puerta:'s',w:'R1.4',alta:'R1.6',cocheras:[9681]})
villa(3674,F,{tone:BLANCO,teja:'ridge',barro:'#a07a5e',v:PARDO,hoja:'mallorquina',puerta:'n',w:'V1.2',alta:'V1.4 V1.2',porche:'K3'})
villa(3675,F,{tone:'#a07a5c',trim:'#efece2',obra:'ladrillo',azotea:'#d9cfb8',v:'blanco',puerta:'s',w:'V1.6',alta:'V1.6 V1'})
villa(3676,F,{tone:'#ecc9b4',trim:'#f7efe2',teja:'hip',alero:.7,barro:'#b98a68',v:'blanco',baranda:'balaustre',puerta:'n',w:'V1.8',alta:'A1.4 B2.4'})
villa(3938,F,{tone:'#e6cd72',trim:BLANCO,franja:BLANCO,azotea:'#c9704f',v:'blanco',puerta:'s',w:'R1.4',alta:'V1.4 V.7'})

// ── Casilla −6,16
villa(3295,F,{tone:'#dcb878',obra:'ladrillo',zocalo:['#b9aa92',.6,'mamposteria'],teja:'hip',alero:.8,barro:'#c4784f',v:'#7d8a96',puerta:'s',w:'V1.6'})
villa(3419,F,{tone:BLANCO,teja:'ridge',barro:'#c4835c',v:'blanco',hierro:PARDO,puerta:'o',w:'R1.1',porche:'W2.4'})
// Tres casas de una promoción de cubierta plana, cada una de su color.
hilera([3420,3421],F,{trim:'#e4e0d8',liso:true,azotea:'#e9e6df',v:GRIS,puerta:'o',w:'R1.2',alta:'V1.6'},{3420:{tone:'#efeeea'},3421:{tone:'#a8503c',trim:'#a8503c',v:'blanco'}})
villa(3426,F,{tone:BLANCO,teja:'ridge',barro:'#c4835c',v:'#a9948c',puerta:'n',w:'V1.2',porche:'W3'})
// Els Ports: casas de ladrillo rojo y revoco crema, con cubierta plana.
hilera([3428,3439],F,{tone:'#e6dcc0',trim:'#d9cfb4',liso:true,azotea:'#cfcac0',v:GRIS,baranda:'chapa',hierro:GRIS,puerta:'s',w:'H1.8 L1.6#a8583f',alta:'V1.6 B2.2'},
 {3428:{vol:cada([8145,8151],{tone:'#b0573f',obra:'liston'})},3439:{puerta:'n',vol:{8254:{tone:'#b0573f',obra:'liston'}}}})
// Ocho casas de una planta con cubierta negra y la nave de la piscina común.
villa(3429,F,{tone:'#d9c4a0',trim:'#c9b48e',obra:'liston',liso:true,teja:'ridge',cubre:'chapa',caida:.3,barro:'#3f4347',v:GRIS,hoja:'vidrio',puerta:'s',w:'H2 V1',alta:'V1.4'})
villa(3430,F,{tone:BLANCO,teja:'ridge',barro:'#a07a5e',v:PARDO,hierro:'#34383a',puerta:'o',w:'R1.4',alta:''})
villa(3431,F,{tone:'#ecd9cb',teja:'hip',alero:.6,barro:'#b5785c',v:'blanco',puerta:'s',w:'V1.2'})
villa(3432,F,{tone:'#dfb646',trim:BLANCO,teja:'hip',barro:'#c4784f',v:'blanco',puerta:'s',w:'K2.4 V1',alta:'V1.2 V1'})
villa(3438,F,{tone:'#a8604c',trim:BLANCO,obra:'ladrillo',teja:'hip',alero:.8,barro:'#4a4f55',v:'blanco',puerta:'n',w:'V1.3',alta:'V1.3 V.8',cocheras:[8246]})

// ── Casilla −7,16
villa(3418,F,{tone:'#dcc48a',trim:BLANCO,teja:'hip',caida:.6,alero:.6,barro:'#2f3f6a',v:'blanco',puerta:'o',w:'V1.4',alta:'V1.2 V1.2'})
hilera([3433],F,{tone:'#f3f1ec',trim:'#8f4a48',franja:'#8f4a48',teja:'hip',alero:.6,barro:'#a08a74',v:'blanco',puerta:'o',w:'R1.4',alta:'V1.5 V1'})
villa(3586,F,{tone:'#d9b592',teja:'hip',alero:.9,caida:.18,barro:'#c4784f',v:PARDO,puerta:'s',w:'V1.4',porche:'W3'})
villa(3587,F,{tone:'#a8a294',teja:'ridge',caida:.12,barro:'#a89a8a',v:PARDO,puerta:'s',w:'V.8'})
