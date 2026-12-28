import {finca,marquesina,vanos} from './taller.js'
// Bloques altos entre la avenida, Cervantes y Vila-real.
const F='Catastro, foto de fachada de 2017 y vista de calle de noviembre de 2024'

// Ferrandis Salvador 56-60 y Cervantes: tres bloques salmón con terrazas de
// baranda dorada en las cabezas y bajo abierto sobre pilares.
const salmon={tone:'#efdcbc',trim:'#dcb48a',teja:'alero',vueloAlero:.5,barro:'#8a7a66',azotea:'#b9a48c',baranda:'barras',hierro:'#b59a58',dentro:'#ecd3ad',
 v:'#8d8a80',hoja:'media',bw:3.2,puerta:'vidrio',remate:undefined}
// El Catastro mide algunas terrazas como franjas de un metro. Ahí el vano se
// queda en el plano, con la baranda por delante.
const fino=(r,v)=>v.area/r.length<2.4
const cabeza=(r,v)=>r.length>3?{b:vanos(fino(r,v)?'N':'W',r,5),a:fino(r,v)?vanos('Q',r,5.4,.3):[vanos('T',r,5.4),vanos('T',r,5.4),vanos('Q',r,5.4,.3)],hondo:1.7,bw:5}:{b:'',a:''}
const costado=(r,v)=>r.length>9?{b:'~W3.4 R1.2',a:'~V1.3 V.8x1.1',aire:1.3}:r.length>3.5?{b:fino(r,v)?'~N3.2':'~W3.2',a:vanos(fino(r,v)?'Q':'T',r,4.6),hondo:1.4,bw:3.6}:{b:'',a:r.length>1.8?'V.9':''}
finca(5159,F,{...salmon,lados:{e:cabeza,o:cabeza,n:costado,s:costado},
 salta:[17952,17946,17951,17959,17942,17953,17956,17964,17940],
 vol:{
  // La villa antigua de la finca, con su torreón
  17970:{tone:'#d9b98c',teja:'hip',alero:.45,barro:'#c08d68',lados:{n:{b:'~V1.2 _2',a:'~V1.1'},s:{b:'~V1.2 P1.1',a:'~V1.1'},e:'~V1.1',o:{b:'~V1.1',a:'~V1.1'}}},
  17976:{tone:'#d9b98c',teja:'hip',alero:.4,barro:'#c08d68',lados:{n:'~V1.3',s:'~V1.3',e:'~V1.3',o:'~V1.3'}},
  17974:{tone:'#d9b98c',teja:undefined,lados:{s:{b:'P1.1'},n:{b:''}}},17978:{tone:'#d9b98c',teja:'hip',barro:'#c08d68',lados:{e:{b:'~H1.6'},s:{b:'V1.2'},n:{b:'V1.2'}}},
  17945:{tone:'#d9b98c',teja:undefined,lados:{n:{b:'V1'}}},
  17941:{teja:undefined,lados:{n:{b:'P1'},s:{b:''}}},17998:{teja:undefined,lados:{s:{b:'P1'}}},17943:{teja:undefined,lados:{n:{b:'P1'}}},17944:{teja:undefined,lados:{n:{b:'P1'}}},17996:{teja:undefined,lados:{s:{b:'G2.2'}}},
  17968:{teja:undefined,remate:undefined,lados:{n:{b:'~V1.6x1'},s:{b:'~V1.6x1 P1'},o:{b:''}}}
 }})
marquesina(5159,F,[17952,17946,17951,17959,17942,17953,17956,17964,17940],{losa:'#e7ddca',poste:'#d3b48c'})

// Vila-real 2 y Ferrandis Salvador 62: crema con pilares ocres de arriba abajo
const pilares=(r,c='#cf9340')=>({strips:[...Array(3).keys()].map(i=>[i===0?.35/r.length:i===2?1-.35/r.length:.5,.55,c])})
finca(5160,F,{tone:'#f0e0bd',trim:'#cf9340',azotea:'#c7bba3',baranda:'barras',hierro:'blanco',dentro:'#e9c88f',v:'#e8e6df',hoja:'media',franja:'#d9ab63',
 lados:{e:r=>({a:vanos('T',r,3.6,.6),hondo:2.2,extra:pilares(r)}),o:r=>({b:vanos('W',r,4),a:vanos('T',r,3.6,.6),hondo:1.8,extra:pilares(r)}),
  n:{b:'~V1.2 _2',a:'~V1.3 V.7x1'},s:{b:'~V1.2 P1',a:'~V1.3 V1.3 T2.6',hondo:1.2}},
 vol:{17999:{lados:{s:{b:'~V1.4'}}}}})

// Vila-real 8: crema, terrazas en pico con antepecho blanco acristaladas y
// franjas verticales de celosía azul entre las ventanas.
const pico=(r,v)=>r.length>1.5?{b:r.length>2.6?vanos('N',r,3.4):'',a:vanos('V',r,3.2,.2),alf:1.02,extra:{belt:'#f7f4ea'}}:{b:'',a:''}
finca(5161,F,{tone:'#eee6d2',trim:'#f7f4ea',azotea:'#cfc8b8',franja:'#f7f4ea',v:'#e9ebe8',hoja:'vidrio',
 bandas:['#f7f4ea',.9],
 lados:{e:pico,o:pico,
  n:(r,v)=>v.bu===18014?r.length>4?{b:'~R1.2 N2.6',a:'~V1.1#5b7f9e L.7#7f96a6',alf:.95,aire:1}:{b:'',a:r.length>1.8?'V1#5b7f9e':''}:pico(r,v),
  s:(r,v)=>v.bu===18014?r.length>4?{b:'~R1.2 N2.6',a:'~V1.1#5b7f9e L.7#7f96a6',alf:.95,aire:1}:{b:'',a:r.length>1.8?'V1#5b7f9e':''}:pico(r,v)},
 salta:[18037,18017,18018,18019,18020,18021,18022,18023,18024,18025,18026,18027,18028,18029],
 vol:Object.fromEntries([18001,18002,18003,18004,18005].map(b=>[b,{bandas:undefined,franja:undefined,lados:{o:{b:'G2.4#blanco'},e:{b:'v.6'},n:{b:''},s:{b:''}}}]))})
marquesina(5161,F,[18017,18018,18019,18020,18021,18022,18023,18024,18025,18026,18027,18028,18029],{losa:'#a9b5a4',poste:'#eceae3'})

// Vila-real 12: gris con terrazas escalonadas en las esquinas, baranda
// granate y pilares crema.
const esquina=(r,v)=>v.levels<3?undefined:r.length>9?{b:'~N3',a:'~V1.2 T3 V.9',hondo:1.3}:r.length>1.7?{b:r.length>2.6?vanos('N',r,3):'',a:[vanos('Q',r,2.8,.22),vanos('Q',r,2.8,.22)],extra:{slab:'#efe5cd'}}:{b:'',a:''}
finca(5162,F,{tone:'#b9babb',trim:'#efe5cd',azotea:'#a65b4b',baranda:'barras',hierro:'granate',dentro:'#efe5cd',v:'#eef0ee',hoja:'vidrio',bw:2.6,
 lados:{n:esquina,e:esquina,s:esquina,o:esquina},salta:[18035,18036,18037,18038],
 vol:{18030:{tone:'#e9dfc8',azotea:'#c5b79d',lados:{n:{b:'~N3.4 R1.2'},s:{b:'~N3.4 P1.2'},e:{b:'~N3.4'},o:{b:'~N3.4'}}},
  18034:{lados:{n:'v.7',s:'v.7',e:'v.7',o:'v.7'}},18033:{lados:{n:'v.7',s:'v.7',e:'v.7',o:'v.7'}}}})
marquesina(5162,F,[18035,18036,18037,18038],{losa:'#f1efe8',poste:'#e8e4da'})

// Cervantes 21, Santa Eulalia: amarillo crema con cuerpos curvos y óculos
const curva=(r,v)=>v.levels<3?undefined:r.length>9?{b:'~W3 R1.2',a:'~V1.2 T3.2',hondo:1.2}:r.length>2?{b:vanos(fino(r,v)?'N':'W',r,3.6),a:vanos(fino(r,v)?'Q':'T',r,3.8,.3),hondo:1.4,extra:{belt:'#f8f6ee'}}:{b:'',a:''}
finca(5157,F,{tone:'#f0dda8',trim:'#f7efd6',azotea:'#d8c69a',baranda:'barras',hierro:'blanco',dentro:'#f0dda8',v:'blanco',hoja:'persiana',bw:3.2,
 remate:['ático',.7,6,'#f0dda8'],
 lados:{n:curva,s:curva,e:curva,o:curva},
 vol:{17923:{remate:undefined,lados:{n:'v.8',s:'v.8',e:'v.8',o:'v.8'}},17924:{remate:undefined,lados:{n:'v.8',s:'v.8',e:'v.8',o:'v.8'}}}})

// Cervantes 9: dos bloques grises con bandas blancas y balcones en los testeros
const testero=(r,v)=>r.length>4?{b:vanos('N',r,4),a:vanos('Q',r,4,.25),bw:3.4}:r.length>1.4?{b:'',a:vanos('Q',r,3,.2)}:{b:'',a:''}
const largo=(r,v)=>v.levels<8&&r.length>3?{b:'',a:vanos('Q',r,3.6,.2)}:r.length>4?{b:'~R1.1 N2.4',a:'~V1.1 V.7x1'}:{b:'',a:''}
finca(5158,F,{tone:'#a9afb2',trim:'#f1f2ef',franja:'#f1f2ef',azotea:'#b7b7b0',baranda:'barras',hierro:'blanco',v:'blanco',hoja:'persiana',puerta:'vidrio',bw:2.8,
 remate:['ático',.6,7,'#a9afb2'],lados:{e:testero,o:testero,n:largo,s:largo},
 vol:{17938:{remate:undefined,lados:{n:'v.7',s:'v.7',e:'v.7',o:'v.7'}},17936:{remate:undefined,lados:{n:'v.7',s:'v.7',e:'v.7',o:'v.7'}}}})

// Vila-real 1: dos torres recientes de lamas pardas oscuras entre forjados crema,
// con terrazas de vidrio y ático retranqueado
const nueva=(r,v)=>v.levels>6?{a:'~H2.2#humo'}:r.length>6?{b:'~N3 V1.6#humo',a:'~H1.4#humo T3 V1.8x1.4#humo',hondo:1.5}:r.length>1.8?{b:vanos('N',r,3),a:vanos(fino(r,v)?'Q':'T',r,3.6,.3),hondo:1.3}:{b:'',a:''}
finca(5104,F,{tone:'#8a6a54',trim:'#ddd1ba',bandas:['#ddd1ba',.42],azotea:'#8b8d8f',baranda:'mate',hierro:'#c8d3d6',dentro:'#6b5445',v:'humo',hoja:'vidrio',franja:'#6f5443',
 lados:{n:nueva,s:nueva,e:nueva,o:nueva},vol:{17643:{tone:'#f3f1ea',bandas:undefined,franja:undefined,lados:{o:{b:'P1.2'}}},17644:{tone:'#f3f1ea',bandas:undefined,franja:undefined,lados:{o:{b:'P1.2'}}}}})
