// Cierres de las fincas de F sur: qué muro, qué reja y qué puertas tiene
// cada una y a qué calle abre. La línea y el sitio de cada puerta salen de
// scripts/parcelas-f-sur/lindes.mjs. F: visto en la foto del Catastro de
// 2017. E: estimado por las casas iguales de la calle.
// Mismas piezas que parcelasC/casco/vallas.js y parcelasE/sur/vallas.js.
const cal='#f8f6f0',crema='#ece0c8',negro='#34383a',pardo='#4a3a30',gris='#8d9193',verde='#a9c492',tapa='#e9e6dd',piedra='#dcc8a2',ladrillo='#b67a63',roca='#f4eee2'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]
// Cierres que se repiten en el barrio: tono del muro, y de la reja u hoja.
const pilar=(c,paso=4.8,h=1.7)=>[.387,h,c,tapa,undefined,paso]
export const tipos={
 tapia:(c=cal,h=1.587,hoja=[cal,'lamasBlancas',1.613])=>({muro:[h,.213,c],jamba:[.387,h+.13,c,tapa],hoja}),
 celosia:(c=cal,r=cal,hoja=[negro,'barras',1.613])=>({muro:[.813,.213,c],reja:[.813,'celosia',r,1.213],pilar:pilar(c),hoja}),
 balaustre:(c=cal,hoja=[cal,'barras',1.613])=>({muro:[.813,.213,c],reja:[.687,'balaustre',cal,1.413],pilar:pilar(c,5,1.613),hoja}),
 barras:(c=cal,r=negro,hoja=[r,'barras',1.613])=>({muro:[.813,.213,c],reja:[.787,'barras',r,1.613],pilar:pilar(c),hoja}),
 lamas:(c=cal,r=cal,hoja=[r,r===cal?'lamasBlancas':'lamas',1.713])=>({muro:[.813,.213,c],reja:[.913,r===cal?'lamasBlancas':'lamas',r,2.013],jamba:[.387,1.813,c],hoja}),
 verde:(c=cal,h=1.913,hoja=[cal,'barras',1.613])=>({muro:[.613,.213,c],jamba:[.387,1.713,c,tapa],seto:seto(h),hoja}),
 zocalo:(o='ladrillo',c=ladrillo,r=negro)=>({muro:[.913,.213,c,o],reja:[.713,'barras',r,1.613],pilar:pilar(c),hoja:[r,'barras',1.613]})
}
const {tapia,celosia,balaustre,barras,lamas,zocalo}=tipos,seta=tipos.verde,con=(t,h=1.813)=>({...t,seto:seto(h)})

// ── GRUPO 1 · franja del mar, de Mohíno a Rafael Balaguer. El frente del paseo
// de Ferrandis Salvador ya tiene su valla hecha a mano.
pon(3603,'F','Mohino|Serradal|Fleming',celosia(cal,cal,[gris,'lamas',1.613]),'p p p G')
pon(3952,'F','Fleming|Serradal|Mohino',seta(cal),'p p G')
pon(3953,'F','Fleming|Bassot|Apòstol',seta(crema),'p p G')
pon(3954,'F','Bassot|Fleming',celosia(cal,cal,[cal,'lamasBlancas',1.713]),'p G')
pon(3955,'F','Fleming|Apòstol',lamas(),'p p G')
pon(4036,'F','Ferrandis',balaustre(),'')
pon(4037,'F','Apòstol|Mohino',balaustre(),'p G')
pon(4049,'F','Apòstol|Fleming',con(zocalo()),'p p G')
pon(4038,'F','Apòstol|Bassot',con(lamas(crema,'#a9784f')),'p p G')
pon(4039,'F','Apòstol|Bassot',lamas(crema,'#7a4a34'),'p G')
pon(3604,'F','Tasio|Fleming|Bassot|Apòstol',celosia(crema,cal,[negro,'lamas',1.713]),'p p p G')
pon(3951,'F','Fleming|Apòstol|Bassot',{...con(tapia(crema,1.213)),pilar:pilar('#b98672')},'p p G',{abierto:[[1,.86,1]]})
pon(3804,'F','Apòstol|Tasio|Bassot',con(balaustre(crema)),'p p G')
pon(3805,'F','Apòstol|Bassot|Tasio',con(celosia(cal,'#c98a6a')),'p p G')
pon(3810,'F','Tasio|Apòstol',barras(cal,cal),'p p G')
pon(4040,'F','Apòstol|Tasio|Bassot',con(tapia('#e9c3a2',1.213)),'p p G')
pon(3808,'F','Fleming|Balaguer|Apòstol',barras(crema,cal),'p p G')
pon(3811,'F','Apòstol|Tasio|Balaguer',con(barras(cal,'#a8463c')),'p p G')
pon(3806,'F','Balaguer|Apòstol',lamas(crema,'#6f917c'),'p p G')
pon(3807,'F','Apòstol|Balaguer',balaustre('#ecd58e'),'p G')
pon(3681,'F','Apòstol|Balaguer',seta(crema),'p G')
pon(3683,'F','Apòstol|Balaguer',{...con(lamas('#e6e2d6',gris)),muro:[.913,.213,roca,'mamposteria']},'p G')
pon(3800,'F','Apòstol',barras('#e8d3a4',negro),'p p G')
pon(3801,'F','Apòstol',celosia('#e8d3a4',cal),'p G')
// Junto a 3802 queda libre la boca del paso a la playa.
pon(3803,'F','Apòstol',lamas(),'p G',{abierto:[[0,.98,1]]})

// ── GRUPO 2 · de Rafael Balaguer a la Ratlla.
pon(3680,'F','Apòstol|Fleming',con(tapia(crema,1.013)),'p p G')
pon(3682,'F','Fleming|Curva|Apòstol',tapia('#e3c4ae',1.013),'p p G')
pon(3802,'F','Curva|Apòstol',tapia('#e6dcc2',1.413,[gris,'lamas',1.613]),'p p G',{abierto:[[7,0,.055]]})
// La tapia de verdad deja dos metros más de calle que el Catastro.
pon(4032,'F','Senillar|Curva',barras(crema,'#59636c'),'p p G',{mete:{Senillar:2.05},abierto:[[0,0,1],[1,.8,1],[9,0,1]]})
pon(3441,'F','Senillar',{...barras('#cfccc4',cal),hoja:[cal,'barras',1.613]},'p G')
pon(3442,'F','Senillar',tapia(cal,1.413,[cal,'barras',1.613]),'p')
pon(3440,'F','Senillar|Fleming',{...lamas('#b08c5c'),muro:[1.013,.213,roca,'mamposteria']},'p C')
pon(3443,'F','Senillar|Fleming',{...balaustre(),muro:[.813,.213,roca,'mamposteria']},'p G')
pon(3444,'F','Fleming',{...balaustre('#c9b48e')},'p G')
pon(3445,'F','Fleming',{...barras('#c98a6a','#59636c'),muro:[.713,.213,'#c98a6a','ladrillo']},'p p G')
const hileras={...celosia(cal,cal,[negro,'lamas',1.613]),muro:[.813,.213,roca,'mamposteria']},alla='Serrano|Iturbi|Fortea|Espl|Turina|Fleming'
pon([3591,3593],'F',alla,hileras,'p p p G')
// En la esquina de Serrano la tapia acaba antes que el linde.
pon(3592,'F',alla,hileras,'p p p G',{abierto:[[3,0,.05]]})
pon(3449,'F','Chap',lamas('#ead3a0'))
pon(3450,'F','Chap',celosia('#c4c1b8'))
pon(3451,'F','Chap',celosia(piedra,cal,[gris,'lamas',1.713]))
pon(3452,'F','Chap',{...tapia(cal,1.813,['#6d5a4c','lamas',1.913]),jamba:[.613,1.913,piedra,tapa]})
pon(3453,'F','Chap',{...tapia(crema,1.613),pilar:pilar(ladrillo,4.2)})
pon(3456,'F','Chap',con(balaustre()))
pon(3457,'F','Chap',celosia(crema,cal))
pon(3458,'F','Chap',{...seta(piedra),muro:[.913,.213,roca,'mamposteria'],hoja:[negro,'barras',1.413]})
pon(3459,'F','Chap',{...lamas('#c3b7a2','#5a4a3e'),hoja:['#5a4a3e','lamas',1.813]})
pon(3460,'F','Chap',{...tapia('#c9d0bc',1.713,[negro,'lisa',1.713]),jamba:[.387,1.813,ladrillo,tapa]})
pon([3462,3463],'F','Chap',seta(cal,1.913,['#3f6b57','lamas',1.713]))
pon(3464,'F','Chap|Fleming|Asensio',seta(cal,1.813))
pon(3074,'F','.',tapia(cal,1.413))
pon(3465,'F','Asensio|Fleming',{...con(celosia('#ead9ac')),muro:[.413,.213,'#e0c47c']})
pon(3466,'F','Asensio|Fleming',balaustre(crema))
pon([3467,3468,3469,3470,3471],'F','Asensio',{muro:[1.013,.213,crema],reja:[.513,'lamasBlancas',cal,1.713],jamba:[.387,1.713,crema],hoja:[cal,'lamasBlancas',1.713]})
pon(3301,'F','Asensio|Fleming',{...seta('#a9acad'),hoja:[cal,'lamasBlancas',1.713]})
pon(3305,'F','Rodrigo|Fleming',{muro:[1.013,.213,cal],reja:[.513,'lamasBlancas',cal,1.713],jamba:[.387,1.713,cal],hoja:[cal,'lamasBlancas',1.713]})
pon(3298,'F','Asensio',tapia(cal,1.013,[cal,'barras',1.413]))
pon(3299,'F','Asensio',tapia('#dbb29c',1.513))
pon(3300,'F','Asensio',{...seta(piedra),muro:[.913,.213,roca,'mamposteria'],hoja:['#8f3b34','lisa',1.713]})
pon(3302,'F','Rodrigo|Fleming',tapia('#b3ba9c',1.713,[cal,'lisa',1.713]))
pon(3303,'F','Rodrigo',{...celosia(piedra),muro:[.813,.213,roca,'mamposteria'],hoja:[negro,'lisa',1.713]})
pon(3304,'F','Rodrigo|Asensio',seta(cal,1.913))

// ── GRUPO 3 · Marjal Blanca, el Jardí, Riu Millars y Pintor Porcar.
pon(3601,'F','Serradal|Fleming',tapia(cal,1.713,['#a9784f','lamas',1.713]))
pon(3602,'E','Serradal|Fleming',con(tapia(cal,1.213)))
pon(3617,'F','Jard|Arrossars|Mohino',con(tapia(cal,1.013)),'p p G')
pon(3703,'F','Millars|Serradal',{...balaustre(crema),muro:[1.213,.213,'#d8cfbe'],reja:[.687,'balaustre',cal,1.813]},'p p G')
pon(3729,'F','Jard',{...barras('#c79f8b',negro),jamba:[.613,1.713,roca,tapa]})
pon(3731,'F','Jard',{...barras(piedra,negro),muro:[.513,.213,roca,'mamposteria'],jamba:[.613,1.913,roca,tapa]})
pon(3732,'E','Jard|Arrossars',seta(cal),'p p G')
pon(3733,'F','Jard|Arrossars',tapia(cal,1.813,[negro,'lamas',1.813]),'p G')
// En el recodo de los Arrossars la calle roza la esquina de la finca.
pon(3734,'F','Serradal|Millars',{...celosia(cal,cal),muro:[1.013,.213,cal]},'p p G',{mete:{Arrossars:3.9},abierto:[[0,.9,1],[0,0,.03],[1,0,.16],[1,.93,1]]})
pon(3736,'E','Millars|Serradal',seta(cal))
pon(3737,'F','Millars',celosia())
pon(3738,'E','Millars',seta(crema))
pon(3739,'E','Millars',seta(cal))
pon(3740,'F','Millars',lamas())
// La hilera del Jardí: mampostería y lamas pardas.
const adosada={muro:[1.013,.213,roca,'mamposteria'],reja:[.613,'lamas','#5a4a3e',1.713],jamba:[.513,1.813,roca,tapa],hoja:['#5a4a3e','lamas',1.713]},alli='Jard|Arrossars|Mohino|Serradal'
pon([3813,3814,3815,3816,3817,3818,3823],'F',alli,adosada,'p G')
pon([3819,3820,3821,3822],'F',alli,adosada,'G',{mete:{Arrossars:.15}})
pon(3960,'E','Mohino|Fleming|Serradal|Xert',celosia(cal),'p p G')
pon(3961,'F','Mohino|Fleming|Serradal|Xert',celosia('#e9dfb2',cal,[pardo,'barras',1.613]),'p p G')
pon(3962,'E','Mohino|Xert',seta(cal),'p p G')
pon(3971,'F','Mohino|Fleming|Serradal|Doctor',celosia(cal,cal,['#5b86b8','barras',1.613]),'p p')
pon(3687,'F','Porcar|Sorolla',con(celosia(crema)),'p G')
pon(3698,'F','Millars|Porcar',barras(cal,cal,[cal,'barras',1.413]))
pon(3700,'E','Porcar|Millars',tapia(cal,1.613),'p p G')
pon(3701,'E','Millars|Porcar',seta(cal),'p p G')
pon(3702,'E','Millars|Porcar',tapia(cal,1.513),'p p G')
pon(3704,'E','Porcar|Serradal',seta(cal),'p p G')
pon(3706,'F','Porcar',barras(piedra,negro))
pon(3707,'F','Porcar|Millars',{...con(tapia('#e2d8c4',1.213)),hoja:[cal,'lamasBlancas',1.713]})
pon(3607,'F','Marjal',tapia(cal,1.013,[cal,'barras',1.413]))
pon(3608,'F','Marjal',tapia('#c9957e',1.713,[negro,'lamas',1.813]))
pon(3609,'F','Marjal',tapia(crema,1.113,[cal,'barras',1.413]))
pon(3610,'F','Marjal',seta(cal,1.413))
pon(3611,'F','Marjal',{...tapia('#8d9193',1.513,[cal,'lisa',1.613]),jamba:[.613,1.713,'#8d9193',tapa]})
pon(3612,'F','Marjal',{...balaustre(piedra,[negro,'lamas',1.813]),muro:[.913,.213,roca,'mamposteria'],jamba:[.613,1.913,roca,tapa]})
pon(3613,'E','Marjal',seta(cal))
pon(3614,'E','Marjal',tapia(cal,1.613))
pon(3615,'E','Marjal',celosia())
pon(3616,'F','Mohino|Marjal|Arrossars|Jard',{...celosia(),hoja:[cal,'lamasBlancas',1.713]},'p p G')
pon(3753,'F','Marjal|Mohino',{...lamas(),muro:[1.213,.213,cal],reja:[.613,'lamasBlancas',cal,1.913]},'p p G')
pon(3754,'E','Marjal',seta(crema))
pon([3755,3756],'E','Marjal',{...tapia(crema,1.413,[pardo,'barras',1.613])})
pon(3758,'E','Marjal',seta(cal,2.013))
pon(3619,'E','Jard',tapia(cal,1.513))
pon(3620,'F','Jard',{...balaustre(cal)})
pon(3621,'F','Jard',{...tapia('#8d9193',1.713,[negro,'lamas',1.713])})
pon(3622,'E','Jard',seta(cal))
pon(3623,'F','Jard',{muro:[1.213,.213,'#c9c0b2','mamposteria'],reja:[.513,'celosia','#b9bcbc',1.813],jamba:[.513,1.913,'#c9c0b2',tapa],hoja:['#b9bcbc','lamas',1.813]},'p p G')
// Hueco de la parada «Tras los árboles del Jardí».
pon(3624,'E','Jard',tapia(cal,1.513),'p C',{abierto:[[0,.61,.69]]})
pon(3625,'F','Jard|Castellfort',{...con(tapia('#cf9f8a',1.013))})
pon(3722,'E','Jard',celosia(cal))
pon(3724,'F','Jard',celosia('#d2a48c',cal),'G')
pon(3726,'E','Jard',seta(crema),'p p G')
pon(3727,'E','Jard',celosia(piedra),'p G')
pon(3728,'E','Jard',seta('#e9dfb2'),'G',{mete:{Jard:.85}})
pon(3730,'F','Jard',celosia('#e9dfb2',cal,[negro,'barras',1.713]),'p G')

// ── GRUPO 4 · alrededor de Sant Joan de Moró.
pon([3486,3488,3490],'F','Castell',celosia())
pon(3491,'F','Castell',celosia(),'G',{mete:{Castellfort:.35}})
pon([3487,3489,3492,3493],'F','Castell',{...lamas(piedra),muro:[1.013,.213,roca,'mamposteria']})
pon(3494,'F','Castell|Moró',{...tapia(piedra,1.613),muro:[1.613,.213,roca,'mamposteria']},'G')
// Cada casa con su portón. Se alternan los tres cierres más repetidos.
pon([3495,3498,3501,3504,3507,3510,3513],'F','Millars|Bellido|Tamarits|Benic',balaustre(),'G')
pon([3496,3499,3502,3505,3508,3511,3514],'F','Millars|Bellido|Tamarits|Benic',lamas(),'G')
pon([3497,3500,3503,3506,3512,3515],'F','Millars|Bellido|Tamarits|Benic',celosia(cal,cal,['#a65a5e','barras',1.513]),'G')
pon([3509,3516],'F','Millars|Bellido|Tamarits|Benic',balaustre(),'p')
pon(3517,'F','Bellido|Tamarits',celosia(cal,cal,['#a65a5e','barras',1.413]),'G')
pon([3688,3691,3694,3697,3708,3711,3714,3717],'F','Millars|Porcar|Ribera|Villahermosa',balaustre(),'G')
pon([3689,3692,3695,3709,3712,3715],'F','Millars|Porcar|Ribera|Villahermosa',{...barras(piedra,negro),muro:[.913,.213,roca,'mamposteria']},'G')
pon([3690,3693,3696,3710,3713,3716],'F','Millars|Porcar|Ribera|Villahermosa',tapia(cal,1.513),'G')
pon(3518,'F','Millars',{...barras(piedra,negro),muro:[1.013,.213,roca,'mamposteria']})
pon(3519,'F','Villahermosa|Millars',{...tapia(cal,1.713,['#a9784f','lisa',1.813])})
pon(3520,'F','Villahermosa|Millars',{...celosia(piedra),muro:[1.013,.213,roca,'mamposteria']},'p p G')
pon(3537,'F','Bellido|Ribera|Tamarits',lamas('#dcb898'),'p p p G')
pon(3538,'F','Bellido|Ribera|Porcar|Benic',lamas('#dcb898'),'p p p G')
pon(3718,'E','Castellfort|Jard',tapia(crema,1.113))
pon(3720,'F','Jard|Castellfort',{...tapia(piedra,1.713),muro:[1.713,.213,roca,'mamposteria']},'G')
pon(3721,'F','Jard|Castellfort',{...balaustre(piedra),muro:[1.013,.213,roca,'mamposteria']},'p p G')
pon(3723,'E','Jard',tapia(crema,1.613),'G')
pon(3742,'E','Millars|Villahermosa',seta(cal))
pon(3743,'E','Millars|Villahermosa',seta(crema))
pon(3745,'E','Villahermosa',seta(cal))
pon(3746,'E','Villahermosa|Castellfort',{...barras(crema,'#8d9193')},'p p G')
pon([3747,3748],'E','Villahermosa',seta(cal,2.013))
pon(3749,'F','Villahermosa|Moró|Castellfort',{...lamas('#e8d3a4'),pilar:pilar(ladrillo,3.4,1.813)},'p p G')
pon(3605,'E','Moró|Marjal',tapia(cal,1.513),'p p G',{abierto:[[0,0,1],[1,.62,1]]})
pon(3606,'F','Marjal',celosia(cal,cal,[cal,'lisa',1.813]))
pon(3628,'F','Moró|Perdido|Machado|Toll|Mohino',{...lamas(ladrillo,'#59636c'),muro:[1.113,.213,'#d6a48c','ladrillo']},'p p p G')
pon(3751,'F','Moró|Marjal|Toll',lamas('#dba98c'),'p p G')
pon(3759,'E','Marjal',tapia(cal,1.413))
pon(3272,'F','Palmeral|Calder',{...celosia('#c98a6a','#c98a6a')},'p p G')
pon([3375,3376],'E','Vega',balaustre(),'p G')
pon(3377,'F','Blaumar',balaustre(),'p p G')
pon(3378,'E','Blaumar',tapia(cal,1.513),'p p G')
pon(3379,'F','Calder',{...balaustre(piedra),muro:[1.013,.213,roca,'mamposteria']})
pon(3380,'E','Calder',balaustre())
pon(3360,'F','Calder',{...tapia('#d8c29a',1.813,[negro,'barras',1.813])})
pon(3361,'F','Calder',{...tapia(piedra,1.713,['#7a4a34','lamas',1.813]),muro:[1.713,.213,roca,'mamposteria']})
// 3362 lleva la misma valla que 3363 a 3365, de la casilla −2,20: se hará con ellas.
pon(3395,'E','Delibes|Moró',seta(cal),'p p G')
pon(3540,'F','Jard|Moró|Castellnovo',barras('#8d9193','#8d9193'),'p p G')
pon(3626,'E','Jard',seta(cal))
pon(3627,'F','Jard|Moró',lamas(cal,'#3f4a55'),'p p G')

// ── GRUPO 5 · casilla 1,22: Manuel de Falla, Pablo Sarasate y Joaquim Turina.
// Manuel de Falla, lado norte: celosía blanca con remate de teja y cancela de lamas.
const falla=(c,hoja)=>({...celosia(c,cal,[hoja,hoja===cal?'lamasBlancas':'lamas',1.713]),muro:[.913,.213,c]})
const rojo='#8f3b34',madera='#a9784f',cana='#8a5f48'
pon(3210,'F','Falla',{...balaustre('#dfb482'),hoja:[negro,'barras',1.613]},'p p G')
for(const [cp,c,h]of [[3211,cal,rojo],[3212,cal,rojo],[3213,cal,cal],[3214,cal,negro],[3215,cal,cal],[3216,crema,pardo],[3217,crema,pardo],[3218,cal,cal],[3219,crema,gris],[3220,cal,pardo],
 [3222,cal,rojo],[3223,cal,pardo],[3224,cal,rojo],[3225,cal,rojo]])pon(cp,'F','Falla',falla(c,h),cp>3214&&cp<3219?'p C':'C')
pon(3221,'F','Falla',{...falla('#cf8f7c',pardo),muro:[.913,.213,roca,'mamposteria']},'C')
// Lado sur, sin foto: como la 3243, lamas blancas y portón gris.
pon([3229,3230,3231,3232,3233,3234,3235,3236,3237],'E','Falla',celosia(cal,cal,[pardo,'barras',1.613]),'p')
pon([3238,3239,3240,3241,3242,3244,3245,3246],'E','Falla',{...lamas(crema,cal),hoja:[gris,'lamas',1.713]})
pon(3243,'F','Falla',{...lamas(),hoja:[gris,'lamas',1.713]})
// La hilera blanca de Turina: zócalo distinto en cada casa y celosía encima.
// La de Sarasate, 3323 a 3338, ya tiene su tapia en patioRows.js.
const obra=(muro,hoja,tipo=celosia)=>({...tipo(cal,cal,hoja),muro})
const bl=[cal,'lamasBlancas',1.713],rubia=[.813,.213,roca,'mamposteria'],gres=[.813,.213,'#c9c0b2','mamposteria'],rasilla=[.813,.213,'#c98a6a','ladrillo'],bloque=[.813,.213,'#b9bcbc']
pon(3306,'F','Turina',con(obra(rasilla,bl)),'p C')
pon([3307,3308,3309],'F','Turina',obra(gres,bl,(c,r,h)=>balaustre(c,h)))
pon(3310,'F','Turina',obra(bloque,[rojo,'lamas',1.713]))
pon(3311,'F','Turina',celosia(cal,cal,['#9a958a','lamas',1.713]))
pon(3312,'F','Turina',celosia(cal,cal,[cana,'lamas',1.713]))
pon([3313,3314],'F','Turina',obra([.813,.213,crema],bl))
pon(3315,'F','Turina',obra(bloque,bl))
pon([3316,3317],'F','Turina',obra(rubia,bl))
pon(3318,'F','Turina',obra([.813,.213,'#b39a80','mamposteria'],bl))
pon([3319,3320],'F','Turina',obra(rasilla,bl))
pon(3321,'F','Turina',celosia(cal,cal,bl))
pon(3347,'F','Turina',{...barras(cal,gris),muro:[.513,.213,'#b9bcbc']},'p G')
pon(3349,'F','Turina',obra(rubia,[negro,'lamas',1.713]))
pon(3350,'F','Turina',obra([.813,.213,'#b39a80','mamposteria'],bl))
pon([3351,3352,3353],'F','Turina',obra(rubia,bl))
pon(3354,'F','Turina',celosia(cal,cal,bl))
pon(3355,'F','Turina',obra(rubia,[madera,'lamas',1.713]))
pon(3356,'F','Turina',obra(rubia,bl),'p C')

export const fincas=[...vallas.keys()]
