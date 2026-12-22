import {obra,conjunto,libre,hueco} from './obra.js'
import {cal,crema,ferro,nogal,porche,puerta,lama,persiana,vidrio,reja,garaje,terraza,repetir} from './estilo.js'

// Manuel Sanchis Guarner, Vistabella y avenida de Barcelona, lado del monte.
const parda='#a98b75',arcilla='#d58a5e',ladrillo='#a9694c',antracita='#3f4347'
const ps=(b,o={})=>Object.fromEntries(b.map(id=>[id,o]))
// CP 1546 · cuerpo de ladrillo pardo, paño blanco y voladizo con barandilla.
const moderna46=obra(1546,'F1546',{tone:cal,trim:cal,hueco:[1,'media',.9,2.2,antracita],plain:true,cap:['ático',0,.35,cal]},{
 2464:{caras:{0:l=>({finish:'ladrillo',tone:'#b98a68',ground:[],upper:[vidrio(.5,.5,.8,2.2,antracita)]}),1:l=>({finish:'ladrillo',tone:'#b98a68',ground:[],upper:[vidrio(.3,.5,.8,2.2,antracita)]}),
   5:l=>({upper:[vidrio(.2,.7,.06,2.3,antracita),vidrio(.68,1.8,.06,2.3,antracita)],rows:[[vidrio(.2,.7,.06,2.3,antracita),vidrio(.68,1.8,.06,2.3,antracita)]]}),3:{ground:[vidrio(.5,3,.06,2.4,antracita)]}}},2463:{cap:['barras',2,.95,'#8b9298']}
})
// CP 1608 · casa blanca de volúmenes rectos con dos alas de gris antracita.
const larga8=l=>({finish:'laja',tone:antracita,trim:antracita,ground:[vidrio(.5,Math.min(3,l-.8),1,1.9,'#e8eaea')],upper:[vidrio(.5,Math.min(3,l-.8),1,1.9,'#e8eaea')]})
const cubos=obra(1608,'F1608',{tone:cal,trim:'#f3f3f0',hueco:[1.6,'media',1,2.1,'#e8eaea'],plain:true,cap:['ático',0,.45,'#f6f6f3'],roofTone:'#c9c9c4'},{
 3169:{caras:{0:larga8,1:larga8,2:larga8,7:larga8,8:larga8,10:larga8}},
 3170:{caras:{1:l=>({loggias:[porche(l,0,2.6,[[.2,2.6,.06,2.5,'galeria'],[.5,2.6,.06,2.5,'galeria'],[.8,2.6,.06,2.5,'galeria']],{n:4,post:.34,inside:'#eceae4',lining:cal,guard:.9,kind:'liston',rail:'#a7adb1'})]}),0:l=>({loggias:[porche(l,0,2.4,[[.5,3,.06,2.5,'galeria']],{n:3,post:.34,inside:'#eceae4',lining:cal,guard:.9,kind:'liston',rail:'#a7adb1'})]})}}
})
// CP 1609 · amarilla con rampa de garaje.
const amarilla9=obra(1609,'F1609',{tone:'#f0cf7a',trim:cal,hueco:[1.2,'mallorquina',.9,2.2,'#7a4e38'],bajo:[1.3,'media',.9,2.2,'#ffffff',cal],plain:false,teja:true,eave:.45,roofTone:arcilla},{
 3171:{techo:['cuatro','O',1.4,.45,arcilla],caras:{2:l=>({ground:[garaje(.2,2.6),puerta(.5,1,nogal),reja(.8,1.3,.8,2.2,cal)],rails:[[.35,3.4,.9,'barras',ferro,1,1]],upper:[vidrio(.35,2,.06,2.3),lama(.78)]})}}
})
// CP 1615 · ocre, terraza corrida de lamas blancas sobre pilares.
const ocre15='#dcbf92'
const corrida15=l=>({loggias:[porche(l,0,2,repetir(3,t=>[t,2.2,.06,2.4,'galeria']),{n:5,post:.36,inside:ocre15,lining:ocre15,guard:0})],cap:['lamas',4,1,'#f4f2ec']})
const terraza15=obra(1615,'F1615',{tone:ocre15,trim:'#efe2c9',hueco:[1.4,'media',.7,2.3,'#ffffff'],plain:true,roofTone:'#77706a'},{
 3187:{cap:['lamas',4,1,'#f4f2ec'],caras:{1:corrida15,2:corrida15}},3188:{plain:false,eave:.5,techo:['cuatro','S',1.7,.5,'#77706a']}
})
// CP 1548 · dos casas bajas de teja parda en un jardín cerrado con hiedra.
const hiedra=obra(1548,'F1548',{tone:cal,trim:cal,hueco:[1.3,'media',.9,2.2,'#ffffff',cal],plain:false,teja:true,eave:.55,roofTone:parda},{
 2467:{caras:{0:l=>({loggias:[porche(l,0,2.4,[[.2,2,.06,2.4,'arco',nogal],[.5,2,.06,2.4,'galeria'],[.8,2,.06,2.4,'galeria']],{n:5,post:.34,inside:cal,lining:cal,guard:0})]})}},
 2468:{caras:{4:l=>({loggias:[porche(l,0,2.2,[[.3,2,.06,2.3,'galeria'],[.7,2,.06,2.3,'galeria']],{n:4,post:.34,inside:cal,lining:cal,guard:0})]})}}
})
// CP 1550 y 1551 · edificios de servicio junto a las pistas.
const pistas=[...obra(1550,'E',{tone:'#eee9dd',trim:cal,hueco:[1.2,'media',1,2.1,'#ffffff',ferro],plain:true,cap:['ático',0,.4,cal]},{2469:{caras:{2:{ground:[puerta(.5,1.2,'#5f6d62','cerrada'),reja(.18),reja(.82)]}}}}),
 ...obra(1551,'F1551',{tone:'#e9e2d0',trim:cal,bajo:[1.1,'media',1,2.1,'#ffffff',ferro],plain:false,teja:true,eave:.35,roofTone:arcilla},{2472:{ciega:true}})]
// CP 1565 · casa blanca de terrazas junto a las palmeras. CP 1566 · la
// Sardana: arcos grandes, balcones abiertos en las esquinas y verja verde.
const verde='#2f7a4d'
const palmeras65=obra(1565,'F1565',{tone:cal,trim:cal,hueco:[1.4,'media',.8,2.2,'#ffffff'],plain:true,cap:['ático',0,.5,cal],roofTone:'#d8d6cf'},{
 2851:{plain:false,teja:true,eave:.3,cap:undefined},2852:{cap:['ático',0,.2,cal]},
 2855:{caras:{0:l=>({loggias:[porche(l,0,2,[[.5,3,.06,2.4,'galeria']],{n:3,post:.3,inside:cal,lining:cal,guard:0}),porche(l,1,1.6,[[.5,3,.06,2.3,'galeria']],{n:3,post:.3,inside:cal,lining:cal,rail:'#e9ebea'})]})}}
})
const arcos66=(l,k)=>({loggias:[porche(l,0,2.2,[[.3,1.8,.06,2.4,'galeria'],[.72,1.2,.06,2.4,'arco',nogal]],{n:l>7?4:3,post:.5,inside:cal,lining:cal,guard:0}),
 porche(l,1,1.7,[[.3,1.8,.06,2.3,'galeria'],[.72,1.8,.06,2.3,'galeria']],{n:l>7?4:3,post:.5,inside:cal,lining:cal,rail:verde})]})
const sardana=obra(1566,'F1566',{tone:cal,trim:cal,hueco:[1,'arco',.8,2.3,'#5b4034'],plain:false,eave:.25,teja:true,roofTone:'#b4583f'},{
 2863:{caras:{7:arcos66,2:{}}},2861:{caras:{4:arcos66}},2862:{plantas:[2,6.2],plain:true,cap:['ático',0,.4,cal],caras:{3:l=>({loggias:[porche(l,0,1.8,repetir(3,t=>[t,1.8,.06,2.4,'galeria']),{n:4,post:.6,inside:cal,lining:cal,guard:0})],rows:[repetir(4,t=>hueco(t,.8,'arco',.9,2.1,'#5b4034'))]})}},
 2859:{plain:true,cap:['barras',2,.9,verde]},2860:{}
})
// CP 1567 · residencial Zeus: hileras de color crema, teja parda y porches al
// jardín. El BU 2894 guarda su frente comercial.
const crema67='#efe4cd'
const zeus=conjunto(1567,'F1567',{tone:crema67,trim:'#f6efe0',plain:false,teja:true,eave:.45,roofTone:parda,paso:3,hueco:[1.1,'persiana',.9,2.2,'#fbfaf5'],bajo:[1.4,'media',.8,2.2,'#ffffff',antracita]},(b,id)=>{
 if(id===2894)return null
 const south=libre(b,3.4,'SE')[0],caras={}
 if(south)caras[south.i]=l=>b.levels===1?{loggias:[porche(l,0,Math.min(1.6,l/3),[[.5,2,.06,2.35,'galeria']],{n:2,post:.28,inside:crema67,lining:cal,guard:0})]}:
   {ground:[vidrio(l>4?.32:.5,1.9,.06,2.35),...(l>4?[puerta(.78,1,nogal)]:[])],upper:[vidrio(l>4?.32:.5,1.6,.06,2.3),...(l>4?[persiana(.78,1.1)]:[])],rails:[[l>4?.32:.5,Math.min(2.6,l-.5),.8,'barras','#4b5052',1,1]],shades:[[l>4?.32:.5,2.3,.9,'#e9e4d2',0,0]]}
 return {caras,...(b.levels===1?{cap:['balaustre',2,.8,'#efe2bd'],plain:true}:{})}
})
// CP 1571 y 1611, 1574 · caseta de ladrillo y casas entre árboles.
const caseta71=obra(1571,'F1571',{tone:'#c97b52',finish:'ladrillo',trim:cal,bajo:[1,'media',1,2.1,'#ffffff',ferro],plain:true,roofTone:'#e6e4de',cap:['ático',0,.25,'#e6e4de']},{2931:{caras:{3:{ground:[puerta(.3,1,'#7d848a','chapaVertical'),reja(.7,1,1.1,2.1)]}}}})
const jardin={tone:cal,trim:cal,hueco:[1.2,'mallorquina',.9,2.2,'#5b4034'],bajo:[1.4,'media',.8,2.2,'#ffffff',cal],plain:false,teja:true,eave:.45,roofTone:'#c98866'}
const blanca74=obra(1574,'F1574',jardin,{...ps([2937,2938,2939],{plain:true,teja:undefined,cap:['ático',0,.4,cal],roofTone:'#efeeea'})})
const blanca11=obra(1611,'F1611',jardin,{3182:{caras:{4:l=>({loggias:[porche(l,0,1.7,repetir(3,t=>[t,1.9,.06,2.4,'galeria']),{n:4,post:.3,inside:cal,lining:cal,guard:0})]})}},3181:{caras:{0:{}}}})
// CP 1573 · ocre a dos aguas: porche alto en el hastial con barandilla blanca.
const ocre73=obra(1573,'F1573',{tone:'#e2a66b',trim:'#f3e6d0',hueco:[1.2,'mallorquina',.9,2.2,'#4f7a5a'],bajo:[1.2,'media',.9,2.2,'#ffffff',cal],plain:false,teja:true,eave:.5,roofTone:arcilla},{
 2932:{techo:['dos','S',1.5,.5,arcilla],caras:{2:{ground:[reja(.5,1.5)],upper:[lama(.5,1.3,.9,2.2,'#4f7a5a')]}}},
 // El porche de dos alturas ocupa la esquina que mira a la Sardana.
 2933:{caras:{2:l=>({loggias:[porche(l,0,2.2,[[.3,1.4,.7,1.6,'media','#ffffff',cal],[.75,1,.06,2.3,'portal','#4f7a5a']],{n:3,post:.18,inside:'#e2a66b',lining:'#f3e6d0',guard:0}),porche(l,1,2.2,[[.3,1.4,.06,2.3,'mallorquina','#4f7a5a'],[.75,1.2,.06,2.3,'galeria']],{n:3,post:.18,inside:'#e2a66b',lining:'#f3e6d0',rail:cal})]})}}
})
// CP 1575 y 1576 · crema con teja; zócalo de piedra parda.
const cremas76=[...obra(1575,'F1575',{tone:cal,trim:cal,bajo:[1.2,'media',.9,2.2,'#ffffff',cal],plain:false,teja:true,eave:.35,roofTone:arcilla},{2942:{caras:{4:{ground:[garaje(.17,2.5),garaje(.5,2.5),garaje(.83,2.5)]}}}}),
 ...obra(1576,'F1576',{tone:'#efe3c8',trim:'#f7efdd',hueco:[1.8,'persiana',.8,2.2,'#fbfaf5'],bajo:[1.6,'persiana',.8,2.2,'#fbfaf5'],plain:false,teja:true,eave:.55,roofTone:arcilla,dado:['#8f8073',.9,'sillar']},{
 2943:{techo:['dos','O',1.5,.55,arcilla]},2944:{caras:{1:l=>({loggias:[porche(l,0,2,repetir(3,t=>[t,2.2,.06,2.4,'galeria']),{n:4,post:.3,inside:'#efe3c8',lining:cal,guard:0})]})}}})]
// CP 1604 y 1612 · casas bajas entre pinos.
const pinos=[...obra(1604,'E',{tone:'#e9dcc4',trim:cal,hueco:[1.2,'mallorquina',.9,2.2,'#5b4034'],plain:false,teja:true,eave:.45,roofTone:parda,paso:3.8},{}),
 ...obra(1612,'F1612',{tone:'#c7674a',trim:'#e9c9a8',hueco:[1.2,'mallorquina',.9,2.2,'#5b4034'],plain:false,teja:true,eave:.5,roofTone:'#c98866',paso:3.6},{3186:{caras:{0:l=>({loggias:[porche(l,0,2.2,repetir(3,t=>[t,1.8,.06,2.3,'galeria']),{n:4,post:.36,inside:'#c7674a',lining:'#e9c9a8',guard:0})]})}}})]
// CP 1627 · hileras de tres plantas escalonadas: blanco, pilastras de ladrillo
// y pretil rojo; un balcón metido por casa y planta.
const rojo='#b0473f'
const hilera27=conjunto(1627,'F1627',{tone:cal,trim:'#eceae4',plain:true,cap:['ático',0,.62,rojo],roofTone:'#cfcfcb',hueco:[1.1,'media',.9,2.2,'#4b4038'],bajo:[1.2,'media',.8,2.2,'#4b4038',ferro],paso:2.4},(b,id)=>{
 const caras={}
 for(const f of libre(b,3.8,'SN'))caras[f.i]=l=>({strips:[[.04,.34,ladrillo,'ladrillo',0,2],[.96,.34,ladrillo,'ladrillo',0,2]],ground:[puerta(.28,.95,nogal,'cerrada'),reja(.68,1.3)],
   loggias:[terraza(.64,l*.56,1.2,{from:1,to:2,inside:cal,rail:'#3a3431',blind:'media'})],rows:[1,2].map(()=>[vidrio(.2,.9,.9,2.1,'#4b4038')])})
 return {caras,...(b.levels===2?{cap:['ático',0,.4,rojo]}:{})}
})
// CP 1637 · club de tenis: vestuarios y bar junto a la piscina.
const tenis=obra(1637,'E',{tone:'#f1ebdd',trim:cal,hueco:[1.4,'media',.9,2.2,'#ffffff'],bajo:[1.4,'media',.9,2.2,'#ffffff'],plain:true,cap:['ático',0,.4,cal],paso:3.4},{
 3305:{cap:['barras',5,.95,'#e9ebea']},3307:{caras:{1:l=>({loggias:[porche(l,0,2,repetir(5,t=>[t,2.2,.06,2.4,'vitrinas']),{n:6,post:.24,inside:cal,lining:cal,guard:0})]})}}
})
// CP 1577 · Korinto: dos bloques ocres de terrazas corridas entre losas, con
// machones pardos y pretil salmón.
const ocre77='#c9a673',pardo='#8a6242'
const corrido=l=>({trim:ocre77,loggias:[{...terraza(.5,l-.35,1.35,{from:0,to:5,inside:'#dcc7a2',lining:'#e7d6b4',rail:'#4b3a30',bay:Math.max(2,Math.round(l/3)),blind:'galeria'}),posts:[[.02,.3],[.34,.3],[.66,.3],[.98,.3]]}]})
const interior=l=>({trim:ocre77,ground:[vidrio(.2,1.6,.06,2.3),vidrio(.5,1.6,.06,2.3),vidrio(.8,1.6,.06,2.3)]})
const korinto=obra(1577,'F1577',{tone:ocre77,trim:pardo,hueco:[1.3,'media',.9,2.2,'#e9e1d2'],bajo:[1.3,'media',.9,2.2,'#e9e1d2',ferro],plain:true,cap:['ático',0,.7,'#c98f78'],roofTone:'#c08a78',paso:3},{
 ...Object.fromEntries([[2948,1],[2950,1],[2951,1],[2952,1]].map(([id,k])=>[id,{caras:{[k]:corrido}}])),
 ...ps([2946,2955],{cap:['ático',0,.3,'#d9c4a0'],tone:'#d9b98a'}),
 2947:{tone:'#d6b27c',caras:{3:{numbers:[[.5,15.5,'Korinto',.9,'#f7f1e2']]}}},2954:{tone:'#d6b27c'},
 2945:{caras:{8:l=>corrido(l),13:l=>corrido(l)}},2956:{caras:{13:l=>corrido(l),1:interior}}
})
// CP 1626 · torre parda de doce plantas, terrazas corridas azuladas entre
// losas ocres.
const pardo26='#93796a',losa26='#d8bd8a',vidrio26='#7fa3ad'
const balcones=(l,to,from=1)=>({trim:losa26,ownTerraces:true,loggias:[terraza(.5,l-.25,1.3,{from:0,to,inside:'#a08876',lining:losa26,rail:vidrio26,kind:'vidrio',bay:Math.max(1,Math.round(l/2.8)),blind:'galeria'})]})
const torre26=conjunto(1626,'F1626',{tone:pardo26,trim:losa26,finish:'ladrillo',hueco:[1.1,'media',.9,2.2,'#e9e1d2'],bajo:[1.1,'media',.9,2.2,'#e9e1d2'],plain:true,cap:['ático',0,.45,losa26],roofTone:'#b19a80',paso:2.8,ownTerraces:true},(b,id)=>{
 const caras={}
 for(const f of libre(b,2.8,'SN').slice(0,2))caras[f.i]=l=>balcones(l,b.levels-1)
 for(const f of libre(b,6,'EO').slice(0,1))caras[f.i]=l=>balcones(l,b.levels-1)
 return {caras}
})
export const alzadosCentro=[...moderna46,...cubos,...amarilla9,...terraza15,...hiedra,...pistas,...palmeras65,...sardana,...zeus,...caseta71,...blanca74,...blanca11,...ocre73,...cremas76,...pinos,...hilera27,...tenis,...korinto,...torre26]
