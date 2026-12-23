// Cierres de las fincas de F centro: qué muro, qué reja y qué puertas tiene
// cada una y a qué calle abre. La línea y el sitio de cada puerta salen de
// scripts/parcelas-f-centro/lindes.mjs. F: visto en la foto del Catastro de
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

// ── GRUPO 1 · del paseo a Ribalta.
pon(4238,'F','Ribalta|Apòstol',barras(cal,cal,['#9b3f36','barras',1.613]),'p p G')
pon(4247,'F','Ribalta',zocalo('laja',piedra),'p G')
pon(4076,'F','Apòstol|Morella',tapia('#dfa184',1.413),'p G')
pon(4077,'F','Ribalta|Apòstol',con(tapia(cal,1.213)),'p p G')
// Delante de Benlliure la finca deja una fila de coches en batería.
pon(4078,'F','Ribalta|Benlliure',celosia(),'p p G',{mete:{Benlliure:6.2}})
pon([4249,4250],'F','Ribalta',zocalo(),'p')
pon([4251,4252],'F','Apòstol|Ribalta',balaustre(),'p')
pon(4253,'F','Apòstol|Ribalta',zocalo('laja',piedra),'p')
pon(4254,'F','Apòstol',tapia(cal,1.813),'p C')
pon([4255,4257],'F','Apòstol',barras(crema),'p C')
pon([4256,4259,4260],'F','Apòstol',balaustre(),'p C')
pon([4258,4261],'F','Apòstol',celosia(),'p C')
pon(4268,'E','Ribalta',seta(piedra,2.013),'p C')
pon(4056,'F','Fleming|Delicias|Apòstol',con(zocalo('ladrillo',ladrillo,pardo)),'p p p G')
pon(4050,'F','Fleming|Xert|Delicias',seta('#efe0ae'),'p p G')
pon(4051,'F','Xert',{muro:[.813,.213,'#6d7276'],reja:[.913,'lamas',gris,2.013],jamba:[.387,1.813,'#6d7276'],hoja:[gris,'lamas',1.713]})
pon(4048,'F','Mohino|Fleming',con(balaustre()),'p p G')
pon(4047,'F','Fleming|Apòstol',barras(cal,'#5f8a70'),'p p G')
pon(4046,'F','Fleming|Xert',barras(cal,gris),'p p G')
pon(4162,'F','Apòstol|Xert',barras(crema,negro))
pon(4041,'F','Xert|Apòstol',con(balaustre('#e9d3c0',['#8f3b34','barras',1.613])),'p p G')
pon(4042,'F','Apòstol',lamas(),'p G')
pon(4045,'E','Apòstol|Mohino',seta(),'p')
pon(4165,'F','Xert|Apòstol',lamas(cal,gris),'p G')
pon(4161,'F','Apòstol|Delicias',barras(crema,'#8a5f48'),'p p G')
pon([4166,4168,4169,4159],'E','Delicias|Apòstol|Ferrandis',barras(),'p')
pon(4167,'F','Delicias|Apòstol|Ferrandis',lamas(cal,'#33507c'),'p p G',{abierto:[[0,.45,.98]]})
pon(4160,'F','Ferrandis',balaustre(crema))
pon(4163,'F','Delicias',celosia(cal,cal,['#5c7f66','lisa',1.813]),'')
pon(4164,'F','Delicias',celosia(crema,crema),'p')
pon([4035,4043],'F','Mohino|Apòstol',zocalo('laja',piedra))
pon(4044,'F','Mohino',con(barras()))
pon(4054,'F','Apòstol',celosia(crema,crema),'p G')
pon([3827,3831],'F','Pobla|Xert|Mohino',tapia(cal,1.413))
pon(3828,'F','Pobla',con(celosia(cal,cal,[negro,'lamas',1.613])),'p p C')
pon(3829,'F','Xert|Fleming',lamas(cal,'#4a4f53'))
pon(3830,'F','Pobla|Xert',balaustre())
pon(3832,'F','Pobla|Mohino|Xert',celosia(cal,'#c4785a'))
pon(3849,'F','Fleming',barras('#d9a95e'))
pon(3956,'F','Xert|Fleming|Mohino',con(celosia(cal,cal,[cal,'barras',1.613])))
pon([3957,3958],'F','Xert|Fleming',con(barras(crema)))
pon(3959,'F','Xert|Fleming',barras())
pon(3967,'F','Pobla|Fleming',lamas('#e2c3ac'))
// Orden en que las mide el generador.
export const fincas=[...vallas.keys()]
