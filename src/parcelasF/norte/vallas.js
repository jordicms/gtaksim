// Cierres de las fincas de F norte: qué muro, qué reja y qué puertas tiene
// cada una y a qué calle abre. La línea y el sitio de cada puerta salen de
// scripts/parcelas-f-norte/lindes.mjs. F: visto en la foto del Catastro.
// E: estimado por las casas iguales de la calle.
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

const T='.'
const roca=(c=piedra)=>[.813,.213,c,'mamposteria']
const malla=(c=cal,h=.387)=>({muro:[h,.213,c],reja:[1.213,'alambre',gris,1.613],hoja:[gris,'alambre',1.613]})

// ── GRUPO 1 · el frente de mar y Mas dels Andreus. A la avenida de Ferrandis
// Salvador ya le pone su valla terrers.js.
pon(4352,'E','Sénia',seta(),'p C')
pon(4354,'F','Palmeral',{...lamas(cal,cal,[cal,'barras',1.613]),muro:[.913,.213,ladrillo,'ladrillo'],jamba:[.387,1.913,ladrillo,tapa,'ladrillo']},'p G')
pon(4355,'F','Palmeral',barras(cal,cal,[cal,'barras',1.613]),'p G')
pon(4487,'F','Sénia|Palmeral',con(barras(cal,cal,[cal,'barras',1.613])),'p p G')
pon(4303,'F','Fondo|Palmeral',celosia('#d8c4a4','#d8c4a4',['#45574e','barras',1.713]),'p p G')
pon(4304,'F',T,lamas('#b4b6b4',cal),'p C')
pon(4305,'F',T,con(barras(cal,'#6a2a38')),'p G')
pon(4306,'F',T,con(barras('#dcdad4',negro,[negro,'lamas',1.813])),'p G')
pon(4307,'F',T,con(barras(cal,negro)),'p G')
pon(4356,'F','Fondo',con(barras('#55585a',negro,[negro,'lamas',1.813])),'p G')
pon(4357,'F','Fondo|Palmeral',barras(cal,cal,[cal,'barras',1.413]),'p p G')
pon(4244,'F','Sigalero',{...celosia(ladrillo,cal),muro:[.813,.213,ladrillo,'ladrillo']},'p G')
pon(4245,'F','Sigalero',con(celosia(ladrillo,cal,[cal,'barras',1.613])),'p p G')
pon(4246,'F','Ribalta',{...barras('#e6d28e',negro,['#7a4534','lamas',1.613]),muro:[1.013,.213,'#e6d28e']},'p G')
pon(4267,'E',T,seta('#e6d3b4'),'p G')
pon(4308,'F',T,lamas(piedra),'p G')
pon(4309,'F','Sigalero',celosia(ladrillo,cal,[cal,'lamasBlancas',1.713]),'p G')
pon(4310,'F','Sigalero',{...lamas(ladrillo),muro:[.913,.213,ladrillo,'ladrillo'],jamba:[.387,1.913,ladrillo,tapa,'ladrillo']},'p G')
pon(4311,'F','Sigalero',seta(cal,1.813),'p C')
pon(4312,'F','Sigalero',con(celosia(cal,cal,['#2f3a34','lisa',1.813])),'p G')
pon(4270,'F','Fondo',con(celosia('#e6d2a2',cal)))
pon([4271,4285],'F','Fondo|Argelita|Palmeral',con(celosia(cal,cal)))
pon(4272,'F','Argelita',{...seta(piedra,1.913),muro:roca('#b9b0a0')})
pon(4273,'F','Argelita',{...barras(piedra,cal),muro:roca('#b9b0a0')})
pon(4276,'F','Argelita',{...lamas(cal,'#7fa89e',['#7a4030','liston',1.913]),jamba:[.513,1.913,cal,tapa]})
pon(4277,'E','Argelita|Fondo',seta(cal,1.913))
pon(4278,'F','Fondo',tapia(cal,1.813,[negro,'lamas',1.913]))
pon([4279,4280,4281],'F','Palmeral',tapia(cal,1.413,[cal,'lisa',1.713]),'p')
pon(4282,'F','Palmeral',tapia('#c9a474',1.513,[cal,'lisa',1.713]),'p')
pon(4283,'F',T,tapia(cal,1.413,[negro,'barras',1.713]),'p')
pon(4284,'F','Palmeral',{...lamas('#dcc690','#6a2a38',['#6a2a38','lamas',1.813]),muro:[.813,.213,'#dcc690','ladrillo'],jamba:[.387,1.913,'#dcc690',tapa,'ladrillo']},'p G')
pon(4288,'F',T,{...con(malla(cal)),reja:[1.213,'alambre','#3f6a55',1.613]},'p G')
pon(4292,'F','Sigalero',seta('#d9cfb8',1.813),'p')
pon(4302,'F','Palmeral',{...tapia(cal,1.513,['#2f4a3e','lamas',1.813])},'p p G')
pon(4372,'E','Palmeral|Fondo',seta(cal,1.813))
pon(4377,'E','Fondo',malla('#c9c3b4'),'C')
pon(4171,'F','Alcora',malla(cal,.613))
pon(4172,'E','Alcora',con(celosia('#e3b0a6',cal)))
pon(4173,'F','Alcora',con(celosia(cal,cal)))
pon(4174,'F','Alcora|Sigalero',seta(piedra,1.713))
pon(4175,'F','Sigalero',con(lamas(cal,cal)))
pon(4176,'F','Sigalero',seta('#e0b48c',1.813))
pon(4177,'E','Sigalero',seta(cal,1.913))
pon(4178,'F','Sigalero',barras('#dfa63f',cal),'p C')
pon(4179,'F','Sigalero',celosia(cal,cal))
pon(4180,'F','Sigalero|Palmeral',con(celosia(cal,cal)))
pon(4181,'F','Palmeral|Sigalero',lamas(cal,cal),'p p C')
pon(4182,'F','Palmeral|Sigalero',lamas('#e4e1d8',cal))
pon(4183,'E','Palmeral',barras(cal,cal))
pon(4184,'F','Palmeral',{...celosia('#7a4534',cal,[cal,'lisa',1.813]),muro:roca('#c9b590'),jamba:[.387,1.913,'#7a4534']})
pon(4185,'F','Andreus|Palmeral',{...balaustre(crema),muro:roca('#c9b590')})
pon(4186,'F','Andreus',barras('#d9b24e',cal,[cal,'barras',1.613]))
pon(4187,'F','Andreus',{...seta(piedra,1.913,['#2f5a3e','lisa',1.913]),muro:roca('#d6cbb0')})
pon([4188,4189],'F','Andreus',{...lamas(cal,cal),muro:[1.013,.213,'#a4917a','mamposteria']},'p')
pon(4190,'E','Andreus',barras(cal,cal))
pon(4242,'F','Palmeral',lamas(cal,cal),'p p G')
pon(4243,'F','Palmeral|Sigalero',con(lamas(cal,cal)),'p p G')
pon(4287,'F','Sigalero',{...lamas(cal,cal),muro:[1.013,.213,piedra,'laja'],jamba:[.387,1.913,piedra,tapa,'laja']})
pon(4301,'F','Sigalero|Palmeral',con(celosia(cal,cal,[cal,'barras',1.613]),1.913),'p p G')
export const fincas=[...vallas.keys()]
