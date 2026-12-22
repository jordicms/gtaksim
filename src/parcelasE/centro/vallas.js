// Cierres de las fincas de E · centro: muro, reja, seto y puertas, y a qué
// calle abren. La línea y el sitio de cada puerta salen de
// scripts/parcelas-e-centro/lindes.mjs. F: foto de Catastro de abril de 2017.
// E: estimado con la ortofoto de 2024 y las fincas de al lado.
// Las opciones están explicadas en src/parcelasD/centro/vallas.js.
//
// Sin entrada aquí: 4793 (mirador municipal), 4676 y 4679 (los hoteles y el
// restaurante ya tienen su jardín y su llegada), 4651 (aparcamiento abierto del
// Consum), 4821 (frente del estudio, ya hecho), 4677 (su parcela pisa la calzada
// de Les Barraques), 4685 (su verja es el final de Sant Roc y cerraría el giro)
// y los solares y campos sin valla.
const cal='#f3f1ea',crema='#e9dcc2',arena='#dccbab',gris='#c6c5c0',negro='#34383a',grafito='#666c70',pardo='#4d3a30',tapa='#e9e6dd',verde='#94ad7c',cipres='#7f9c62'
const piedra='#e2d1ad',roca='#fff1d8',rojiza='#c99a82',teja='#b9704e'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]
const jamba=(c=cal,h=1.913,w=.413)=>[w,h,c,tapa]

// FERRANDIS SALVADOR, lado del mar. Hacia la arena, muro bajo con barandilla
// estimado con la ortofoto.
const playa={Passeig:{muro:[.813,.213,cal],reja:[.613,'barras','#a9adad',1.813],hoja:[cal,'barras',1.513]}}
pon(4870,'F','Ferrandis',{muro:[1.113,.313,'#7f7e7b'],seto:seto(1.413,.713,cipres),jamba:[.413,1.313,'#6f6e6c'],hoja:['#6f6e6c','lisa',1.213]},'G@.9 p',{lados:playa})
pon(4882,'F','Ferrandis',{muro:[.987,.213,crema],reja:[.713,'lamas','#b7a69a',3.213],pilar:[.387,1.813,crema,undefined,undefined,3.613],jamba:[.413,1.813,crema],hoja:['#b7a69a','lamas',1.713]},'p C',{lados:playa})
pon(4673,'F','Ferrandis',{muro:[1.013,.313,roca,'mamposteria'],reja:[.613,'liston','#e6d8b4',2.413],pilar:[.387,1.713,piedra,tapa,undefined,4.8],seto:seto(2.313,.713,cipres),jamba:[.513,1.813,piedra,tapa],hoja:[pardo,'lisa',1.813]},'p',{lados:playa})
const doble={muro:[.613,.313,arena,'sillar'],reja:[1.013,'celosia','#5d4335',2.013],pilar:[.387,1.713,'#e0c793',tapa,undefined,2.413],jamba:[.513,1.913,'#e0c793',tapa],hoja:['#5d3c2c','liston',1.813]}
pon(4672,'F','Ferrandis',doble,'C@.25 p',{lados:playa})
pon(4671,'F','Ferrandis',doble,'p@.6 C',{lados:playa,abierto:[[3,0,.12]]})
pon(4670,'E','Ferrandis',{muro:[1.213,.313,'#ecbda4','mamposteria'],seto:seto(1.713,.613,cipres),jamba:[.513,1.713,rojiza,tapa],hoja:[cal,'liston',1.513]},'p',{lados:playa,abierto:[[0,0,.09],[1,.93,1]]})
pon(4669,'F','Ferrandis',{muro:[1.513,.313,'#ecbda4','mamposteria'],jamba:[.613,1.613,rojiza,tapa],hoja:[cal,'liston',1.413]},'C@.3 p@.55',{lados:playa})
pon(4668,'F','Ferrandis',{muro:[.813,.313,roca,'mamposteria'],reja:[.913,'lamas','#ded5bf',2.413],jamba:[.613,1.813,piedra,tapa],hoja:['#ded5bf','lamas',1.713]},'G',{lados:playa})
pon(4667,'E','Ferrandis',{muro:[.813,.313,roca,'mamposteria'],seto:seto(1.913,.813,cipres),jamba:[.513,1.713,cal,tapa],hoja:['#6a3034','lamas',1.613]},'C p',{lados:playa})

// PRIMERA MANZANA: Ferrandis, Eivissa y Astoria.
const alto=seto(2.013,.813,cipres)
pon(4799,'F','Eivissa|Astoria',{muro:[.713,.213,cal],seto:alto,jamba:[.387,1.713,cal,tapa],hoja:[cal,'barras',1.613]},'G@.12 p',{lados:{Ferrandis:{muro:[.713,.213,cal],seto:alto,hoja:[cal,'barras',1.613]}}})
pon(4798,'E','Astoria|Eivissa',{muro:[.913,.213,cal],seto:seto(1.813,.713,cipres),jamba:jamba(cal,1.713),hoja:[pardo,'liston',1.613]},'C p')
pon(4800,'F','Astoria',{muro:[.413,.213,cal],reja:[.613,'barras',cal,1.813],jamba:[.387,1.413,cal],hoja:[cal,'barras',1.313]},'C@.35 p')
pon(4801,'F','Astoria',{muro:[.913,.213,'#8c8983','sillar'],reja:[.987,'rejilla',cal,2.513],jamba:[.313,1.913,cal],hoja:[cal,'rejilla',1.813]},'G@.62 p',{lados:{Ferrandis:{muro:[.913,.213,'#8c8983','sillar'],reja:[.987,'rejilla',cal,2.513],hoja:[cal,'rejilla',1.813]}}})
pon(4802,'F','Ferrandis',{muro:[.713,.313,arena,'sillar'],reja:[1.213,'barras','#e6e5df',2.013],jamba:[.413,1.913,arena,tapa],hoja:['#6b564b','lamas',1.813]},'p C')
pon(4803,'F','Ferrandis',{muro:[.713,.313,'#ecbda4','mamposteria'],reja:[1.013,'brezo','#3f6b52',2.413],pilar:[.513,1.813,rojiza,undefined,undefined,5.4],jamba:[.613,1.913,rojiza],hoja:['#3f6b52','barras',1.713]},'p@.12',{lados:{Barraques:{muro:[.713,.313,'#ecbda4','mamposteria'],reja:[1.013,'brezo','#3f6b52',2.413],pilar:[.513,1.813,rojiza,undefined,undefined,5.4],hoja:['#3f6b52','barras',1.713]}}})
pon(4804,'F','Barraques',{muro:[.613,.213,cal],reja:[.913,'lamasBlancas',cal,2.413],jamba:[.413,1.713,cal],hoja:[negro,'barras',1.613]},'G@.78 p@.3')
// La finca 4805 deja abierto el paso de vehículos junto a las casas.
pon(4805,'F','Barraques',{muro:[.913,.213,cal],seto:seto(2.213,.913,cipres),jamba:jamba(cal,1.713),hoja:[cal,'barras',1.613]},'p',{abierto:[[0,0,1],[1,.88,1]]})
pon(4796,'F','Eivissa',{muro:[.713,.213,cal],reja:[.587,'ovalos',cal,1.213],pilar:[.313,1.413,cal,tapa,undefined,3.7],seto:seto(2.013,.713,cipres),jamba:[.413,1.813,cal,tapa],hoja:[cal,'lisa',1.713]},'p@.6 C')
pon(4797,'F','Astoria',{muro:[.813,.213,cal],reja:[.713,'calado',crema,1.413],pilar:[.387,1.613,cal,tapa,undefined,4.4],jamba:[.413,1.813,cal,tapa],hoja:[cal,'barras',1.713]},'G@.55 p@.25',{lados:{Eivissa:{muro:[.813,.213,cal],reja:[.713,'calado',crema,1.413],pilar:[.387,1.613,cal,tapa,undefined,4.4],hoja:[cal,'barras',1.713]}}})
pon(4681,'F','Ferrandis',{muro:[.713,.313,roca,'mamposteria'],seto:seto(1.713,.713,cipres),jamba:[.513,1.413,piedra],hoja:[cal,'liston',1.413]},'C@.8 p',{lados:{Barraques:{muro:[.713,.313,roca,'mamposteria'],reja:[.713,'lamas','#a9adad',2.013],hoja:[cal,'liston',1.413]}}})
pon(4678,'F','Barraques',{muro:[.613,.213,cal],reja:[1.013,'celosia','#a8543c',1.613],pilar:[.413,1.813,cal,undefined,undefined,4.6],jamba:[.413,2.213,cal,'#c07a58'],hoja:[negro,'puntas',1.713]},'p',{abierto:[[1,.67,.83]]})

// JAUME I, L'AZAHAR Y SEVERO OCHOA.
pon(4794,'F','Barraques',{muro:[.813,.213,cal],reja:[.513,'lamas','#6b4a3a',2.013],pilar:[.387,1.413,cal,undefined,undefined,3.1],seto:seto(1.813,.613,cipres),jamba:[.413,1.813,cal],hoja:[negro,'lisa',1.713]},'C@.75 p',{lados:{Jaume:{muro:[.813,.213,cal],seto:seto(1.913,.713,cipres),hoja:[negro,'lisa',1.713]}}})
pon(4795,'F','Jaume',{muro:[.913,.313,'#d8cbb0','sillar'],seto:seto(1.913,.713,cipres),jamba:[.513,1.913,crema,'#c98a63'],hoja:[pardo,'barras',1.713]},'p@.28 p@.72',{lados:{Eivissa:{muro:[1.213,.213,cal],seto:seto(1.913,.613,cipres),hoja:[pardo,'barras',1.713]}}})
pon(4806,'F','Barraques',{muro:[.713,.313,'#b98a67','ladrillo'],reja:[.713,'balaustre',cal,1.313],pilar:[.513,1.613,'#b98a67',tapa,undefined,4.2],jamba:[.513,1.813,'#b98a67',tapa],hoja:[cal,'barras',1.513]},'G@.45')
pon(4820,'F','Azahar',{muro:[.713,.313,roca,'mamposteria'],seto:seto(1.613,.813,'#86a268'),jamba:[.513,1.613,piedra],hoja:[cal,'barras',1.513]},'p C',{lados:{Jaume:{muro:[.713,.313,roca,'mamposteria'],seto:seto(1.813,.813,'#86a268'),hoja:[cal,'barras',1.513]}}})
pon(4822,'E','Azahar',{muro:[.613,.213,cal],seto:seto(1.713,.613),jamba:jamba(cal,1.613),hoja:['#8a8f8c','barras',1.513]},'C p')
pon(4823,'E','Azahar|Barraques',{muro:[.713,.213,teja,'ladrillo'],reja:[.813,'barras',cal,1.813],seto:seto(1.713,.613),jamba:[.513,1.713,teja,tapa],hoja:[cal,'barras',1.613]},'C p',{lados:{Tárrega:{muro:[.713,.213,teja,'ladrillo'],seto:seto(1.813,.713),hoja:[cal,'barras',1.613]}},abierto:[[2,0,1]]})
pon(4824,'F','Azahar',{muro:[.713,.313,roca,'mamposteria'],reja:[.913,'simple','#6f8a76',1.813],jamba:[.513,1.713,piedra],hoja:['#a86a42','liston',1.613]},'C p',{lados:{Jaume:{muro:[.713,.313,roca,'mamposteria'],seto:seto(1.713,.713),hoja:['#a86a42','liston',1.613]}}})
pon(4830,'E','Azahar|Tárrega',{muro:[.713,.213,cal],reja:[1.113,'brezo','#4b5a4a',2.413],jamba:jamba(cal,1.813),hoja:['#6f7472','lisa',1.713]},'C')
pon(4841,'F','Azahar',{muro:[.613,.313,roca,'mamposteria'],pilar:[.213,1.713,cal,undefined,undefined,3.6],seto:seto(2.013,.713,cipres),jamba:[.513,1.913,cal],hoja:['#7d8285','liston',1.813]},'p@.3 C')
pon(4842,'F','Azahar',{muro:[.713,.213,cal],seto:seto(1.813,.713,cipres),jamba:[.613,1.913,teja,'#b9704e'],hoja:['#565b60','liston',1.813]},'G@.6 p',{lados:{Barraques:{muro:[.713,.213,cal],seto:seto(1.813,.713,cipres),hoja:['#565b60','liston',1.813]}}})
pon(4825,'F','Jaume',{muro:[.413,.213,cal],reja:[1.413,'barras',negro,2.413],jamba:[.387,1.913,cal],hoja:[negro,'barras',1.813]},'G p')
pon(4660,'F','Barraques',{muro:[1.113,.213,'#ecd3c6'],reja:[.813,'lamasBlancas',cal,2.413],jamba:[.513,2.213,'#ecd3c6','#a98672'],hoja:[cal,'lisa',1.813]},'p@.75 C@.88')
// Serviverd: murete de piedra con el paso del lavadero y del vivero abierto.
pon(4661,'F','Barraques',{muro:[.613,.313,roca,'mamposteria'],hoja:['#8d9390','barras',1.613]},'',{abierto:[[0,.08,.34],[0,.78,1]],lados:{Jaume:{muro:[.387,.313,roca,'mamposteria'],hoja:[negro,'barras',1.613]}}})

// URBANIZACIONES DE JORDI DE SANT JORDI Y XARQ AL-ANDALUS.
pon(4657,'F','Barraques',{muro:[.913,.213,cal,undefined,'#b07350'],reja:[.713,'barras',negro,1.813],pilar:[.313,1.713,'#b07350',undefined,undefined,3.9],jamba:[.513,2.213,cal,'#a98672'],hoja:[negro,'puntas',1.713]},'C@.45 p',{lados:{Gimeno:{muro:[.913,.213,cal,undefined,'#b07350'],reja:[.713,'barras',negro,1.813],pilar:[.313,1.713,'#b07350',undefined,undefined,3.9],hoja:[negro,'puntas',1.713]}}})
pon(4658,'F','Barraques',{muro:[.913,.213,'#e3c7a4'],reja:[.913,'lamasBlancas',cal,2.413],seto:seto(2.213,.613,cipres),jamba:jamba('#e3c7a4',1.913),hoja:[cal,'lisa',1.813]},'p')
pon(4659,'F','Barraques',{muro:[.813,.213,'#ecdfb6'],reja:[.813,'barras',cal,1.813],pilar:[.413,1.713,'#ecdfb6',undefined,undefined,4.8],jamba:[.513,1.813,'#ecdfb6'],hoja:[cal,'liston',1.713]},'C@.32 p@.2',{abierto:[[0,.41,.53]]})
pon(4816,'F','Jordi',{muro:[.713,.213,cal],seto:seto(1.913,.713,cipres),jamba:jamba(cal,1.713),hoja:[cal,'lisa',1.613]},'p C',{lados:{Barraques:{muro:[.713,.213,cal],seto:seto(1.913,.713,cipres),hoja:[cal,'lisa',1.613]},Tárrega:{muro:[.713,.213,cal],seto:seto(1.913,.713,cipres),hoja:[cal,'lisa',1.613]}},abierto:[[0,.955,1],[4,.79,.88]]})
pon(4831,'F','Barraques',{muro:[.913,.213,'#ecdca6'],reja:[.913,'lamasBlancas',cal,2.413],seto:seto(2.213,.613,cipres),jamba:[.513,2.213,'#ecdca6','#cf8a62'],hoja:[cal,'lisa',1.813]},'C@.2 p@.3',{lados:{Xarq:{muro:[.913,.213,'#ecdca6'],reja:[.913,'lamasBlancas',cal,2.413],seto:seto(2.213,.613,cipres),hoja:[cal,'lisa',1.813]}}})
pon(4400,'F','Severo',{muro:[.187,.187,gris],reja:[1.813,'simple','#a9b0ac',3.013],jamba:[.187,1.987,'#a9b0ac'],hoja:['#a9b0ac','simple',1.813]},'C')

// LA PUNTA, acera de tierra.
pon(4680,'F','Ferrandis',{muro:[.713,.213,cal],reja:[.713,'barras','#b9bdbc',1.813],jamba:[.413,1.613,cal],hoja:['#b9bdbc','barras',1.513]},'',{abierto:[[2,.2,1]],lados:{Barraques:{muro:[1.013,.213,cal],hoja:[cal,'barras',1.513]}}})
pon(4682,'F','Ferrandis',{muro:[.613,.313,roca,'mamposteria'],reja:[.713,'barras',cal,1.813],jamba:[.413,1.613,cal],hoja:['#8d9390','barras',1.513]},'G@.12 p@.6 G@.93')
const bloque={muro:[.613,.313,roca,'mamposteria'],seto:seto(1.913,.813,cipres),jamba:[.413,1.413,cal,tapa],hoja:[cal,'liston',1.313]}
pon(4683,'F','Ferrandis',bloque,'C@.85 p')
pon(4684,'F','Gimeno',{muro:[.713,.313,roca,'mamposteria'],reja:[1.013,'tenis','#3f6b52',2.413],pilar:[.387,1.613,teja,undefined,undefined,6.2],jamba:[.613,2.213,piedra],hoja:[pardo,'liston',1.913]},'p C',{lados:{Roc:{muro:[.413,.213,gris],reja:[1.813,'tenis','#3f6b52',2.413],hoja:['#3f6b52','tenis',1.813]}}})
pon(4686,'F','Roc',{muro:[1.213,.213,cal],reja:[.413,'lamasBlancas',cal,2.013],jamba:[.387,1.713,cal,teja],hoja:[cal,'barras',1.613]},'C')
pon(4687,'F','Roc',{muro:[1.313,.213,cal],jamba:[.387,1.713,cal,teja],hoja:[cal,'lisa',1.613]},'C')
pon(4688,'F','Roc',{muro:[.913,.213,cal],reja:[.513,'ovalos',cal,1.213],jamba:[.387,1.713,cal],hoja:[cal,'barras',1.613]},'C')
pon(4689,'F','Roc',{muro:[.913,.213,crema],reja:[.513,'ovalos',crema,1.213],jamba:[.387,1.713,crema],hoja:[negro,'puntas',1.613]},'C')
pon(4690,'F','Roc',{muro:[1.313,.213,cal],jamba:[.387,1.713,cal],hoja:[cal,'lamasBlancas',1.613]},'C')
pon(4691,'F','Roc',{muro:[.713,.213,arena],reja:[.913,'lamasBlancas',cal,2.013],jamba:[.387,1.713,cal],hoja:[cal,'lamasBlancas',1.613]},'C')
pon(4692,'F','Roc',{muro:[.713,.213,cal],seto:seto(2.213,.713,cipres),jamba:[.387,1.813,cal],hoja:[cal,'barras',1.613]},'C',{lados:{Barraques:{muro:[.713,.213,cal],seto:seto(2.213,.713,cipres),hoja:[cal,'barras',1.613]}}})
pon(4696,'E','Ferrandis',{muro:[.613,.313,roca,'mamposteria'],seto:seto(1.713,.713,cipres),jamba:[.413,1.613,piedra],hoja:[cal,'barras',1.513]},'p C',{lados:{Gimeno:{muro:[.613,.313,roca,'mamposteria'],reja:[1.013,'tenis','#3f6b52',2.413],hoja:['#3f6b52','tenis',1.613]}}})

// GIMENO TOMÁS, SANT ROC Y ALMENARA.
pon(4675,'F','Jaume',{muro:[.613,.213,'#e9e5da'],reja:[1.213,'barras',negro,2.013],jamba:[.613,2.013,'#ddd6c8'],hoja:[negro,'barras',1.913]},'G@.45 p@.55',{lados:Object.fromEntries(['Gimeno','Roc','Barraques','Benic'].map(k=>[k,{muro:[.613,.213,'#e9e5da'],reja:[1.213,'barras',negro,2.013],hoja:[negro,'barras',1.913]}]))})
pon(4693,'E','Jaume',{muro:[.613,.213,cal],seto:seto(1.913,.813,cipres),jamba:[.413,1.713,cal],hoja:[pardo,'liston',1.613]},'p')
pon(4650,'F','Jaume',{muro:[1.213,.213,cal],pilar:[.513,1.913,'#d8cbb0',undefined,undefined,5.4],jamba:[.513,1.913,'#d8cbb0'],hoja:[cal,'lamasBlancas',1.713]},'C@.7 p@.4')
pon(4826,'F','Jaume',{muro:[.613,.213,cal],seto:seto(1.813,.713,cipres),jamba:[.413,1.713,cal],hoja:[cal,'barras',1.613]},'C@.2 p',{lados:{Gimeno:{muro:[.613,.213,cal],seto:seto(1.813,.713,cipres),hoja:[cal,'barras',1.613]}},abierto:[[3,.04,.14]]})
pon(4827,'F','Gimeno',{muro:[.187,.187,gris],reja:[1.813,'simple','#a9b0ac',3.013],jamba:[.187,1.987,'#a9b0ac'],hoja:['#a9b0ac','simple',1.813]},'p',{abierto:[[3,.2,.95]]})
pon(4631,'E','Punta',{muro:[.613,.213,crema],seto:seto(2.013,.913,cipres),jamba:[.413,1.713,crema],hoja:['#8d9390','barras',1.613]},'',{lados:{Jaume:{muro:[.613,.213,crema],seto:seto(1.913,.813,cipres),hoja:['#8d9390','barras',1.613]}},abierto:[[0,0,1],[1,0,1],[2,0,1],[3,0,1],[4,0,1],[5,0,1]]})
pon(4630,'F','Gimeno',{muro:[.713,.213,'#d9a183'],seto:seto(2.013,.813,cipres),jamba:[.413,1.713,'#d9a183'],hoja:['#6b4a3a','barras',1.613]},'C p')
pon(4629,'F','Gimeno',{muro:[.913,.213,'#e6cf94'],reja:[.713,'barras',cal,1.813],jamba:[.413,1.813,'#e6cf94'],hoja:['#8a4a38','barras',1.713]},'G@.7 p')
pon(4628,'E','Severo',{muro:[1.113,.213,'#bcb9b1'],reja:[.713,'lamas','#d6d6d1',2.413],jamba:[.413,1.913,'#bcb9b1'],hoja:['#d6d6d1','lamas',1.813]},'C p',{lados:{Gimeno:{muro:[1.113,.213,'#bcb9b1'],seto:seto(1.913,.613,cipres),hoja:['#d6d6d1','lamas',1.813]}}})
pon(4634,'F','Severo',{muro:[.187,.187,gris],reja:[1.813,'alambre','#7d8a92',2.513],jamba:[.187,1.913,'#7d8a92'],hoja:['#7d8a92','alambre',1.713]},'C@.3')
pon(4627,'F','Severo',{muro:[.613,.213,cal],reja:[.713,'barras',cal,1.813],seto:seto(1.713,.713),jamba:[.413,1.713,cal],hoja:[cal,'barras',1.613]},'p C')
pon(4632,'F','Punta',{muro:[.613,.213,'#d29a7c'],reja:[1.413,'alambre','#4d4f52',2.413],jamba:[.187,2.113,'#4d4f52'],hoja:['#4d4f52','alambre',1.813]},'C p')
pon(4633,'E','Punta',{muro:[.613,.213,cal],seto:seto(1.913,.813,cipres),jamba:[.413,1.713,cal],hoja:['#5d6b5c','barras',1.613]},'C@.6 p',{lados:{Severo:{muro:[.613,.213,cal],seto:seto(1.913,.813,cipres),hoja:['#5d6b5c','barras',1.613]}}})
pon(4410,'E','Punta',{muro:[.713,.313,'#f2dfbb','mamposteria'],seto:seto(1.713,.713,cipres),jamba:[.513,1.613,'#c9b795',tapa],hoja:[cal,'barras',1.513]},'G p')
pon(4418,'E','Jaume Roig',{muro:[.713,.213,cal],reja:[.813,'barras',negro,1.813],jamba:[.513,1.713,cal],hoja:[negro,'barras',1.613]},'C')
pon(4429,'F','Punta',{muro:[.813,.313,'#e4dacb','mamposteria'],reja:[.813,'liston','#8f4a30',2.013],jamba:[.213,1.913,'#3f5a4b'],hoja:['#a5552f','liston',1.713]},'G@.55 p@.3')
pon(4401,'E','Severo',{muro:[.713,.213,cal],seto:seto(1.913,.813,cipres),jamba:[.413,1.713,cal],hoja:['#6b4a3a','liston',1.613]},'C p')
pon(4402,'E','Severo',{muro:[.613,.213,cal],seto:seto(2.013,.813,cipres),jamba:[.413,1.713,cal],hoja:['#5d6b5c','barras',1.613]},'C')
pon(4392,'F','Punta',{muro:[1.113,.213,'#b9b4a8'],reja:[.813,'lamas','#8b9094',2.413],jamba:[.413,1.987,'#b9b4a8'],hoja:['#8b9094','lamas',1.887]},'C@.4 p C@.75',{lados:{Ferrocarril:{muro:[1.113,.213,'#b9b4a8'],reja:[.813,'lamas','#8b9094',2.413],hoja:['#8b9094','lamas',1.887]}}})
pon(4407,'F','Columbretes',{muro:[.813,.313,'#f0cd9e','mamposteria'],reja:[.613,'balaustre',cal,1.313],pilar:[.513,1.613,'#c9a678',undefined,undefined,4.4],seto:seto(2.213,.613,cipres),jamba:[.413,1.813,cal,tapa],hoja:['#565b60','puntas',1.713]},'C@.3 p C@.75',{lados:{Ferrocarril:{muro:[.913,.313,'#f0cd9e','mamposteria'],reja:[.613,'balaustre',cal,1.313],seto:seto(2.213,.613,cipres),hoja:['#565b60','puntas',1.713]}}})
pon(4409,'F','Punta',{muro:[.813,.213,cal],reja:[.487,'ovalos',cal,1.213],seto:seto(1.913,.713,cipres),jamba:[.413,1.713,cal],hoja:[cal,'barras',1.613]},'p@.3 p@.75',{lados:{Columbretes:{muro:[.813,.213,cal],reja:[.487,'ovalos',cal,1.213],seto:seto(1.913,.713,cipres),hoja:[cal,'barras',1.613]}},abierto:[[0,.44,.56]]})

export const fincas=[...vallas.keys()]
