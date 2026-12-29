import {bloque,villa,vanos,entre,lados,ciego,hilera,corto,mar,torre,por,rumbo,F} from './taller.js'
// Grupo 2 · franja del mar, de Rafael Balaguer a la Ratlla.
const BLANCO='#f5f3ec',CREMA='#ecdfc0',HUESO='#efe8d6',PARDO='#6b4430',GRIS='#8d9193',TEJA='#cfae96'

// ── Las torres (casillas 3,22 · 4,22 · 4,23)
// Cuatro torres crema con galerías oscuras y arcos en la última planta.
bloque(3680,F,{tone:'#e6dcc2',trim:'#e6dcc2',azotea:'#b98a6a',hierro:'#4a4038',dentro:'#8a7a62',tapia:CREMA,remate:['ático',.9,3,'#e6dcc2'],
 cara:torre('K2.8','V1.2 V.7x.9'),terraza:{slab:'#e6dcc2'}})
// Apartamentos Riviera: balcones de obra en escalera hacia la esquina.
bloque(3682,F,{tone:'#d6c6a8',trim:'#d6c6a8',azotea:'#a99a80',baranda:'chapa',hierro:'#d6c6a8',dentro:'#bba988',tapia:'#e3c4ae',
 cara:torre('T2.8','V1.2',{desde:4.6,b:'~N2.4'})})
// Castellmar: torres de obra ocre con terrazas de antepecho macizo y fondo oscuro,
// sobre una planta baja común que a la calle es un muro ciego (vista pública de 2024).
bloque(3802,F,{tone:'#dcc496',trim:'#e6d3aa',franja:'#e6d3aa',azotea:'#bdbab1',hierro:'#3b3a38',dentro:'#6a5a48',tapia:'#d9c49c',v:'#4a4038',peto:1.02,
 cara:torre('T3.4','V1.2 V.7x.9',{desde:4.6}),terraza:{letra:'T',slab:'#e6d3aa',tone:'#e6d3aa'},
 vol:{10494:{tone:'#dcc79f',franja:undefined,lados:ciego}}})
// Ladrillo gris claro con un paño salmón, forjados ocres y, en los frentes curvos,
// terrazas de lado a lado con baranda gris (vista pública de 2024).
bloque(4032,F,{tone:'#c9bba4',trim:'#e0bd8c',franja:'#e0bd8c',azotea:'#b0705a',baranda:'vidrio',hierro:'#59636c',v:'#59636c',dentro:CREMA,tapia:CREMA,
 cara:r=>r.edges.length>2&&!mar(r)?{b:'~N.9',a:'~V.9x1.3',aire:.12,franja:'#e0bd8c'}:r.length>1.8&&r.edges.length>2?{b:'~Q.95',a:'~Q.95',aire:.02,bw:1.3,hoja:'vidrio',franja:'#e0bd8c'}
  :r.length>4.5&&r.length<8?{b:'V1.2 V1.2',a:'V1.2x1.2 V1.2x1.2',extra:{strips:[[.5,2.4,'#dba887']]}}
  :torre('T3.6','V1.5x1.4 V1.5x1.4',{desde:4.6,extra:{strips:[[.5,3.2,'#dba887']]}})(r),terraza:{slab:'#e0bd8c'},cocheras:[11970,11972]})
const AZUL='#2f5b9c'
bloque(3441,F,{tone:'#ecd795',trim:AZUL,franja:AZUL,azotea:'#b98a6a',hierro:AZUL,dentro:'#ecd795',losa:'#5b93c4',tapia:'#cfccc4',
 cara:r=>r.length>11.5&&mar(r)?{b:'~P.9#2f5b9c V1#2f5b9c',a:vanos('T',r,4.2,.3),hondo:1.7}:r.length>9?{b:'~P.9#2f5b9c V1#2f5b9c',a:'~V1.2 V.7x.9'}:corto(r)})
bloque(3442,F,{tone:'#dedbd3',trim:BLANCO,azotea:'#cfcdc6',hierro:'blanco',dentro:BLANCO,tapia:BLANCO,
 cara:r=>mar(r)?{b:'~N2.6',a:vanos('T',r,4.4,.3),hondo:1.7}:{b:'~R1.1',a:'~V1.2 V.7x.9'}})
bloque(3443,F,{tone:'#ddd0b4',trim:'#ddd0b4',azotea:'#b0705a',baranda:'chapa',hierro:'#ddd0b4',dentro:'#bba988',
 cara:torre('T3','V1.2 V.7x.9',{desde:7.5})})
// Cinco cuerpos escalonados de losas finas y barandilla clara.
bloque(3444,F,{tone:'#b6baac',trim:BLANCO,azotea:'#bdbab1',hierro:'blanco',dentro:'#b9ad92',
 cara:r=>r.length>10?{b:'~N2.6',a:vanos('T',r,4,.15),hondo:1.8}:r.length>3.4?{b:'R1.1',a:mar(r)?'T2.8':'V1.2'}:corto(r)})
// Marina: ladrillo a los lados y terrazas blancas de vidrio.
bloque(3445,F,{tone:'#bf7752',obra:'ladrillo',trim:BLANCO,franja:undefined,azotea:'#c9c8c2',baranda:'vidrio',hierro:GRIS,v:'#59636c',hoja:'vidrio',dentro:'#efece4',
 cara:r=>r.length>7.5?mar(r)?{b:'~N3',a:vanos('T',r,4.6,.15),hondo:1.8}:{b:'~R1.2',a:'~V1.6x1 V.8x1'}:r.length>3.4?{b:'R1.1',a:'V1.2'}:corto(r),
 terraza:{tone:'#efece4',obra:undefined,slab:BLANCO}})

// ── Las hileras de Óscar Esplá, Fortea, Iturbi y Serrano (casillas 2,22 y 3,22)
// Casas crema de dos plantas, alero de teja y persianas de madera. Los cuerpos
// largos del Catastro son varias casas seguidas: se repite una puerta por casa.
const casas={tone:'#f3ecd9',trim:'#f3ecd9',teja:'ridge',caida:.24,barro:'#cbb4a3',v:PARDO,hoja:'persiana',hierro:'#4a4038',alero:.35,
 lados:lados(r=>r.length>14?{b:'~P1#6b4430 R1.4',a:'~B1.6 V.9'}:r.length>4?{b:'P1#6b4430 R1.4',a:'B1.6 V.9'}:r.length>2.6?{b:'R1',a:'V.9'}:{b:'',a:''})}
// La hilera de Mestre Penella: cada casa con su color y una cochera ancha a la calle.
// Los colores salen de la vista pública, de poniente a levante; el reparto es estimado.
const penella=['#e2cfa6/#7d828c','#e8dcc0/#8a8d92','#c08a6e/#5a4034','#a8b8cf/#4c4f55','#b3b2ba/#66707f','#eeece5/#4a3a30','#dfc592/#5a4034','#e8dcc0/#7d828c','#d9b583/#4c4f55','#eeece5/#5a4034','#c9a08a/#66707f','#e2cfa6/#8a8d92','#e8dcc0/#4a3a30']
const deColores=(desde,n)=>{
 // Desde la acera de enfrente se leen al revés: levante queda a la izquierda.
 const l=penella.slice(desde,desde+n).reverse().map(t=>t.split('/')),centro=k=>((k+.5)/n).toFixed(4)
 return lados(r=>rumbo(r.mira)==='n'&&r.length>14?{casas:l.map(([c])=>c),b:l.map(([,g],k)=>`G2.7#${g}@${centro(k)}`).join(' '),a:l.map((_,k)=>`V1x1.2#4a3a30@${((k+.27)/n).toFixed(4)} V1x1.2#4a3a30@${((k+.73)/n).toFixed(4)}`).join(' ')}
  :casas.lados.s(r))
}
villa(3593,F,{...casas,tejas:por(3593,()=>true),vol:{8756:{lados:deColores(0,7)},8760:{lados:deColores(7,6)}}})
// Catorce casas de José Serrano ya tenían su diseño y lo conservan.
const serrano=[8722,8723,8724,8725,8726,8728,8729,8730,8731,8732,8733,8735,8736,8737]
villa(3592,F,{...casas,tejas:por(3592,v=>!serrano.includes(v.bu)),salta:serrano})
villa(3591,F,{...casas,tejas:por(3591,v=>v.area>80),lados:lados(r=>r.length>8?{b:'P1#6b4430 N2.6 R1.2',a:'B1.6 V.9 V.9'}:r.length>4?{b:'R1.4',a:'V1.2'}:r.length>2.6?{b:'R1',a:'V.9'}:{b:'',a:''})})

// ── Mestre Chapí (casillas 2,22 a 3,23)
villa(3440,F,{tone:BLANCO,teja:'ridge',barro:'#5d5a58',puerta:'n',porche:'W3',hierro:'#3b3a38'})
villa(3449,F,{tone:'#ead3a0',teja:'ridge',barro:TEJA,puerta:'s',v:PARDO})
villa(3450,F,{tone:'#e3b596',trim:'#8f3b34',teja:'ridge',barro:'#c79f8b',puerta:'s',v:PARDO,hoja:'mallorquina'})
villa(3451,F,{tone:'#dcd6ca',trim:'#6d7276',teja:'hip',barro:TEJA,puerta:'s',v:GRIS,vol:{8311:{tone:'#8d8f8f'}}})
villa(3452,F,{tone:BLANCO,trim:'#6d7276',franja:'#8d8f8f',azotea:'#8d8f8f',puerta:'s',hierro:'#4a4f53',vol:{8315:{tone:'#8d8f8f'}}})
villa(3453,F,{tone:'#ecdcb8',teja:'ridge',barro:TEJA,puerta:'s'})
villa(3456,F,{tone:BLANCO,trim:'#c98a6d',franja:'#c98a6d',azotea:'#c9b8a2',puerta:'n',hierro:'#3b3a38',v:'#3f5f4c'})
villa(3457,F,{tone:'#ecd9a0',teja:'ridge',barro:TEJA,zocalo:['#efe7d8',.7,'mamposteria'],puerta:'n',v:'blanco',hoja:'mallorquina'})
villa(3458,F,{tone:BLANCO,teja:'ridge',barro:'#c79f8b',puerta:'n',hierro:'#3b3a38',v:'#4a4038',alta:'T3 V.9'})
villa(3459,F,{tone:'#c3b7a2',trim:'#8a7a62',teja:'hip',barro:'#6e5a4c',puerta:'n',v:'#4a4038',hoja:'persiana',hierro:'#4a4038'})
villa(3460,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'n',alta:'K2.6 V.9'})
villa(3462,F,{tone:'#f3f3f0',trim:'#f3f3f0',azotea:'#d4d3cd',puerta:'n',v:'#4a4f53',hoja:'persiana',w:'R1.2',alta:'V1.4'})
villa(3463,F,{tone:BLANCO,trim:'#8f3b34',teja:'ridge',barro:'#c79f8b',puerta:'n',v:PARDO})
villa(3464,F,{tone:BLANCO,teja:'ridge',barro:TEJA,zocalo:['#efe7d8',.8,'mamposteria'],puerta:'n',v:PARDO,hoja:'mallorquina',hierro:'blanco',alta:'T3 V1.1'})

// ── Vicent Asensio y Joaquín Rodrigo (casillas 2,23 y 3,23)
villa(3074,F,{tone:'#ece0b8',teja:'ridge',barro:TEJA,puerta:'e',v:'blanco',hoja:'mallorquina',hierro:PARDO,cocheras:[7379]})
villa(3465,F,{tone:'#efdfb0',teja:'ridge',barro:TEJA,puerta:'s'})
villa(3466,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'s',v:PARDO,hoja:'mallorquina',luz:'#cfc7b0'})
// Cinco casas iguales, crema y un cuerpo de color, de cubierta a una sola agua.
const color={3467:'#dba983',3468:'#cfa088',3469:'#efe3c4',3470:'#efe3c4',3471:'#a07c6e',3301:'#a65a5e',3305:'#8f9296'}
hilera(Object.keys(color).map(Number),F,{tone:'#efe3c4',trim:'#efe3c4',liso:true,azotea:'#d8cbb0',puerta:'s',w:'R1.4',alta:'B1.4 V.9',v:'blanco',hoja:'persiana',hierro:'blanco'},
 Object.fromEntries(Object.entries(color).map(([cp,c])=>[cp,{trim:c,extra:{strips:[[.3,2.2,c]]},...(cp==='3301'?{tone:'#ece9e2'}:{})}])))
villa(3298,F,{tone:'#ecd0c0',teja:'ridge',barro:'#cbb4a3',zocalo:['#efe7d8',.7,'mamposteria'],puerta:'n',cocheras:[7780]})
villa(3299,F,{tone:'#d2997f',trim:'#d2997f',liso:true,azotea:'#b5735a',puerta:'n',v:'blanco',hoja:'mallorquina',w:'V1.2',alta:'B1.8 V1.1'})
villa(3300,F,{tone:'#e8c79a',teja:'ridge',barro:TEJA,zocalo:['#efe7d8',1,'mamposteria'],puerta:'n',hierro:'#6d5a4c',cocheras:[7789]})
villa(3302,F,{tone:'#a9b28e',trim:'#a39c88',teja:'hip',barro:'#8d8478',puerta:'s'})
villa(3303,F,{tone:'#e2dcc8',teja:'ridge',barro:TEJA,puerta:'s',v:'blanco',hoja:'mallorquina',baranda:'balaustre',alta:'T3 V1.1'})
villa(3304,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'s',v:'#a9784f',hoja:'mallorquina'})
