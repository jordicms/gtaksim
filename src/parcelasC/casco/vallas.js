// Cierres de las fincas con jardín: qué muro, qué reja y qué puertas tiene
// cada una y a qué calle abre. La línea y el sitio de cada puerta salen de
// scripts/parcelas-c/lindes.mjs. F: fotografía. E: estimado con la ortofoto y
// las casas iguales de la misma calle.
//
// muro [alto, grueso, color, acabado, albardilla], reja [alto, dibujo, color,
// módulo], pilar [ancho, alto, color, remate, forma, paso], seto [alto, ancho,
// tinte], hoja [color, dibujo, alto]. Puertas: p de persona, C de coche, G ancha.
const cal='#f8f6f0',crema='#ece0c8',arena='#ddcfb4',gris='#c9c8c2',hormigon='#b9b8b2',negro='#34383a',pardo='#4a3a30',verde='#a9c492',tapa='#e9e6dd'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]

// VIOLANT DE CASALDUCH · hilera del 58 al 90. Patios delanteros con celosía
// blanca, y muro con seto por detrás.
const hilera={muro:[.813,.187,cal],reja:[.687,'celosia',cal,1.213],pilar:[.287,1.613,cal,tapa],hoja:[cal,'lamasBlancas',1.587]}
const adosada={...hilera,seto:seto(1.787,.513)}
pon([1247,1248,1249,1250,1251,1252,1253,1254,1256,1257,1258,1259,1260,1261,1262],'F','Violant',hilera,'C')
pon([1246,1255,1263],'F','Violant',adosada,'C')

// CARTA POBLA y VIOLANT, 3 a 28. Pilares blancos rústicos con seto.
const rustico={muro:[.787,.213,cal],reja:[.687,'barras',negro,1.613],pilar:[.413,1.787,cal,tapa,undefined,4.4],seto:seto(1.913),hoja:[negro,'barras',1.713]}
const liso={muro:[1.013,.213,crema],pilar:[.387,1.713,crema,tapa,undefined,5.2],seto:seto(1.987),hoja:[pardo,'liston',1.713]}
pon([1241,1243,1213,1216,1190,1223,1226],'F','Carta Pobla|Violant',rustico)
pon([1242,1244,1212,1215,1221,1224],'F','Carta Pobla|Violant',liso)
pon([1214,1217,1222,1225],'E','Carta Pobla|Violant',{...liso,muro:[1.013,.213,cal],pilar:undefined,jamba:[.387,1.787,cal,tapa],hoja:[cal,'lamasBlancas',1.687]})
pon(1218,'F','Carta Pobla',{...rustico,hoja:[pardo,'liston',1.787]})
// 1219 y 1220 son dos viviendas sobre la misma parcela: se cierra una vez.
pon(1220,'E','Carta Pobla',rustico)
pon(1245,'E','Violant',rustico)
pon(1211,'F','Violant',{muro:[.613,.213,crema],reja:[1.013,'lamas',pardo,2.013],jamba:[.387,1.787,crema],seto:seto(1.713),hoja:[pardo,'lamas',1.713]})
// Terramar. Una sola comunidad por parcela, muro bajo y seto continuo.
pon([6222],'E','Terramar|Violant',{muro:[.613,.213,crema],reja:[.787,'barras',negro,1.613],pilar:[.387,1.613,crema,tapa,undefined,5.2],seto:seto(1.787),hoja:[negro,'barras',1.587]},'p G')

// LA BALMA y ALBOCÀSSER. Dos hileras: patio con reja gris delante y muro con
// seto detrás.
const balma={muro:[.787,.187,crema],reja:[.787,'barras','#8d9190',1.413],pilar:[.313,1.713,crema,tapa],hoja:['#6d7270','barras',1.613]}
pon([1204,1205,1206,1207,1208,1209],'F','Balma',balma,'p C')
pon([1203,1210],'F','Balma',{...balma,muro:[1.013,.187,crema],reja:[.613,'liston','#8a5f3d',1.813],seto:seto(1.813,.513),hoja:['#8a5f3d','liston',1.687]},'p C')
pon([1228,1229,1230,1231,1232,1233,1234],'F','Albocàsser',balma,'p C')
pon([1227,1235],'F','Albocàsser',{...balma,seto:seto(1.813,.513)},'p C')

// CARLES SARTHOU, 1 a 17, y las casas de detrás en Carta Pobla.
pon([1185,1194],'E','Balma|Sarthou|Carta',{muro:[1.213,.213,crema],seto:seto(1.913),jamba:[.387,1.813,crema,tapa],hoja:[cal,'lamasBlancas',1.713]})
pon(1186,'F','Sarthou',{muro:[.913,.213,'#e6cfae'],reja:[.787,'barras',negro,1.613],pilar:[.413,1.887,'#e6cfae',tapa,undefined,4.6],seto:seto(1.713),hoja:[negro,'barras',1.813]})
pon(1187,'F','Sarthou',{muro:[1.013,.213,cal],seto:seto(1.913),jamba:[.413,1.913,cal],hoja:[gris,'lamas',1.787]})
pon(1195,'F','Sarthou',{muro:[1.813,.213,cal],jamba:[.413,2.013,cal],hoja:['#5c3a35','lamas',1.887]})
// CP 1191 no tiene línea propia a la calle: entra por el fondo del 1190.
pon(1192,'E','Benic',{muro:[1.213,.213,cal],seto:seto(1.913),jamba:[.387,1.813,cal,tapa],hoja:[pardo,'liston',1.713]})
pon(1193,'F','Benic',{muro:[.613,.213,hormigon],reja:[1.187,'lamas','#4b5053',2.013],jamba:[.413,1.887,hormigon],seto:seto(2.013),hoja:['#4b5053','lamas',1.787]})
pon([1196,1197,1199],'F','Sarthou',{muro:[.987,.213,'#dcb089'],reja:[.613,'barras',negro,1.613],pilar:[.413,1.787,'#dcb089',tapa,undefined,4.8],seto:seto(1.913),hoja:[negro,'barras',1.687]})
pon(1315,'F','Sarthou',{muro:[.613,.213,hormigon],reja:[1.213,'lamasBlancas',cal,2.013],jamba:[.413,1.913,cal],seto:seto(2.013),hoja:[cal,'lamasBlancas',1.787]},'p G')
pon(1354,'F','Sarthou',{muro:[.813,.213,crema],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,crema,tapa,undefined,4.8],hoja:[negro,'barras',1.613]})
pon(1358,'E','Jaume',{muro:[.813,.213,crema],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,crema,tapa,undefined,4.8],seto:seto(1.813),hoja:[negro,'barras',1.613]})
pon(1397,'F','Sarthou',{muro:[.713,.313,'#c9b797','mamposteria'],reja:[.787,'barras',negro,1.613],pilar:[.513,1.713,'#c9b797',tapa,undefined,6],hoja:[negro,'puntas',1.787]})
pon(1406,'E','Jaume',{muro:[.813,.213,gris],reja:[.887,'barras','#7c8285',1.613],seto:seto(1.713),jamba:[.387,1.813,gris],hoja:['#7c8285','barras',1.687]},'p G')

// GRAN AVINGUDA JAUME I y las calles que bajan a Violant.
pon(1198,'F','Jaume',{muro:[.613,.213,hormigon],reja:[1.187,'liston','#7a553c',1.813],jamba:[.387,1.887,hormigon],hoja:['#7a553c','liston',1.787]})
pon(6200,'E','Jaume',liso);pon(6198,'E','Oceania|Oceanía',liso)
pon(1299,'E','Jaume',{muro:[.813,.213,crema],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,crema,tapa,undefined,4.8],seto:seto(1.913),hoja:[negro,'barras',1.613]})
pon(1314,'E','Jaume',{muro:[1.013,.213,cal],seto:seto(1.987),jamba:[.387,1.813,cal,tapa],hoja:[negro,'barras',1.687]})
pon(1317,'F','Font Pollosa|Pollosa',{muro:[1.013,.213,'#dba48c'],reja:[.613,'calado','#efe2c8',1.213],pilar:[.387,1.787,'#dba48c',tapa,undefined,4.6],hoja:[negro,'barras',1.687]})
pon(1312,'F','Font Pollosa|Pollosa',{muro:[1.013,.213,cal],reja:[.713,'lamas','#6b4a36',2.013],jamba:[.413,1.887,cal],hoja:['#6b4a36','lamas',1.787]})
pon(1313,'E','Violant',{muro:[.987,.213,crema],seto:seto(1.987),jamba:[.387,1.787,crema,tapa],hoja:[negro,'barras',1.687]})
pon(1300,'F','Violant',{muro:[.713,.313,'#cbb999','mamposteria'],reja:[1.013,'brezo','#8b6f50',1.813],jamba:[.387,1.813,'#d9cbb0'],hoja:['#6b4a36','liston',1.713]})
pon(1189,'F','Violant',{muro:[1.213,.213,cal],seto:seto(2.013),jamba:[.413,1.913,cal,tapa],hoja:[pardo,'liston',1.787]})
pon(1200,'F','Violant',{muro:[.613,.213,hormigon],reja:[1.013,'barras','#7f8486',1.613],jamba:[.387,1.713,hormigon],hoja:['#7f8486','barras',1.613]})
pon(1309,'E','Violant',liso)

// VIOLANT, tramo del mar, L'ULLAT SALAT y LES AGULLES.
pon(1306,'F','Violant',{muro:[1.013,.213,'#a9a8a3'],reja:[.687,'alambre',cal,1.413],jamba:[.387,1.813,'#a9a8a3'],seto:seto(1.913),hoja:[cal,'barras',1.713]})
pon([1307,1308],'E','Violant',{muro:[1.013,.213,crema],seto:seto(1.987),jamba:[.387,1.787,crema,tapa],hoja:[negro,'barras',1.687]})
pon(1310,'F','Ullat|Salat',{muro:[.813,.213,'#dccbb0'],reja:[.887,'lamas','#4e4944',2.013],jamba:[.413,1.887,'#dccbb0'],seto:seto(1.787),hoja:['#4e4944','lamas',1.787]},'p G')
pon(1311,'F','Agulles',{muro:[.713,.213,hormigon],reja:[1.013,'barras',negro,1.613],jamba:[.413,1.887,hormigon],seto:seto(1.787),hoja:['#c39a4e','lisa',1.787]},'p G')
pon(1407,'F','Agulles',{muro:[.713,.213,hormigon],reja:[1.187,'tenis','#b4b9b8',1.613],jamba:[.387,1.987,hormigon],seto:seto(1.913),hoja:['#8b9092','barras',1.813]},'p G')
pon(1372,'E','Agulles',{muro:[.813,.213,crema],reja:[.787,'barras',negro,1.613],jamba:[.387,1.713,crema,tapa],seto:seto(1.813),hoja:[negro,'barras',1.613]},'p G')
pon([1334,1338],'E','Violant',{muro:[.987,.213,crema],seto:seto(1.913),jamba:[.387,1.787,crema,tapa],hoja:[negro,'barras',1.687]})
pon([1336],'E','Violant|Am',{muro:[1.013,.213,cal],seto:seto(1.913),jamba:[.387,1.787,cal,tapa],hoja:[cal,'lamasBlancas',1.687]})
pon(1347,'F','Bonet|Tárrega|Tarrega',{muro:[.613,.213,hormigon],seto:seto(2.213,.713),jamba:[.387,1.913,hormigon],hoja:[negro,'barras',1.813]},'p G')
pon([1349,1352],'F','Violant',{muro:[1.013,.213,cal],reja:[.713,'lamasBlancas',cal,2.013],jamba:[.413,1.887,cal,tapa],hoja:['#2f5a44','liston',1.787]})
pon([1350,1351],'F','Violant',{muro:[1.013,.213,cal],reja:[.613,'barras',negro,1.613],pilar:[.387,1.787,cal,tapa,undefined,4.6],hoja:[negro,'barras',1.713]},'C')

// LA CORTE y BERNAT ARTOLA, lado de tierra.
const corte={muro:[.813,.213,crema],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,crema,tapa,undefined,5.2],seto:seto(1.813),hoja:[negro,'barras',1.613]}
pon([1370,1371],'E','Corte|Artola',corte,'p G')
pon(1348,'F','Corte|Artola',{muro:[.913,.213,'#dccbb0'],reja:[.787,'alambre','#5d8a69',1.413],jamba:[.413,1.887,cal],hoja:[cal,'lamasBlancas',1.787]},'p G')
pon(1403,'F','Corte|Artola',{muro:[.913,.213,cal],reja:[.687,'ovalos',cal,1.213],jamba:[.413,1.787,cal],seto:seto(1.813),hoja:[cal,'lamasBlancas',1.687]},'p G')
pon(1404,'F','Corte|Artola',{muro:[1.413,.213,cal],jamba:[.413,1.887,cal],seto:seto(1.913),hoja:['#7e93a3','lisa',1.787]},'p G')
pon(1405,'F','Corte|Artola',{muro:[1.213,.213,crema],jamba:[.413,1.887,crema],seto:seto(1.913),hoja:[negro,'lamas',1.787]},'p G')
// Artola 2 es la Biblioteca del Mar: está en una plaza abierta, sin cierre.
pon(1324,'E','Corte',{muro:[.813,.213,cal],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,cal,tapa,undefined,5],hoja:[negro,'barras',1.613]})
// Villas entre Bernat Artola y el paseo: cierre a la calle y puerta al mar.
const villa=(cps,source,st,o)=>pon(cps,source,'Corte',st,'p C',{mar:'p',...o})
const paseo={muro:[.713,.213,cal],reja:[.787,'barras',negro,1.613],pilar:[.387,1.613,cal,tapa,undefined,4.8],hoja:[negro,'barras',1.513]}
villa([1360,1361,1367,1368,1391,1392,1394],'E',paseo)
villa(1369,'E',paseo,{puertas:'p',ciega:true})
villa(1362,'F',{...paseo,muro:[1.013,.213,cal],reja:undefined,jamba:[.413,1.813,cal],pilar:undefined,hoja:[cal,'lamasBlancas',1.687]})
villa([1363,1364,1365],'E',{...paseo,muro:[.913,.213,crema],reja:[.613,'balaustre',cal,1.413],pilar:[.387,1.613,crema,tapa,undefined,4.6]})
villa(1366,'F',{muro:[1.013,.213,crema],reja:[.687,'celosia',cal,1.213],pilar:[.413,1.813,crema,tapa,undefined,5],hoja:[cal,'lamasBlancas',1.687]})
villa(1388,'E',{muro:[.813,.213,arena],reja:[.787,'barras',negro,1.613],pilar:[.413,1.713,arena,tapa,undefined,5],hoja:[negro,'barras',1.613]})
villa(1389,'F',{muro:[.713,.213,'#d6c19c','mamposteria'],reja:[.787,'barras','#7d2430',1.613],pilar:[.513,1.713,'#cdb68e',tapa,undefined,5],hoja:['#8d2632','liston',1.687]})
villa(1390,'F',{muro:[1.213,.213,crema],pilar:[.387,1.713,crema,tapa,undefined,5],hoja:['#26292b','puntas',1.713]})
villa(1393,'F',{muro:[.613,.213,cal],reja:[1.013,'barras','#26292b',1.613],jamba:[.387,1.787,cal],hoja:['#26292b','lamas',1.687]})
villa(1395,'F',{muro:[.713,.213,gris],reja:[.887,'barras','#83898c',1.613],pilar:[.387,1.713,gris,tapa,undefined,5],hoja:['#83898c','barras',1.613]})

// ESTACIÓ y EL CLOT.
pon(6245,'F','Clot',{muro:[.613,.213,crema],reja:[1.187,'liston','#8c4f36',1.813],jamba:[.413,1.913,cal],hoja:['#8c4f36','liston',1.787]})
pon(1236,'E','Clot',{muro:[.813,.213,cal],seto:seto(1.713),jamba:[.387,1.613,cal],hoja:[cal,'lamasBlancas',1.587]},'p G')
pon([1264,1267],'E','Benic|Pobla',{muro:[.813,.213,crema],seto:seto(1.813),jamba:[.387,1.713,crema],hoja:[negro,'barras',1.613]},'p G')
pon(1238,'F','Carta Pobla',{muro:[.613,.213,cal],reja:[1.013,'lamasBlancas',cal,2.013],jamba:[.387,1.713,cal],hoja:[cal,'lamasBlancas',1.613]},'p G')

// CASCO. Patios y solares cerrados que dan a la calle.
pon([6137,1125,1102,1135],'F','.',{muro:[2.013,.213,'#e8e1cf',undefined,tapa],jamba:[.313,2.113,'#e8e1cf'],hoja:['#6d5a48','liston',1.913]},'p')
pon([6140,6147],'F','.',{muro:[2.013,.213,cal,undefined,tapa],jamba:[.387,2.113,cal],hoja:[pardo,'liston',1.913]},'C')
pon(6153,'F','.',{muro:[.413,.213,hormigon],reja:[1.413,'alambre','#9aa09c',1.613],jamba:[.187,1.913,'#9aa09c'],hoja:['#9aa09c','alambre',1.787]},'p')

export const fincas=[...vallas.keys()]
