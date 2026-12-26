import {villa,finca,alza,F,E,lados,ciego,TEJA,NUEVA,CLARA,BLANCO,PARDO,NEGRO,PIEDRA,RODENO} from './taller.js'
// Casa de ejercicios (181), masía (188), La Bartola (185) y centro (211).

// Terracota rojiza con tejados tendidos y chimeneas, al fondo de la verja negra. Las
// tres casetas de abajo son las ermitas del barranco: solo se ven en la ortofoto.
villa(181,F,{tone:'#a8604c',trim:'#c98f7a',teja:'hip',barro:CLARA,caida:.12,hoja:'media',v:BLANCO,w:'V1.4',alta:'V1.4 V1.4',puerta:'o',tejas:[3426,3427,3420,3421,3422],zocalo:[RODENO,.8,'mamposteria'],
 vol:{
   3420:{tone:BLANCO,zocalo:undefined,teja:'hip',barro:'#c9a47c',caida:.24,lados:lados(r=>({b:r.mira>135&&r.mira<225?'V.8 P1':r.length>6?'V.8':''}))},
   3421:{tone:BLANCO,zocalo:undefined,teja:'hip',barro:'#cdb193',caida:.24,lados:lados(r=>({b:r.mira>315||r.mira<45?'P1':''}))},
   3422:{tone:BLANCO,zocalo:undefined,teja:'hip',barro:'#c9a47c',caida:.24,lados:lados(r=>({b:r.length>6?'V.8':''}))},
   3423:{tone:BLANCO,zocalo:undefined,azotea:'#d8d2c4',lados:ciego},
   3424:{azotea:'#b9a394',remate:['barras',.8,1,NEGRO],lados:lados(r=>({b:r.length>6?'~W3':''}))},
   3428:{tone:'#d9cdb6',zocalo:undefined,azotea:'#ddd5c6',lados:lados(r=>({b:r.mira>45&&r.mira<135?'P1':''}))}
 }})

// Masía amarilla: cuerpo central con hastial al este y los laterales a un agua.
villa(188,F,{tone:'#f1dfae',trim:BLANCO,teja:'ridge',barro:NUEVA,hoja:'media',v:NEGRO,reja:NEGRO,w:'R1.1',alta:'R1.2',puerta:'e',tejas:[3437,3438],caida:.24,
 vol:{
   3437:{teja:'lean',lados:lados(r=>({b:r.length>8?'R1.1 R1.1':r.length>4?'R1.6':''}))},
   3438:{teja:'lean',lados:lados(r=>({b:r.length>8?'R1.1 O2.4':r.length>3?'R1.1':''}))},
   3439:{tone:'#d9d6cc',azotea:'#c9cdca',lados:lados(r=>({b:r.mira>45&&r.mira<135?'':r.mira>135&&r.mira<225?'O2.4':''}))},
   3440:{teja:'lean',barro:'#8d9193',lados:lados(r=>({b:r.length>2.4?'W2':''}))},3443:{azotea:'#8d9193',lados:ciego},
   3441:{azotea:'#d9c7a0',lados:lados(r=>({b:r.length>2.4?'N1.6':''}))},3442:{azotea:'#d9c7a0',lados:ciego}
 }})

// La Bartola: cubos crema con balaustres blancos, torre y arcos de rodeno.
alza(185,{3434:[3,10.2]})
finca(185,F,{tone:'#e6d3a4',trim:BLANCO,azotea:'#c08d74',remate:['balaustre',.8,1],zocalo:[RODENO,.7,'mamposteria'],marco:RODENO,hoja:'media',v:BLANCO,
 lados:lados(r=>({b:r.mira>135&&r.mira<225?'':r.length>6?'V1.1 V1.1':r.length>3?'V1.1':'',a:r.length>6?'~H.9':r.length>2.5?'H.9':''})),
 vol:{
   3432:{lados:lados({b:''})},
   3433:{lados:lados(r=>({b:r.length>3.4?'N1.8 _2':r.length>2?'N'+Math.min(2.4,r.length-.6).toFixed(1):''}))},
   3435:{lados:lados(r=>({b:r.length>4?r.length>6?'H1.6 H1.6':'H2':'V1.1'}))},
   3434:{lados:lados(r=>({b:'',a:r.length>2.4?['H.9','V1.3']:''}))}
 }})

// Capilla blanca de una nave con el hastial al aparcamiento; lo demás, pabellones
// rosados de teja alrededor de un patio.
alza(211,{3460:[1,5]})
villa(211,F,{tone:'#e8c4a0',trim:'#f1e2c8',teja:'hip',barro:CLARA,hoja:'media',v:PARDO,w:'V1.3',alta:'V1.2 V1.2',puerta:'s',tejas:[3457,3458,3459,3460,3462,3463],caida:.2,aire:2.2,
 vol:{
   3460:{tone:BLANCO,trim:BLANCO,teja:'ridge',barro:CLARA,lados:lados(r=>({b:r.mira>180&&r.mira<230&&r.length>7?'A2#6b4a36':r.length>9?'v.8 v.8 v.8':''}))},
   3457:{lados:lados(r=>({b:r.length>9?'~V1.3':r.length>3.6?'V1.3 P1':r.length>2?'V1':''}))},
   3459:{lados:lados(r=>({b:r.length>9?'~H1.8':r.length>3?'V1.3':''}))},
   3463:{tone:'#ddd2bf',barro:'#c4b3a0',teja:'ridge',lados:lados(r=>({b:r.length>12?'V1.4 O2.8 V1.4 V1.4':r.length>5?'V1.4':''}))}
 }})
