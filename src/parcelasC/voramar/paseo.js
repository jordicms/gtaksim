import {obra} from './obra.js'
import {cal,crema,ferro,nogal,teja,turquesa,porche,puerta,lama,persiana,vidrio,reja,garaje} from './estilo.js'

// Villas del Passeig Marítim de Pilar Coloma entre la avenida del Voramar y
// Villa Elisa, de norte a sur. Frentes: fotografía catastral de fachada (F…).
// Fondos y costados que no se ven: huecos sobrios, estimados.
const rosa='#e9c5a6',tejado=['dos','E',1.05,.42,teja]
const arriba=[1.1,'persiana',.9,2.25,'#f6f3ea'],abajo=[1.1,'media',.9,2.25,'#ffffff',ferro]

// CP 1664 · Méndez Vigo. Dos plantas altas: un cuerpo macizo a la izquierda y
// dos galerías con toldo turquesa a la derecha, sobre un zócalo corrido.
const mendezVigo=obra(1664,'F1664',{tone:rosa,trim:cal,hueco:arriba,bajo:abajo,plain:true,paso:3.4},{
 3810:{plantas:[2,8.4],caras:{
   9:{ground:[reja(.33,1.25,.75,3.05),reja(.68,1.25,.75,3.05)],upper:[persiana(.33,1.2,1.05,3.05),persiana(.68,1.2,1.05,3.05)],
     strips:[[.04,.34,cal,null,0,2],[.96,.34,cal,null,0,2]],courses:[cal,0,.34,0],numbers:[[.42,3.42,'MENDEZ VIGO',.24,'#5d5148']],cap:['ático',0,1.15,cal],dado:['#dfae8e',.5]},
   7:l=>({loggias:[porche(l,0,2.6,[[.3,1.7,.06,2.75,'media','#ffffff',ferro],[.72,1.5,.8,2.05,'media','#ffffff',ferro]],{n:3,post:.42,inside:rosa,lining:cal,guard:0}),
      porche(l,1,2.6,[[.14,1.1,.06,2.45,'persiana',cal],[.36,1.1,.06,2.45,'persiana',cal],[.62,1.1,.06,2.45,'persiana',cal],[.86,1.1,.06,2.45,'persiana',cal]],{n:3,post:.42,inside:rosa,lining:cal,rail:ferro})],
      shades:[[.26,3.7,.36,turquesa,0,1],[.75,3.7,.36,turquesa,0,1]],plain:false,eave:.35,teja:true,dado:['#dfae8e',.5]}),
   2:{tone:'#efe6d3',ground:[reja(.8,1.1,.9,2.8),reja(.92,1.1,.9,2.8)],upper:[persiana(.8,1.1,1,2.7),persiana(.92,1.1,1,2.7)]},
   5:l=>({ground:[puerta(.12,1.5,nogal,'arco',2.9),reja(.45),reja(.75)],upper:[persiana(.2),persiana(.5),persiana(.8)]})}},
 3811:{tone:cal,techo:['dos','S',.8,.3,teja]},3812:{tone:cal,techo:['dos','N',.9,.3,teja]},
 3813:{tone:'#efe6d3',teja:true,plain:false}
})
// CP 1665 · planta baja blanca, porche de postes finos y seis escalones.
const blanca65=obra(1665,'F1665',{tone:cal,trim:cal,hueco:abajo,plain:true,paso:3.6},{
 3816:{plantas:[1,3.3],caras:{3:l=>({plain:false,eave:.3,loggias:[porche(l,0,3,[[.16,1,.06,2.4,'media','#ffffff',ferro],[.5,1.25,.06,2.75,'portal',nogal],[.84,1.1,.75,1.7,'media','#ffffff',ferro]],{n:3,post:.13,inside:cal,lining:cal})]}),
   2:{ground:[]},4:{ground:[]}}},
 3818:{plantas:[1,4.1],teja:true,plain:false},3814:{techo:['dos','S',.9,.3,teja]}
})
// CP 1674 · su pareja: postes torneados, tres puertas de madera y alero de teja.
const portones74=obra(1674,'F1674',{tone:cal,trim:'#efece3',hueco:abajo,plain:true,paso:3.6},{
 3849:{plantas:[1,3.3],caras:{4:l=>({plain:false,teja:true,eave:.3,loggias:[porche(l,0,3,[[.17,1.7,.06,2.6,'lacado',nogal],[.52,1.7,.06,2.6,'lacado',nogal],[.86,1.5,.06,2.6,'lacado',nogal]],{n:4,post:.3,inside:'#f1ede4',lining:cal})],
   ledges:[[.5,l,2.86,.08,.18,'#4a3b31']]})}},
 3850:{plantas:[2,6.1],tone:'#f4f1ea',caras:{6:{rows:[[]],crest:[[0,.1],[.5,1.5],[1,.1]]}}},3848:{teja:true,plain:false}
})
// CP 1666 · porche turquesa de dos plantas con antepecho de rombos.
const turquesa66=obra(1666,'F1666',{tone:'#ead0a6',trim:cal,hueco:arriba,bajo:abajo,plain:true,paso:3.4},{
 3819:{plantas:[2,6.7],trim:turquesa,caras:{3:l=>({plain:false,eave:.55,trim:turquesa,
   loggias:[porche(l,0,2.7,[[.17,1.5,.8,1.65,'media','#ffffff',ferro],[.5,1.35,.06,2.75,'arco',nogal],[.83,1.5,.8,1.65,'media','#ffffff',ferro]],{n:4,post:.1,inside:'#ead0a6',lining:turquesa,guard:0}),
     porche(l,1,2.7,[[.17,1.3,.06,2.4,'persiana',cal],[.5,1.3,.06,2.4,'media'],[.83,1.3,.06,2.4,'persiana',cal]],{n:4,post:.1,inside:'#ead0a6',lining:turquesa,kind:'rombos',rail:turquesa})],
   crestTone:'#efece3',crest:[[.27,.1],[.28,.92],[.32,.92],[.33,.5],[.42,.62],[.5,1.12],[.58,.62],[.67,.5],[.68,.92],[.72,.92],[.73,.1]],
   shades:[[.5,l-.5,.34,turquesa,0,0]]}),
   4:{ground:[reja(.5)],upper:[persiana(.5)]}}},
 3823:{teja:true,plain:false},3822:{teja:true,plain:false}
})
// CP 1667 · Villa Paquita. Peto calado con frontón sobre la crujía delantera.
const paquita=obra(1667,'F1667',{tone:cal,trim:'#eee9dd',hueco:abajo,plain:true,paso:3.4},{
 3827:{plantas:[1,4],caras:{7:l=>({loggias:[porche(l,0,2.3,[[.28,1.7,.7,1.75,'persiana','#8a5a3c'],[.68,1.4,.06,2.9,'arco',nogal]],{n:3,post:.1,inside:cal,lining:'#b9bcb8',soffit:.8,guard:0})],
   ledges:[[.5,l,3.18,.1,.35,'#5b5c5b']],cap:['calado',5,.85,'#efebe0'],crown:[3.1,1.75,'#efebe0'],
   numbers:[[.5,4.4,'VILLA PAQUITA',.34,'#6b5a48']]})}},
 3826:{teja:true,plain:false,caras:{8:{},1:{}}},3824:{techo:['dos','S',.7,.25,teja]}
})
// CP 1668 · galería de pilares negros; arcos y recercados amarillos.
const ocre='#e6bd4e'
const pilares68=obra(1668,'F1668',{tone:cal,trim:cal,hueco:arriba,bajo:abajo,plain:true,paso:3.6},{
 3830:{plantas:[2,7],caras:{2:l=>({plain:false,eave:.5,
   loggias:[porche(l,0,2.6,[[.16,1.9,.7,1.9,'arco',ocre],[.5,1.7,.06,2.7,'arco',ocre],[.84,1.9,.7,1.9,'arco',ocre]],{n:4,post:.12,poste:'#1f2224',inside:cal,lining:cal,guard:0}),
     porche(l,1,2.6,[[.16,1.5,.06,2.4,'arco',ocre],[.5,1.5,.06,2.4,'arco',ocre],[.84,1.5,.06,2.4,'arco',ocre]],{n:5,post:.1,poste:'#1f2224',inside:cal,lining:cal,kind:'forja',rail:ferro})]}),
   3:{ground:[],upper:[]},1:{ground:[reja(.5)],upper:[persiana(.5)]}}},
 3829:{plantas:[2,7.4],caras:{8:{ground:[reja(.2,.8),reja(.5,.8),reja(.8,.8)],upper:[persiana(.2,.9),persiana(.5,.9),persiana(.8,.9)]}}},
 3828:{teja:true,plain:false}
})
// CP 1669 · casa de los sesenta: ladrillo, vuelo oscuro y barandilla blanca.
const gris='#b3aca2'
const sesenta69=obra(1669,'F1669',{tone:cal,trim:'#e4e0d6',hueco:arriba,bajo:abajo,plain:true,paso:3.8},{
 3833:{plantas:[2,6.7],caras:{3:l=>({tone:'#bd8f76',trim:'#4a4744',plain:false,eave:.6,
   loggias:[porche(l,0,2.4,[[.22,1.9,.8,1.55,'persiana',cal],[.5,1.6,.06,2.35,'portal',nogal],[.78,1.9,.8,1.55,'persiana',cal]],{n:3,post:.12,inside:gris,lining:'#3e4247',guard:0}),
     porche(l,1,2.4,[[.17,1.7,.06,2.3,'galeria'],[.42,1.2,.06,2.3,'portal',nogal],[.72,2.6,.06,2.3,'galeria']],{n:3,post:.1,inside:gris,lining:'#8d5439'})],
   rails:[[.5,l-.1,.75,'barras','#f1f1ee',1,1]]}),
   4:{tone:'#bd8f76',finish:'ladrillo'},2:{tone:'#bd8f76',finish:'ladrillo'}}},
 3831:{teja:true,plain:false}
})
// CP 1671 · la turquesa del frontón: dos galerías de hierro sobre muro pardo.
const pardo='#93805f'
const fronton71=obra(1671,'F1671',{tone:'#ab9a7f',trim:cal,hueco:[1.1,'mallorquina',.9,2.4,'#5f7f76'],bajo:[1.1,'media',.9,2.4,'#ffffff',ferro],plain:true,paso:3.8},{
 3839:{plantas:[2,7.2],trim:turquesa,caras:{0:l=>({plain:false,eave:.55,trim:turquesa,
   loggias:[porche(l,0,2.7,[[.17,1.7,.7,2,'arco',cal],[.5,1.7,.06,2.75,'arco',cal],[.83,1.7,.7,2,'arco',cal]],{n:4,post:.12,inside:pardo,lining:turquesa,guard:0}),
     porche(l,1,2.7,[[.17,1.5,.06,2.6,'arco',cal],[.5,1.5,.06,2.6,'arco',cal],[.83,1.5,.06,2.6,'arco',cal]],{n:4,post:.12,inside:pardo,lining:turquesa,kind:'balaustre',rail:'#dfe8e2'})],
   shades:[[.5,l-.4,.4,turquesa,0,1]],
   crestTone:'#efece3',crest:[[.33,.1],[.36,.62],[.4,1.02],[.45,1.36],[.5,1.5],[.55,1.36],[.6,1.02],[.64,.62],[.67,.1]]})}},
 3838:{plantas:[2,7.6]},
 3836:{tone:cal,teja:true,plain:false},3837:{tone:cal,teja:true,plain:false}
})
export const alzadosPaseo=[...mendezVigo,...blanca65,...portones74,...turquesa66,...paquita,...pilares68,...sesenta69,...fronton71]
void [crema,lama,vidrio,garaje,tejado]
