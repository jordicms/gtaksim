import {villa,hilera,F} from './taller.js'
// Grupo 6 · Blaumar, Benavente, Miró, Azorín y Pemán (casillas −2,20 y −2,21), y
// las casas sueltas de los Tamarits, Villamalur y Soler Blasco. Los adosados de
// los pintores (3357 y 3258) ya tenían su diseño en painterRows.js.
const BLANCO='#f7f5ef',CREMA='#ecdfc0',PARDO='#6b4430',NEGRO='#3b3a38',GRIS='#8d9193',TEJA='#cfa184',TEJA2='#c4b0a4',PIEDRA=['#efe7d8',.8,'mamposteria']
// La promoción de Blaumar: dos plantas, porche a la calle y terraza encima.
const base={tone:BLANCO,trim:BLANCO,teja:'ridge',caida:.22,barro:TEJA,v:PARDO,hoja:'persiana',hierro:'blanco',porche:'W3',w:'R1.3',alta:'V1.2 B1.4'}

// ── De Benavente a Miró
villa(3193,F,{...base,tone:'#e3ead6',trim:BLANCO,puerta:'n',baranda:'balaustre'})
villa(3194,F,{...base,tone:'#d69a4c',trim:'#ecdcb4',puerta:'n',v:'blanco',vol:{7569:{azotea:'#c98a6a',lados:{n:{b:'~E2.6'},e:{b:'~E2.6'},s:{b:'R1.2'},o:{b:'R1.2'}}}}})
villa(3195,F,{...base,tone:'#b9c99a',trim:BLANCO,puerta:'e',baranda:'balaustre',v:'blanco'})
villa(3196,F,{...base,tone:'#f0e6c8',puerta:'e',v:'blanco'})
villa(3197,F,{...base,puerta:'e',v:'#5b86b8'})
villa(3198,F,{...base,puerta:'e',hierro:NEGRO})
villa(3199,F,{...base,puerta:'s',tejas:[7590],baranda:'balaustre'})
villa(3200,F,{...base,tone:'#efdcd4',puerta:'s',zocalo:['#c79f8b',.7,'ladrillo']})
// ── Calderón y Benavente, a continuación de la 3362
villa(3363,F,{...base,puerta:'e'})
villa(3364,F,{...base,tone:'#ecd795',puerta:'e',hierro:NEGRO,v:'blanco'})
villa(3365,F,{...base,tone:'#ecd795',puerta:'e',baranda:'balaustre',v:'blanco'})
villa(3366,F,{...base,puerta:'s',v:GRIS,vol:{8067:{lados:{n:{b:'R1.2',a:'V1.2'},e:{b:'~N2.2',a:'~K2.6'},s:{b:'~N2.2',a:'~K2.6'},o:{b:'R1.2',a:'V1.2'}}}}})
villa(3367,F,{...base,trim:'#e3bf56',puerta:'s',v:'blanco'})
// ── De Miró a Azorín
villa(3136,F,{...base,tone:'#dcb06c',trim:BLANCO,puerta:'n',zocalo:PIEDRA})
villa(3137,F,{...base,puerta:'n',zocalo:['#c79f8b',.7,'ladrillo']})
// 3138 es la pista de tenis con su caseta. No hay casa.
villa(3138,F,{tone:BLANCO,azotea:'#cbb09a',vol:{7532:{lados:{n:{b:''},e:{b:'P.9'},s:{b:'P.9'},o:{b:''}}}}})
hilera([3139,3140],F,{...base,puerta:'s'},{3139:{baranda:'balaustre'}})
// ── De Azorín a Pemán
villa(3130,F,{...base,tone:'#e8d2a0',puerta:'n'})
villa(3131,F,{...base,tone:'#efe0ae',puerta:'n',baranda:'balaustre'})
villa(3132,F,{...base,tone:'#ecd795',puerta:'n',zocalo:PIEDRA,v:GRIS,alta:'K2.4 V1.1'})
villa(3133,F,{...base,tone:'#e2d3b6',puerta:'e',baranda:'balaustre'})
villa(3134,F,{...base,tone:'#dcb878',puerta:'s',hierro:NEGRO})
villa(3135,F,{...base,tone:'#e2d3b6',puerta:'s'})
// ── De Pemán a Rafael Balaguer
villa(3126,F,{...base,puerta:'n',hierro:'#5b86b8',v:'blanco'})
villa(3127,F,{...base,puerta:'e',baranda:'balaustre'})
villa(3128,F,{...base,tone:'#f0e6c8',puerta:'e',baranda:'balaustre'})
villa(3129,F,{...base,puerta:'s',baranda:'balaustre'})
// ── Las dos casas de campo de Azorín y Pemán
villa(3004,F,{tone:'#d9b06a',teja:'ridge',barro:'#a39488',puerta:'n',v:PARDO,hoja:'mallorquina',cocheras:[7347],w:'R1.2',alta:'V1.1'})
villa(3008,F,{tone:BLANCO,teja:'ridge',barro:TEJA2,zocalo:['#8d9193',.8],puerta:'n',v:'blanco',w:'R1.2',alta:'V1.1'})

// ── Las casas sueltas
villa(3539,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'s',porche:'A2',v:PARDO,hierro:NEGRO,w:'R1.2',alta:'V1.2',vol:{8573:{azotea:'#c98a6a',lados:{n:{b:'~A2#475057'},e:{b:'R1.2'},s:{b:'~A2#475057'},o:{b:'~A2#475057'}}}}})
villa(3039,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'s',v:PARDO,hierro:NEGRO,w:'R1.3',alta:'V1.2 B1.4'})
villa(3171,F,{tone:'#ecd58e',trim:BLANCO,teja:'ridge',barro:TEJA,tejas:[7551,7550,7548],puerta:'s',v:'blanco',w:'R1.3',alta:'V1.2'})
// Casa ibicenca, blanca y sin aleros, con los arcos granates.
villa(3172,F,{tone:'#f8f7f2',trim:'#f8f7f2',liso:true,azotea:'#e6e2d8',puerta:'s',v:'#8a3d42',hoja:'mallorquina',w:'V1.1',alta:'V1',
 vol:{7553:{lados:{n:{b:'V.9'},e:{b:'~A1.4#8a3d42'},s:{b:'~A1.4#8a3d42'},o:{b:'V.9'}}}}})
villa(3262,F,{tone:BLANCO,teja:'ridge',barro:TEJA,tejas:[7756,7755],puerta:'s',porche:'W3',v:PARDO,w:'R1.3',alta:'V1.2'})
