import {finca,marquesina,vanos,casa,lados,cuarto,cada,lotes,F} from './taller.js'
// Pareadas y adosados de Almenara, la Punta, Columbretes, Alcalà de Xivert y Vicent Fuentes.
const NOGAL='#6b4430',BLANCO='#f5f3ec'

// Almenara 11: diez casas en diente, crema y pardo alternos, con garaje bajo la escalera.
const diente=(r,v)=>r.length<1.3?{b:'',a:''}:v.levels>1?{b:'',a:r.length>3?'V1.7x1.2':'V1.2x1.2'}:{b:r.length>3?'G2.3#6b4a36':'P.9#8a5a3a'}
finca(4607,F,{tone:'#e7dca4',trim:'#cdb87e',azotea:'#b98d70',teja:'alero',vueloAlero:.3,barro:'#b98d70',v:'#8d8f8c',hoja:'mallorquina',
 lados:{n:diente,s:(r,v)=>r.length<2?{b:'',a:''}:v.levels>1?{b:'',a:'V1.4'}:{b:'H2.2 V.8x1'},e:(r,v)=>({b:'',a:r.length>7?'':''}),o:{b:'',a:''}},
 vol:{...Object.fromEntries((lotes.get(4607)??[]).filter(v=>v.levels>1&&v.area<14).map(v=>[v.bu,{tone:'#a98560',teja:undefined}])),
  ...Object.fromEntries((lotes.get(4607)??[]).filter(v=>v.levels<2).map(v=>[v.bu,{teja:undefined,azotea:'#cbb9a4'}]))}})

// Jaume I 233: tres plantas crema con petos de ladrillo y cubierta inclinada.
const petos=(r,v)=>r.length>4.6?{b:'~G2.4#8e908e R1.2',a:v.area/r.length<3?vanos('Q',r,5,.1):'~V1.6 V1.1',extra:{belt:'#a86a50'}}:{b:'',a:''}
finca(4649,F,{tone:'#e6d7b6',trim:'#a86a50',teja:'ridge',tejas:[15491],caida:.15,barro:'#c9a58c',v:'blanco',hoja:'mallorquina',baranda:'mate',hierro:'#dccba6',azotea:'#d5c4a4',vuelo:.3,
 lados:{o:petos,e:petos,n:{b:'R1.2',a:'V1.2 V.7x.9'},s:{b:'R1.2',a:'V1.2 V.7x.9'}},
 vol:{15493:{lados:{o:{b:'',a:'Q2.4'},n:{b:'',a:''}}},15489:{lados:{o:{b:'',a:'Q2.4'},s:{b:'',a:''}}},...cada([15490,15494],{tone:'#a86a50',obra:'ladrillo',lados:{n:{b:'P1 V1.2'},s:{b:'P1 V1.2'},e:{b:''},o:{b:''}}})},salta:[15492,15495]})
marquesina(4649,F,[15492,15495],{losa:'#eceae4',poste:'#a86a50'})

// Tres pareadas de tres plantas con terrazas a los dos lados.
const pareja=(cp,s)=>{const {bajas=[],...t}=s
 return finca(cp,F,{trim:'#e9e5d8',azotea:'#d9d3c4',teja:'hip',tejas:[],caida:.17,barro:'#c9a58c',alero:.45,v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',vuelo:.12,
  lados:{e:(r,v)=>r.length<1.6?{b:'',a:''}:v.levels===1?{b:'~N2.6'}:v.area/r.length<3.2?{b:vanos('N',r,3.6,.4),a:vanos('Q',r,4,.2)}:{b:'~H2 P1',a:'~V1.4'},
   o:(r,v)=>r.length<1.6?{b:'',a:''}:v.levels===1?{b:'~N2.6'}:v.levels===2?{b:vanos('N',r,3.4,.4),a:vanos('Q',r,3.6,.2)}:{b:'~V1.2',a:'~V1.4'},
   n:r=>({b:r.length>4?'V1.1 P1':'',a:r.length>4?'V1.2 V1.2':''}),s:r=>({b:r.length>4?'V1.1 P1':'',a:r.length>4?'V1.2 V1.2':''})},...t,
  vol:{...cada(bajas,cuarto('e','G2.4#blanco',{azotea:'#b9795c'})),...t.vol}})}
pareja(4652,{tone:'#e9e3cf',tejas:[15510,15514],bajas:[15508],vol:{15510:{tone:'#d6a47f',v:NOGAL},15511:{tone:'#d6a47f'},15507:{tone:'#d6a47f'},15509:{tone:'#d6a47f'},15512:{tone:'#d6a47f'},15518:cuarto('s','G2.4#blanco',{azotea:'#b9795c'})}})
pareja(4653,{tone:BLANCO,tejas:[15524],vol:{15525:cuarto('n','G2.4#blanco',{azotea:'#c9a58c'})},salta:[15520]})
pareja(4656,{tone:BLANCO,tejas:[15544]})
pareja(4654,{tone:'#c27763',v:'#eadfc4',trim:'#eadfc4',tejas:[15527],vol:{15529:{tone:'#f3f1ea'},15526:cuarto('s','G2.6#blanco',{azotea:'#d9d3c4'})}})
pareja(4655,{tone:BLANCO,tejas:[15532],bajas:[],vol:{15530:cuarto('s','G2.6#blanco',{azotea:'#e6e4de'})}})
marquesina(4653,F,[15520],{losa:'#e4e4df',poste:'blanco'})

// La Punta 53: tres hileras blancas con porche y terraza corrida a un lado.
const corrida=(r,v)=>v.levels===1?r.length>6?{b:vanos('W',r,5.2,.35)}:{b:''}:r.from?{a:vanos('H',r,5.2,3.4)}:r.length>20?{b:'~V1.1 P.95#7a5138',a:'~V1.2 V.7x.8'}:{b:'V1.1',a:'V1.1 V1.1'}
finca(4408,F,{tone:BLANCO,trim:'#e6e1d3',teja:'ridge',tejas:[14572,14573,14574],caida:.13,alero:.2,barro:'#b39682',azotea:'#c99a7c',v:NOGAL,hoja:'media',lados:lados(corrida),
 vol:cada([14569,14570,14571],{remate:['barras',.95,undefined,'#4a4d4f']})})

// La Punta y Ferrocarril: seis villas con torreón redondo y teja clara.
const villa=(r,v)=>v.levels===1?r.length>2.6?{b:'W2.4'}:{b:''}:r.from?{a:r.length>2.6?'H1.6':''}:r.length>5?{b:'V1.4 V1.4',a:'V1.3 V1.3'}:r.length>2.4?{b:'V1.2',a:'V1.2'}:r.length>1.2?{b:'',a:'V.6x1'}:{b:'',a:''}
const tonos={14556:'#ead79f',14555:'#ead79f',14554:'#f1ece0',14565:'#e6b9a4',14559:'#ead79f',14561:'#f1ece0'}
finca(4406,F,{tone:'#ead79f',trim:'#f3ead0',teja:'hip',tejas:[14556,14555,14554,14565,14559,14561],caida:.2,alero:.5,barro:'#d3b793',v:'blanco',hoja:'persiana',baranda:'barras',hierro:'#4a4d4f',azotea:'#d9b99a',lados:lados(villa),
 vol:Object.fromEntries((lotes.get(4406)??[]).map(v=>[v.bu,tonos[v.bu]?{tone:tonos[v.bu]}:{remate:['barras',.9,undefined,'#4a4d4f']}]))})

// Vicent Fuentes 4: ocho casas en crema, arena y blanco, con mirador al jardín.
const LARGO=110
const jardin=(r,v)=>r.length>9?{b:'V1.2 P.95#7a5138 V1.2',a:'V1.2 V.7x.9 V1.2'}:r.length>4?{b:'~H2.4',a:'~V1.8 V1.3'}:r.length>2?{b:'V1.1',a:'V1.1'}:{b:'',a:''}
const ocho=[14707,14708,14709,14710,14711,14712,14713,14714]
finca(4446,F,{tone:'#e3d1a4',trim:'#efe6cf',teja:'ridge',hilera:LARGO,caida:.17,alero:.4,barro:'#c4a27f',v:'blanco',hoja:'persiana',baranda:'mate',hierro:'#cfc3a5',bw:1.8,
 lados:{e:r=>r.length>4?{b:'W3 V1.4',a:'T3 V1.4',hondo:1.3}:{b:'',a:''},o:r=>r.length>4?{b:'W3 V1.4',a:'T3 V1.4',hondo:1.3}:{b:'',a:''},n:jardin,s:jardin},
 vol:Object.fromEntries(ocho.map((b,i)=>[b,{tone:['#e3d1a4','#efe9da','#c9ad84','#c9ad84','#efe9da','#e3d1a4','#eadfb9','#efe9da'][i]}]))})

// Vicent Fuentes 8: pareadas a dos aguas, unas amarillas y otras azuladas.
const cuerpo=(r,v)=>r.length>6?{b:'V1.3 V1.3',a:'V1.2 V1.2'}:r.length>3.4?{b:'V1.3',a:'V1.2'}:r.length>1.7?{b:'V1',a:'V.7x.9'}:{b:'',a:''}
const amarillas=[14719,14720,14721,14733,14716,14731,14722,14723,14724]
finca(4447,F,{tone:'#f1efe8',trim:'blanco',teja:'ridge',hilera:LARGO,caida:.2,alero:.4,barro:'#b98d72',v:'blanco',hoja:'persiana',baranda:'balaustre',hierro:'blanco',lados:lados(cuerpo),
 vol:{...Object.fromEntries(amarillas.map(b=>[b,{tone:'#dcc182'}])),...cada([14729,14730,14732],{tone:'#c4d0d8'}),
  ...cada([14721,14732,14731,14735,14740,14717,14724,14718,14726,14727],{teja:'hip'}),
  ...cada([14725],{tone:'#f1efe8',teja:undefined,azotea:'#cbb9a4',lados:{o:{b:'S3#blanco'},s:{b:''},n:{b:''},e:{b:''}}})},salta:[14728]})
marquesina(4447,F,[14728],{losa:'#c9bfae',poste:'#e6e1d3'})

// Columbretes y Alcalà de Xivert: la urbanización de casas a dos aguas con
// pérgola blanca en la terraza y cochera delante.
const colores=['#b3b8bd','#f1efe8','#e6d9b8','#b3b8bd','#f1efe8','#dcc7a6']
const frente=(r,v)=>r.length>9?{b:'V1.2 P.95#7a5138 V1.2',a:'V1.2 V.7x.9 V1.2'}:r.length>5.2?{b:'W3 V1.2',a:'T3 V1.2',hondo:1.4}:r.length>3?{b:'V1.6',a:'V1.3'}:r.length>1.8?{b:'V.9',a:'V.7x.9'}:{b:'',a:''}
for(const cp of [4430,4431])finca(cp,F,{tone:'#f1efe8',trim:'#e4e0d4',teja:'ridge',hilera:LARGO,caida:.17,alero:.4,barro:'#b08e74',v:'blanco',hoja:'persiana',baranda:'barras',hierro:'blanco',lados:lados(frente),
 vol:{...Object.fromEntries(lotes.get(cp).filter(v=>v.levels>1).map((v,i)=>[v.bu,{tone:colores[(i+(cp&1)*2)%6]}])),...cada([14653,14661,14665],{teja:'hip',caida:.12,lados:lados({b:'N1.6'})}),
  // Estas tres hileras miran a Columbretes: su cumbrera va al revés.
  ...cada([14650,14651,14668].filter(b=>cp===4431),{hilera:20})}})
