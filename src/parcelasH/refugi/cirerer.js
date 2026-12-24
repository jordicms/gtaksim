import {villa,finca,F,E,lados,ciego,TEJA,NUEVA,ROJA,PARDA,OSCURA,BLANCO,CREMA,OCRE,NEGRO,PARDO,MIEL,GRIS,PIEDRA,roca,madera} from './taller.js'
// Lo alto de Mas del Roig y Cirerer de Pastor (casillas −26,12 y −25,12).

finca(1909,F,{tone:'#e6cf9e',trim:'#8d9193',zocalo:['#a3a5a2',.9],teja:'ridge',barro:PARDA,lados:lados(r=>({b:r.length>6?'V1.2 P1 V1.2':r.length>4?'V1.2':''}))})
villa(1910,F,{tone:'#eeece5',teja:'hip',barro:ROJA,w:'V1.2',alta:'V1.2',v:PARDO,hoja:'mallorquina',tejas:[4438,4439,4440,4441]})
villa(1911,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'R1.3',alta:'B2.4 V1.2',reja:NEGRO,hierro:NEGRO,v:PARDO,tejas:[4446,4444,4445],zocalo:roca(.9),vol:{4448:{azotea:'#d9d5cb'}}})
villa(1912,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',v:PARDO,hoja:'mallorquina',porche:'W3',tejas:[4452,4451],cocheras:[4449],vol:{4449:{azotea:'#a3a598'}}})
villa(1913,F,{tone:'#ecd7ab',trim:'#f6ecd4',teja:'hip',barro:OSCURA,w:'V1.2',alta:'B2.4 V1.2',hierro:NEGRO,tejas:[4455]})
// Blanca, de esquinas de piedra gris y tejado pardo.
villa(1917,F,{tone:BLANCO,trim:'#9fa09c',marco:'#a9a9a4',teja:'hip',barro:PARDA,w:'R1.2',alta:'V1.2',reja:NEGRO,zocalo:['#a9a9a4',1,'mamposteria'],tejas:[4464],cocheras:[4460],vol:{4461:{azotea:'#c5c8c7',lados:lados(r=>({b:r.length>4?'~W3':''}))}}})
villa(1918,F,madera('#5b3c2a',{teja:'ridge',barro:'#c4684a',alero:.6,w:'V1.2',alta:'V1.2 B2',v:'blanco',hoja:'mallorquina',hierro:PARDO,zocalo:roca(1.2)}))
villa(1919,F,madera('#8a5a3c',{teja:'ridge',cubre:'pizarra',barro:'#a3aeb4',w:'V1.1',porche:'W3',tejas:[4466],zocalo:roca(.8)}))

villa(1830,F,{tone:'#d6cdbb',trim:'#b9a98c',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2 B2',hierro:PARDO,bajo:[PIEDRA,2.9,'mamposteria'],tejas:[4201,4202],cocheras:[4200],vol:{4200:{teja:'hip',bajo:undefined,lados:lados(r=>({b:r.length>3.6?'O2.6#8a5a3c':''}))}}})
villa(1905,F,{tone:BLANCO,trim:'#b9775f',marco:'#b9775f',teja:'hip',barro:TEJA,w:'V1.2',alta:'B2.6',hierro:NEGRO,tejas:[4428],vol:{4427:{azotea:'#dcd4cc',lados:lados(r=>r.length>3?{b:'N1.8',a:'T2.4'}:{b:'',a:''})},4425:{lados:ciego}}})
villa(1906,F,{tone:BLANCO,trim:'#e6c65e',franja:'#e6c65e',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2 T2.6',porche:'W3.4',baranda:'balaustre',tejas:[4429,4432,4433],cocheras:[4432]})
// Torre del transformador: hormigón alto y estrecho con su tejadillo.
finca(1914,F,{tone:'#b9b5aa',trim:'#a7a398',teja:'hip',barro:TEJA,lados:lados(r=>({b:r.c==='s'?'P1#8d9193':r.length>2.4?'L1#8d9193':''}))})
villa(1916,F,{tone:BLANCO,trim:'#b0614a',franja:'#b0614a',teja:'hip',barro:NUEVA,w:'V1.2',porche:'W3',tejas:[4457,4458,4459]})
finca(1985,F,{tone:'#bdbbb3',trim:'#a9a7a0',azotea:'#a19c8f',lados:lados(r=>({b:r.length>4.5?'N2.4':''}))})
villa(1989,F,{tone:'#d8c5a4',trim:'#efe2c6',teja:'ridge',barro:PARDA,w:'V1.2',alta:'V1',porche:'W3.4',dentro:MIEL,tejas:[4718,4719],zocalo:roca(1)})
// Conjunto rosa salmón que baja por la ladera en varios cuerpos.
const ROSA={tone:'#dfa08c',trim:'#f0cfc2',teja:'hip',barro:PARDA,v:PARDO}
villa(2081,F,{...ROSA,w:'V1.2',tejas:[4924]})
villa(2085,F,{...ROSA,w:'V1.2 A1.4#f0cfc2',tejas:[4944,4945,4946]})
villa(2083,F,{tone:'#ead9b6',trim:'#b9775f',marco:'#b9775f',teja:'hip',barro:NUEVA,w:'A1.5#f4e8cc V1.2',alta:'V1.2',v:'#6f2f30',tejas:[4932,4933,4934,4935,4936],zocalo:roca(.8)})
villa(2084,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'R1.2',alta:'V1.2 B1.8',reja:NEGRO,hierro:NEGRO,franja:PIEDRA,tejas:[4937,4938,4939,4940],zocalo:roca(1.2)})
