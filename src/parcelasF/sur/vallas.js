// Cierres de las fincas de F sur: qué muro, qué reja y qué puertas tiene
// cada una y a qué calle abre. La línea y el sitio de cada puerta salen de
// scripts/parcelas-f-sur/lindes.mjs. F: visto en la foto del Catastro de
// 2017. E: estimado por las casas iguales de la calle.
// Mismas piezas que parcelasC/casco/vallas.js y parcelasE/sur/vallas.js.
const cal='#f8f6f0',crema='#ece0c8',negro='#34383a',pardo='#4a3a30',gris='#8d9193',verde='#a9c492',tapa='#e9e6dd',piedra='#dcc8a2',ladrillo='#b67a63'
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
pon(3683,'F','Apòstol|Balaguer',{...con(lamas('#e6e2d6',gris)),muro:[.913,.213,'#e6e2d6','mamposteria']},'p G')
pon(3800,'F','Apòstol',barras('#e8d3a4',negro),'p p G')
pon(3801,'F','Apòstol',celosia('#e8d3a4',cal),'p G')
// Junto a 3802 queda libre la boca del paso a la playa.
pon(3803,'F','Apòstol',lamas(),'p G',{abierto:[[0,.98,1]]})
export const fincas=[...vallas.keys()]
