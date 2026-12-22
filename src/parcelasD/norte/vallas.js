// Cierres de las fincas con jardín: qué muro, qué reja y qué puertas tiene
// cada una y a qué calle abre. La línea y el sitio de cada puerta salen de
// scripts/parcelas-d-norte/lindes.mjs. F: fotografía. E: estimado con la
// ortofoto y las fincas vecinas.
//
// muro [alto, grueso, color, acabado, albardilla], reja [alto, dibujo, color,
// módulo], pilar [ancho, alto, color, remate, forma, paso], seto [alto, ancho,
// tinte], hoja [color, dibujo, alto]. Puertas: p de persona, C de coche, G ancha.
// pasos: huecos sin hoja [X, Z, ancho] para llegar a un local.
// todo: finca suelta en el campo, cerrada por todos sus lados.
// retira: metros hacia dentro donde la acera es estrecha y lleva farola.
// salvo: calles cuyo cierre ya está hecho a mano.
const cal='#f6f4ed',crema='#ece0c8',terracota='#d9a583',gris='#c9c8c2',hormigon='#b9b8b2',negro='#34383a',pardo='#4a3a30',verde='#a9c492',tapa='#e9e6dd',granate='#b0303f',ladrillo='#c08a6c'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const seto=(h=1.9,w=.613,c=verde)=>[h,w,c]

// CORTS VALENCIANES y FARJA. Institut: murete blanco, malla y hiedra.
pon(4918,'F','.',{muro:[.513,.213,cal],reja:[1.313,'alambre','#a5aaa8',2.213],seto:seto(1.713,.513),hoja:['#8d9290','barras',1.813]},'p G p',{todo:true})
pon(4933,'F','Castell',{muro:[.713,.313,'#fff6e6','mamposteria'],reja:[.913,'barras',negro,1.613],pilar:[.413,1.787,cal,tapa,undefined,5],hoja:[negro,'barras',1.713]})
pon(5192,'E','Salvador',{muro:[1.013,.213,'#e4d3b0'],reja:[.713,'barras',negro,1.613],pilar:[.387,1.813,'#e4d3b0',tapa,undefined,4.8],seto:seto(2.013),hoja:[pardo,'liston',1.713]})
// Centre de Salut: barrotes blancos redondos, sin muro alto.
pon(5194,'F','Salvador',{muro:[.313,.213,gris],reja:[1.513,'barras',cal,1.813],hoja:[cal,'barras',1.787]},'p G',{salvo:/Farja/})
pon(5195,'F','Salvador',{muro:[.313,.213,gris],reja:[1.513,'barras',cal,1.813],jamba:[.413,1.987,ladrillo,tapa],hoja:['#4b4642','lamas',1.813]},'C')

// RIU ANNA, NOU D'OCTUBRE y CREMALLER.
pon(5118,'F','Riu Anna',{muro:[1.213,.313,'#fff6e6','mamposteria'],reja:[.713,'lamasBlancas',cal,1.813],pilar:[.387,1.987,'#d8c4a4',tapa,undefined,4.4],hoja:[cal,'lamasBlancas',1.813]})
pon(5120,'F','Riu Anna|octubre',{muro:[1.787,.213,'#a9675e',undefined,'#c58b6a'],jamba:[.387,1.987,'#a9675e',tapa],hoja:[pardo,'liston',1.813]},'p p C')
pon(5185,'E','octubre',{muro:[1.013,.213,cal],seto:seto(1.913),jamba:[.387,1.813,cal,tapa],hoja:[pardo,'liston',1.713]},'p C',{retira:.25})
pon(5186,'E','Boniche',{muro:[.813,.213,cal],reja:[.787,'barras',negro,1.613],pilar:[.387,1.713,cal,tapa,undefined,4.8],seto:seto(1.713),hoja:[negro,'barras',1.687]})
pon(5191,'F','octubre',{muro:[.987,.213,'#f0e8d4'],reja:[.713,'balaustre',cal,1.613],pilar:[.387,1.787,cal,tapa,undefined,4.4],hoja:[cal,'barras',1.713]},undefined,{retira:.25})
pon(5292,'F','Romerets',{muro:[1.187,.213,'#dcd3c1'],reja:[.787,'lamasBlancas',cal,2.013],pilar:[.413,2.087,'#dcd3c1',undefined,undefined,3.6],hoja:[cal,'lamasBlancas',1.987]})
pon(5294,'E','Romerets',{muro:[1.213,.213,cal],seto:seto(1.913),jamba:[.387,1.813,cal,tapa],hoja:[cal,'lamasBlancas',1.713]})
pon(5295,'F','Boniche|octubre',{muro:[.813,.213,'#e9d9cf'],reja:[.787,'barras',cal,1.613],pilar:[.387,1.713,'#e9d9cf',tapa,undefined,4.8],seto:seto(1.713),hoja:[cal,'barras',1.687]})
pon(5297,'F','octubre',{muro:[.613,.213,terracota],reja:[.787,'barras',cal,1.413],pilar:[.387,1.613,terracota,tapa,undefined,4.4],hoja:[cal,'barras',1.513]},'p p C C')
pon(5298,'F','octubre',{muro:[.613,.213,ladrillo,'ladrillo'],reja:[1.213,'lamasBlancas',cal,2.013],pilar:[.487,2.013,ladrillo,tapa,undefined,4],hoja:[cal,'lamasBlancas',1.913]})
pon(5299,'F','octubre',{muro:[1.013,.213,hormigon],reja:[.987,'alambre','#9aa09c',2.213],jamba:[.387,2.013,hormigon],hoja:['#4b5053','lamas',1.913]})
pon(5300,'F','Romerets',{muro:[.713,.213,cal],reja:[1.187,'lamasBlancas',cal,2.013],jamba:[.413,2.013,cal],hoja:[cal,'lamasBlancas',1.913]})
pon(5303,'E','octubre|Boniche',{muro:[1.013,.213,cal],seto:seto(1.987),jamba:[.387,1.813,cal,tapa],hoja:[cal,'barras',1.713]})
pon(5304,'F','Cremaller',{muro:[.713,.213,cal],reja:[1.187,'tenis','#3f6b52',2.213],jamba:[.413,2.013,cal],hoja:[cal,'barras',1.913]})
pon(5308,'F','Cremaller',{muro:[.913,.213,'#e4dac5'],reja:[1.013,'liston','#a06d47',2.013],jamba:[.413,2.013,'#e4dac5'],hoja:['#a06d47','liston',1.913]})
pon(5309,'E','octubre',{muro:[1.013,.213,cal],reja:[.713,'barras',negro,1.613],pilar:[.387,1.813,cal,tapa,undefined,4.8],seto:seto(1.813),hoja:[negro,'barras',1.713]})

// ROMERETS y QUEROL. Conjuntos con varias puertas a la misma calle.
const lamas=(color,h=1.187)=>({muro:[h,.213,color],reja:[.613,'lamasBlancas',cal,1.813],pilar:[.387,h+.713,color,tapa,undefined,4.4],hoja:[cal,'lamasBlancas',1.787]})
pon(5456,'F','Romerets|Boniche',lamas(terracota),'p C p C p C p')
pon(5458,'F','Romerets',lamas('#dcc7a6'),'p C p C')
pon(5187,'F','Romerets',lamas('#d9d3c6',.987),'p C p C')
pon(5282,'F','Boniche|Martorell|Passeig',lamas(terracota),'p C p C p p')

// GLADIOL, BONICHE y JAUME I.
pon(5283,'E','Boniche|Jaume',{muro:[.813,.213,cal],reja:[.787,'barras','#8d9190',1.613],pilar:[.387,1.713,cal,tapa,undefined,4.8],seto:seto(1.713),hoja:['#8d9190','barras',1.687]})
const cipres={muro:[.413,.213,gris],seto:seto(2.213,.813),jamba:[.387,1.913,crema,tapa],hoja:[pardo,'liston',1.813]}
pon(5285,'F','Jaume|Passeig',cipres)
// 5286 solo asoma tres metros al paseo.
pon(5286,'F','Passeig',cipres,'p')
pon(5462,'F','Gladiol',{muro:[1.213,.213,cal],seto:seto(1.913),jamba:[.513,2.013,cal,ladrillo],hoja:['#8a3338','lamas',1.913]})
pon(5465,'F','Gladiol',{muro:[.413,.213,ladrillo,'ladrillo'],reja:[1.387,'tenis','#3f6b52',2.213],jamba:[.513,2.013,cal],hoja:['#3f6b52','lamas',1.813]})
pon(5467,'F','Jaume|Boniche',{muro:[.413,.213,cal],reja:[1.387,'alambre','#a5aaa8',2.013],jamba:[.413,1.987,cal],seto:seto(1.813),hoja:['#4b5053','lamas',1.813]})
pon(5468,'F','Boniche',{muro:[.813,.213,'#cf8f82'],seto:seto(2.013),jamba:[.413,1.913,'#cf8f82',tapa],hoja:[cal,'barras',1.813]})

// TORRES. Barrotes granates en las dos del poniente; en las crema, muro
// oliva con malla; en el conjunto rojizo, piedra, seto y madera.
pon([5667,5668],'F','Boniche|Jaume|Passeig',{muro:[.313,.213,gris],reja:[1.013,'barras',granate,1.813],hoja:[granate,'barras',1.313]},'p G p')
pon(5672,'F','Boniche|Josep|Jaume',{muro:[.613,.213,'#8f9a6c'],reja:[1.213,'alambre','#a5aaa8',2.213],hoja:['#8d9290','barras',1.787]},'p G p',{pasos:[[-430.6,392.4,3.213]]})
// 5673 y 5675 ya tienen el cierre medido en B4.
pon(5670,'F','Boniche',{muro:[.713,.313,'#fff6e6','mamposteria'],seto:seto(2.013,.713),jamba:[.413,1.813,'#d8c4a4',tapa],hoja:['#a3553c','liston',1.713]},'p p G',{salvo:/Ferrandis/})

// MARTOS, QUEROL y FERROCARRIL.
// Los patios de Cremaller son de patioRows.js.
pon(5311,'F','Boniche|Passeig',{muro:[.713,.213,cal],reja:[.787,'puntas',negro,1.613],pilar:[.387,1.613,cal,tapa,undefined,5.2],seto:seto(1.613,.513),hoja:[negro,'barras',1.613]},'p C p p p p')
pon(5312,'F','Ferrocarril|Boniche',{muro:[1.187,.213,'#d8c09a'],reja:[.613,'lamasBlancas',cal,1.813],pilar:[.387,1.887,'#d8c09a',tapa,undefined,4.2],hoja:[cal,'lamasBlancas',1.787]},'p C p p p')

// CAMPO. Almacén con malla. El seto del pozo cae fuera de su parcela.
pon(536,'F','.',{muro:[.213,.213,hormigon],reja:[1.587,'alambre','#9aa09c',2.413],jamba:[.187,1.887,'#9aa09c'],hoja:['#9aa09c','alambre',1.787]},'C',{todo:true})

export const fincas=[...vallas.keys()]
