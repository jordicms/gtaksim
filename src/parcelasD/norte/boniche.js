import {finca,marquesina,cuerpos,lotes,lienzos,F,E} from './taller.js'
// Casillas -2,2 y -3,2 · torres de Boniche y Jaume I, y el conjunto rojizo
// de Boniche con Ferrandis Salvador.

// En estas torres el plano separa cada pila de terrazas como un cuerpo
// pequeño. Sus frentes van abiertos de lado a lado y sustituyen al panel de
// terrazas deducido de balconadas.json.
const pilas=(cp,test)=>lotes.get(cp).filter(v=>v.levels>5&&test(v))
const terrazas=(cp,test,spec)=>{
 const caras={},vol={}
 for(const v of pilas(cp,test)){
   vol[v.bu]={azotea:spec.azotea??spec.tone,liso:true,...spec}
   for(const r of lienzos(v))if(r.c!=='m'&&r.length>1.2)caras[v.bu+'/'+r.edges[0]]={a:'T'+(r.length-.3).toFixed(1),b:'T'+(r.length-.3).toFixed(1),tone:spec.tone,extra:{ownTerraces:true}}
 }
 return {vol,caras}
}
const persianas={v:'blanco',hoja:'persiana'}

// 5668 · torre oliva de once y doce plantas.
{const t=terrazas(5668,v=>v.area<30,{tone:'#ece5d2',trim:'#f1ecdf',hierro:'#33493b',dentro:'#d9cfb6',hondo:1.7,peto:.24})
finca(5668,F,{tone:'#e9e1cc',trim:'#f1ecdf',b:'~V1.3 P1.4#aluminio',a:'~V1.3',bp:'~V1.3 P1.4#aluminio',ap:'~V1.3',...persianas,franja:'#d8cfb8',azotea:'#a9a496',salta:[20164,20165,20166],
 vol:{...t.vol,20167:{b:'P1.6#aluminio'},20175:{a:'',tone:'#6d7150'}},
 caras:{...t.caras,...Object.fromEntries([5,11,21,27].map(e=>['20174/'+e,{tone:'#737651',a:'V1',b:'V1'}]))}})}
marquesina(5668,[20164,20165,20166],{metal:'#7d827f',color:'#a7a69d',alto:2.5,caida:.3})

// 5667 · dos torres grises con balcones blancos y barandillas granates.
finca(5667,F,{tone:'#b9b6ae',trim:'#f2efe8',b:'~V1.3 P1.4#aluminio',bb:'~V1.3 P1.4#aluminio',a:'B8.6 V1',aa:'~V1',bp:'~V1.2',ap:'~V.9 V1.2',...persianas,hierro:'#b0303f',vuelo:1.35,azotea:'#a7a39a',salta:[20153,20154,20155,20156,20157],
 caras:Object.fromEntries([['20158/4','B11.4'],['20158/8','V.9'],['20158/1','B5.6'],['20158/3','B4.8'],['20158/5','B4.8'],['20158/7','B5.6'],['20159/6','B11.4'],['20159/1','V1 V1 V1'],['20159/3','B6.4'],['20159/5','V1 V1'],['20159/8','B4.4'],['20159/10','V1 V1 V1'],['20159/12','B7.4'],
   ['20162/6','B11.4'],['20162/1','V1 V1 V1'],['20162/3','B6.4'],['20162/5','B4.4'],['20162/8','V1 V1'],['20162/10','B6.6'],['20162/12','V1 V1 V1'],['20163/4','B11.4'],['20163/1','B5.6'],['20163/3','B4.6'],['20163/5','B4.8'],['20163/7','B5.6']].map(([k,a])=>[k,{a,b:'~V1.2'}])),
 vol:cuerpos([20160,20161],{a:'',ap:'',tone:'#cfccc3'})})
marquesina(5667,[20153,20154,20155,20156,20157],{metal:'#b9bab6',color:'#7e8280',alto:2.45,caida:.34})

// 5672 · torres crema con pilas de terrazas ocres y barandilla marrón.
{const t=terrazas(5672,v=>[20308,20310,20312,20315].includes(v.bu),{tone:'#d6ab65',trim:'#d6ab65',hierro:'#4b3028',dentro:'#e8dcb6',hondo:1.6,peto:.3})
const lisas={}
for(const v of lotes.get(5672).filter(v=>v.levels>9))for(const r of lienzos(v))if(r.length>9.5&&r.c!=='m')lisas[v.bu+'/'+r.edges[0]]={a:'V1.3 V.7x.9 V1.3 V.7x.9 V1.3',b:'V1.3 V1.3 V1.3',tone:'#eee3bf'}
finca(5672,F,{tone:'#eee3bf',trim:'#e5d7ab',b:'~V1.3 P1.4#aluminio',a:'~V1.3',bp:'~V1.3',ap:'~V1.3',...persianas,azotea:'#a55a45',remate:['ático',.8,9,'#8f4a3a'],vol:{...t.vol,
 ...cuerpos([20306,20307,20311,20313],{tone:'#6f7a4c',trim:'#7c8659',b:'~L2.4#4c5738',bb:'~L2.4#4c5738',bp:'~L2.4#4c5738',aire:1.6,liso:true,remate:undefined,azotea:'#8a9166'}),
 ...cuerpos([20309,20314],{tone:'#a55a45',a:'V.8',ap:'V.8',remate:undefined})},caras:{...t.caras,...lisas}})}

// 5673 · la torre norte ya la midió B4. Aquí, la que mira a Boniche: crema rosado,
// con miradores en las esquinas y paños de ventana pequeña (vista pública de 2024).
finca(5673,F,{tone:'#e6d3c1',trim:'#f1eadd',b:'~V1.3 P1.4#aluminio',a:'M1.8 V1.2 V.9 V1.2 B3.2 B3.2 V1.2 V.9 V1.2 M1.8',aa:'~V1.2',bp:'~V1.2',ap:'~V1.2 V.8',...persianas,mirador:'#dfe0dc',hierro:'#d6d2c8',vuelo:1.05,azotea:'#b87761',remate:['ático',.75,10,'#c5745d'],salta:[20316,20318,20320],
 caras:{'20321/0':{a:'M1.8 V1.2 V.9 V1.2 B3.4 B3.4 V1.2 V.9 V1.2 B3.4 B3.4 V1.2 M1.8'},'20321/2':{a:'M2.6 V1.2 V1.2 M2.6',b:'~V1.2'},'20321/12':{a:'M2.5 V1.2 V.9 M2.5',b:'~V1.2'},'20321/3':{a:'M2.6 B3.4 V1 V1 V1'},'20321/11':{a:'V1 V1 V1 V1 M2.6'}},
 vol:{20323:{tone:'#dcc2ad',a:'',ap:'',remate:undefined}}})
marquesina(5673,[20316,20318,20320],{metal:'#3f6b52',color:'#3f6b52',alto:2.5,caida:.22})

// 5675 · pie sur de las torres a rayas: el resto es de B4.
{const t=terrazas(5675,v=>v.area<24&&v.levels===9,{tone:'#c9b0a2',trim:'#d8c5b8',hierro:'#8b3543',dentro:'#e8dfd1',hondo:1.5,peto:.42})
finca(5675,F,{tone:'#e9dfcf',trim:'#b99c8d',bandas:['#b99c8d',.62,.31],b:'~V1.3 P1.4#aluminio',a:'~V1.3',bp:'~V1.3',ap:'~V1.3',...persianas,azotea:'#b39788',vol:{...t.vol,20336:{a:'',ap:'',bandas:undefined}},caras:t.caras})}

// 5669 · centro de transformación de ladrillo.
finca(5669,F,{tone:'#b06a4d',trim:'#d9cdb8',obra:'ladrillo',b:'D2.2#9cc3d6',bp:'~L1.2#9cc3d6',teja:'ridge',caida:.28,alero:.3})

// 5670 · conjunto escalonado: revoco terracota, vigas azules, antepechos de
// madera rojiza y aleros de teja oscura.
{const caras={},alero={teja:true,eave:.42}
for(const v of lotes.get(5670))for(const r of lienzos(v)){
 if(r.c==='m')continue
 const l=r.length,k=(v.bu+r.edges[0])%3
 const a=l>9?'~B2.6 V1.2 V.8':l>5.6?['B3.4 V1.1','V1.1 B3.4','T3.6 V1.1'][k]:l>3.6?['B2.6','V1.4 V.7','T2.8'][k]:l>1.9?['V1.1','B1.7','V1.1'][k]:''
 const b=l>12?'~V1.4 P1#7a3b2c H1.8':l>5.6?'H2 V1.2 P1#7a3b2c':l>2?'V1.3':''
 caras[v.bu+'/'+r.edges[0]]={a,b,...(l>2.2&&{extra:alero})}
}
const garaje=cuerpos([20177,20183,20289],{tone:'#bd8668',b:'~G2.6#7a3b2c',bp:'~G2.6#7a3b2c',liso:true,azotea:'#9a6a52'})
for(const bu of [20177,20183,20289])for(const k of Object.keys(caras))if(k.startsWith(bu+'/'))delete caras[k]
finca(5670,F,{tone:'#cf9678',trim:'#4a6ea6',v:'blanco',hoja:['persiana','media'],baranda:'madera',hierro:'#a3452f',vuelo:.95,hondo:1.4,dentro:'#d3a285',azotea:'#a87058',liso:true,caras,vol:garaje})}
