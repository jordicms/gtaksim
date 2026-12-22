// Cierres de las fincas de E · norte: qué muro, qué reja y qué puertas tiene
// cada una y a qué calle abre. La línea y el sitio de cada puerta salen de
// `node scripts/parcelas-e-norte/lindes.mjs`. F: fotografía de fachada del
// Catastro. E: estimado con la ortofoto y las casas iguales de la misma calle.
//
// muro [alto, grueso, color, acabado, albardilla], reja [alto, dibujo, color,
// módulo], pilar [ancho, alto, color, remate, forma, paso], seto [alto, ancho,
// tinte], hoja [color, dibujo, alto]. Puertas: p de persona, C de coche, G ancha.
// p@.3: puerta al 30 % del frente. p@4/.3: al 30 % del frente 4 de la finca.
// abierto: [frente, desde, hasta] sin valla, en partes del largo. lados: otro
// cierre en la calle que diga. frentes: otro cierre en el
// frente de ese número. calla: calles que ya tienen su cierre a mano.
const cal='#f5f3ed',crema='#ece0c8',gris='#c9c8c2',hormigon='#c4c3bd',negro='#34383a',antracita='#474c50',pardo='#4a3a30',nogal='#6e4a35',verde='#8fae78',tapa='#e9e6dd',ladrillo='#b5714f',piedra='#e4d3b2'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]
const jamba=(c=cal,h=1.887)=>[.413,h,c,tapa]
// Entre la avenida y la playa cada villa cierra también sus lados.
const playa=(cp,source,st,puertas='p C')=>pon(cp,source,'Ferrandis',st,puertas,{mar:'p',ciega:true})

// FERRANDIS SALVADOR, lado del mar, de norte a sur
playa(4877,'F',{muro:[.713,.213,cal],seto:seto(2.213,.813,'#7f9b69'),jamba:jamba(cal,1.913),hoja:[antracita,'liston',1.813]})
playa(4876,'E',{muro:[.913,.213,hormigon],seto:seto(1.913),jamba:jamba('#c98752',1.913),hoja:[cal,'lamasBlancas',1.813]})
playa(4871,'F',{muro:[.587,.213,cal],seto:seto(2.187,.813,'#6f8f5a'),jamba:[.587,1.987,'#b79f80',tapa],hoja:[negro,'puntas',1.913]},'p G')
playa(4878,'F',{muro:[1.013,.213,cal],seto:seto(1.687),jamba:jamba(cal,1.687),hoja:[cal,'barras',1.587]},'p G')
playa(4880,'F',{muro:[1.013,.213,'#dedcd6'],reja:[.813,'lamas',antracita,2.013],jamba:[.187,1.913,antracita],hoja:[antracita,'lamas',1.813]})

// EL FARO Y EL CID
// La farmacia de Ferrandis 94 queda abierta a la acera hasta la esquina con el Cid
pon(4885,'F','Cid|Faro',{muro:[.687,.213,piedra,'mamposteria'],reja:[.813,'celosia',cal,1.213],pilar:[.387,1.687,piedra,'#efece4','bola',4.4],hoja:['#c9a45c','barras',1.587]},'p G',{abierto:[[2,.94,1],[1,0,.39]]})
pon(4886,'E','Cid|Faro',{muro:[.713,.213,cal],seto:seto(1.913),jamba:jamba(),hoja:[cal,'barras',1.787]},'p G')
pon(4887,'F','Faro',{muro:[1.013,.213,cal],seto:seto(1.713),jamba:jamba(cal,1.713),hoja:[cal,'barras',1.613]})
pon(4888,'E','Cid',{muro:[.813,.213,cal],seto:seto(1.913),jamba:jamba(),hoja:['#9c5a3e','barras',1.787]})
pon(4889,'E','Cid',{muro:[.813,.213,'#d3b873','ladrillo'],seto:seto(1.813),jamba:jamba('#d3b873'),hoja:['#8a4a38','barras',1.787]})
pon(4890,'E','Faro',{muro:[.713,.213,cal],seto:seto(1.913),jamba:jamba(),hoja:[nogal,'liston',1.787]})
pon(4891,'E','Faro',{muro:[.713,.213,cal],seto:seto(1.913),jamba:jamba(),hoja:[cal,'barras',1.787]})
const pareada={muro:[.887,.213,'#b0775b','ladrillo'],reja:[.913,'lamas','#8d8358',2.013],pilar:[.413,1.913,'#b0775b',tapa,undefined,4.2],hoja:['#8d8358','lamas',1.787]}
pon(4883,'F','Faro',pareada)
pon(4884,'E','Faro',{...pareada,reja:undefined,seto:seto(1.913),hoja:[pardo,'liston',1.787]})
pon(4893,'F','Cid',{muro:[.887,.213,'#a9775e','ladrillo'],reja:[.887,'lamasBlancas',cal,2.013],pilar:[.413,1.987,'#a9775e','#7c2f35',undefined,4.2],hoja:[cal,'lamasBlancas',1.813]})
pon(4892,'E','Cid',{muro:[.887,.213,'#a9775e','ladrillo'],pilar:[.413,1.913,'#a9775e',tapa,undefined,4.2],seto:seto(1.813),hoja:[pardo,'liston',1.787]})

// FELIP II Y EIVISSA
pon(4847,'F','Felip',{muro:[.887,.213,'#dcc9a6','mamposteria'],reja:[.913,'lamasBlancas',cal,2.013],pilar:[.413,1.913,'#c9a86c','#d08a60',undefined,4.4],hoja:[cal,'lamasBlancas',1.813]})
pon(4848,'F','Felip',{muro:[.987,.213,'#d9a83f'],reja:[.813,'lamasBlancas',cal,2.013],pilar:[.387,1.887,'#d9a83f','#d08a60',undefined,4.4],hoja:[cal,'lamasBlancas',1.813]})
pon(4849,'E','.',{muro:[1.187,.213,cal],reja:[.587,'barras',negro,1.613],jamba:jamba(),hoja:[negro,'barras',1.787]},'p')
pon(4850,'E','Felip',{muro:[1.087,.213,cal],reja:[.687,'barras','#6b4d3d',1.613],jamba:jamba(),hoja:['#6b4d3d','barras',1.787]})
pon(4851,'F','.',{muro:[1.013,.213,cal],reja:[.887,'rejilla',negro,2.013],jamba:[.387,1.913,cal],hoja:[negro,'lamas',1.813]},'C')
// El aparcamiento da a la calle entre pilares de ladrillo claro y paneles pardos
pon(4860,'F','Cid|Felip',{muro:[.887,.213,'#d3bd92','ladrillo'],reja:[.787,'perforada','#8d6f54',2.013],pilar:[.413,1.887,'#d3bd92','#ead9b0','bola',4.6],hoja:['#96765c','lamas',1.713]},'p G',{lados:{Felip:{muro:[.887,.213,'#d3bd92','ladrillo'],seto:seto(2.413,.913,'#6f8f5a'),jamba:[.413,1.887,'#d3bd92','#ead9b0'],hoja:['#96765c','lamas',1.713]}}})
pon(4862,'F','Ferrandis',{muro:[.413,.213,cal],seto:seto(2.313,.913,'#6f8f5a'),jamba:[.613,1.813,'#cbb48f',tapa],hoja:['#b9cfd8','barras',1.687]},'p G')
pon(4854,'F','Ferrandis',{muro:[1.387,.213,'#c98f78'],reja:[.713,'barras',negro,1.613],pilar:[.387,2.087,ladrillo,undefined,undefined,5],hoja:[negro,'barras',1.813]},'p G')
pon(4855,'F','Eivissa',{muro:[1.213,.213,ladrillo,'ladrillo'],seto:seto(1.913),jamba:[.413,1.813,ladrillo],hoja:[pardo,'barras',1.687]},'p G')
pon(4856,'F','Eivissa',{muro:[.887,.213,piedra,'mamposteria'],reja:[.813,'lamasBlancas',cal,2.013],pilar:[.387,1.813,'#dfb09a',tapa,undefined,4.4],hoja:[cal,'lamasBlancas',1.713]},'p C')

// GRAN AVINGUDA
pon(4894,'E','Cid',{muro:[.713,.213,cal],seto:seto(1.713),jamba:jamba(cal,1.713),hoja:[pardo,'liston',1.613]})
pon(4859,'F','Cid|Jaume|Avinguda',{muro:[.413,.213,cal],seto:seto(1.813,.713,'#6f8f5a'),jamba:jamba(cal,1.713),hoja:['#6a3f2d','liston',1.613]},'p@0/.5 p@2/.3 p@2/.6 C')
pon(4858,'F','Felip',{muro:[1.013,.213,cal],jamba:jamba(cal,1.613),seto:seto(1.613),hoja:[cal,'barras',1.513]})
// La tapia naranja de Felip II y el murete de piedra de la casa blanca
const naranja={muro:[1.913,.213,'#c9743a'],jamba:[.413,2.213,'#c9743a','#c58a5c'],hoja:['#7a3f26','liston',2.013]}
pon(4846,'F','Felip',naranja,'p C',{lados:{Avinguda:{muro:[.987,.213,piedra,'mamposteria'],reja:[.813,'lamasBlancas',cal,2.013],jamba:jamba(),hoja:[cal,'lamasBlancas',1.813]}}})
// Diez casas en hilera, cada una con su puerta a la calle
pon(4857,'F','Eivissa',{muro:[.887,.213,piedra,'mamposteria'],reja:[.887,'lamasBlancas',cal,2.013],pilar:[.413,1.887,'#dfc193',tapa,undefined,4.4],hoja:[cal,'lamasBlancas',1.787]},'p@.05 p@.14 p@.23 p@.32 p@.41 p@.59 p@.68 p@.77 p@.86 p@.95')
pon(4818,'F','.',{muro:[1.113,.213,piedra,'mamposteria'],reja:[.687,'lamasBlancas',cal,2.013],pilar:[.387,1.887,cal,tapa,undefined,4.4],hoja:[cal,'lamasBlancas',1.787]},'p G')

// MATILDE SALVADOR, XARQ AL-ANDALUS Y JORDI DE SANT JORDI
// La mitad de poniente, crema con lamas blancas; el resto, ocre con seto y machones
const lamas={muro:[.987,.213,crema],reja:[.813,'lamasBlancas',cal,2.013],pilar:[.387,1.887,crema,tapa,undefined,4.4],hoja:[cal,'lamasBlancas',1.787]}
pon(4812,'F','Matilde',{muro:[.987,.213,'#d3a878'],pilar:[.387,1.587,'#d3a878',undefined,undefined,4],seto:seto(1.987,.613,'#7f9a5e'),hoja:[cal,'lamasBlancas',1.687]},'p@0/.5 p@1/.1 C@1/.2 p@1/.42 C@1/.52 p@1/.74 C@1/.84 p@2/.3 C@2/.65 p@3/.3 C@3/.65 p@4/.12 C@4/.22 p@4/.45 C@4/.55 p@4/.78 C@4/.88 p@5/.3 C@5/.65',{calla:'Ferrocarril',frentes:{3:lamas,4:lamas}})
pon(4813,'E','Matilde|Xarq',{muro:[1.013,.213,'#dcb984','mamposteria'],reja:[.787,'liston',antracita,2.013],jamba:[.387,1.913,cal],hoja:[antracita,'liston',1.813]},'p@1/.3 p@2/.15 p@2/.4 p@2/.65 p@2/.9 p@7/.5',{calla:'Ferrocarril'})
pon(4836,'F','Xarq|Jordi|Matilde',{muro:[1.013,.213,cal],reja:[.787,'liston',antracita,2.013],jamba:[.387,1.913,cal],hoja:[antracita,'liston',1.813]},'p@0/.35 C@0/.7 p@1/.25 C@1/.6 p@2/.3 C@2/.65 p@6/.15 C@6/.3 p@6/.6 C@6/.75 p@11/.2 C@11/.35 p@11/.65 C@11/.8 p@12/.3 C@12/.6')
pon(4845,'E','Xarq',{muro:[.713,.213,cal],seto:seto(1.913),jamba:jamba(cal,1.913),hoja:[antracita,'liston',1.813]})
pon(4837,'E','Xarq',{muro:[1.113,.213,'#c9b08c'],seto:seto(1.813),jamba:jamba('#9c3d3a'),hoja:[pardo,'liston',1.787]})
pon(4838,'F','Xarq',{muro:[1.013,.213,crema],reja:[.813,'brezo','#8d7a5f',2.013],jamba:jamba(crema),hoja:[cal,'barras',1.787]})
pon(4843,'F','Xarq',{muro:[.513,.213,cal],reja:[1.313,'brezo','#4f7a3f',2.013],jamba:[.387,1.887,cal],hoja:[antracita,'liston',1.787]})
pon(4833,'F','Xarq',{muro:[1.087,.213,'#e2d08f'],reja:[.713,'lamasBlancas',cal,2.013],pilar:[.387,1.887,'#e2d08f',tapa,undefined,4.4],hoja:[cal,'lamasBlancas',1.787]},'p@.08 C@.17 p@.33 C@.42 p@.58 C@.67 p@.83 C@.92')
pon(4817,'F','Jordi',{muro:[.513,.213,cal],seto:seto(2.013,.713,'#6f8f5a'),jamba:jamba(cal,1.987),hoja:[antracita,'barras',1.813]},'p C')
export const fincas=[...vallas.keys()]
