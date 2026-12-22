import {obra} from './obra.js'
import {cal,crema,ferro,nogal,teja,porche,puerta,lama,persiana,vidrio,reja,garaje,terraza,repetir} from './estilo.js'

// Paseo entre Conde Bau y la calle del Gurugú, y las torres de detrás.
const blancas=[1.1,'persiana',.9,2.2,'#fbfaf5'],vidrios=[1.2,'media',.9,2.2,'#ffffff'],rejas=[1.1,'media',.9,2.2,'#ffffff',ferro]
// CP 1649 · sillares pardos con llagas crema, porche con tejaroz y un peto de
// frontón curvo entre balaustradas.
const pardo='#c6ab7f',marfil='#f3ead0'
const curvo=[[0,.12],[.29,.12],[.3,.62],[.34,.7],[.38,1.05],[.44,1.27],[.5,1.33],[.56,1.27],[.62,1.05],[.66,.7],[.7,.62],[.71,.12],[1,.12]]
const sillares=obra(1649,'F1649',{tone:marfil,trim:marfil,hueco:blancas,bajo:rejas,plain:true},{
 3325:{plantas:[1,3.9],tone:pardo,finish:'sillar',caras:{0:l=>({finish:undefined,tone:marfil,plain:false,eave:.5,loggias:[porche(l,0,2.4,[[.2,1.1,.75,1.75,'arco',cal],[.5,1.5,.06,2.65,'arco',nogal],[.8,1.1,.75,1.75,'arco',cal]],{n:4,post:.1,inside:pardo,lining:marfil,guard:0})],ledges:[[.5,l,3.05,.13,.55,'#efe9dc']]})}},
 3326:{plantas:[1,4.7],caras:{1:{ground:[],upper:[],plain:true},3:l=>({partyTop:3.7,crest:curvo,cap:undefined})}},
 3324:{plain:false,teja:true}
})
// CP 1650 · piedra vista, tres machones de ladrillo y terraza de verja blanca.
const roca='#dccfb6'
const piedra50=obra(1650,'F1650',{tone:roca,finish:'mamposteria',trim:cal,hueco:blancas,bajo:[1.1,'media',.5,2.3,'#ffffff',cal],plain:true},{
 3328:{plantas:[1,3.5],caras:{1:l=>({finish:undefined,loggias:[porche(l,0,2.8,[[.2,1.3,.4,2.1,'media','#ffffff',cal],[.47,1.1,.06,2.5,'arco',cal],[.78,1.3,.4,2.1,'media','#ffffff',cal]],{n:3,post:.6,inside:roca,lining:roca,guard:0})],trim:'#a5835f',ledges:[[.5,l,2.95,.6,.08,cal]],cap:['barras',3,1,cal]})}},
 3329:{plantas:[2,6],teja:true,plain:false,caras:{0:{ground:repetir(4,t=>vidrio(t,1,.5,2.3))}}},3327:{finish:undefined,tone:cal}
})
// CP 1651 · mirador poligonal de dos plantas en el centro, molduras salmón.
const teja51='#c98563',lados=n=>({tone:marfil,trim:teja51,plain:false,eave:.3})
const hueco51=(l,c)=>({...lados(),loggias:[porche(l,0,2.2,c?[[.32,1,.06,2.4,'cerrada','#7d4027'],[.68,1,.06,2.4,'cerrada','#7d4027']]:[[.5,1.2,.7,1.7,'media','#ffffff',cal]],{n:2,post:.5,w:l-.05,inside:marfil,lining:marfil,guard:0}),
 porche(l,1,2.2,c?[[.5,1.6,.06,2.3,'nogal']]:[[.5,1.2,.06,2.3,'nogal']],{n:2,post:.5,w:l-.05,inside:'#d8c79f',lining:marfil,kind:'balaustre',rail:'#efe2bd'})],shades:[[.5,l-1,.45,'#3f7d5c',1,1]]})
const mirador51=obra(1651,'F1651',{tone:marfil,trim:teja51,hueco:[1,'mallorquina',.9,2.4,'#4a3a30'],bajo:[1.1,'media',.9,2.3,'#ffffff',cal],belt:teja51,plain:false,teja:true,eave:.4},{
 3331:{plantas:[2,7.4],teja:undefined,belt:undefined,caras:{0:l=>({...hueco51(l),teja:undefined}),1:l=>hueco51(l),2:l=>hueco51(l,true),3:l=>hueco51(l),4:l=>hueco51(l)}},
 3332:{plantas:[2,7.4],techo:['cuatro','O',1.5,.5,teja]},3330:{belt:undefined,tone:cal,caras:{E:{ground:[garaje(.2),garaje(.45),garaje(.7)]}}}
})
// CP 1652 · bloque blanco de siete plantas: terrazas corridas al mar.
const larga=(l,to,n=2)=>({trim:cal,loggias:repetir(n,t=>terraza(t,l/n-.12,1.4,{from:0,to,inside:'#e9e6de',bay:Math.max(1,Math.round(l/n/2.6)),blind:t<.5?'galeria':'media'}))})
const bloque52=obra(1652,'F1652',{tone:cal,trim:'#ebe8e0',hueco:blancas,bajo:blancas,plain:true,paso:3.4,cap:['ático',0,.4,cal]},{
 3334:{caras:{3:l=>larga(l,5,1)}},3335:{caras:{0:l=>larga(l,5,1)}},
 3338:{caras:{0:l=>larga(l,6,6),13:{rows:Array(6).fill(repetir(6,t=>persiana(t,1.1))),ground:repetir(6,t=>persiana(t,1.1))}}},
 3342:{caras:{0:l=>larga(l,6,3),3:{rows:Array(6).fill(repetir(4,t=>persiana(t,1.1))),ground:[puerta(.5,1.6),persiana(.2),persiana(.8)]}}}
})
// CP 1653 · la torre blanca de diecisiete plantas. Los testeros al mar son
// terrazas de barandilla blanca; los costados, paño liso con huecos pequeños.
const losa='#f2f1ec'
const alta=(l,to,n)=>({trim:'#fdfdfb',loggias:repetir(n,t=>terraza(t,l/n-.14,1.35,{from:0,to,inside:'#dcdad2',lining:losa,bay:l/n>4?2:1,guard:1}))})
const chicos=(l,levels,n)=>({ground:repetir(n,t=>persiana(t,1,1,2.2)),rows:Array(levels-1).fill(repetir(n,t=>persiana(t,1,1,2.2)))})
const torre53=obra(1653,'F1653',{tone:losa,trim:'#e5e3db',hueco:blancas,bajo:blancas,plain:true,paso:3.3,cap:['ático',0,.45,losa]},{
 3344:{caras:{1:l=>({...alta(l,14,2),ownTerraces:true})}},3345:{caras:{5:{ownTerraces:true},0:l=>({...chicos(l,16,4),ownTerraces:true}),4:l=>({...chicos(l,16,4),ownTerraces:true})}},
 ...Object.fromEntries([[3348,[1]],[3349,[1]],[3354,[1]],[3356,[1]],[3343,[1]]].map(([id,k])=>[id,{caras:Object.fromEntries(k.map(j=>[j,l=>({...alta(l,id===3343?7:14,l>8?2:1),ownTerraces:true})]))}])),
 3350:{caras:{5:l=>chicos(l,16,2),6:l=>alta(l,15,2),8:l=>chicos(l,16,2),13:l=>chicos(l,16,2)}},
 3357:{caras:{1:l=>alta(l,15,3),3:l=>chicos(l,16,2),6:l=>alta(l,15,2),5:l=>chicos(l,16,2),11:l=>chicos(l,16,2)}}
})
// CP 1647 · Villa Socorro: torreón de alero de madera, balaustrada y verdes.
const verde='#2f7a4d',tapado=[1,'mallorquina',.9,2.2,verde]
const socorro=obra(1647,'F1647',{tone:cal,trim:cal,hueco:tapado,bajo:tapado,plain:true,cap:['balaustre',3,.8,'#e9dcc0']},{
 3317:{plantas:[3,9.4],cap:undefined,plain:false,eave:.9,trim:'#5a4437',caras:{E:{rows:[[lama(.5,1,.9,2.2,verde)],[lama(.5,1,.9,2.2,verde)]]},O:{rows:[[lama(.5,1,.9,2.2,verde)],[lama(.5,1,.9,2.2,verde)]]}},techo:['cuatro','E',.9,.85,'#9c6a4c']},
 3320:{caras:{3:{numbers:[[.5,2.95,'VILLA SOCORRO',.2,'#4b4945']]}}}
})
const casa48=obra(1648,'F1648',{tone:cal,trim:'#eeebe2',hueco:vidrios,bajo:rejas,plain:true,cap:['ático',0,.4,cal]},{})
const caseta56=obra(1656,'F1656',{tone:cal,trim:cal,bajo:rejas,plain:false,teja:true,eave:.35},{3369:{techo:['dos','S',1,.35,teja]}})
// CP 1632 · casa blanca de cubiertas verdes entre pinos.
const verdoso='#7d9a63'
const verdes32=obra(1632,'F1632',{tone:cal,trim:cal,hueco:[1.2,'mallorquina',.9,2.2,cal],bajo:[1.2,'mallorquina',.9,2.2,cal],plain:false,eave:.45},{
 3242:{techo:['cuatro','O',1.3,.6,verdoso]},3239:{techo:['dos','N',1.1,.5,verdoso]},3240:{techo:['dos','E',.7,.35,verdoso]},
 3244:{caras:{1:l=>({loggias:[porche(l,0,2.6,[[.15,1.4,.06,2.4,'cerrada','#3b5a44'],[.5,1.6,.8,1.6,'mallorquina',cal],[.8,1.6,.8,1.6,'mallorquina',cal]],{n:6,post:.32,inside:cal,lining:cal,guard:0})],flues:[[.9,3,2.1,1.1,cal,cal],[.8,3,1.8,.8,cal,cal]]})}}
})
// CP 1633 · tres marquesinas de aparcamiento, abiertas por los cuatro lados.
const parking=Object.fromEntries([3245,3246,3247,3248].map(id=>[id,{plantas:[1,2.9]}]))
const bajoTecho=(l)=>l<1.3?{ground:[],loggias:undefined}:({loggias:[porche(l,0,1.1,[],{n:Math.max(2,Math.round(l/5)+1),w:l-.05,post:.11,inside:'#66635c',lining:'#77736a',guard:0})]})
const marquesinas=obra(1633,'F1633',{tone:'#a39a86',trim:'#8d7f68',roofTone:'#a9a191',ciega:true,plain:false,eave:.3},
 Object.fromEntries(Object.entries(parking).map(([id,s])=>[id,{...s,caras:Object.fromEntries({3245:[0,3,4,5,6,7],3246:[0,1,2,3,4],3247:[0,1,2,3,4,5],3248:[0,1,2,3,4,5]}[id].map(j=>[j,bajoTecho]))}])))
// CP 1634 · doble porche de teja con toldos rayados y lamas de madera.
const porches34=obra(1634,'F1634',{tone:cal,trim:cal,hueco:[1.3,'mallorquina',.06,2.3,'#8a5a34'],bajo:[1.4,'mallorquina',.06,2.35,'#8a5a34'],plain:false,teja:true,eave:.45},{
 3250:{plantas:[2,6.8],caras:{0:l=>({loggias:[porche(l,0,2.4,[[.3,1.6,.06,2.35,'mallorquina','#8a5a34'],[.72,1.6,.06,2.35,'mallorquina','#8a5a34']],{n:3,post:.34,inside:cal,lining:cal,guard:.6,kind:'liston',rail:cal}),
   porche(l,1,2.4,[[.3,1.6,.06,2.3,'mallorquina','#8a5a34'],[.72,1.6,.06,2.3,'mallorquina','#8a5a34']],{n:3,post:.34,inside:cal,lining:cal,kind:'liston',rail:cal})],shades:[[.5,l-.6,.7,'#8a7a68',0,1,13]]})}}
})
// CP 1631 · pabellón ocre con frontón, óculo y dos columnas en la entrada.
const ocre='#ecd0a8'
const fronton31=obra(1631,'F1631',{tone:ocre,trim:'#eed3aa',hueco:rejas,bajo:[1.1,'media',.6,2.5,'#ffffff',cal],plain:false,eave:.25,dado:['#c08a5c',.75]},{
 3236:{plantas:[1,4.3],caras:{E:{ground:[vidrio(.14,1.1,.6,2.7),vidrio(.84,1.1,.6,2.7),puerta(.5,1.6,cal,'portal',2.9)],strips:[[.39,.36,'#f1dfbf',null,0,1],[.61,.36,'#f1dfbf',null,0,1]],
   crest:[[0,.1],[.2,.1],[.21,.75],[.5,2],[.79,.75],[.8,.1],[1,.1]],disks:[[.5,4.75,.48,'#c08a5c'],[.5,4.75,.34,'#f1dfbf']]}}},
 3237:{tone:cal,techo:['dos','S',.8,.3,teja],dado:undefined}
})
// CP 1670 · villa de la cúpula: cuerpo curvo entre dos alas, persianas blancas
// enrolladas entre columnas, cenefa verde y balaustrada con jarrones.
const nata='#f2e2b3',piedraClara='#e9dcb8',cenefa='#7fae74'
const paño=(l,ts,o={})=>({ground:ts.map(t=>persiana(t,Math.min(1.7,l/ts.length-.9),1.7,4.4)),...o})
const corona=l=>({patches:[[.5,l,4.85,.18,cenefa]],ledges:[[.5,l,5.1,.2,.32,piedraClara],[.5,l,1.35,.12,.18,piedraClara]],cap:['balaustre',Math.max(2,Math.round(l/2.6)+1),.85,piedraClara]})
const arco70=(l,f)=>({...corona(l),cap:['balaustre',f.i%4===1?2:0,.85,piedraClara],ground:[],strips:f.i%4===1?[[.5,l*.8,'#fbf3da',null,0,1]]:[],patches:[[.5,l,4.85,.18,cenefa],...(f.i%4===1?[]:[[.5,l,1.7,2.7,'#fbfaf5','persiana']])]})
const cupula70=obra(1670,'F1670',{tone:nata,trim:piedraClara,hueco:blancas,bajo:blancas,plain:true},{
 3835:{plantas:[1,5.3],dado:['#e3d3a2',1.35,'sillar'],caras:{...Object.fromEntries(Array.from({length:13},(_,j)=>[13+j,arco70])),
   19:(l,f)=>({...arco70(l,f),hip:[4.4,3.1,.3,1.95,1.95,undefined,2.5,'#7f93c4','rombos'],flues:undefined}),
   11:l=>paño(l,[.5],corona(l)),27:l=>paño(l,[.5],corona(l)),12:l=>paño(l,[.5],corona(l)),26:l=>paño(l,[.5],corona(l)),10:l=>paño(l,[.2,.5,.8],corona(l)),28:l=>paño(l,[.2,.5,.8],corona(l)),
   8:l=>paño(l,[.2,.5,.8],corona(l)),30:l=>paño(l,[.2,.5,.8],corona(l)),3:l=>paño(l,[.2,.5,.8],corona(l))}},
 3834:{tone:cal,techo:['dos','S',.8,.3,teja]}
})
// CP 1672 · torre de planta quebrada: paños de barro entre pilastras blancas y
// terrazas en los diedros que miran al mar y al sol.
const terracota='#d3a583',blanco='#efece4'
const faceta=(l,f)=>{
 const pilastras=[[.13/l+.02,.3,blanco,null,0,8],[1-.13/l-.02,.3,blanco,null,0,8]]
 return f.i%4===0?{trim:blanco,loggias:[terraza(.5,l-.1,.9,{from:0,to:7,inside:terracota,lining:blanco,kind:'mate',rail:blanco,guard:.95})]}:
  {strips:pilastras,ground:[vidrio(.5,1.15,.9,2.3)],upper:[f.i%3?vidrio(.5,1.15,.9,2.3):persiana(.5,1.15,.9,2.3)],belt:blanco}
}
const quebrada=obra(1672,'F1672',{tone:terracota,trim:blanco,plain:true,cap:['ático',0,.4,blanco]},{
 3842:{caras:Object.fromEntries([...Array(52).keys()].map(j=>[j,faceta]))},3841:{ciega:true,tone:blanco},3840:{tone:blanco,cap:undefined}
})
// CP 1673 · torre blanca escalonada con una franja azul en cada forjado.
const azul='#8fa9c9'
const franja={courses:[azul,0,.42,0]}
const azul73=(l,levels,n=1)=>({...franja,trim:cal,loggias:repetir(n,t=>terraza(t,l/n-.14,1.2,{from:0,to:levels-1,inside:'#e6e8ea',bay:l/n>4?2:1}))})
const liso73=(l,levels,n)=>({...franja,ground:repetir(n,t=>persiana(t,1.1)),rows:Array(levels-1).fill(repetir(n,t=>persiana(t,1.1)))})
const azules=obra(1673,'F1673',{tone:'#f7f8f8',trim:cal,hueco:blancas,bajo:blancas,plain:true,cap:['ático',0,.4,cal]},{
 3847:{caras:{0:l=>azul73(l,11,2),19:l=>liso73(l,11,4),20:l=>azul73(l,11,3),21:l=>azul73(l,11,3),...Object.fromEntries([24,26,28].map(j=>[j,l=>azul73(l,11,2)])),30:l=>azul73(l,11,2),...Object.fromEntries([1,3,5,11,13,15,17,22].map(j=>[j,l=>liso73(l,11,1)]))}},
 3843:{ciega:true},3844:{ciega:true},3845:{tone:'#ece9e1',cap:undefined,ciega:true,caras:{S:{ground:repetir(8,t=>garaje(t,2.6))}}},3846:{tone:'#ece9e1',cap:undefined,ciega:true,caras:{N:{ground:repetir(24,t=>garaje(t,2.6))}}}
})
export const alzadosSur=[...sillares,...piedra50,...mirador51,...bloque52,...torre53,...socorro,...casa48,...caseta56,...verdes32,...marquesinas,...porches34,...fronton31,...cupula70,...quebrada,...azules]
void crema
