import {finca,marquesina,vanos,entre,lados,cuarto,cada,F} from './taller.js'
// Bloques de apartamentos entre Ferrandis Salvador, Almenara y la Punta.
const fino=(r,v)=>v.area/r.length<2.6

// Columbretes 20: tres bloques color arena con teja en el alero, balcones en
// las esquinas y barandas granate.
const arena=(r,v)=>v.levels===7||v.levels===10?{b:'',a:r.length>3?'v.7':''}:r.length>9?{b:entre(r,'N3','R1.1',2.6),a:entre(r,'T3','V1.2',2.9),hondo:1.4}:
 r.length>5?{b:'N2.6 R1.1',a:'T3 V1.1',hondo:1.4}:r.length>2.2?{b:'N1.8',a:vanos('Q',r,3.4,.3)}:{b:'',a:''}
finca(4606,F,{tone:'#d8b898',trim:'#c79a78',teja:'alero',vueloAlero:.55,barro:'#c08a66',azotea:'#c98a63',franja:'#c79a78',baranda:'barras',hierro:'granate',dentro:'#cda684',v:'#ece7dc',hoja:'persiana',bw:2.4,
 lados:lados(arena),
 vol:cada([15260,15261,15259],{teja:'hip',caida:.16,barro:'#c08a66',franja:undefined})})

// La Punta 25: tres torres crema con miradores blancos en las esquinas.
const torre=(r,v)=>v.levels===10?{b:'',a:r.length>2.4?'V.8x.8':''}:r.length>9?{b:entre(r,'N2.6','R1.1',2.7),a:entre(r,'T2.8',v.area>60?'V1.1 v.6':'V1.1',4.4),hondo:1.3}:
 r.length>5?{b:'N2.4 R1.1',a:'T2.8 V1.2',hondo:1.3}:r.length>1.7?{b:'',a:vanos('Q',r,3,.24)}:{b:'',a:''}
finca(4612,F,{tone:'#e2cda9',trim:'#efe2c8',azotea:'#d2b490',baranda:'barras',hierro:'blanco',dentro:'#d9c29c',v:'blanco',hoja:'persiana',arco:.35,bw:2.2,remate:['ático',.7,9,'#e2cda9'],
 lados:lados(torre),salta:[15319],vol:{...cada([15316,15317,15318],{remate:undefined}),15314:cuarto('n','P1.1#blanco _2 V1.2',{tone:'#e2cda9',azotea:'#d2b490'})}})
marquesina(4612,F,[15319],{losa:'#e8ebea',poste:'#6d7173',paso:6})
// Caseta de la parcela verde de Algímia
finca(4611,F,{tone:'#f2efe6',trim:'#ddd6c6',teja:'ridge',caida:.22,barro:'#c98d6a',lados:{e:{b:'P.9#8a5a3a'},o:{b:'W2.4'},n:{b:'v.6'},s:{b:''}}})

// Algímia 33, Marazahar: crema con forjados y petos verdes. Balcones corridos en las cabezas.
const VERDE='#6f917c'
const cabo=(r,v)=>r.length>6?{b:'~G2.4#4b4f50',a:vanos(fino(r,v)?'Q':'T',r,5.2,.12),hondo:1.6,bw:3,extra:{slab:VERDE}}:r.length>1.6?{b:'',a:vanos('Q',r,2.6,.1),extra:{slab:VERDE}}:{b:'',a:''}
finca(4610,F,{tone:'#eadda8',trim:'#e0cf95',azotea:'#b9604f',baranda:'barras',hierro:'#3f5c4b',dentro:'#eadda8',v:'#eceade',hoja:'persiana',vuelo:.2,
 lados:{e:cabo,o:cabo,n:r=>r.length<3?{b:'',a:''}:({b:'~G2.4#4b4f50 R1.1',a:'~V1.2#eceade V1#7d8c80',aire:1.2,extra:{strips:[[.3,1.25,VERDE],[.72,1.25,VERDE]]}}),s:{b:'~G2.4#4b4f50',a:'~V1.3 V.8x1.1'}},
 vol:cada([15310,15312],{lados:{n:{b:'P1.2',a:'V1.2#5a6165'},e:{b:'',a:''},o:{b:'',a:''},s:{b:'',a:''}}})})

// La Punta 35 y 37: tres plantas, bajo de ladrillo y escalera con celosía blanca.
const punta=(cp,tone,ladrillo,torre,s)=>finca(cp,F,{tone,trim:'#e9e3d3',azotea:'#b9604f',v:'#eceade',hoja:'persiana',remate:['ático',.75,3,tone],bajo:[ladrillo,2.7,'ladrillo'],baranda:'barras',hierro:'blanco',
 lados:{n:r=>r.length>3.5?{b:r.length>8?'P1 G2.3#5b3a2c G2.3#8a5a3a':'P1 G2.3#5b3a2c',a:'~V.7x.9 V1.4'}:{b:'',a:''},s:{b:'~V1.4 P1',a:'~V1.4 V1.4'},e:{b:'V1.1',a:'V1.1'},o:{b:'V1.1',a:'V1.1'}},...s,
 vol:{[torre]:{remate:undefined,bajo:undefined,lados:{n:r=>({b:'P1.1#8a5a3a',a:['L1.7#blanco','L1.7#blanco',''],extra:{strips:[[.07,.3,ladrillo,'ladrillo'],[.93,.3,ladrillo,'ladrillo']]}}),e:{b:'',a:''},o:{b:'',a:''},s:{b:'',a:''}}},...s?.vol}})
punta(4608,'#e3d9b9','#a86a50',15304,{vol:cada([15299,15300,15302,15303],{lados:{s:{b:'~W3',a:'~T3.4'},e:{b:'',a:'V1.1'},o:{b:'',a:'V1.1'},n:{b:'',a:''}}})})
punta(4609,'#f4f3ef','#8a4b48',15307,{azotea:'#7d858c',vol:{15306:{tone:'#f4f3ef',remate:['ático',.5,undefined,'#f4f3ef'],azotea:'#c07a64',lados:{s:{b:'~N3'},e:{b:'N2.6'},n:{b:'P1'},o:{b:''}}}}})

// La Punta 17: amarillo con testeros y escalera de ladrillo.
const LADRILLO='#a9654c'
finca(4614,F,{tone:'#e2cb78',trim:'#efe9d6',franja:'#efe9d6',azotea:'#cfcac0',v:'blanco',hoja:'persiana',baranda:'mate',hierro:'#efe9d6',remate:['ático',.6,5,'#e2cb78'],
 lados:{n:r=>r.length>5?{b:'~R1.2 R.7x.8',a:'~V1.3 V.6x.7#7a7f82 V1.2',extra:{strips:[[.5,1.6,LADRILLO,'ladrillo']]}}:{b:'',a:r.length>1.6?'V1.2x1.1':''},s:r=>({b:'~R1.3',a:r.length>5?'~T3 V1.1':'V1.1',hondo:1.1})},
 vol:{15335:{lados:{n:r=>r.length>5?{b:'~R1.2 R.7x.8',a:'~V1.3 V.6x.7#7a7f82 V1.2',extra:{strips:[[.5,1.7,LADRILLO,'ladrillo']]}}:{b:'',a:r.length>1.6?'V1.2x1.1':''},s:r=>({b:'~R1.3',a:r.length>5?'~T3 V1.1':r.length>2?'V1.1':'',hondo:1.1}),
    e:r=>r.length>5?{tone:'#a9654c',b:'',a:'v.6',extra:{finish:'ladrillo'}}:{b:'',a:''},o:r=>r.length>5?{tone:'#a9654c',b:'',a:'v.6',extra:{finish:'ladrillo'}}:{b:'',a:''}}},
  15336:{tone:LADRILLO,obra:'ladrillo',franja:undefined,remate:undefined,lados:{n:{b:'P1.6#7a5138',a:'V1.7x1.5#blanco'},e:{b:'',a:''},o:{b:'',a:''},s:{b:'',a:''}}}},
 salta:[15332,15333,15334]})
marquesina(4614,F,[15332,15333,15334],{losa:'#b7b9b6',poste:'#6d7173'})

// Ferrandis Salvador 138, Benisol: torre beige de forjados crema, con galerías
// cerradas de carpintería oscura en las cuatro esquinas (vista pública de 2024). Los locales del paseo no se tocan.
const FORJADO='#f0e4cd'
const esquina=(r,v)=>r.length>4.5?{b:vanos('N',r,4),a:vanos('M',r,3.2,.08),bw:3,extra:{slab:FORJADO}}:r.length>1.3?{b:'',a:vanos('M',r,2.6,.08),extra:{slab:FORJADO}}:{b:'',a:''}
const medio=(r,v)=>v.levels>11?{b:'',a:r.length>4?'v.7':''}:r.length>9?{b:'~N2.4 R1.1',a:'~V1.3 V.7x1'}:r.length>3?{b:'N2',a:'V1.2 V1.2'}:{b:'',a:''}
finca(4615,F,{tone:'#dac8ad',trim:FORJADO,azotea:'#c18f70',mirador:FORJADO,luz:'carbon',fondo:.2,baranda:'mate',hierro:'#4f453b',v:'#e9e3d4',hoja:'vidrio',puerta:'vidrio',vuelo:.3,remate:['ático',.6,11,'#dac8ad'],
 lados:lados(medio),
 vol:{...cada([15338,15339,15340,15341],{lados:lados(esquina)}),15343:{remate:undefined,lados:lados(medio)},
  15337:{tone:'#dba58e',trim:'#f0e4d6',teja:'hip',caida:.24,barro:'#cf8a5e',remate:undefined,lados:lados(r=>({b:r.length>3?'H2.6#blanco':''}))}}})

// La Punta 15: tres bloques recientes, grises y blancos, con ático de pizarra.
const reciente=(r,v)=>{
 const m=r.mira<45||r.mira>=315?'n':r.mira<135?'e':r.mira<225?'s':'o'
 if(v.levels===5)return {b:'',a:r.length>4?vanos('H',r,3.4,.9):r.length>2?'V1.2':''}
 if(v.area/r.length<3&&v.levels<5&&v.area<45)return r.length>1.6?{b:r.length>3?vanos('N',r,4,.4):'',a:vanos('Q',r,4.4,.1),bw:2.6}:{b:'',a:''}
 if(r.length>9&&(m==='n'||m==='s'))return {tone:'#f1f1ee',b:'~N2.6 V1.4x1.4#negro',a:'~V1.5x1.5#negro',aire:1.6}
 return r.length>5?{b:vanos('N',r,4,.5),a:'T3.2 V1.4',hondo:1.4}:r.length>1.8?{b:'',a:r.length>3?'H2':'V1.1'}:{b:'',a:''}
}
finca(4626,F,{tone:'#6e7276',trim:'#83878a',azotea:'#a9a49a',liso:true,baranda:'barras',hierro:'#2f3336',dentro:'#83878a',v:'#3a3e42',hoja:'vidrio',puerta:'vidrio',vuelo:.6,remate:['barras',.95,4,'#3a3e42'],
 lados:lados(reciente),vol:cada([15382,15387,15391,15392,15386,15381].filter(b=>[15382,15387,15392].includes(b)),{tone:'#e9e8e3',remate:undefined,teja:'hip',caida:.2,barro:'#55606e',cubre:'pizarra',lados:lados(reciente)})})

// Ferrandis Salvador 134: amarillo pálido, forjados verdes y barandas blancas.
// La cabeza del paseo y la tienda ya estaban hechas y se conservan.
const terraza=r=>r.length>4?{b:vanos('N',r,3.6,.5),a:vanos('Q',r,3.8,.14),bw:2.4,extra:{slab:VERDE}}:r.length>1.2?{b:'',a:vanos('Q',r,2.4,.1),extra:{slab:VERDE}}:{b:'',a:''}
finca(4636,F,{tone:'#eadb9d',trim:'#f6f1dc',azotea:'#eceae4',baranda:'barras',hierro:'blanco',v:'blanco',hoja:'persiana',puerta:'vidrio',vuelo:.25,remate:['barras',.9,6,'blanco'],
 lados:{n:r=>r.length>6?{b:'~R1.2 N2.2',a:'~V1.2 V.7x.9'}:r.length>2?{b:'P1.1',a:'V1.1'}:{b:'',a:''},s:r=>r.length>6?{b:'~R1.3 N2.2',a:'~V1.4 V1.2'}:r.length>2?{b:'',a:'V1.2'}:{b:'',a:''},o:r=>r.length>6?{b:'R1.1 R1.1',a:'V1 V1'}:{b:'',a:''},e:r=>r.length>2.4?{b:'',a:'V1.1'}:{b:'',a:''}},
 vol:{...cada([15435,15436,15433,15434,15438,15437],{remate:undefined,lados:lados(terraza)}),15440:{remate:undefined,lados:{n:{b:'P1.1',a:'V1x1#7a7f82'}}}},salta:[15431]})
marquesina(4636,F,[15431],{losa:'#dfe2e0',poste:'#8d9193'})

// La Punta 8: torre crema con bandas teja a la altura de las ventanas y
// balcones de barandilla verde en las esquinas.
const TEJA='#b9775b'
const balcon=(r,v)=>r.length>8?{b:vanos('S',r,3.4,.5).replaceAll(' ','#2f6b4c ')+'#2f6b4c',a:vanos('Q',r,4.2,.5),bw:2.6,extra:{slab:TEJA}}:r.length>2?{b:'',a:vanos('Q',r,4.4,.1),bw:2,extra:{slab:TEJA}}:{b:'',a:''}
const banda=(r,v)=>v.area<90?{b:'',a:r.length>5?'v.7':''}:r.length>5?{b:'~R1.2 N1.8',a:'~V1.3 V.8x1.1'}:r.length>2?{b:'',a:'V1.1'}:{b:'',a:''}
finca(4640,F,{tone:'#eadfc8',trim:'#eadfc8',azotea:'#cfd0cc',bandas:[TEJA,1.25],baranda:'barras',hierro:'#3f7a5c',v:'blanco',hoja:'persiana',vuelo:.35,remate:['ático',.6,11,TEJA],
 lados:lados(banda),vol:{...cada([15453,15454,15455,15456,15457],{remate:undefined,lados:lados(balcon)}),15459:{remate:undefined,bandas:undefined,tone:'#c98d6e',lados:lados({b:'',a:''})}}})

// Gimeno Tomás 3, hotel: teja con galerías corridas y cubiertas inclinadas.
// La recepción, el rótulo y el jardín de entrada se conservan.
const galeria=r=>r.length>8?{b:'~N2.6 A1.8#5b3a2c',a:vanos('T',r,3.9,.45),hondo:1.5}:r.length>4?{b:'~R1.2',a:'V1.2 V1.2'}:{b:'',a:''}
finca(4646,F,{tone:'#d27d5c',trim:'#bd694a',azotea:'#d2895f',baranda:'barras',hierro:'#6f3325',dentro:'#d98a66',v:'#5b3a2c',hoja:'vidrio',caida:.13,barro:'#d2895f',alero:.3,
 lados:lados(galeria),vol:{...cada([15482,15484,15488],{teja:'hip',lados:lados({b:'',a:'V1.2x.8'})}),15487:cuarto('e','P1'),15483:{lados:{s:{b:'~V1.2'},e:{b:'P1'},o:{b:''}}},15480:{lados:{n:{b:'~A1.9#5b3a2c'},o:{b:''},e:{b:''}}}}})
