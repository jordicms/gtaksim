import {villa,finca,F,E,lados,ciego,TEJA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,GRIS,PIEDRA} from './taller.js'
// Carrer del Molinàs y el camino de la vía (casillas −10,0 y −11,0, y el lado sur de
// la calle, en −10,1).

// Masía entre almendros. El volumen 7 es la era que la rodea: civic.js lo deja abierto.
villa(8,E,{tone:'#e6d9bd',teja:'ridge',barro:TEJA,puerta:'s',w:'V1.1',alta:'V1',hierro:NEGRO})
villa(4719,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'V1.4',alta:'V1.2',tejas:[15833,15834]})
villa(4720,F,{tone:CREMA,teja:'hip',barro:PARDA,w:'V1.2',alta:'T2.4',baranda:'balaustre',hierro:'blanco',cocheras:[15843]})
villa(4721,F,{tone:'#e6c87e',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',porche:'W5',alta:'T3 V1.2',baranda:'balaustre',alero:.45})
villa(4722,F,{tone:'#dfd0b2',teja:'hip',barro:PARDA,w:'V1.3',tejas:[15845,15846]})
villa(4723,F,{tone:'#e2a68c',trim:BLANCO,teja:'hip',barro:PARDA,w:'A1.5#ffffff',alta:'T2.6',baranda:'balaustre',cocheras:[15849]})
villa(4724,F,{tone:BLANCO,trim:'#dcdad2',liso:true,azotea:'#b9b6ae',w:'H2.2',alta:'H1.8 V1.2',baranda:'vidrio',hierro:GRIS,vol:{15861:{lados:lados({b:'E2',a:'E2'})}}})
villa(4715,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.3',alta:'V1.2',zocalo:[PIEDRA,1,'mamposteria']})
villa(4716,F,{tone:'#dfaea0',trim:BLANCO,teja:'ridge',barro:TEJA,w:'V1.1',alta:'V1.1',vol:{15829:{tone:'#b9b8b3',lados:lados({b:'V1',a:'V1'})}}})

// Lado sur. La 4863 es la torre del transformador que cierra la calle.
finca(4863,F,{tone:'#dcb3a2',trim:'#c9c5bb',azotea:'#c6c7c5',lados:lados(r=>({b:r.mira>300||r.mira<60?'P1.2#8d9193 v.6':'v.6'}))})
villa(4864,F,{tone:'#e3ab8c',teja:'hip',barro:PARDA,w:'R1.1',alta:'V1.2 B1.8',zocalo:[PIEDRA,1,'mamposteria'],hierro:NEGRO,planas:[16578],vol:{16578:{lados:lados(r=>({b:r.length>4?'~W3':'',a:r.length>4?'~Q2.6':''}))}}})
villa(4865,F,{tone:'#b9b8b2',trim:BLANCO,teja:'hip',barro:PARDA,w:'V1.4',alta:'M2.6 V1.2',mirador:'#c9c8c2',planas:[16582],vol:{16582:{lados:lados({b:'N1.4',a:'~V1.4'})}}})
villa(4866,F,{tone:CREMA,teja:'hip',barro:PARDA,w:'V1.1',alta:'V1.1',puerta:'n',tejas:[16586,16587,16588],hierro:NEGRO})
villa(4867,F,{tone:'#e6cd8d',trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'B2.4',baranda:'balaustre',bajo:['#b6795a',2.9,'ladrillo'],cocheras:[16590]})
villa(4868,F,{tone:'#ddd0ba',trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.6',alta:'V1.4 T2.4',baranda:'vidrio',hierro:GRIS,zocalo:['#a89880',.9,'laja'],liso:true})
