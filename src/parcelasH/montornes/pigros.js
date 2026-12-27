import {villa,finca,F,E,lados,TEJA,ROJA,PARDA,CLARA,OSCURA,BLANCO,CREMA,AMARILLO,OCRE,NEGRO,PARDO,GRIS,PIEDRA,LADRILLO,roca} from './taller.js'
// Pi Gros, Guadiana, Ample alta y la Ferradura (casilla −18,16).
villa(2038,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'R1.4#8a7a4c',porche:'R1#8a7a4c R1.8#8a7a4c',tejas:[4797],zocalo:roca(.8),cocheras:[4795],vol:{4795:{azotea:'#d8d8d4'}}})
villa(2236,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'V1.4#7a4a34',porche:'N3 D1.1#7a4a34',alta:'T4 V1.2',hierro:BLANCO,tejas:[5445,5448],zocalo:roca(2.7,'#b8a78a')})
villa(2237,F,{tone:'#ece1a2',teja:'ridge',barro:ROJA,w:'V1.6',alta:'V1.6 V1.4',tejas:[5449],g:NEGRO,cocheras:[5449]})
villa(2238,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'R1.3#8a5a3a',porche:'A1.2 A1.2 A1.2 A1.2',tejas:[5452,5453,5454],zocalo:roca(1)})
villa(2241,F,{tone:'#e9e6d8',trim:'#a3a6a4',teja:'hip',barro:OSCURA,w:'R1.4',porche:'S3.2 N2',alta:'T4 R1.6',hierro:BLANCO,tejas:[5464]})
villa(2243,F,{tone:BLANCO,azotea:'#cdcbc4',liso:true,w:'V1.8',alta:'V1.8',v:'negro',vol:{5476:{lados:lados(r=>({b:r.length>4?'~H2.4#2f3030':''}))}}})
// La serie de Ample y la Ferradura: cuerpo de ladrillo, terraza y cochera con teja en la calle.
const serie=(cp,cochera,s={})=>villa(cp,F,{tone:'#ecdcb0',teja:'ridge',barro:ROJA,w:'V1.8',porche:'N2 V1.8',alta:'V1.8 V.8',bajo:['#8a6152',3,'ladrillo'],g:'#4a4446',cocheras:[cochera],...s,tejas:[cochera,...s.tejas??[]]})
serie(2244,5485);serie(2246,5492);serie(2247,5497);serie(2248,5498);serie(2249,5503,{g:'#6f7a80'})
villa(2245,F,{tone:'#ecdc9a',teja:'ridge',barro:ROJA,w:'V1.6',alta:'V1.8 V1.2',bajo:['#8a6152',3,'ladrillo'],g:'#e8e2c8',cocheras:[5489]})
villa(2250,F,{tone:'#e3ddcf',azotea:'#bdbab2',liso:true,w:'H1.6',alta:'H1.6 V.6 H1.8',porche:'O2 H1.6',v:'negro',o:'#a9643a'})
villa(2282,F,{tone:BLANCO,teja:'ridge',barro:PARDA,w:'V1.8#6b3f2a',porche:'D1.1#6b3f2a W3.4',hoja:'lamas',tejas:[5586,5588],zocalo:roca(.6,'#a59a86')})
villa(2283,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'V1.4#a99a63',porche:'G3#4f4440 A1.4#c79a5a V1.4#a99a63',alta:'V1.4#a99a63 V1.4#a99a63',hoja:'lamas',zocalo:roca(1.1,'#a9a59b'),tejas:[5589,5591,5592]})
villa(2284,F,{tone:'#efe9c9',teja:'hip',barro:ROJA,w:'V1.4#6b4a36',porche:'A2 A2 A2',alta:'T3.4 T3.4',hierro:BLANCO,zocalo:roca(1),tejas:[5594,5595,5596]})
villa(2285,F,{tone:BLANCO,trim:BLANCO,teja:'hip',barro:ROJA,w:'R1.8',porche:'W4 R2',alta:'T3 V1.4',baranda:'balaustre',zocalo:['#6d5767',.9],tejas:[5600,5601]})
villa(2286,F,{tone:'#a98672',trim:NEGRO,obra:'ladrillo',teja:'ridge',barro:ROJA,w:'V2.2',alta:'V2 V2',porche:'N3 V2.2',baranda:'vidrio',hierro:NEGRO,tejas:[5602,5604]})
villa(2288,F,{tone:'#ecebe6',azotea:'#a8a6a0',liso:true,w:'H3',porche:'H3 H3',alta:'H2.4 H2.4',v:'negro',baranda:'vidrio',hierro:GRIS,zocalo:roca(1.4),cocheras:[5609]})
villa(2302,F,{tone:'#e0ab7c',trim:BLANCO,teja:'ridge',barro:PARDA,caida:.32,w:'R1.4',alta:'V1.2',tejas:[5682,5681,5685]})
villa(2303,F,{tone:'#93464a',trim:'#5b3a34',teja:'hip',barro:ROJA,w:'V1.6#4a3430',porche:'V1.6#4a3430 W3',alta:'V1.4#4a3430 T3.4',hierro:NEGRO,zocalo:roca(1.6,'#b59a78'),tejas:[5687]})
villa(2304,F,{tone:'#e9d3ae',teja:'ridge',barro:CLARA,w:'V1.4#8a5a3a',porche:'W4',alta:'T3 V1.4#8a5a3a',hierro:BLANCO,tejas:[5689]})
villa(2310,F,{tone:'#dbb99a',trim:CREMA,teja:'hip',barro:ROJA,w:'V1.4',porche:'W4 W4',alta:'V1.6 V1.2',baranda:'balaustre',tejas:[5705]}) // 5707 es oblicuo: su cubierta de teja volaba tres metros sobre la calle
