import {villa,finca,alza,F,E,lados,TEJA,CLARA,BLANCO,PARDO,PIEDRA} from './taller.js'
// Monasterio del Desert (finca 215) y las casetas del camino del restaurante (216).

// El Catastro reparte el convento en cuerpos de una, dos y tres plantas; en la foto es
// un cuadro con dos filas de ventanas pequeñas y un solo alero. La iglesia, el
// cimborrio y la espadaña, que asoman por encima, están en remates.js.
alza(215,{3465:[2,7.2],3466:[2,7.2],3467:[2,7.2]})
villa(215,F,{tone:'#ecd9ab',trim:'#cdb48a',teja:'hip',barro:TEJA,alero:.45,hoja:'media',v:PARDO,d:PARDO,aire:2.05,tejas:[3469,3470,3471,3473],
 lados:lados(r=>({b:r.length>20?'~V.95':r.length>3?'V.95':'',a:r.length>3?'~V.95':''})),
 vol:{
   3469:{teja:'ridge',barro:TEJA,aire:1.4,lados:lados(r=>({b:r.length>8?'V.9 V.9 D1 V.9':'V.9'}))},
   3470:{teja:'ridge',barro:TEJA,lados:lados(r=>({b:r.length>10?'V.9 O2.4 V.9':'V.9'}))},
   3471:{teja:'ridge',barro:'#a4866f',lados:lados(r=>({b:r.length>10?'V.9 O2.2 V.9':''}))},
   3473:{teja:'ridge',barro:'#cbb9ad',tone:'#e6dcc6',lados:lados(r=>({b:r.length>20?'V1.2 V1.2 O2.8 V1.2 V1.2':r.length>5?'V1.2':''}))},
   3468:{tone:'#ddd2bc',azotea:'#b9aea2',lados:lados(r=>({b:r.length>20&&r.mira>90&&r.mira<270?'O2.6 _2 O2.6 _2 O2.6':''}))},
   3472:{tone:'#d9c39c',azotea:TEJA,lados:lados({b:''})},
   3464:{tone:'#e6d3a4',azotea:'#c08a68',lados:lados({b:''})}
 }})
villa(216,E,{tone:'#e9dfc8',trim:PIEDRA,teja:'ridge',barro:CLARA,hoja:'mallorquina',v:PARDO,w:'V1',tejas:[3475],
 vol:{3476:{tone:BLANCO,azotea:'#e2e0da',lados:lados(r=>({b:r.length>8?'V1 P1':''}))}}})
