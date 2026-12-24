import {villa,finca,F,E,lados,ciego,TEJA,NUEVA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,MIEL,GRIS,PIEDRA,roca,madera} from './taller.js'
// Barranc de l'Aigua y Solsida Segarra (casilla −24,12).

finca(196,F,madera('#8f4a36',{teja:'ridge',cubre:'pizarra',barro:'#6e777b',alero:.5,lados:lados(r=>({b:r.length>4?'P.9 V1':r.length>3?'V1':''}))}))
villa(1983,F,{tone:'#ecd08a',trim:BLANCO,teja:'ridge',barro:PARDA,w:'A1.6#fff3cf',alta:'V1.2 T2.4',baranda:'balaustre',hierro:'blanco',tejas:[4712],zocalo:roca(1.2)})
villa(1984,F,{tone:'#77797a',trim:'#a9a9a4',teja:'hip',barro:NUEVA,w:'V1.4',alta:'T2.8 V1.2',baranda:'vidrio',hierro:GRIS,zocalo:roca(2.8),tejas:[4716],cocheras:[4713],vol:{4713:{azotea:'#8b9476'}}})
villa(2060,F,{tone:'#dfae62',trim:'#f2dcae',teja:'hip',barro:TEJA,w:'V1.2 A1.4#f2dcae',tejas:[4846,4847,4848],zocalo:roca(.8)})
villa(2061,F,{tone:'#d8c39c',trim:'#efe2c6',obra:'mamposteria',teja:'hip',barro:TEJA,w:'V1.2',tejas:[4850,4852]})
villa(2063,F,{tone:'#b9694c',trim:'#7f8f62',teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.2 T2.4',hierro:PARDO,zocalo:['#7f8f62',1]})
villa(2064,F,{tone:BLANCO,trim:'#cbb79c',teja:'hip',barro:ROJA,w:'V1.2',alta:'V1.2 B2',hierro:NEGRO,bajo:[PIEDRA,2.9,'mamposteria'],tejas:[4863,4865],cocheras:[4865],g:'#4a4d50'})
villa(2065,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2 T2.6',v:MIEL,hoja:'mallorquina',tejas:[4866],zocalo:roca(.8)})
// Dos casas iguales, modernas: cubos blancos, lamas de madera y el garaje oscuro abajo.
const cubo=(alto,garaje,resto)=>({tone:'#f1f2f0',trim:'#d5d8d7',azotea:'#cfd2d2',liso:true,w:'H2.2',alta:'H2.2 L1.6#a8703a',baranda:'vidrio',hierro:GRIS,v:NEGRO,cocheras:[garaje],g:'#3b3d3f',
 vol:{[alto]:{lados:lados(r=>r.length>2.2?{b:'L1.6#a8703a',a:'H1.4'}:{b:'',a:''})},...Object.fromEntries(resto.map(b=>[b,{lados:lados(r=>({b:r.length>2.2?'L1.8#a8703a':'',a:''}))}]))}})
villa(2067,F,cubo(4872,4869,[4871,4873]))
villa(2068,F,cubo(4876,4878,[4874,4877]))
villa(2082,F,{tone:'#e0cfae',trim:'#f0e4c8',teja:'hip',barro:ROJA,w:'V1.2',alta:'V1.2 T2.2',v:MIEL,hoja:'mallorquina',tejas:[4926,4927,4930],zocalo:roca(.9)})
