// Cierres de las fincas de D · Ametlers y Cervantes: qué muro, qué reja y qué
// puertas tiene cada una y a qué calle abre. La línea y el sitio de cada puerta
// salen de scripts/parcelas-d/lindes.mjs. F: visto en vistas de calle de
// noviembre de 2024 o en la foto del Catastro. E: estimado por las casas
// iguales de la misma calle.
//
// Mismas piezas que parcelasC/casco/vallas.js. Las tapias de Ferrandis Salvador
// ya están medidas en src/survey.js y no se repiten aquí.
const cal='#f8f6f0',crema='#ece0c8',arena='#ddcfb4',gris='#c9c8c2',hormigon='#b9b8b2',negro='#34383a',pardo='#4a3a30',verde='#a9c492',tapa='#e9e6dd',piedra='#dcc8a2'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]
const rustico={muro:[.787,.213,cal],reja:[.687,'barras',negro,1.613],pilar:[.413,1.787,cal,tapa,undefined,4.4],seto:seto(1.913),hoja:[negro,'barras',1.713]}

// CERVANTES, VILA-REAL y FERRANDIS · bloques de apartamentos.
pon(5159,'F','Cervantes',{muro:[.913,.213,'#dccbb0'],reja:[.713,'calado','#efe6d2',1.213],pilar:[.387,1.813,'#dccbb0',tapa,undefined,4.6],hoja:[negro,'barras',1.713]},'p G')
pon(5160,'F','Vila',{muro:[.613,.313,piedra,'laja'],reja:[1.013,'celosia',cal,1.213],pilar:[.387,1.813,'#c99a4e',tapa,undefined,5],hoja:[negro,'barras',1.713]},'p G')
pon(5161,'F','Vila',{muro:[1.013,.213,cal],reja:[.787,'lamasBlancas',cal,2.013],jamba:[.413,1.913,cal],seto:seto(1.913),hoja:[cal,'lamasBlancas',1.787]},'p G')
pon(5162,'F','Cervantes|Vila',{muro:[.813,.213,crema],reja:[.787,'barras','#7d2b34',1.613],pilar:[.387,1.713,crema,tapa,undefined,5.2],seto:seto(1.813),hoja:['#7d2b34','barras',1.687]},'p G')
pon(5157,'F','Cervantes',{muro:[.813,.213,cal],reja:[.787,'celosia','#efe2c8',1.213],pilar:[.387,1.713,cal,tapa,undefined,4.6],hoja:[cal,'lamasBlancas',1.687]},'p G')
pon(5158,'F','Cervantes',{muro:[.813,.213,cal],reja:[.787,'celosia','#efe2c8',1.213],pilar:[.387,1.713,gris,tapa,undefined,4.6],hoja:[negro,'lamas',1.687]},'p G')
pon(5104,'F','Vila',{muro:[.813,.213,cal],reja:[.887,'lamas','#6b5140',2.013],jamba:[.413,1.813,cal],hoja:['#6b5140','lamas',1.713]},'p G')

pon(5277,'F','Cervantes',{muro:[.713,.213,cal],reja:[.813,'liston','#8d7d6b',1.813],jamba:[.387,1.713,cal],seto:seto(1.913),hoja:['#8d7d6b','liston',1.687]})

// VILA-REAL 16 a 26 · hilera de tapias blancas con verja verde.
const hilera={muro:[.987,.187,cal],reja:[.613,'barras','#3f6b52',1.613],jamba:[.313,1.713,cal,tapa],hoja:['#3f6b52','barras',1.587]}
pon([5164,5165,5166,5167,5168,5169],'F','Vila',hilera,'p')
pon([5170,5171],'E','Vila|Jaume',hilera,'p')
pon(5163,'F','Vila|Serra',{muro:[.613,.213,cal],jamba:[.387,1.613,cal],seto:seto(1.613),hoja:[pardo,'liston',1.587]},'p G')
pon(5172,'F','Cervantes|Serra|Pasqual',{muro:[.713,.213,cal],reja:[.813,'lamasBlancas',cal,2.013],jamba:[.387,1.713,cal],seto:seto(1.787),hoja:[cal,'lamasBlancas',1.613]},'p p G')

// JAUME I, SERRA DE LES SANTES y ALBACETE.
pon(4995,'F','Ametlers|Serra|Albacete',{muro:[.813,.213,crema],reja:[.887,'lamas','#d9c7a4',2.013],jamba:[.413,1.813,crema],hoja:['#d9c7a4','lamas',1.713]},'p p G')
pon(5000,'E','Albacete|Jaume',{muro:[.813,.213,crema],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,crema,tapa,undefined,5],hoja:[negro,'barras',1.613]},'p G')
pon(5002,'F','Serra|Ametlers',{muro:[1.013,.213,crema],reja:[.713,'liston','#5b3d2c',1.813],jamba:[.413,1.887,crema],hoja:['#5b3d2c','liston',1.787]},'p C')
pon(5025,'F','Ametlers|Albacete',{muro:[.613,.213,cal],reja:[.987,'lamasBlancas',cal,2.013],jamba:[.387,1.813,cal],seto:seto(2.187),hoja:[cal,'lamasBlancas',1.687]})
pon(5027,'E','Albacete',{muro:[.813,.213,cal],reja:[.613,'celosia',cal,1.213],pilar:[.387,1.613,cal,tapa,undefined,4.8],hoja:[cal,'lamasBlancas',1.587]})
pon(5028,'F','Albacete',{muro:[1.013,.313,piedra,'laja'],reja:[.413,'balaustre',cal,1.413],jamba:[.413,1.713,'#cdb893'],seto:seto(1.987),hoja:[pardo,'liston',1.687]},'p')
pon(5059,'E','Cervantes|Romerets',{muro:[.813,.213,'#d9a07c'],reja:[.713,'barras',cal,1.613],pilar:[.387,1.713,'#d9a07c',tapa,undefined,4.8],seto:seto(1.787),hoja:[cal,'barras',1.613]})
pon(5060,'F','Ametlers',{muro:[.813,.213,cal],reja:[.987,'alambre',cal,1.613],jamba:[.413,1.887,cal],hoja:[cal,'lamasBlancas',1.787]})
pon(5179,'E','Jaume|Cervantes',{muro:[.987,.213,cal],seto:seto(1.913),jamba:[.387,1.787,cal,tapa],hoja:['#7a3c2c','liston',1.687]})
pon(5181,'E','Cervantes',{muro:[.913,.213,cal],reja:[.713,'liston','#9a6f48',1.813],pilar:[.413,1.787,'#a87862',tapa,undefined,5],seto:seto(1.813),hoja:['#9a6f48','liston',1.687]})
pon(5182,'F','Cervantes',{muro:[.613,.213,cal],reja:[1.013,'brezo','#8b6f50',1.813],jamba:[.413,1.887,cal],seto:seto(1.987),hoja:['#8d9193','lamas',1.787]})

// CERVANTES, acera norte, y ROMERETS.
pon(5011,'E','Romerets|Cervantes',{muro:[.813,.213,'#dcc79a'],reja:[.787,'barras',cal,1.613],pilar:[.387,1.713,'#dcc79a',tapa,undefined,5],seto:seto(1.813),hoja:[cal,'lamasBlancas',1.687]})
pon(5012,'F','Cervantes',{muro:[.613,.213,cal],reja:[1.013,'lamasBlancas',cal,2.013],jamba:[.413,1.813,cal],hoja:[cal,'lamasBlancas',1.713]})
pon(5013,'E','Cervantes',{...rustico,hoja:['#6d2f33','liston',1.713]})
pon(5015,'F','Cervantes',{muro:[1.413,.213,'#dcc9a0'],pilar:[.387,1.613,'#dcc9a0',tapa,undefined,3.2],hoja:[negro,'barras',1.613]},'C')
pon(5016,'F','Cervantes',{muro:[.613,.213,cal],jamba:[.413,1.713,cal,tapa],seto:seto(1.987),hoja:[negro,'barras',1.713]})
pon(5051,'E','Cervantes',{muro:[.987,.213,crema],seto:seto(1.813),jamba:[.387,1.713,crema,tapa],hoja:[cal,'barras',1.613]})

// CERVANTES, acera sur.
const lisa={muro:[1.013,.213,cal],reja:[.613,'celosia',cal,1.213],pilar:[.387,1.713,cal,tapa,undefined,4.8],hoja:[pardo,'liston',1.687]}
pon(5053,'E','Cervantes',{...lisa,seto:seto(1.913)})
pon(5054,'E','Cervantes',lisa)
pon(5055,'E','Cervantes',{muro:[.813,.313,piedra,'laja'],jamba:[.413,1.787,'#d2c3a4'],seto:seto(1.913),hoja:[pardo,'liston',1.687]})
pon(5056,'F','Cervantes',{muro:[1.213,.213,'#a5686a'],jamba:[.387,1.713,'#a5686a',tapa],hoja:[cal,'lamasBlancas',1.613]})
pon(5057,'E','Cervantes',{muro:[.987,.213,'#c08a88'],reja:[.613,'barras',cal,1.613],pilar:[.387,1.713,'#c08a88',tapa,undefined,4.8],seto:seto(1.713),hoja:[cal,'barras',1.613]})
pon(5058,'F','Cervantes',{muro:[.713,.213,'#cfc8ba'],reja:[1.013,'lamasBlancas',cal,2.013],jamba:[.413,1.887,'#cfc8ba'],hoja:[cal,'lamasBlancas',1.787]})

// AMETLERS, acera norte.
pon(5061,'F','Ametlers',{muro:[1.213,.213,gris],jamba:[.413,1.913,gris],hoja:[negro,'lisa',1.787]})
pon(5062,'E','Ametlers',{...lisa,seto:seto(1.813)})
pon(5063,'E','Ametlers',{muro:[.987,.213,cal],reja:[.613,'balaustre',cal,1.413],pilar:[.387,1.713,cal,tapa,undefined,4.8],hoja:[cal,'lamasBlancas',1.613]})
pon(5064,'F','Ametlers',{muro:[1.013,.313,piedra,'laja'],reja:[.787,'lamas',negro,2.013],jamba:[.413,1.887,'#cbb48c'],hoja:[pardo,'lamas',1.787]})
pon(5065,'E','Ametlers',{muro:[.987,.213,cal],reja:[.713,'lamasBlancas',cal,2.013],jamba:[.413,1.787,cal],seto:seto(1.813),hoja:[cal,'lamasBlancas',1.687]})
pon(5066,'F','Ametlers',{muro:[1.013,.213,arena],seto:seto(1.987),jamba:[.387,1.813,cal],hoja:['#a8383a','liston',1.587]})

// AMETLERS, acera sur.
pon(5019,'E','Ametlers',{muro:[1.213,.213,arena],jamba:[.387,1.813,arena,tapa],seto:seto(1.987),hoja:[pardo,'liston',1.713]})
pon(5020,'F','Ametlers',{muro:[1.213,.213,'#bdb9ad'],reja:[.413,'celosia',cal,1.213],pilar:[.387,1.813,'#bdb9ad',tapa,undefined,4.8],hoja:['#a8383a','liston',1.587]})
pon(5021,'E','Ametlers',lisa)
pon(5022,'E','Ametlers',{...lisa,hoja:['#8a3a38','liston',1.687]})
pon(5023,'F','Ametlers',{muro:[.987,.313,piedra,'laja'],reja:[.787,'lamasBlancas',cal,2.013],jamba:[.413,1.887,'#cbb48c'],hoja:[cal,'lamasBlancas',1.787]})
pon(5024,'F','Ametlers',{muro:[1.213,.213,'#bab5a8'],reja:[.413,'ovalos',cal,1.213],pilar:[.387,1.813,'#bab5a8',tapa,undefined,4.8],hoja:[pardo,'liston',1.713]})
pon(5018,'E','Ametlers|Ferrocarril',{muro:[.413,.213,hormigon],reja:[1.413,'alambre','#9aa09c',1.613],jamba:[.287,1.913,hormigon],hoja:['#9aa09c','alambre',1.787]},'C')

// ALBACETE y QUATRE VENTS.
pon(5026,'F','Albacete',{muro:[.513,.213,cal],jamba:[.387,1.713,cal,tapa],seto:seto(1.913,.713),hoja:[negro,'barras',1.713]})
pon(5039,'F','Quatre',{muro:[.813,.213,cal],reja:[.813,'lamasBlancas',cal,2.013],pilar:[.387,1.713,cal,tapa,undefined,5.2],hoja:[cal,'lamasBlancas',1.687]},'C p C p C p C')
pon(5041,'E','Quatre',{muro:[.987,.213,cal],reja:[.613,'celosia',cal,1.213],pilar:[.387,1.713,cal,tapa,undefined,5],hoja:[pardo,'liston',1.613]},'C C')
pon(5042,'F','Quatre',{muro:[.913,.213,'#bdb7aa'],reja:[.813,'lamasBlancas',cal,2.013],jamba:[.413,1.887,'#bdb7aa'],seto:seto(1.813),hoja:[cal,'lisa',1.787]},'C p C p C')
pon(5050,'F','Quatre',{muro:[.713,.213,'#e4cf9e'],reja:[.687,'lamasBlancas',cal,2.013],pilar:[.387,1.587,'#e4cf9e',tapa,undefined,4.6],hoja:[cal,'lisa',1.587]},'C p C p C p C p C')

export const fincas=[...vallas.keys()]
