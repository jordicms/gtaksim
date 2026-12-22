// Cierres de las fincas de D · sur: qué muro, qué reja y qué puertas tiene cada
// una y a qué calle abre. La línea y el sitio de cada puerta salen de
// `node scripts/parcelas-d/lindes.mjs sur`. F: fotografía de fachada del
// Catastro. E: estimado con la ortofoto y las casas iguales de la misma calle.
//
// muro [alto, grueso, color, acabado, albardilla], reja [alto, dibujo, color,
// módulo], pilar [ancho, alto, color, remate, forma, paso], seto [alto, ancho,
// tinte], hoja [color, dibujo, alto]. Puertas: p de persona, C de coche, G ancha.
const cal='#f5f3ed',crema='#ece0c8',arena='#ddcfb4',gris='#c9c8c2',hormigon='#b9b8b2',negro='#34383a',antracita='#474c50',pardo='#4a3a30',nogal='#6e4a35',verde='#8fae78',tapa='#e9e6dd',ladrillo='#b5714f'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]
// Entre la avenida y la playa cada villa cierra también sus lados.
const playa=(cps,source,st,puertas='p C')=>pon(cps,source,'Ferrandis',st,puertas,{mar:'p',ciega:true})

// FERRANDIS SALVADOR, lado del mar, de norte a sur
playa(5267,'E',{muro:[1.213,.213,'#d9d5cb'],seto:seto(1.913),jamba:[.413,1.887,'#d9d5cb',tapa],hoja:[cal,'lamasBlancas',1.713]})
playa(5266,'F',{muro:[.713,.213,crema],reja:[1.187,'puntas',negro,1.613],pilar:[.413,2.013,'#b5b0a6',tapa,undefined,4.6],seto:seto(1.787),hoja:[negro,'puntas',1.887]})
playa(5265,'F',{muro:[1.587,.213,cal],pilar:[.413,1.787,cal,tapa,undefined,3.6],jamba:[.413,1.987,cal,tapa],hoja:['#3f6b4f','lamas',1.813]})
playa(5095,'F',{muro:[.887,.213,cal],reja:[.687,'balaustre',cal,1.413],pilar:[.387,1.713,cal,tapa,undefined,4.6],hoja:[cal,'lamasBlancas',1.687]})
playa(5094,'F',{muro:[.813,.213,hormigon],reja:[1.013,'lamas','#6b4a38',2.013],jamba:[.387,2.013,hormigon],hoja:['#6b4a38','lamas',1.887]})
playa(5093,'F',{muro:[1.013,.213,hormigon],reja:[.813,'liston','#6b4a38',1.813],jamba:[.387,2.013,hormigon],hoja:['#6b4a38','liston',1.887]})
playa(5092,'F',{muro:[.913,.213,cal],reja:[.787,'lamas','#7f8f9c',2.013],jamba:[.387,1.887,cal],seto:seto(1.713),hoja:['#7f8f9c','lamas',1.787]})
playa(5091,'F',{muro:[1.213,.213,cal],seto:seto(1.987),jamba:[.387,1.913,cal],hoja:['#8a8e90','lamas',1.787]})
playa([4875,4874],'F',{muro:[1.687,.213,cal],jamba:[.413,1.987,cal],seto:seto(1.913),hoja:['#7a4a34','liston',1.813]})
playa(4872,'F',{muro:[1.313,.213,cal],pilar:[.413,1.613,cal,tapa,undefined,4.8],seto:seto(1.813),hoja:[cal,'lamasBlancas',1.713]})
// Lado de tierra
pon(4982,'F','Frares',{muro:[.813,.213,cal],reja:[.913,'liston',antracita,1.813],jamba:[.413,1.913,cal,tapa],seto:seto(1.813,.513,'#6f8f5a'),hoja:[antracita,'liston',1.787]})
pon(5100,'F','Frares',{muro:[.613,.213,cal],seto:seto(2.113,.713,'#7f9b69'),jamba:[.387,1.913,cal,tapa],hoja:['#a8733f','liston',1.713]},'p G')
pon(4985,'F','Terrers',{muro:[.813,.213,crema],seto:seto(1.713),jamba:[.387,1.713,crema,tapa],hoja:[cal,'lamasBlancas',1.613]})

// FRARES Y CASTELL SUFERA. Las torres cierran la parcela entera.
pon(4980,'F','Frares',{muro:[.713,.213,cal],reja:[.987,'liston','#d9d6cc',1.813],jamba:[.413,1.887,cal],hoja:['#8f9496','barras',1.787]},'p G')
pon(4981,'F','Frares',{muro:[.813,.213,cal],reja:[.887,'lamasBlancas',cal,2.013],jamba:[.413,1.913,cal,tapa],hoja:[cal,'lamasBlancas',1.787]})
pon(4983,'F','Frares|Ferrandis',{muro:[.413,.213,cal],reja:[.787,'barras','#b04a3c',1.413],jamba:[.287,1.413,cal],hoja:['#b04a3c','barras',1.287]},'p G')
pon(4994,'F','Sufera|Frares',{muro:[.813,.213,cal],reja:[.887,'rejilla','#e4e5e2',1.813],jamba:[.387,1.887,cal],hoja:['#6e7a80','lamas',1.787]})
pon(5097,'F','Vila-real|Pasqual',{muro:[.813,.213,crema],reja:[.687,'barras','#f0efea',1.613],pilar:[.313,1.587,crema,tapa,undefined,6],hoja:['#f0efea','barras',1.513]},'p G')
pon(5098,'F','Ferrandis',{muro:[.613,.213,'#d9b57e'],reja:[.987,'calado','#d9b57e',1.213],jamba:[.413,1.813,'#d9b57e',tapa],hoja:[negro,'barras',1.687]},'p G')
pon(5099,'F','Frares|Ferrandis',{muro:[.713,.213,cal],reja:[.813,'lamasBlancas',cal,2.013],jamba:[.387,1.687,cal],seto:seto(1.713),hoja:[cal,'lamasBlancas',1.587]},'p G')
pon(5101,'F','Frares',{muro:[.613,.213,cal],reja:[.813,'calado',cal,1.213],jamba:[.387,1.687,cal,tapa],hoja:[cal,'lamasBlancas',1.587]},'p G')
pon(5103,'F','Frares',{muro:[.913,.213,'#ecd5b1'],reja:[.613,'barras','#2d4f73',1.613],pilar:[.313,1.587,'#ecd5b1',tapa,undefined,6],hoja:['#2d4f73','barras',1.513]},'p G')

// LLUÍS VIVES Y ELS TERRERS
pon(4992,'F','Sufera',{muro:[.613,.213,cal],reja:[.813,'calado',cal,1.213],jamba:[.413,1.713,cal,tapa],hoja:[cal,'barras',1.613]},'p G')
pon(4993,'F','Vives',{muro:[.713,.213,cal],reja:[.913,'barras','#7f93a0',1.613],jamba:[.387,1.813,cal],seto:seto(1.713),hoja:['#7f93a0','barras',1.713]},'p G')
pon(4988,'F','Vives',{muro:[1.113,.213,'#cbb89f'],jamba:[.387,1.713,'#cbb89f',tapa],seto:seto(1.613),hoja:[pardo,'barras',1.613]},'p G')
pon(4987,'F','Terrers',{muro:[.813,.213,'#9a9fa6'],reja:[.887,'lamas','#74434b',2.013],pilar:[.387,1.813,'#9a9fa6','#e6d8b8',undefined,4.4],hoja:['#74434b','lamas',1.787]},'p G')
pon(4989,'F','Terrers',{muro:[1.013,.213,'#c98357','ladrillo'],reja:[.713,'lamas',antracita,2.013],jamba:[.413,1.887,'#c98357'],hoja:['#8b9092','lamas',1.787]})
pon(4984,'F','Ferrandis',{muro:[.613,.213,cal],reja:[.987,'barras','#8d9294',1.613],jamba:[.387,1.713,cal],seto:seto(1.713),hoja:['#8d9294','barras',1.613]},'p G')
pon(4990,'F','Ferrandis',{muro:[1.313,.213,'#6a6d70','mamposteria'],jamba:[.413,1.713,'#6a6d70'],hoja:[antracita,'barras',1.613]},'p G')
pon(4903,'F','Terrers',{muro:[.813,.213,'#a98a6b','mamposteria'],reja:[.713,'celosia',cal,1.213],pilar:[.387,1.713,ladrillo,tapa,undefined,5],hoja:['#59653a','barras',1.613]},'p G')

// VALLET CHORNET Y EL FARO
pon(4902,'F','Terrers',{muro:[.913,.213,cal],reja:[.887,'lamasBlancas',cal,2.013],jamba:[.413,1.987,cal],hoja:[cal,'lamasBlancas',1.887]})
pon(4906,'E','Terrers|Vallet',{muro:[1.013,.213,crema],seto:seto(1.913),jamba:[.387,1.813,crema,tapa],hoja:['#8e9296','lamas',1.713]})
pon(4905,'F','Terrers|Vallet',{muro:[.413,.213,hormigon],reja:[1.313,'lamas',antracita,2.013],jamba:[.387,1.887,hormigon],hoja:[antracita,'lamas',1.787]})
pon(4904,'F','Vallet',{muro:[.713,.213,'#dcc9b4'],reja:[.887,'barras',negro,1.613],pilar:[.387,1.813,ladrillo,tapa,undefined,4.6],hoja:['#8b9092','lamas',1.713]})
pon(4896,'E','Faro|Vallet',{muro:[.713,.213,'#d9bd84'],seto:seto(1.813),jamba:[.387,1.713,'#d9bd84',tapa],hoja:['#2f4a41','barras',1.613]})
pon(4897,'F','Faro',{muro:[.513,.213,'#d8bd8f'],reja:[1.187,'brezo','#5f7f4c',2.013],pilar:[.387,1.887,ladrillo,tapa,undefined,4.4],hoja:['#8d9294','barras',1.713]})
pon(4898,'F','Faro|Vallet',{muro:[.913,.213,crema],reja:[.787,'lamasBlancas',cal,2.013],jamba:[.413,1.887,crema,tapa],hoja:['#dcdcd6','lamasBlancas',1.787]})
pon(4899,'F','Faro|Vallet',{muro:[1.587,.213,hormigon],jamba:[.413,1.987,hormigon],hoja:[antracita,'lamas',1.887]})
pon(4900,'F','Faro|Vallet',{muro:[.613,.213,cal],seto:seto(2.013,.713),jamba:[.387,1.813,cal,tapa],hoja:['#8a5a3a','liston',1.713]})

// JAUME I, entre el Faro y la glorieta
pon(4901,'F','Vallet|Jaume',{muro:[.713,.213,crema],reja:[1.013,'perforada','#8f9496',2.013],jamba:[.387,1.913,crema],hoja:['#8f9496','lisa',1.787]})
pon(4907,'F','Vallet',{muro:[.713,.213,crema],reja:[1.013,'perforada','#8f9496',2.013],jamba:[.387,1.913,crema],hoja:['#8f9496','lisa',1.787]})
pon(4908,'F','Jaume',{muro:[.713,.213,crema],reja:[1.013,'perforada','#8f9496',2.013],jamba:[.387,1.913,crema],hoja:['#8f9496','lisa',1.787]})
pon(4895,'F','Jaume|Vallet',{muro:[.713,.213,'#b0533f'],reja:[.813,'ovalos','#efe8d6',1.213],jamba:[.413,1.713,'#efe8d6',tapa],hoja:['#7d3b34','barras',1.613]},'p G')
pon(4909,'F','Terrers|Jaume',{muro:[1.313,.213,'#c2ab8a','mamposteria'],jamba:[.413,1.813,'#c2ab8a',tapa],seto:seto(1.813),hoja:[cal,'lamasBlancas',1.713]})
pon(4910,'F','Jaume',{muro:[1.013,.213,cal],seto:seto(1.913),jamba:[.387,1.813,cal],hoja:['#8a4e32','liston',1.713]})
pon(4911,'F','Jaume',{muro:[.813,.213,crema],reja:[.787,'lamasBlancas',cal,2.013],pilar:[.387,1.713,crema,tapa,undefined,5],hoja:['#8f9496','lamas',1.687]},'p G')
pon(4913,'F','Albacete',{muro:[.613,.213,cal],seto:seto(1.913),jamba:[.387,1.713,cal],hoja:[cal,'barras',1.613]},'p@.8 C')
pon(4914,'F','Pasqual|Jaume',{muro:[.813,.213,'#d8c3a5','ladrillo'],reja:[.913,'puntas',negro,1.613],pilar:[.387,1.913,'#d8c3a5',tapa,undefined,4.6],hoja:[negro,'puntas',1.813]})
pon([4912,4915,4916],'F','Albacete|Jaume',{muro:[1.113,.213,cal],seto:seto(1.987),jamba:[.413,1.887,cal],hoja:['#4a382e','liston',1.787]})
pon(4917,'F','Albacete',{muro:[.813,.213,'#a59a8b','laja'],reja:[.913,'lamas',antracita,2.013],jamba:[.413,1.913,'#a59a8b'],hoja:[antracita,'lamas',1.813]})

// SANT PASQUAL, JAUME I Y ALBACETE, al norte de la glorieta
pon(4998,'E','Pasqual|Jaume',{muro:[1.213,.213,cal],seto:seto(1.913),jamba:[.387,1.813,cal],hoja:['#8f9496','lamas',1.713]})
pon(4999,'F','Frares|Pasqual|Jaume',{muro:[.813,.213,'#8fa9c0'],reja:[.887,'lamas','#c3c7c4',2.013],jamba:[.413,1.887,'#8fa9c0'],hoja:['#8f9496','lamas',1.787]},'p G')
pon(5001,'E','Albacete|Jaume',{muro:[.913,.213,crema],reja:[.713,'barras',cal,1.613],pilar:[.387,1.713,crema,tapa,undefined,5],hoja:[cal,'barras',1.613]})
pon(5106,'F','Pasqual|Jaume',{muro:[.713,.213,cal],reja:[.813,'celosia',cal,1.213],pilar:[.387,1.713,cal,tapa,undefined,5],hoja:['#5a3b2c','liston',1.613]})
pon(5107,'E','Jaume',{muro:[.813,.213,cal],reja:[.713,'barras','#8a3f35',1.613],jamba:[.387,1.713,cal,tapa],seto:seto(1.713),hoja:['#8a3f35','barras',1.613]},'p G')
pon(5096,'E','Jaume',{muro:[.913,.213,'#a59c8f','laja'],seto:seto(1.813),jamba:[.387,1.713,cal],hoja:['#7a4a34','liston',1.613]})
pon(5029,'F','Albacete',{muro:[.713,.213,cal],reja:[1.087,'perforada',negro,1.813],jamba:[.413,1.987,cal],hoja:[negro,'lamas',1.887]})
pon([5030,5031,5032],'F','Albacete',{muro:[.813,.213,cal],reja:[.713,'barras',negro,1.613],pilar:[.387,1.713,cal,tapa,undefined,4.8],hoja:[cal,'lamasBlancas',1.613]})
pon([5033,5034],'F','Albacete|Frares',{muro:[.613,.213,cal],seto:seto(2.013,.713,'#6f8f5a'),jamba:[.387,1.813,cal,tapa],hoja:[nogal,'liston',1.713]})

// FRARES Y QUATRE VENTS
const dosConjuntos={muro:[.713,.213,crema],reja:[.887,'puntas','#f0efea',1.613],jamba:[.387,1.787,crema,tapa],pilar:[.387,1.687,crema,tapa,undefined,5.4],hoja:['#f0efea','lamasBlancas',1.687]}
pon([5036,5049],'F','Quatre|Frares',dosConjuntos,'p G')
pon(5040,'F','Quatre',{muro:[.713,.213,cal],reja:[.887,'lamasBlancas',cal,2.013],jamba:[.387,1.787,cal],hoja:[cal,'lamasBlancas',1.687]},'p G')
pon(5035,'F','Frares',{muro:[.913,.213,arena],seto:seto(1.913),jamba:[.413,1.813,arena,tapa],hoja:[pardo,'liston',1.713]})

export const fincas=[...vallas.keys()]
