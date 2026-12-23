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
pon(3951,'F','Fleming|Apòstol|Bassot',{...con(tapia(crema,1.213)),pilar:pilar('#b98672')},'p p G')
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

export const fincas=[...vallas.keys()]
