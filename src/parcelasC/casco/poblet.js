import {finca} from './fachada.js'
// Casilla -4,-3 · Carta Pobla, Violant de Casalduch y Terramar.
const F='Catastro, foto de fachada de abril de 2017, y ortofoto PNOA'
const teja={teja:'ridge',caida:.19,alero:.45,minimo:.62}
const porche={bajos:{b:'W3.2 V1.2',teja:'lean',caida:.12,alero:.3,remate:undefined,porche:2}}
// Chalé de dos plantas con porche bajo de teja: lo común en estas calles.
const chale=(cp,tone,hoja,more={})=>finca(cp,F,{tone,trim:tone,b:'V1.4 P1 V1.4',a:'V1.3 Q1.2 V1.3',bb:'~V1.2 P1',aa:'~V1.2',bp:'~V1.2 P1',ap:'~V1.2',hoja:'mallorquina',puerta:'mallorquina',v:hoja,p:hoja,hierro:'blanco',...teja,...porche,...more})

for(const cp of [1244,1243])chale(cp,'#d08a55','#6d3f2b',{trim:'#ead2a4',zocalo:['#d6c6a6',.8,'mamposteria'],bajos:{b:'W4.4',teja:undefined,remate:['balaustre',.8,1,'#ead2a4'],porche:1.2}})
for(const cp of [1242,1241])chale(cp,'#f1ece0','#7a5a3c',{bajos:{b:'W4.4',teja:undefined,remate:['barras',.8,1,'blanco'],porche:1.2}})
for(const cp of [1212,1213])chale(cp,'#f0eee7','#5a3a2b',{a:'V1.4 T2.4',peto:1.02,b:'V1.3 P1'})
chale(1214,'#e0ab69','#7d4c36',{b:'V1.5 A1.3 V1.3',bb:'~V1.4 W3',zocalo:['#c9b48c',.5,'mamposteria'],teja:'hip',caida:.16})
for(const cp of [1215,1216])chale(cp,'#f0ede8','#8b7350',{obra:undefined})
chale(1217,'#d2824d','blanco',{trim:'#f3ecdd',bajos:{b:'W3.4',teja:undefined,remate:['balaustre',.8,1,'blanco'],porche:2.2},zocalo:['#d9c6a2',.6,'mamposteria']})
for(const cp of [1218,1219])chale(cp,'#f3f1eb','#6b625a',{reja:'negro',bb:'~R1.1 P1'})
chale(1221,'#f3f1ea','blanco',{hoja:'persiana',puerta:'media'})
chale(1190,'#f3f0e8','#4d3a30',{})
finca(1202,F,{tone:'#e9e4d2',trim:'#5b4a3c',b:'D1#gris',bb:'~v.8',liso:true,azotea:'#8d8273'})
chale(1222,'#f2f0ea','blanco',{hoja:'persiana',puerta:'media'})
for(const cp of [1223,1224])chale(cp,'#f2efe6','#8a5a35',{bajos:{b:'W4.6 V1.2',teja:'lean',caida:.12,alero:.3,porche:1.8}})
for(const cp of [1225,1226])chale(cp,'#e2bf62','blanco',{hoja:'persiana',puerta:'persiana',p:'#8b4a30',bajos:{b:'W5',teja:'lean',caida:.12,alero:.3,porche:1.6}})
chale(1211,'#e6c08c','#6a4433',{trim:'#eacfa4',b:'W5 V1.5',bb:'W5 V1.5 V1.5',dentro:'#dfae74',teja:'hip',caida:.13,alero:.6,bajos:{b:'V1.5 P1',teja:'hip'}})
chale(1245,'#f1eee6','#5b3727',{bajos:{b:'V2.2x1.3#aluminio V1.2',teja:'lean',caida:.12,alero:.3}})
// Adosados de Violant 56 a 66: la misma hilera que sigue en la casilla vecina.
const fila=(cp,tone,madera)=>finca(cp,F,{tone,trim:madera?'#4a3329':'#a75a45',a:'Q1.4#blanco V1.3#blanco',puerta:'media',hierro:'blanco',hilera:true,teja:'ridge',caida:.2,alero:.42,
 bajos:{b:'W4',porche:1,teja:undefined,remate:['barras',.85,1,'blanco']},bp:'V1.6 P1',ap:'~V1.3'})
fila(1246,'#b2574a',true)
fila(1247,'#d4937b');fila(1248,'#cf8078');fila(1249,'#c7776c');fila(1250,'#d99a8d');fila(1251,'#a8463f')
// Terramar 2 sigue los acabados que ya llevan las casas del sur de la calle.
finca(6221,F,{tone:'#db9979',trim:'#f9f4e3',b:'V1.3#blanco P1.1#blanco V1.2',a:'~V1.3#blanco',bb:'~V1.2',aa:'~V1.2',bp:'~V1.2 P1#blanco',ap:'~V1.2',hoja:['persiana','vidrio'],...teja,teja:'hip',alero:.55,
 bajos:{b:'W3',teja:'hip',caida:.14,alero:.35,porche:2.2},
 vol:{22400:{tone:'#f3f1ec',teja:undefined,liso:true,a:'~H2.4',b:'~H2.6',bp:'~H2.4',ap:'~H2',hoja:'vidrio',v:'carbon',azotea:'#dddcd6'},22401:{tone:'#f3f1ec',teja:undefined,liso:true,b:'~H2.8',bb:'~H2.4',bp:'~H2.4',hoja:'vidrio',v:'carbon',azotea:'#dddcd6'},22402:{tone:'#f3f1ec',teja:undefined,liso:true},22403:{tone:'#f3f1ec',teja:undefined,liso:true}}})
finca(6222,F,{tone:'#b79c83',trim:'#cdb8a2',b:'V1.8x2.2#blanco A1.7#blanco V1.8x2.2#blanco V1.8x2.2#blanco',bb:'~V1.4#blanco',a:'~V1.3#blanco',bp:'~V1.4#blanco P1#blanco',ap:'~V1.3#blanco',alf:.35,hoja:'vidrio',...teja,teja:'hip',alero:.6,caida:.17})
// La urbanización de Lleida y Alacant pasa de la casilla del sur a esta. Sus
// casas gemelas ya están medidas allí; aquí se repiten sus colores y huecos.
const G='Ortofoto PNOA y casas gemelas medidas en Alacant y Lleida'
const salmon='#e7ae89',cream='#f0cca5',lemon='#efd6ae'
const gemela=(cp,vol)=>finca(cp,G,{tone:cream,trim:'#fff4dc',b:'V1.4 P1.1#blanco V1.4',a:'V1.4 Q1.4 V1.4',bb:'~V1.4 H2.2',aa:'~V1.4',bp:'~V1.3 H2.2 P1#blanco',ap:'~V1.3',hueco:1.7,marco:'#fff4dc',baranda:'balaustre',hierro:'blanco',hoja:['persiana','media'],...teja,teja:'hip',caida:.17,alero:.44,
 bajos:{b:'W3.4',bp:'~V1.2',teja:undefined,remate:['balaustre',.85,1,'blanco'],porche:2},vol})
gemela(6193,{22202:{tone:salmon},22230:{tone:lemon},22235:{tone:salmon}})
gemela(6194,{22187:{tone:salmon},22279:{tone:lemon}})
gemela(6195,{22197:{tone:salmon}})
gemela(6197,{22253:{tone:salmon}})
// Las casas pareadas de Terramar que miran a la primera transversal.
finca(6220,'Ortofoto PNOA y casas gemelas de Terramar',{tone:'#db9979',trim:'#f9f4e3',b:'V1.3#blanco P1.1#blanco V1.2',a:'~V1.3#blanco',bb:'~V1.2',aa:'~V1.2',bp:'~V1.2 P1#blanco',ap:'~V1.2',hoja:['persiana','vidrio'],...teja,teja:'hip',alero:.55,
 bajos:{b:'W3',teja:'hip',caida:.14,alero:.35,porche:2.2},vol:{22376:{tone:'#f3f1ec',teja:undefined,liso:true,a:'~H2.4',b:'~H2.6',bp:'~H2.4',ap:'~H2',hoja:'vidrio',v:'carbon',azotea:'#dddcd6'},22375:{tone:'#f3f1ec',teja:undefined,liso:true,b:'~H2.6',bp:'~H2.4',hoja:'vidrio',v:'carbon'}}})
