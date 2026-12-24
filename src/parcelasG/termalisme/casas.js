import {villa,finca,F,E,lados,ciego,TEJA,ROJA,PARDA,BLANCO,NEGRO,PARDO,MIEL,AZUL} from './taller.js'

// ── Junto a la autopista, monte arriba (casilla −7,−11)
// Nave baja blanca con cubierta de chapa, detrás del portón rojo.
finca(1,F,{tone:'#efe9dd',trim:'#d9d1c1',azotea:'#dfe1e0',v:'blanco',hoja:'persiana',lados:lados(r=>({b:r.length>13?'~R1.2 _2':r.length>5?'V1.2 P1':''}))})
// Casa granate de teja vieja.
villa(22,F,{tone:'#a8696c',trim:'#c9a89a',teja:'ridge',barro:PARDA,w:'V1.2',v:PARDO,hoja:'mallorquina',cocheras:[376]})
// Casa amarilla de cubos, con una faja gris bajo el pretil.
villa(502,F,{tone:'#e6d08c',trim:'#77808a',franja:'#77808a',azotea:'#dcd8cf',w:'R1.3',alta:'V1.2',reja:NEGRO,ciegos:[3573],vol:{3570:{azotea:'#8b8782'}}})

// ── El pinar del otro lado de la N-340 (casilla −6,−11)
// Sin foto: la ortofoto enseña un tejado naranja a dos aguas y seto alrededor.
villa(13,E,{tone:'#efe2c6',trim:BLANCO,teja:'ridge',barro:TEJA,w:'V1.3',alta:'V1.2',ciegos:[359],vol:{358:{azotea:'#a7a5a0'}},cocheras:[358]})
villa(14,F,{tone:'#deb588',trim:'#e2b27e',teja:'ridge',barro:TEJA,w:'R1.3#blanco',alta:'V1.2',reja:'blanco',puerta:'n',tejas:[361,363,364]})

// ── La casa de las esquinas de piedra (casilla −5,−11)
villa(640,F,{tone:BLANCO,trim:'#a4604c',teja:'ridge',barro:TEJA,w:'v.6 R1.1',alta:'R1.6 v.6',reja:NEGRO,v:NEGRO,p:NEGRO,zocalo:['#b08a7c',.5,'mamposteria'],ciegos:[3621],
 vol:{3622:{azotea:'#a4604c',lados:lados(r=>({b:r.length>4?'~A1.8#a4604c':''}))},3624:{zocalo:undefined,azotea:'#c7cac9',lados:lados(r=>({b:r.length>10?'V1.2 G2.4 V1.2':''}))}}})

// ── El camí de Vila-roig (casilla −5,−10)
// Blanca de cubos, con el alto de teja roja.
villa(1450,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'V1.2',alta:'V1.1',v:'gris',ciegos:[2084],vol:{2082:{azotea:'#c9c3b8',lados:lados(r=>({b:r.length>5?'~W3':''}))}}})
// Blanca sobre porche, con contraventanas marrones y la teja roja.
villa(1513,F,{tone:'#efeee8',teja:'ridge',barro:ROJA,w:'R1.2',alta:'V1.3 V1',v:PARDO,hoja:'mallorquina',reja:NEGRO,baranda:'barras',hierro:NEGRO,ciegos:[2301,2302],vol:{2304:{lados:lados(r=>r.length>4?{b:'~W2.6',a:'Q2.6 V1'}:{b:'',a:''})}},tejas:[2304]})
// Nave gris de una planta y una caseta de bloque.
finca(1514,F,{tone:'#cbc7bd',trim:'#b7b2a6',azotea:'#b79f94',v:PARDO,reja:NEGRO,lados:lados(r=>({b:r.length>8?'~R1.1 _2':r.length>4.4?'P1 v.6':''})),vol:{2306:{azotea:'#d3d2cc',lados:lados(r=>({b:r.length>10?'P1 v.6 v.6':''}))}}})

// El masset, partido en tres casas. Las tres dan al camino por el este.
const esMasset=r=>r.mira>90&&r.mira<120&&r.length>5
villa(1618,F,{tone:'#e3cb84',trim:'#f1e3b4',franja:'#d2ab4a',azotea:'#c9a583',v:MIEL,hierro:NEGRO,mirador:'#eedb9c',remate:['balaustre',.8,2],
 lados:lados(r=>esMasset(r)?r.mira>110?{b:'G2.2#humo O1.6#a8703a',a:'V1.5 M1.8'}:{b:'v.6 O1.8#a8703a',a:'V1.5'}:r.length>5?{b:'R1',a:'V1.2'}:{b:'',a:''})})
finca(1619,F,{tone:'#eedd9f',trim:'#d9b65a',franja:'#d9b65a',azotea:'#c4a582',v:MIEL,hoja:'vidrio',p:'#7a5138',baranda:'barras',hierro:NEGRO,zocalo:['#d9b65a',1.1],
 lados:lados(r=>r.mira>90&&r.mira<140?{b:'D1.8@.5',a:'B1.8@.5'}:r.length>8&&r.c!=='m'?{b:'~V1.1 _2',a:'~V1.1 _2'}:{b:'',a:''})})
finca(1620,F,{tone:BLANCO,trim:AZUL,azotea:'#c9b79c',v:AZUL,p:PARDO,baranda:'barras',hierro:NEGRO,teja:'lean',barro:PARDA,
 lados:lados(r=>r.mira>90&&r.mira<130&&r.length>5?{b:'V.9 D1.4 V.9',a:'~A1.3#2f57b0'}:r.length>7&&r.c!=='m'?{b:'~V1 _2',a:'~V1 _2'}:{b:'',a:''})})
// Almacén blanco con portón gris.
finca(1657,F,{tone:BLANCO,trim:'#e2dfd6',azotea:'#b5b4ae',lados:lados(r=>({b:r.mira>180&&r.mira<220?'G2.8#humo@.45':''}))})

// Cobertizo y casa de ladrillo con porche, junto a la autopista (casilla −7,−10).
finca(616,F,{tone:'#b98a72',trim:'#d8cdbb',obra:'ladrillo',azotea:'#c2a58d',v:PARDO,reja:NEGRO,lados:lados(r=>({b:r.length>10?'V1.2 P1 V1.2':r.length>4.2?'V1':''})),vol:{3616:{lados:lados(r=>({b:r.length>4.5&&r.mira>150?'P1':''}))}}})
