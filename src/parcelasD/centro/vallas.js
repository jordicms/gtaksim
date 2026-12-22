// Cierres de las fincas de D · centro: muro, reja, seto y puertas, y a qué
// calle abren. La línea y el sitio de cada puerta salen de
// scripts/parcelas-d/lindes.mjs. F: vista de calle de noviembre de 2024 o foto
// de Catastro de 2017. E: estimado con la ortofoto de 2024 y las fincas de al
// lado; Castell de Miravet es un camino sin vista de calle.
//
// muro [alto, grueso, color, acabado, albardilla], reja [alto, dibujo, color,
// módulo], pilar [ancho, alto, color, remate, forma, paso], seto [alto, ancho,
// tinte], hoja [color, dibujo, alto]. Puertas: p de persona, C de coche, G
// ancha; @ dice en qué punto del frente. lados: otro cierre en otra calle.
// abierto: [frente, desde, hasta] sin valla, en partes del largo.
const cal='#f3f1ea',crema='#e9dcc2',arena='#dccbab',gris='#c6c5c0',negro='#34383a',grafito='#666c70',pardo='#4d3a30',tapa='#e9e6dd',verde='#94ad7c'
const piedra='#e2d1ad',salmon='#dfa584'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]
const jamba=(c=cal,h=1.913,w=.413)=>[w,h,c,tapa]
const blanco=[cal,'lamasBlancas',1.813]

// FERRANDIS SALVADOR, lado del mar. Hacia la playa, muro bajo con barandilla
// estimado con la ortofoto: no hay vista de calle desde la arena.
const playa={Passeig:{muro:[.813,.213,cal],reja:[.613,'barras','#a9adad',1.813],hoja:[cal,'barras',1.513]}}
pon(5662,'F','Ferrandis',{muro:[.187,.213,gris],reja:[1.787,'lamas',grafito,2.413],jamba:[.187,1.987,grafito],hoja:[grafito,'lamas',1.887]},'p C@.8',{lados:playa})
pon(5663,'F','Ferrandis',{muro:[.787,.213,'#e9e3d3'],reja:[.713,'brezo',pardo,1.813],pilar:[.587,1.613,'#b39a78',tapa,undefined,4.4],hoja:[grafito,'barras',1.613]},'C@.45',{lados:playa})
pon(5664,'F','Ferrandis',{muro:[.513,.313,'#d2b899','mamposteria'],reja:[1.087,'lamasBlancas',cal,2.013],pilar:[.513,1.713,'#b0977a',tapa,undefined,4.6],hoja:[cal,'lamasBlancas',1.613]},'C@.68 p',{lados:playa})
pon(5665,'F','Ferrandis',{muro:[.587,.213,cal],pilar:[.387,1.313,cal,tapa,undefined,3.9],seto:seto(1.913,.713),jamba:[.413,1.413,cal,tapa],hoja:[cal,'barras',1.387]},'p@.45 C',{lados:playa})
pon(5666,'F','Ferrandis',{muro:[.187,.213,gris],reja:[1.513,'barras','#a9adad',1.813],jamba:[.187,1.713,'#8d9192'],hoja:['#9ea3a4','barras',1.687]},'',{abierto:[[0,.45,.75]]})
// Lado de tierra.
pon(5276,'F','Ferrandis',{muro:[.413,.213,cal],pilar:[.213,.987,cal,undefined,undefined,3.4],seto:seto(1.713,.713,'#86a268'),jamba:[.413,1.413,cal,tapa],hoja:['#8d9395','puntas',1.413]},'C p')
pon(5275,'F','Ferrandis',{muro:[.587,.313,piedra,'mamposteria'],reja:[.813,'liston','#8a5638',2.413],jamba:[.513,1.613,piedra,tapa],hoja:['#8a5638','liston',1.513]},'C@.35 p')
pon(5451,'F','Ferrandis',{muro:[.587,.313,piedra,'mamposteria'],reja:[.987,'lamas','#8f9797',2.213],pilar:[.513,1.713,piedra,tapa,undefined,6.2],seto:seto(2.313,.713),hoja:['#8f9797','lamas',1.613]})
pon(5450,'F','Argentina',{muro:[.713,.213,crema],seto:seto(1.887,.813,'#7f9c62'),jamba:jamba(crema,1.813),hoja:[cal,'barras',1.713]},'G p',{lados:{Argentina:{muro:[1.213,.213,'#d6c9ab',undefined,'#efe8d6'],jamba:jamba('#d6c9ab',1.713),hoja:[cal,'barras',1.613]}}})

// ARGENTINA.
pon(5449,'F','Argentina',{muro:[.987,.213,'#e6bda8',undefined,'#efe5cf'],reja:[.813,'alambre','#8a9088',1.813],seto:seto(1.987,.713,'#8fae78'),jamba:jamba('#e6bda8'),hoja:[pardo,'barras',1.787]},'G p@.4')
pon(5448,'F','Argentina',{muro:[.613,.313,'#b4614a','ladrillo'],reja:[1.187,'lamas',grafito,2.413],jamba:[.613,1.913,'#b4614a'],hoja:[grafito,'lamas',1.813]},'C p')
// Edificio 5447: el aparcamiento de los plátanos queda abierto a la calle.
pon(5447,'F','Argentina',{muro:[.987,.213,cal],reja:[.513,'lamasBlancas',cal,2.013],jamba:jamba(cal,1.613),hoja:[cal,'lamasBlancas',1.613]},'p',{abierto:[[3,.2,.85]]})
// El albergue Argentina, en la esquina, da directamente a la acera.
pon(5671,'F','Argentina',{muro:[.213,.187,gris],reja:[2.187,'alambre','#9aa09c',3.013],jamba:[.187,2.413,'#8d9390'],hoja:['#8d9390','alambre',2.213]},'G p',{abierto:[[1,0,1]],lados:{Ferrandis:{muro:[.613,.213,crema],seto:seto(2.213,.913,'#7f9a5e'),hoja:['#8d9390','alambre',2.013]}}})

// GRAN AVINGUDA JAUME I.
pon(5446,'F','Jaume',{muro:[.413,.213,cal],reja:[.587,'ovalos',cal,1.213],pilar:[.387,1.313,cal,tapa,undefined,3.6],seto:seto(1.913,.713,'#7f9c62'),hoja:[cal,'lamasBlancas',1.413]},'p@.5 C')
pon(5270,'F','Jaume',{muro:[.713,.313,piedra,'sillar'],reja:[.713,'lamasBlancas',cal,2.413],jamba:[.613,1.813,piedra,tapa],hoja:[cal,'puntas',1.713]},'p C')
pon(5279,'F','Jaume',{muro:[.513,.213,'#ddcfb2'],reja:[.587,'calado',cal,1.413],pilar:[.387,1.313,'#ddcfb2',tapa,undefined,4.2],jamba:[.413,1.613,'#ddcfb2',tapa],hoja:['#8b8f88','barras',1.513]},'G@.72 G@.32 p@.13')
pon(5176,'F','Jaume',{muro:[.787,.213,cal],reja:[.813,'lamasBlancas',cal,2.413],jamba:jamba(cal,1.813),seto:seto(1.813,.513),hoja:[cal,'lamasBlancas',1.713]},'C p')
pon(5177,'F','Jaume',{muro:[.713,.213,'#e7cfa4'],reja:[1.013,'barras','#51685a',1.813],seto:seto(1.713,.713,'#86a268'),jamba:[.513,1.987,'#e2b98b',tapa],hoja:['#8a5a3c','liston',1.887]},'p C',{lados:{Romerets:{muro:[1.313,.213,'#dcae82'],reja:[.387,'barras','#80523d',1.813],seto:seto(1.913,.713,'#86a268'),jamba:[.513,1.987,'#dcae82',tapa],hoja:['#8a5a3c','liston',1.887]}}})
pon(5178,'F','Jaume',{muro:[.887,.213,cal],reja:[.787,'lamasBlancas',cal,2.413],jamba:[.613,1.813,cal],hoja:[cal,'lisa',1.713]},'C p')
pon(5289,'F','Joanot|Jaume',{muro:[.787,.213,cal],reja:[.913,'lamas',grafito,2.413],jamba:[.413,1.713,cal],hoja:[grafito,'lamas',1.687]},'C p')
pon(5288,'F','Jaume',{muro:[.513,.213,cal],reja:[1.213,'alambre','#9aa09c',2.413],jamba:[.187,1.813,'#8d9390'],hoja:['#8d9390','alambre',1.713]},'G')
pon(5286,'F','Passeig|Jaume',{muro:[.913,.313,'#d9c49c','sillar'],seto:seto(1.813,.713),jamba:jamba(cal,1.813),hoja:[cal,'barras',1.813]},'p')
// 5287 no toca la calle: entra por el paso de la 5286.

// CASTELL DE MIRAVET. Las puertas de chapa se ven en las fotos de Catastro.
pon(5271,'E','Miravet',{muro:[1.213,.213,cal],seto:seto(1.913),jamba:jamba(),hoja:[cal,'lisa',1.813]})
pon(5272,'E','Miravet',{muro:[.813,.213,cal],reja:[.887,'lamas','#9ea4a7',2.013],jamba:jamba(),hoja:['#9ea4a7','lamas',1.713]})
pon(5273,'E','Miravet',{muro:[1.413,.213,cal],jamba:jamba(),hoja:[cal,'lisa',1.787]})
pon(5274,'E','Miravet',{muro:[.613,.213,crema],reja:[1.113,'tenis','#3f6f57',1.813],jamba:[.387,1.887,crema],hoja:['#35594d','lisa',1.787]},'G')
pon(5281,'E','Miravet',{muro:[.613,.213,crema],reja:[1.013,'alambre','#6f8a76',1.813],jamba:[.187,1.713,'#6f8a76'],hoja:['#6f8a76','alambre',1.613]},'p')
pon(5452,'E','Miravet',{muro:[1.313,.213,'#bd5f57'],jamba:jamba('#bd5f57'),hoja:[cal,'barras',1.813]})
pon(5453,'E','Miravet',{muro:[.813,.213,'#ecdfb9'],seto:seto(1.913),jamba:jamba('#ecdfb9'),hoja:['#3f7b72','lisa',1.813]})
pon(5454,'E','Miravet',{muro:[.813,.313,piedra,'mamposteria'],seto:seto(1.813),jamba:jamba(),hoja:['#7a4a30','liston',1.813]})
pon(5455,'E','Miravet',{muro:[.613,.213,'#d8c9ad'],reja:[1.213,'cana','#c4b08f',2.013],jamba:jamba('#d8c9ad',1.987),hoja:['#6b5e50','lamas',1.887]})

// JOANOT MARTORELL, primer tramo.
pon(5174,'F','Joanot',{muro:[1.413,.213,'#efede6'],reja:[.413,'lamas',grafito,1.813],pilar:[.413,1.887,'#efede6',undefined,undefined,3.4],hoja:[grafito,'lamas',1.813]},'p@.3 C')
pon([5173,5175],'E','Joanot',{muro:[1.213,.213,cal],seto:seto(1.813),jamba:jamba(),hoja:[pardo,'liston',1.787]})
pon(5183,'F','Joanot',{muro:[1.387,.213,'#d9ccb4'],reja:[.387,'calado',cal,1.413],pilar:[.413,1.813,'#d9ccb4',undefined,undefined,3.9],hoja:[cal,'lisa',1.813]})
pon(5038,'F','Romerets|Joanot',{muro:[.713,.213,'#dcccaa'],seto:seto(2.013,.813,'#829b66'),jamba:[.513,2.113,'#c98f74',tapa],hoja:['#6c6a5e','lisa',1.913]})
pon(5189,'F','Joanot',{muro:[.713,.213,cal],reja:[.687,'balaustre',cal,1.413],pilar:[.413,1.513,cal,tapa,undefined,4.6],hoja:[negro,'puntas',1.613]},'p C',{lados:{Octubre:{muro:[.713,.213,cal],reja:[1.013,'balaustre',cal,1.413],pilar:[.387,1.813,cal,tapa,undefined,4.6],hoja:[cal,'lisa',1.713]}}})
pon(5004,'F','Joanot',{muro:[1.013,.213,'#c28e80'],reja:[.587,'brezo','#2f3234',1.813],pilar:[.413,1.713,'#c28e80',tapa,undefined,4],hoja:['#2f3234','lisa',1.887]})
pon(5122,'F','Octubre',{muro:[.413,.313,'#cf9d88','mamposteria'],seto:seto(2.013,.813,'#829b66'),jamba:[.413,2.113,'#c98a68',tapa],hoja:[cal,'lisa',1.913]})
pon(5111,'F','Joanot|Martos',{muro:[.713,.213,'#d3a07c'],reja:[1.187,'lamasBlancas',cal,2.413],jamba:jamba('#d3a07c',1.987),hoja:[cal,'lisa',1.887]},'p p',{lados:{Martos:{muro:[.787,.213,'#d9cfc0'],reja:[.813,'barras',cal,1.613],jamba:jamba('#c9a98a',1.987),seto:seto(1.913),hoja:[cal,'lisa',1.887]}}})

// ROMERETS y ALCALÀ DEL JÚCAR.
pon(5180,'F','Romerets',{muro:[.987,.213,'#e6b896'],reja:[.613,'aspas',cal,1.813],pilar:[.413,1.787,'#b06b50',tapa,undefined,4.2],hoja:[cal,'lisa',1.913]},'p@.3 C',{lados:{Joanot:{muro:[.987,.213,'#e6b896'],reja:[.613,'aspas',cal,1.813],pilar:[.413,1.787,'#b06b50',tapa,undefined,4.2],hoja:[cal,'lisa',1.913]}}})
pon(5184,'F','Romerets',{muro:[.887,.213,cal],seto:seto(1.913,.613,'#7fa05f'),jamba:jamba(),hoja:['#6b4a36','liston',1.813]})
pon(5005,'F','Alcal|Romerets',{muro:[.587,.213,'#d3b78e'],seto:seto(1.913,.813,'#7f9c62'),jamba:jamba('#d3b78e'),hoja:['#6d5a48','barras',1.813]})
pon(5010,'F','Alcal|Romerets',{muro:[.313,.213,'#bba98f'],reja:[1.487,'cana','#c2ae92',2.213],jamba:jamba(),hoja:[cal,'barras',1.813]})
pon(5009,'F','Alcal',{muro:[.887,.213,cal],seto:seto(2.413,.813,'#6d8a58')},'')
pon(5037,'F','Alcal',{muro:[.613,.213,'#cfae80'],reja:[1.113,'alambre','#a08066',2.213],jamba:[.187,1.813,'#8d7463'],hoja:['#8d7463','alambre',1.713]},'G')
pon(5008,'F','Alcal',{muro:[1.413,.213,cal],jamba:jamba(),hoja:[cal,'liston',1.713]})
pon(5006,'F','Alcal',{muro:[1.213,.213,crema],jamba:jamba(crema),hoja:['#3f7a55','barras',1.813]})
pon(5007,'F','Alcal',{muro:[1.413,.213,cal],jamba:jamba('#dcc7a4'),hoja:[cal,'lisa',1.813]},'C')

// NOU D'OCTUBRE y MARTOS.
pon(5190,'F','Octubre',{muro:[1.113,.313,'#cbbfae','mamposteria'],reja:[.513,'lamasBlancas',cal,1.813],pilar:[.513,1.713,'#cbbfae','#c9c2b2',undefined,4.4],hoja:[cal,'lamasBlancas',1.713]},'C C p')
pon(5121,'F','Octubre',{muro:[1.187,.313,'#e6d5b3','mamposteria'],reja:[.713,'chapa',grafito,2.413],pilar:[.513,1.987,'#e6d5b3',undefined,undefined,3.6],hoja:[grafito,'lisa',1.887]})
pon(5119,'F','Octubre',{muro:[.987,.213,cal],reja:[.813,'lamasBlancas',cal,2.413],jamba:jamba(cal,1.987),hoja:[cal,'lisa',1.813]})
// La parcela 5017 cruza la calle por el oeste: el muro acaba antes de la calzada.
pon(5017,'E','Ferrocarril|Martorell|Joanot',{muro:[.987,.213,crema],seto:seto(1.913),jamba:jamba(crema),hoja:[pardo,'liston',1.813]},'p C',{abierto:[[0,.67,1]]})

export const fincas=[...vallas.keys()]
