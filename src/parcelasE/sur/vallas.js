// Cierres de las fincas de E sur: qué muro, qué reja y qué puertas tiene cada
// una y a qué calle abre. La línea y el sitio de cada puerta salen de
// scripts/parcelas-e-sur/lindes.mjs. F: visto en la foto del Catastro de 2017 o
// en vistas de calle de 2024. E: estimado por las casas iguales de la calle.
// Los locales, el hotel y la obra del paseo conservan los suyos.
//
// `otra` da un segundo cierre a los frentes de esa calle.
// `abierto` deja el hueco de un camino o de una visita que entra en la finca: [frente, desde, hasta].
//
// Mismas piezas que parcelasC/casco/vallas.js.
const cal='#f8f6f0',crema='#ece0c8',arena='#ddcfb4',hormigon='#b9b8b2',negro='#34383a',pardo='#4a3a30',nogal='#8a6040',gris='#8d9193',verde='#a9c492',tapa='#e9e6dd',piedra='#dcc8a2',ladrillo='#b67a63'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]

// LA PUNTA, FERROCARRIL y VICENT FUENTES · casilla -5,10.
pon(4406,'F','Ferrocarril|Punta|Fuentes',{muro:[.813,.313,piedra,'laja'],reja:[.713,'balaustre',cal,1.413],pilar:[.413,1.713,piedra,tapa,undefined,5],seto:seto(1.913),hoja:['#5b5f61','lamas',1.687]},'p p C')
pon(4408,'F','Punta',{muro:[.913,.213,cal],reja:[.687,'celosia',cal,1.213],pilar:[.387,1.713,cal,tapa,undefined,5],seto:seto(1.813),hoja:[cal,'lamasBlancas',1.613]},'p p C',{abierto:[[3,.15,.62],[2,.301,.345],[0,.407,.463]]})
pon(4446,'F','Fuentes',{muro:[.813,.213,crema],reja:[.787,'barras',cal,1.613],pilar:[.413,1.787,ladrillo,tapa,undefined,5],seto:seto(1.713),hoja:['#6d7173','lamas',1.713]},'p p C')
pon(4447,'F','Fuentes',{muro:[1.313,.213,'#e2c88c'],pilar:[.387,1.587,'#e2c88c',tapa,undefined,5],hoja:[negro,'barras',1.613]},'p p C')

// LA PUNTA, JAUME ROIG y COLUMBRETES · casilla -4,10.
pon(4411,'F','Punta|Jaume',{muro:[.713,.313,piedra,'laja'],reja:[.713,'barras','#4d6a55',1.613],jamba:[.387,1.713,cal,tapa],seto:seto(1.813),hoja:['#4d6a55','barras',1.613]})
pon(4412,'F','Punta',{muro:[.613,.313,'#cbbb9c','laja'],reja:[1.213,'liston','#b3935f',1.913],pilar:[.413,2.013,'#cbbb9c',undefined,undefined,7],jamba:[.613,2.213,'#cbbb9c','#cbbb9c'],hoja:[negro,'barras',1.913]})
pon(4413,'F','Jaume',{muro:[.913,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(1.813),hoja:[pardo,'liston',1.587]})
pon(4414,'F','Roig',{muro:[.987,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(1.987,.713,'#b7a0b0'),hoja:[cal,'lamasBlancas',1.613]})
pon(4415,'F','Roig',{muro:[1.213,.213,cal],pilar:[.387,1.587,cal,'#b9583c',undefined,5],hoja:[negro,'barras',1.587]})
pon(4416,'F','Roig',{muro:[.387,.213,cal],reja:[.813,'celosia',cal,1.213],pilar:[.513,1.387,'#c07f60',undefined,undefined,7],hoja:['#6f8a76','barras',1.387]},'C')
pon(4417,'F','Roig|Columbretes',{muro:[.813,.313,piedra,'laja'],reja:[.913,'lamas',negro,2.013],jamba:[.413,1.813,piedra],hoja:[negro,'lamas',1.713]})
pon(4419,'F','Roig|Punta',{muro:[.613,.313,cal],pilar:[.413,1.787,cal,undefined,undefined,3.6],seto:seto(1.713),hoja:[cal,'lamasBlancas',1.613]})
pon(4420,'F','Roig',{muro:[.513,.313,cal],pilar:[.413,1.713,cal,undefined,undefined,3.8],seto:seto(1.587),hoja:['#4d6a55','barras',1.613]})
pon(4421,'F','Roig',{muro:[.813,.213,cal],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,cal,tapa,undefined,4.6],seto:seto(1.713),hoja:[negro,'barras',1.613]})
pon(4422,'F','Roig',{muro:[.913,.213,crema],reja:[.787,'barras',negro,1.613],pilar:[.413,1.813,crema,'#c98d6a',undefined,5],hoja:[negro,'barras',1.713]})
pon(4424,'F','Columbretes',{muro:[.813,.213,cal],reja:[.987,'lamas','#3b4046',2.013],jamba:[.387,1.913,cal],hoja:['#3b4046','lamas',1.787]})
pon(4425,'F','Columbretes',{muro:[.913,.313,'#b8a58a','laja'],reja:[.787,'lamas','#6b4a36',2.013],jamba:[.413,1.787,'#b8a58a'],hoja:['#6b4a36','lamas',1.687]})
pon(4426,'F','Columbretes',{muro:[.813,.213,cal],reja:[.687,'balaustre',cal,1.413],pilar:[.387,1.613,cal,tapa,undefined,5],hoja:[pardo,'liston',1.587]})
pon(4427,'F','Columbretes',{muro:[.913,.313,'#b8a58a','laja'],reja:[.713,'lamasBlancas',cal,2.013],jamba:[.413,1.713,cal],hoja:[cal,'lamasBlancas',1.613]})
pon(4428,'F','Columbretes|Punta',{muro:[.787,.213,cal],reja:[.813,'celosia',cal,1.213],pilar:[.387,1.713,cal,tapa,undefined,4.6],hoja:[negro,'lamas',1.613]})
pon(4430,'F','Xivert|Jaume',{muro:[.913,.213,'#d9aa9d'],reja:[.613,'balaustre',cal,1.413],pilar:[.387,1.613,'#d9aa9d',tapa,undefined,5],seto:seto(1.713),hoja:[negro,'barras',1.587]},'p p C',{abierto:[[9,0,.06],[4,.465,.57]],otra:['Jaume',{muro:[.813,.313,piedra,'laja'],reja:[.787,'lamasBlancas',cal,2.013],jamba:[.413,1.787,cal],hoja:[cal,'lamasBlancas',1.613]}]})
pon(4431,'F','Columbretes|Xivert',{muro:[.913,.213,'#d9aa9d'],reja:[.613,'balaustre',cal,1.413],pilar:[.387,1.613,'#d9aa9d',tapa,undefined,5],seto:seto(1.713),hoja:[negro,'barras',1.587]},'p p C')

// JAUME I y ALMENARA · casilla -3,10.
pon(4527,'F','Jaume',{muro:[1.313,.213,cal],jamba:[.387,1.713,cal,tapa],hoja:['#7a5138','liston',1.613]})
pon(4529,'F','Jaume',{muro:[1.587,.213,'#e4ebf0'],jamba:[.387,1.713,'#e4ebf0',tapa],hoja:[negro,'lamas',1.613]})
pon(4530,'F','Jaume',{muro:[.813,.213,crema],reja:[.913,'lamas','#463c37',2.013],jamba:[.413,1.913,cal],hoja:['#463c37','lamas',1.787]})
pon(4531,'F','Jaume',{muro:[1.013,.213,cal],reja:[.687,'lamas','#4a4f53',2.013],jamba:[.387,1.787,cal],hoja:['#4a4f53','lamas',1.687]})
pon(4532,'F','Jaume',{muro:[.987,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(1.913),hoja:[cal,'lamasBlancas',1.613]})
pon(4533,'E','Almenara',{muro:[.713,.213,crema],reja:[.713,'balaustre',cal,1.413],pilar:[.387,1.613,crema,tapa,undefined,5],seto:seto(1.787),hoja:[cal,'barras',1.587]})
pon(4534,'E','Almenara',{muro:[.813,.313,piedra,'laja'],reja:[.713,'barras',negro,1.613],pilar:[.413,1.713,cal,tapa,undefined,5],seto:seto(1.787),hoja:[negro,'barras',1.613]},'p C',{abierto:[[1,.35,.61]]})
pon(4535,'E','Almenara',{muro:[.813,.213,ladrillo,'ladrillo'],jamba:[.387,1.713,ladrillo,tapa],seto:seto(1.913),hoja:[pardo,'liston',1.613]})
pon(4536,'F','Almenara|Columbretes',{muro:[.387,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(1.913,.713),hoja:[negro,'barras',1.613]})
pon(4606,'F','Columbretes|Almenara|Algimia',{muro:[.813,.213,'#cfae7c'],reja:[.787,'barras','#7d2b34',1.613],pilar:[.387,1.713,'#cfae7c',tapa,undefined,5],seto:seto(1.813),hoja:['#7d2b34','barras',1.613]},'p p G')
pon(4607,'F','Almenara',{muro:[.913,.213,'#e2d29a'],reja:[.613,'celosia',cal,1.213],pilar:[.387,1.613,'#e2d29a',tapa,undefined,5],hoja:['#6b4a36','lamas',1.587]},'p G')
pon(4608,'F','Punta',{muro:[.787,.213,cal],reja:[.687,'liston','#c39a63',1.813],pilar:[.387,1.587,cal,tapa,undefined,4.8],hoja:['#c39a63','liston',1.613]},'p G')
pon(4609,'F','Punta',{muro:[.713,.213,cal],reja:[.887,'celosia',cal,1.213],pilar:[.387,1.713,cal,tapa,undefined,4.8],hoja:[cal,'barras',1.613]},'p G')
pon(4610,'F','Algimia',{muro:[.813,.213,hormigon],reja:[.787,'barras',gris,1.613],jamba:[.387,1.713,hormigon],hoja:[gris,'barras',1.613]},'p G')
pon(4611,'F','Algimia',{muro:[.387,.213,'#c9b79c'],jamba:[.387,1.613,cal],seto:seto(1.913,.713),hoja:['#6f8a76','barras',1.587]},'p')
pon(4612,'F','Punta|Algimia|Sagunt',{muro:[.813,.213,crema],reja:[.787,'barras',cal,1.613],pilar:[.387,1.713,crema,tapa,undefined,6],hoja:[negro,'barras',1.613]},'p p G')
pon(4642,'F','Punta',{muro:[.387,.213,cal],jamba:[.613,1.713,cal,tapa],seto:seto(1.913,.713),hoja:[cal,'lamasBlancas',1.613]})
pon(4643,'F','Punta',{muro:[.913,.313,piedra,'laja'],reja:[.613,'barras',negro,1.613],pilar:[.487,1.813,piedra,tapa,undefined,5.4],seto:seto(1.787),hoja:['#7a5138','liston',1.613]})
pon(4644,'F','Punta',{muro:[1.813,.213,cal],hoja:['#4a4f53','lamas',1.787]})
pon(4645,'F','Punta',{muro:[.987,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(1.813),hoja:['#7a5138','liston',1.613]})
pon(4649,'F','Jaume|Punta',{muro:[.913,.213,ladrillo,'ladrillo'],reja:[.713,'lamasBlancas',cal,2.013],jamba:[.413,1.787,ladrillo,tapa],hoja:['#a58ab0','lamas',1.687]})
pon(4652,'F','Almenara',{muro:[.813,.213,crema],reja:[.787,'celosia','#d6a47f',1.213],pilar:[.387,1.713,crema,tapa,undefined,4.8],hoja:[negro,'lamas',1.613]},'p p')
pon(4653,'F','Almenara',{muro:[.813,.213,cal],reja:[.687,'balaustre',crema,1.413],pilar:[.387,1.613,cal,tapa,undefined,4.8],hoja:[cal,'barras',1.587]},'p p')
pon(4654,'F','Punta',{muro:[.813,.213,cal],reja:[.687,'balaustre',cal,1.413],jamba:[.387,1.713,cal,tapa],seto:seto(1.813),hoja:[cal,'lamasBlancas',1.613]})
pon(4655,'F','Punta|Almenara',{muro:[.813,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(2.187,.713),hoja:[cal,'lamasBlancas',1.613]},'p')
pon(4656,'F','Almenara',{muro:[.813,.213,cal],reja:[.687,'balaustre',crema,1.413],pilar:[.387,1.613,cal,tapa,undefined,4.8],hoja:[cal,'barras',1.587]},'p p')

// LA PUNTA y FERRANDIS SALVADOR · casilla -2,10.
pon(4614,'F','Punta',{muro:[.813,.213,'#e2cb78'],reja:[.687,'barras',negro,1.613],pilar:[.387,1.687,'#e2cb78',tapa,undefined,5],seto:seto(1.813),hoja:[negro,'barras',1.613]},'p G')
pon(4626,'F','Punta',{muro:[.813,.213,hormigon],reja:[.987,'barras','#8a8f92',1.613],jamba:[.387,1.813,hormigon],seto:seto(1.513),hoja:['#4a4f53','lamas',1.713]},'p G')
pon(4638,'F','Punta',{muro:[.387,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(1.913,.713),hoja:[pardo,'liston',1.613]})
pon(4639,'F','Punta',{muro:[1.013,.213,cal],reja:[.613,'barras','#7d9b86',1.613],jamba:[.387,1.713,cal],hoja:[gris,'lamas',1.687]})
pon(4640,'F','Punta',{muro:[.913,.213,cal],reja:[.687,'barras',cal,1.613],pilar:[.387,1.713,cal,tapa,undefined,5.4],hoja:[cal,'barras',1.613]},'p G')
pon(4641,'F','Punta',{muro:[1.713,.213,cal],hoja:[nogal,'liston',1.687]})
// Orden en que las mide el generador.
export const fincas=[...vallas.keys()]
