import {obra} from './obra.js'
import {cal,ferro,nogal,porche,puerta,lama,persiana,vidrio,reja,garaje,terraza} from './estilo.js'

// Subida de la Pedrera, Gurugú alto y Pontazgo, con las dos fincas pequeñas de
// Micalet y la avenida que cierran la zona por el sur.
const granate='#8e3b34',barro='#b5714c',mamposte='#c2b197'
const ps=(b,o={})=>Object.fromEntries(b.map(id=>[id,o]))
// CP 1628 · casa baja tras un seto alto; faldón blanco inclinado.
const seto28=obra(1628,'F1628',{tone:'#d9bfa0',trim:cal,hueco:[1.2,'persiana',.9,2.2,'#fbfaf5'],bajo:[1.3,'persiana',.9,2.2,'#fbfaf5'],plain:false,teja:true,eave:.35},{
 3235:{caras:{2:l=>({loggias:[porche(l,0,2.2,[[.3,2,.06,2.4,'galeria'],[.72,1.8,.06,2.4,'galeria']],{n:3,post:.24,inside:cal,lining:cal,guard:0})]})}},3231:{ciega:true},3232:{ciega:true}
})
const cochera76=obra(1676,'E',{tone:'#efe6d6',trim:'#ddd2bd',hueco:[1.1,'media',.95,2.1,'#ffffff',ferro],plain:true,cap:['ático',0,.4,'#efe6d6']},{
 3851:{caras:{2:{ground:[garaje(.3,2.4),puerta(.78,.95,nogal)]}}}
})
// CP 1711 y 1713 · blancas, contraventanas rojas y faldones de teja con alero.
const roja=[1.35,'mallorquina',.9,2.2,granate]
const rojas={tone:cal,trim:cal,hueco:roja,bajo:[1.7,'mallorquina',.75,2.2,granate],plain:false,teja:true,eave:.5,paso:4}
const roja11=obra(1711,'F1711',rojas,{
 3880:{caras:{0:l=>({ground:[lama(.2,2.6,.7,2.3,granate),puerta(.5,1.2,'#8a4f32','portal',2.3)],upper:[lama(.3,1.1,.8,2.2,granate),lama(.75,1.5,.8,2.2,granate)],
   shades:[[.5,2.4,1,barro,0,0]]})},flues:[[.85,2,1.6,.8,cal,cal]]},
 3882:{caras:{1:l=>({loggias:[porche(l,0,4,[[.3,1.1,.06,2.2,'portal','#8a4f32']],{n:2,post:.4,inside:'#efe9dc',lining:cal,guard:0})]})}}
})
const roja13=obra(1713,'F1713',rojas,{3884:{caras:{11:{upper:[lama(.25,1.6,.8,2.4,granate),lama(.75,1.1,.8,2.2,granate)]},12:{upper:[lama(.5,1.6,.8,2.4,granate)],patches:[[.5,.8,5.9,.35,'#d9d6cc','calado']]}}}})
// CP 1714 · chalé blanco entre pinos, con galería a la pinada.
const pinada=obra(1714,'F1714',{tone:cal,trim:cal,hueco:[1.3,'mallorquina',.9,2.2,'#5b4034'],bajo:[1.3,'mallorquina',.8,2.2,'#5b4034'],plain:false,teja:true,eave:.55},{
 3885:{caras:{1:l=>({loggias:[porche(l,1,1.6,[[.5,2,.06,2.3,'galeria']],{n:3,post:.24,rail:ferro,inside:cal,lining:cal})]})}},
 3886:{caras:{1:l=>({loggias:[0,1].map(k=>porche(l,k,2,[[.2,2,.06,2.3,'galeria'],[.5,2,.06,2.3,'galeria'],[.8,2,.06,2.3,'galeria']],{n:4,post:.28,rail:ferro,inside:cal,lining:cal}))})}}
})
const seto16=obra(1716,'F1716',{tone:cal,trim:'#5b4034',hueco:[1.2,'media',.9,2.15,'#6b4430'],bajo:[1.4,'mallorquina',.8,2.2,nogal],plain:false,teja:true,eave:.6},{
 3887:{techo:['dos','N',1.5,.6,'#cf9a78'],caras:{2:l=>({loggias:[porche(l,0,1.8,[[.25,2,.06,2.3,'galeria'],[.7,1,.06,2.3,'portal',nogal]],{n:4,post:.22,inside:cal,lining:cal,guard:0})]})}}
})
// CP 1721 · cobertizos de fibrocemento junto al Pontazgo. El club conserva su
// frente comercial.
const naves21=obra(1721,'F1721',{tone:'#d9d0bd',trim:'#9b968c',hueco:[1.6,'media',1.1,2.4,'#ffffff'],plain:true,roofTone:'#8d8a84',paso:6},{
 3889:null,3890:{caras:{0:l=>({loggias:[porche(l,0,4,[],{n:9,post:.2,inside:'#bdb6a6',lining:'#a39e93',guard:0})]})}},3888:{ciega:true}
})
// CP 1729 · Palasiet: ocre y ladrillo, terrazas corridas en cada planta.
const ocre='#c39a6c',ladrillo='#9a6247'
const corrida=(l,n)=>l<3?{}:({loggias:[{...terraza(.5,l-.5,1.5,{from:0,to:n-1,inside:'#dcc09a',lining:'#dcc09a',rail:'#7a4b38',kind:'barras'}),posts:Array.from({length:Math.max(2,Math.round(l/4)+1)},(_,j,a)=>[Math.round((.02+.96*j/Math.max(1,Math.round(l/4)))*1000)/1000,.34])}]})
const hotel=(n,caras)=>({caras:Object.fromEntries(caras.map(c=>[c,l=>corrida(l,n)]))})
const palasiet=obra(1729,'F1729',{tone:ocre,trim:ladrillo,hueco:[1.4,'media',.9,2.2,'#e9e1d2'],bajo:[1.6,'media',.6,2.3,'#e9e1d2'],plain:true,cap:['ático',0,.6,ladrillo],paso:3.6},{
 3913:null,3915:null,3912:{caras:{6:{ground:[]}}},3911:{},
 3914:hotel(5,[]),3916:hotel(5,[15]),3921:hotel(4,[4]),3926:hotel(5,[4]),3929:hotel(5,[4,8,11]),3930:hotel(5,[0,3,5]),3910:hotel(6,[1])
})
// CP 1730 · zócalo de piedra y dos plantas abiertas entre pilares de ladrillo,
// cubiertas de buganvilla.
const galeria30=l=>({trim:'#b06a4a',dado:[mamposte,3.05,'mamposteria'],ground:[persiana(.3,1.1,1.2,2),persiana(.72,1.1,1.2,2)],loggias:[1,2].map(k=>porche(l,k,2.4,[[.27,2.2,.06,2.3,'galeria'],[.73,2.2,.06,2.3,'galeria']],{n:3,post:.42,inside:'#efe6d6',lining:'#efe6d6',rail:'#e9e4d8'})),
 patches:[[.2,2.4,3,.9,'#c25c80','bosque'],[.78,1.8,2.9,.7,'#c8688a','bosque']]})
const terrazas30=obra(1730,'F1730',{tone:'#eadfca',trim:'#b06a4a',hueco:[1.2,'persiana',.9,2.2,'#fbfaf5'],plain:true,dado:[mamposte,3.05,'mamposteria']},{
 3932:{plantas:[3,9.4],caras:{E:galeria30,0:{}}},3931:{plantas:[3,9.4],caras:{0:galeria30}},3933:{cap:['barras',4,.95,'#e9e4d8']}
})
// CP 1732 · ocre con chimenea de piedra rojiza.
const chimenea32=obra(1732,'F1732',{tone:'#dfb365',trim:'#8b6a48',hueco:[1.2,'mallorquina',.9,2.2,'#6b4a36'],bajo:[1.2,'media',.9,2.2,'#ffffff',cal],plain:true,cap:['ático',0,.35,'#cfa259'],paso:3},{
 3934:{caras:{6:l=>({flues:[[.55,.1,2.2,1.7,'#a35f49','#8b4f3d']],strips:[[.55,1.7,'#a35f49','mamposteria',0,2]],ground:[reja(.2,1.6,.8,2.2,cal),reja(.8,1.6,.8,2.2,cal)],upper:[lama(.2),lama(.85)]}),0:l=>({rails:[[.5,l-.4,.9,'barras',ferro,1,1]],upper:[vidrio(.3,1.6,.06,2.3),vidrio(.72,1.6,.06,2.3)]}),
   1:l=>({rails:[[.5,l-.4,.9,'barras',ferro,1,1]],upper:[vidrio(.5,2,.06,2.3)],shades:[[.5,2.4,.9,'#e9e4d2',1,1]]})}}
})
// CP 1736 · tres plantas blancas, balcones corridos y alero de teja a cuatro
// aguas; bajo sobre zócalo de piedra.
const balcon36=l=>({rails:[[.5,l-.3,1.1,'barras','#eceae4',1,2]],rows:[1,2].map(()=>[lama(.15,1.3,.06,2.3,nogal),vidrio(.4,1.6,.06,2.3),lama(.63,1.3,.06,2.3,nogal),vidrio(.87,1.6,.06,2.3)]),
 ground:[vidrio(.16,2,.06,2.3),vidrio(.5,2,.06,2.3),vidrio(.84,2,.06,2.3)],shades:[[.3,l*.45,.7,'#a33c36',0,0],[.78,l*.35,.7,'#a33c36',0,0]]})
const blanca36=obra(1736,'F1736',{tone:cal,trim:cal,hueco:[1.1,'media',1,2.1,'#6b4430'],bajo:[1.2,'media',1,2.1,'#6b4430'],plain:false,teja:true,eave:.7,dado:[mamposte,.8,'mamposteria']},{
 3943:{plantas:[3,9.6],caras:{4:balcon36}},3942:{plantas:[3,9.6]},3944:{plantas:[3,9.6]}
})
// CP 1738 · caseta de mampostería de lunares y casa blanca con terrazas.
const lunares=obra(1738,'F1738',{tone:'#efeade',trim:'#d6cdb9',hueco:[1.3,'media',.9,2.2,'#ffffff'],bajo:[1.3,'persiana',.9,2.2,'#fbfaf5'],plain:true},{
 ...ps([3945,3946],{tone:'#d8d0be',finish:'mamposteria',plain:false,teja:true,eave:.3}),3947:{cap:['balaustre',5,.9,barro]},
 3948:{plain:false,teja:true,eave:.45,caras:{2:l=>({rails:[[.5,l-.4,1.1,'barras','#8a7a6a',1,1]],upper:[vidrio(.12,2,.06,2.3),vidrio(.32,1.4),vidrio(.55,2,.06,2.3),vidrio(.82,2,.06,2.3)]})}}
})
// CP 1740 · muro alto de piedra a la cuesta, planta blanca con toldos verdes y
// aleros de teja; portón de garaje gris.
const verdes=t=>[t.map(u=>lama(u,1.1,.9,2.2,nogal)),t.map(u=>[u,1.4,.7,'#1f8c74',1,1])]
const toldos=(l,t,o={})=>{const [upper,shades]=verdes(t);return {upper,shades,...o}}
const muro40=obra(1740,'F1740',{tone:cal,trim:barro,hueco:[1.1,'media',1,2.2,'#ffffff'],bajo:null,plain:false,teja:true,eave:.35,dado:[mamposte,3.2,'mamposteria']},{
 3951:{caras:{0:l=>toldos(l,[.3,.55,.8]),1:{ground:[garaje(.5,2.7,'#a9adae',2.5)],dado:undefined}}},
 3953:{caras:{2:l=>toldos(l,[.2,.5,.8])}},3954:{cap:['barras',3,.9,ferro],plain:true,teja:false}
})
// CP 1744 · nave verde de instalaciones y marquesina de hormigón.
const verde44=obra(1744,'F1744',{tone:'#6f9583',trim:'#4d7564',hueco:[1.6,'media',2,2.8,'#ffffff'],plain:true,paso:7,roofTone:'#4f7563'},{
 3955:{caras:{3:l=>({loggias:[porche(l,0,4.6,[],{n:5,post:.45,inside:'#8d7f6e',lining:'#a08f7a',guard:0})],trim:'#a08f7a'})}}
})
// CP 1745 · villa blanca de alero oscuro y vigas vistas.
const villa45=obra(1745,'F1745',{tone:cal,trim:'#5b4034',hueco:[1.3,'mallorquina',.9,2.2,'#5b4034'],bajo:[1.3,'mallorquina',.8,2.2,'#5b4034'],plain:false,teja:true,eave:.8},{
 3957:{caras:{2:l=>({loggias:[porche(l,0,1.8,[[.3,1.8,.06,2.3,'galeria'],[.75,1,.06,2.3,'portal',nogal]],{n:3,post:.2,inside:cal,lining:cal,guard:0})]})}}
})
// Camping Azahar: casetas blancas alargadas, zócalo azul. Los locales con
// negocio (BU 3855 y 3857) conservan su frente.
const azahar={tone:cal,trim:'#e4e0d4',hueco:[1.2,'media',1,2.1,'#ffffff'],plain:true,dado:['#7f9fb8',.5],paso:4}
const camping=[...obra(1679,'F1679',azahar,{3855:null,3857:null,3852:{},3853:{},3854:{},3856:{caras:{2:{ground:[puerta(.12),puerta(.3),vidrio(.55,1.6,1.4,2.2),puerta(.75),puerta(.92)]}}}}),
 ...obra(1701,'E',{...azahar,paso:5})]
export const alzadosPedrera=[...seto28,...cochera76,...roja11,...roja13,...pinada,...seto16,...naves21,...palasiet,...terrazas30,...chimenea32,...blanca36,...lunares,...muro40,...verde44,...villa45,...camping]
