import {obra} from './obra.js'
import {cal,crema,ferro,nogal,teja,porche,puerta,lama,persiana,vidrio,reja,garaje,terraza} from './estilo.js'

// Punta norte del paseo y avenida de Barcelona: la manzana triangular frente al
// Hotel Voramar, los dos chalés de la curva y las fincas de la montaña.
const marfil='#f0e2bf',barro='#bd7a58',oscuro=[1,'mallorquina',.9,2.2,'#6b4430']
const blancas=[1.1,'persiana',.9,2.2,'#fbfaf5'],vidrios=[1.2,'media',.9,2.25,'#ffffff']
// Merlones: el perfil sube y baja en escalones de `n` dientes.
const almenas=(n,h=.62,b=.12)=>Array.from({length:n},(_,j)=>[[j/n+.002,h],[(j+.55)/n,h],[(j+.56)/n,b],[(j+.998)/n,b]]).flat()
const cantos=(l,w=.42)=>[[w/2/l,w,barro,'ladrillo',0,4],[1-w/2/l,w,barro,'ladrillo',0,4]]
const torre=l=>({trim:barro,strips:cantos(l),ground:l>2.5?[lama(.5,.75,1,2.3,nogal)]:[],rows:l>2.5?[[lama(.5,.75,.8,2.2,nogal)],[lama(.5,.8,.5,2.3,nogal)],[lama(.3,.75,.9,2.3,nogal),lama(.7,.75,.9,2.3,nogal)]]:[],
 ledges:[[.5,l+.34,6.55,.22,.3,barro],[.5,l+.5,10.35,.3,.42,barro],[.5,l+.5,11.45,.12,.42,barro]],rails:l>2.5?[[.5,l+.1,.42,'peto',marfil,2,2]]:[],crest:almenas(5,.72)})
const castillo=obra(1707,'F1707',{tone:marfil,trim:barro,hueco:oscuro,bajo:oscuro,plain:true,paso:3.4},{
 3871:{plantas:[4,14.4],caras:{0:torre,1:torre,2:torre,3:torre,4:torre},techo:['cuatro','E',1.5,.1,'#5d4a40']},
 3870:{plantas:[2,7.2],caras:{4:l=>({plain:false,trim:nogal,eave:.4,trim:marfil,loggias:[
     porche(l,0,2.3,[[.17,2.2,.06,2.5,'arco',nogal],[.5,2.2,.06,2.5,'arco',nogal],[.83,2.2,.06,2.5,'arco',nogal]],{n:4,post:.36,inside:marfil,lining:marfil,guard:0,arc:[.3,barro]}),
     porche(l,1,2.3,[[.25,1.1,.06,2.3,'mallorquina',nogal],[.6,1.1,.06,2.3,'mallorquina',nogal]],{n:4,post:.36,inside:marfil,lining:marfil,kind:'celosia',rail:barro})],crest:almenas(12,.55)}),
   3:{ground:[lama(.5)],upper:[lama(.5)]}}},
 3869:{plantas:[2,7.2],caras:{0:{tone:'#e2bd8d',ground:[reja(.2),puerta(.5,1,nogal),reja(.8)],upper:[lama(.2),lama(.5),lama(.8)],crest:almenas(10,.55)},3:{upper:[lama(.5)]}}},
 3872:{caras:{10:{cap:['balaustre',4,.8,barro],ground:[lama(.3),lama(.7)]},5:{tone:'#e2bd8d',ground:[lama(.5)],cap:['balaustre',3,.8,barro]}}}
})
const amarillo='#efdb9b'
const cubo=obra(1708,'F1708',{tone:amarillo,trim:'#f3e6bd',hueco:blancas,bajo:[1.05,'media',.9,2.2,'#ffffff',ferro],plain:true},{
 3874:{plantas:[2,7.2],tone:'#e6cf8d',caras:{0:{ground:[reja(.24,1,.95,2.25),puerta(.72,.95,'#38352f','lisa',2.3)].map(p=>p[2]==='lisa'?[p[0],p[1],'portal',p[3],p[4],p[5]]:p),upper:[persiana(.55,1.3)],crest:[[0,.05],[.84,.05],[.85,1.15],[1,1.15]]}}},
 3873:{caras:{4:l=>({ground:[puerta(.3,1),vidrio(.7,1.2)],cap:['barras',3,.9,'#f3efe4']})}}
})
// CP 1709 · Pilar Coloma. Cuatro plantas escalonadas hacia el mar, con
// celosía blanca en los costados y remates de barro sobre los petos.
const palido='#f0db94'
const tramos=[.17,.5,.83]
const escalonada=obra(1709,'F1709',{tone:palido,trim:'#fbf3d6',hueco:blancas,bajo:blancas,plain:true},{
 3877:{plantas:[2,6.6],caras:{5:l=>({plain:false,eave:.2,dado:['#b9a184',.5,'mamposteria'],
   loggias:[porche(l,0,3,tramos.map((t,j)=>[t,j===1?1.7:1.4,j===1?.06:.7,j===1?2.4:1.7,'galeria']),{n:4,post:.34,inside:palido,lining:'#f6ecc8',guard:0}),
     porche(l,1,3,tramos.map(t=>[t,1.9,.06,2.4,'galeria']),{n:4,post:.34,inside:palido,lining:'#f6ecc8',kind:'liston',rail:cal})],
   cap:['trama',4,.95,'#f3ecd8']}),4:{ground:[],upper:[]},1:{patches:[[.5,1.2,.7,2,cal,'calado']]}}},
 3876:{caras:{7:{rows:[[],[],[persiana(.17,1.7,.1),persiana(.5,1.7,.1),persiana(.83,1.7,.1)]],rails:[[.5,12.4,.75,'trama','#f3ecd8',2,3]],cap:['ático',0,.5,'#fbf3d6']},
   3:{tone:cal,ground:[puerta(.2,1.2),persiana(.6),persiana(.85)],upper:[persiana(.2,1),persiana(.6),persiana(.85)],strips:[[.4,1.1,'#d9d6cc','calado',0,4]]}}}
})
// CP 1710 · ladrillo claro con galerías a la avenida; hacia el mar, el chalé
// blanco de dos plantas con balcón corrido.
const claro='#cdb48f'
const ladrillo=obra(1710,'F1710',{tone:claro,trim:cal,finish:'ladrillo',hueco:[1.1,'media',.9,2.1,'#ffffff',ferro],bajo:[1.1,'media',.9,2.1,'#ffffff',ferro],plain:true},{
 3878:{plantas:[2,6.7],caras:{0:l=>({plain:false,eave:.5,trim:'#f4f1ea',ground:[reja(.16,1),puerta(.4,.95,ferro),reja(.62,1.3),reja(.86,1.3)],upper:[reja(.16,1),puerta(.4,.95,ferro),reja(.62,1.3),reja(.86,1.3)],
   rails:[[.5,l-.1,.95,'barras',ferro,1,1]],ledges:[[.5,l,3.0,.34,.95,cal]]})}},
 3879:{plantas:[2,6.7],tone:cal,finish:undefined,caras:{4:l=>({plain:false,eave:.45,loggias:[porche(l,0,2.4,[[.2,1.9,.06,2.3,'galeria'],[.5,1.1,.06,2.3,'portal',cal],[.8,1.9,.06,2.3,'galeria']],{n:4,post:.25,inside:cal,lining:cal,guard:0}),
     porche(l,1,2.4,[[.2,1.9,.06,2.3,'galeria'],[.5,1.9,.06,2.3,'galeria'],[.8,1.9,.06,2.3,'galeria']],{n:4,post:.25,inside:cal,lining:cal,rail:ferro})]})}}
})
// CP 1540 · chalé blanco de vuelos inclinados, pilares metálicos y chimenea de piedra.
const piedra='#a99a86'
const vuelo=(l,n=3)=>({plain:false,teja:true,eave:.65,trim:cal,loggias:[porche(l,0,2.2,[[.4,2,.06,2.4,'mallorquina',nogal],[.8,.95,.06,2.3,'mallorquina',nogal]],{n,post:.13,inside:cal,lining:cal,guard:0}),
 porche(l,1,2.2,[[.4,2,.06,2.4,'mallorquina',nogal],[.8,.95,.06,2.3,'mallorquina',nogal]],{n,post:.13,inside:cal,lining:cal,rail:'#8a7466'})]})
const curva40=obra(1540,'F1540',{tone:cal,trim:cal,hueco:[1.3,'mallorquina',.9,2.2,nogal],bajo:[1.3,'mallorquina',.9,2.2,nogal],plain:true},{
 2354:{plantas:[2,6.6],caras:{12:l=>vuelo(l),14:l=>vuelo(l),3:{teja:true,plain:false},9:{teja:true,plain:false}}},
 2355:{plantas:[2,6.6],caras:{12:l=>vuelo(l),3:{teja:true,plain:false}},flues:undefined},
 2351:{caras:{E:{ground:[garaje(.5,3)]},2:{strips:[[.2,1.1,piedra,'mamposteria',0,1]]}}},
 2352:{plantas:[2,5.6]},2353:{plantas:[2,5.6]}
})
// CP 1541 · nave blanca; portón gris con jambas a franjas rojas y blancas.
const jambas=(l,c,w)=>Array.from({length:8},(_,j)=>[-1,1].map(s=>[c+s*(w/2+.2)/l,.36,.35+j*.42,.21,j%2?cal:'#b13f3a'])).flat()
const nave41=obra(1541,'F1541',{tone:'#f6f4ec',trim:cal,hueco:vidrios,bajo:[1.1,'media',1.1,2.3,'#ffffff','#7a4a38'],plain:true,paso:5},{
 2357:{plantas:[1,4.4],caras:{0:l=>({ground:[reja(.12,1.1,1.1,2.4),[.52,3.1,'chapa',.05,3.6,'#9aa6ae'],reja(.86,1.1,1.1,2.4)],patches:jambas(l,.52,3.1)})},techo:['dos','S',1.7,.2,'#c9b7a0']},
 2356:{plantas:[1,3.8]}
})
// CP 1610 · crema, faldón con tejas, torre de chimenea y pérgola en el porche.
const crema10=obra(1610,'F1610',{tone:'#efe8d8',trim:'#e4dcc8',hueco:[1.2,'carbon',.9,2.2],bajo:[1.3,'carbon',.9,2.2],plain:true},{
 3172:{plantas:[2,6.8],teja:true,plain:false,eave:.4,caras:{0:{},9:{upper:[vidrio(.3),vidrio(.7)]}}},
 3175:{plantas:[2,6.8],teja:true,plain:false,eave:.4},3178:{plantas:[2,7.2],teja:true,plain:false,eave:.4,caras:{0:{flues:[[.5,1.4,2.6,1.1,'#efe8d8','#d7cdb8']]}}},
 3176:{caras:{2:l=>({loggias:[porche(l,0,3,[[.3,2.6,.06,2.4,'mallorquina','#6d2f2a'],[.75,1.6,.06,2.4,'carbon']],{n:3,post:.3,inside:'#efe8d8',lining:'#efe8d8',guard:0})],pergola:[.5,l-.3,1.8,9],trim:'#7b4a34'})}},
 3180:{caras:{1:l=>({loggias:[porche(l,0,2.4,[[.5,3,.06,2.4,'galeria']],{n:3,post:.3,inside:'#efe8d8',lining:'#efe8d8',guard:0})]})}}
})
// CP 1661 · bloque asalmonado de cuatro plantas con terrazas de toldo verde y
// la marquesina blanca de coches delante.
const salmon='#e8c1a1',verde='#2f8f7d'
const balcones=l=>({trim:cal,loggias:[terraza(.27,l*.4,1.2,{from:0,to:3,inside:salmon,rail:'#8d8a80'}),terraza(.73,l*.4,1.2,{from:0,to:3,inside:salmon,rail:'#8d8a80'})],shades:[[.27,l*.38,.8,verde,1,3],[.73,l*.38,.5,verde,1,3]]})
const bloque61=obra(1661,'F1661',{tone:salmon,trim:'#f1ddc6',hueco:[1.2,'persiana',.9,2.2,'#f6f1e8'],bajo:[1.2,'persiana',.9,2.2,'#f6f1e8'],plain:true,cap:['ático',0,.35,salmon],paso:3.2},{
 3800:{caras:{20:balcones,24:balcones,5:balcones,10:l=>({...balcones(l),loggias:[terraza(.2,3,1.2,{from:0,to:3,inside:salmon,rail:'#8d8a80'}),terraza(.8,3,1.2,{from:0,to:3,inside:salmon,rail:'#8d8a80'})],shades:[[.2,2.9,.8,verde,1,3],[.8,2.9,.5,verde,1,3]],rows:[[persiana(.5)],[persiana(.5)],[persiana(.5)]],ground:[puerta(.5,1.4)]})}},
 3799:{tone:cal,cap:undefined,plain:false,caras:{0:l=>({loggias:[porche(l,0,5,[[.5,2.4,.06,2.3,'media']],{n:4,post:.3,inside:'#d9d4c8',lining:cal,guard:0})]})}},3801:{cap:undefined,tone:cal}
})
const garita62=obra(1662,'F1662',{tone:'#efe4c6',trim:'#e0d4b4',hueco:vidrios,bajo:[1,'media',.95,2.1,'#ffffff',ferro],plain:true},{
 3802:{cap:['ático',0,.45,'#efe4c6'],caras:{6:{ground:[puerta(.7,.95,nogal),reja(.3,1.2,.95,2.1)],dado:['#c87f56',.9]}}}
})
// Fincas de la montaña: casas blancas entre jardines cerrados. Solo se ven
// los tejados y algún paño desde la avenida, así que el resto es estimado.
const jardin42=obra(1542,'F1542',{tone:cal,trim:cal,hueco:[1.1,'media',.9,2.2,'#ffffff',ferro],bajo:[1.2,'media',.9,2.2,'#ffffff',ferro],plain:false,teja:true,eave:.35},{
 2360:{techo:['dos','S',1.1,.4,teja]},2359:{caras:{5:l=>({loggias:[porche(l,0,2.6,[[.2,1.6,.06,2.4,'arco',nogal],[.5,1.6,.06,2.4,'arco',nogal],[.8,1.6,.06,2.4,'arco',nogal]],{n:5,post:.4,inside:cal,lining:cal,guard:0,arc:[.35,cal]}) ],cap:['balaustre',5,.8,barro],plain:true})}}
})
const jardin43=obra(1543,'F1543',{tone:cal,trim:cal,hueco:blancas,bajo:vidrios,plain:false,teja:true,eave:.35},{
 2366:{techo:['dos','N',1,.4,teja]},2364:{plain:true,teja:undefined},2374:{plain:true,teja:undefined}
})
const jardin44=obra(1544,'F1544',{tone:'#f3e3b8',trim:cal,hueco:blancas,bajo:vidrios,plain:false,teja:true,eave:.35},{
 2376:{techo:['dos','E',1,.35,teja]},2377:{techo:['dos','S',1,.35,teja]},2379:{techo:['dos','E',.9,.35,teja]},2384:{techo:['cuatro','S',1.2,.4,teja]}
})
export const alzadosNorte=[...castillo,...cubo,...escalonada,...ladrillo,...curva40,...nave41,...crema10,...bloque61,...garita62,...jardin42,...jardin43,...jardin44]
void crema
