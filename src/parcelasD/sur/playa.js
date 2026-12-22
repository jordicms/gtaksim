import {finca,taller} from './taller.js'
// Casillas -1,5 y -1,6 · villas de Ferrandis Salvador, entre la avenida y la
// playa, y las dos esquinas de enfrente con Frares y els Terrers.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const teja={teja:'hip',caida:.16,alero:.5}
// Porche de arcos anchos con canecillos de madera, el de las villas ibicencas.
const arcos=(n,w,d=2.2,c='#f7f5ef')=>({loggias:Array.from({length:n},(_,k)=>({t:(k+.5)/n,w,d,from:0,to:0,walkIn:true,guard:0,wall:0,soffit:.75,arc:[1.15,c,.02],lining:'#efeae0',inside:'#f3efe6',
 slots:k?[[.5,Math.min(1.9,w*.5),.7,2.1,'mallorquina','#7a4a34']]:[[.42,1.05,.08,2.3,'portal','#6b3f2b']]}))})
const canes=(n,y=2.86)=>({patches:Array.from({length:n},(_,k)=>[(k+.5)/n,.17,y,.17,'#5d4030'])})

// Lado del mar, de Frares hacia el norte
finca(5267,F,{mira:270,tone:'#d9d5cb',trim:'#a9a59b',b:'R4.6x1.9#claro',bb:'~V1.8 P1.1#blanco',a:'v.6',aa:'~V1.6',bp:'~V1.8',ap:'~V1.5',obra:'sillar',reja:'blanco',hoja:'media',azotea:'#8f8d88',
 remate:['ático',.55,1,'#a39f96'],vueloAlero:1,extra:{eave:.75},liso:false,
 vol:{18535:{b:'~H2.4#claro',a:'~T4.4 V1.2',bb:'~H2.4#claro',aa:'~T4.4 V1.2',bp:'~V1.6',ap:'~V1.4',hierro:'blanco',dentro:'#e4e0d6',hondo:1.6,azotea:'#8d8d8b'},
  18537:{b:'W9.4',porche:2.1,p:'blanco',v:'claro'}}})
finca(5266,F,{mira:270,tone:'#e8bd83',trim:'#f0cf9c',b:'~R1.2#pardo',bb:'~V1.6#pardo',a:'V1.1x1.2#negro',aa:'~V1.2#negro',bp:'~V1.3#pardo',ap:'~V1.1#pardo',v:'pardo',hoja:'persiana',...teja,alero:.45,barro:'#e6b98a',liso:false})
finca(5265,F,{mira:270,tone:'#dfe0da',trim:'#f4f2ec',b:'~V1.5#blanco',bb:'~H2.2#blanco V1.4#blanco',bp:'~V1.3#blanco P1#blanco',obra:'laja',azotea:'#ece9e1',remate:['ático',.6,1,'#f4f2ec'],hoja:'media',
 vol:{18529:{b:'~H1.6#blanco',bp:'V1.4',obra:undefined,tone:'#f2f0ea'}}})
finca(5095,F,{mira:270,tone:'#f4f2ec',trim:'#e9e5db',b:'R1.4#blanco W3.4 R1.2#blanco R1.3#blanco',bb:'~V1.4#blanco',a:'R1.1#blanco',aa:'~V1.2',bp:'~V1.2#blanco P1#blanco',ap:'~V1.1#blanco',reja:'blanco',hoja:'persiana',p:'#8d8b86',porche:2,...teja,barro:'#cfae90',alero:.3,
 vol:{17502:{b:'S1.6#blanco',bb:'S1.6#blanco',teja:undefined,azotea:'#b8754f',caras:{'17502/9':{b:'P1.1#claro'}},remate:['balaustre',.85,1,'blanco']},17503:{b:'~V1.2',bb:'~V1.1'}}})

// Esquina de Frares con la avenida, lado de tierra
finca(4982,F,{mira:0,tone:'#f3f2ee',trim:'#e8e5dd',b:'V1.6x1.1#carbon V1.2x1#carbon W3.6',bb:'~V1.5x1.1#carbon',bp:'~V1.4x1.1#carbon P1#carbon',hoja:'persiana',v:'carbon',teja:'ridge',caida:.2,alero:.75,barro:'#e2a07c',
 vol:{16955:{b:'V1.5x1#carbon N3.4#5b5148 V1.3x1#carbon',bb:'N3.2#5b5148'}}})
// Villas pareadas con toldos y contraventanas de madera
const villa={tone:'#f3efe6',trim:'#e9e2d3',b:'W5',bb:'W4.6',a:'T5',aa:'T4.6',bp:'~L1.3#a8733f P1#a8733f',ap:'~V1.1#a8733f',porche:1.9,hondo:1.5,peto:.42,baranda:'balaustre',hierro:'#6b4630',dentro:'#efe9dc',v:'#a8733f',p:'#a8733f',hoja:'mallorquina',
 ...teja,alero:.4,barro:'#dca183',losa:'#c9744d'}
finca(5100,F,{...villa,bajos:{b:'L1.2#a8733f',bb:'~V1#a8733f',teja:'hip'},vol:{17566:{b:'P.9#a8733f',teja:'hip',caida:.12},17575:{b:'P1#claro',teja:undefined},17579:{b:'P1#claro',teja:undefined}}})

// Lado del mar, de Frares a Vallet Chornet
finca(5094,F,{mira:270,tone:'#ded8cb',trim:'#cbc4b5',b:'L5#5b4236 V3#5b4236',bb:'~H3.2#carbon',bp:'~H2.4#carbon',hoja:'vidrio',v:'carbon',liso:true,azotea:'#c8c3b7',bandas:['#cbc4b5',1.15,.06,.025],
 vol:{17496:{b:'N3.4#4d3a31',bb:'N3#4d3a31',tone:'#c6c1b6'},17498:{b:'v.6',bb:'~H2.8#carbon'}}})
// El 17496 es en realidad un porche a la acera: losa de hormigón sobre el muro
// bajo y las lamas marrones, con la puerta y el portón de coches a los lados.
for(const r of taller.salida)if(r[0]===17496&&[1,2,3].includes(r[1])){
 const s=r[4],l=[,3.22,2.21,2.71][r[1]],marron='#4a3730'
 Object.assign(s,{ground:r[1]===2?[]:[[r[1]===1?.62:.42,r[1]===1?1.05:2.4,'portal',.05,2.12,marron,null]],courses:undefined,
  patches:[[.5,l-.04,2.27,.9,'#2f2925'],[.5,l-.04,.92,1.28,marron,'liston']]})
 if(r[1]===2)s.ledges=[[.5,9,3.2,.24,1.05,'#b9b2a5']]
}
finca(5093,F,{mira:270,tone:'#e7e4dc',trim:'#d5d1c7',b:'',a:'V3.4x1.9#9fb3b0',bb:'~H3.4#carbon',aa:'~H3#carbon',bp:'~V1.6#carbon',ap:'~V1.6#carbon',hoja:'lamas',liso:true,azotea:'#cfcbc1',
 vol:{17491:{b:'P1.1#carbon',a:'V2.6x1.9#9fb3b0'},17494:{b:'~H3.6#carbon',bb:'~H3.6#carbon',hoja:'vidrio'},17492:{b:'P1#carbon'}}})
finca(5092,F,{mira:270,tone:'#f5f4f0',trim:'#e4e3de',b:'R1x.9#blanco S2.4#blanco',a:'V1.3x1.1#gris V1.3x1.1#gris',bb:'~H2.4#gris',aa:'~H2#gris V1.3#gris',bp:'~V1.3#gris',ap:'~V1.2#gris',hoja:'media',reja:'blanco',franja:'#26365c',teja:'hip',caida:.15,alero:.3,barro:'#51617c',
 vol:{17488:{b:'W5.4',bb:'~V1.3#gris',teja:undefined,franja:undefined,remate:['ático',.95,1],p:'blanco',porche:2.2,azotea:'#d8d5cc'},17487:{teja:undefined,b:'N1.6#e2e0d9'},17489:{teja:undefined}}})
finca(5091,F,{mira:270,tone:'#f3f2ed',trim:'#d9d7d0',b:'W8',bb:'~L1.4#8a8e90 V1.6#8a8e90',bp:'~L1.4#8a8e90 V1.5#8a8e90',porche:2.1,hoja:'vidrio',v:'gris',p:'carbon',azotea:'#a08d80',liso:false,extra:{eave:.35},remate:['ático',.55,1,'#efeee8'],
 vol:{17484:{b:'~H3#gris',bb:'L1.5#8a8e90 V2#gris L1.5#8a8e90 V2#gris',porche:0}}})
// Dos villas ibicencas gemelas, con arcos y la torre rosada de la escalera
const ibiza={mira:270,tone:'#f6f3ec',trim:'#ebe6da',b:'~A2.6#6b4634',bb:'~A2.4#6b4634',bp:'~V1.3#7a4a34 P1#7a4a34',a:'~V1.4#7a4a34',aa:'~A2.4#6b4634',ap:'~V1.1#7a4a34',hoja:'mallorquina',liso:true,azotea:'#c06a4c',remate:['ático',.7,1,'#f6f3ec']}
finca(4875,F,{...ibiza,vol:{16614:{b:'',bb:'~V1.3#7a4a34'},16611:{b:'G4.4#5d5a55',bb:'G4.4#5d5a55'},16613:{tone:'#eed9cf',b:''},16612:{b:'~A2.2#e9e4da',bb:'~A2.2#e9e4da',azotea:'#5a5450'}},caras:{'16614/1':{b:'',extra:{...arcos(3,3.1),...canes(10)}}}})
finca(4874,F,{...ibiza,vol:{16609:{b:'',bb:'~V1.2#7a4a34'},16607:{b:'V1.4#7a4a34',bb:'V1.4#7a4a34'},16608:{tone:'#eed9cf',b:''}},caras:{'16609/2':{b:'',extra:{...arcos(3,3.2),...canes(10)}}}})
finca(4872,F,{mira:270,tone:'#ece6d3',trim:'#f5f2e9',b:'W9.4 V1.5#blanco',bb:'~V1.6#blanco H2.2#blanco',bp:'~V1.4#blanco P1',porche:2.4,p:'nogal',v:'blanco',hoja:'persiana',teja:'hip',caida:.15,alero:.8,barro:'#b99877',
 vol:{16606:{b:'~H2.4#blanco',bb:'~H2.4#blanco',teja:'hip',caida:.1}}})
// Esquina de els Terrers con la avenida
finca(4985,F,{mira:180,tone:'#e2c787',trim:'#e7dcc3',b:'V1.5#blanco W4.2 V1.5#blanco V1.4#blanco V1.4#blanco',bb:'~V1.4#blanco',bp:'~V1.3#blanco P1',v:'blanco',hoja:'persiana',teja:'ridge',caida:.16,alero:.7,barro:'#d3b497',porche:1.8,
 vol:{16977:{b:'N4.6#6f5f4d',bb:'N1.6#6f5f4d',teja:undefined,azotea:'#cfc6b4'},16974:{b:'S2.6#blanco',teja:undefined,azotea:'#c4bbab'},16976:{b:'~V1',teja:'lean'}}})
