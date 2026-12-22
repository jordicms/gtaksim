import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,blanco,negro,plomo,humo,nogal,barro} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Mare de Déu dels Dolors, west side and the blocks towards Oliveres.
const f=catalogo(plantas)
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const ladrillo='#b98068',limon='#ebdfa6',amarillo='#ecc862',adobe='#a98f78',verde='#3f5b46',rosa='#e3ab9e'
const alero={teja:true,eave:.32}
const forja=(t,w=1.7,d=.5)=>baranda(t,w,d,negro,'forja')

export const dolorsSud=[
 ...f(5386,limon,{19133:{0:{trim:'#f7f1da',frame:'#f7f1da',upper:[pane(.13,1.1,'media',.9,2.3,blanco),pane(.45,1.1,'media',.9,2.3,blanco),pane(.72,1.1,'media',.9,2.3,blanco)],...alero},
    1:{trim:'#f7f1da',frame:'#f7f1da',surround:'#f7f1da',ground:[garaje(.4,2.4,blanco),puerta(.82,.95,nogal)],dado:['#8d3b45',.85],upper:[balconera(.5,1.15,'#8a5a3c')],rails:[baranda(.5,2.1,.65,negro,'balaustre')],...alero}},
   19132:{5:{ground:[puerta(.2,.9,nogal),reja(.6,1.1,blanco)],cap:celosia(barro,.8)}}},{paso:3.35}),
 ...f(5421,'#b7b1a4',{19245:{1:{trim:'#cfcabd',ground:[pane(.26,1.35,'luna',.06,2.6,blanco),reja(.72,1.1,negro)],dado:['#a49a89',.8],upper:[persiana(.22,1.05),balconera(.7,1.1,blanco,'cerrada')],rails:[baranda(.7,2,.7)],...alero}}},{paso:3.35}),
 ...f(5422,'#e6ddc7',{19247:{5:{trim:'#f2ecdc',ground:[puerta(.2,.85,'#8d8d88'),garaje(.6,2.2,'#a8763f','liston',2.75)],upper:[balconera(.24,1.05,blanco,'cerrada'),pane(.68,1.55,'persiana',.85,2.35,'#d79b4a')],rails:[forja(.24,1.9,.65)],cap:celosia(barro,.75)}}},{paso:3.35}),
 ...f(5423,limon,{19250:{3:{trim:'#f7f1da',ground:[reja(.5,.85,negro)],upper:[pane(.5,.8,'media',.95,2.2,negro)],cap:antepecho(limon,.75)},2:{trim:'#f7f1da',ground:[puerta(.55,.95,'#8a7a68')],upper:[balconera(.5,1.1,negro,'forja')],rails:[forja(.5,1.9,.65)],cap:antepecho(limon,.75)},
   1:{trim:'#f7f1da',ground:[reja(.22,.95,negro),puerta(.75,.95,'#6e543a')],upper:[pane(.4,1.1,'media',.95,2.2,'#4e5c6e')],cap:antepecho(limon,.75)}}},{paso:3.35}),
 ...f(5424,adobe,{19252:{2:{trim:'#c6ae95',ground:[puerta(.2,1,nogal),garaje(.65,2.6,'#c9a26a','chapaVertical',2.65)],upper:[pane(.26,1,'mallorquina',.08,2.35,'#c9973f'),pane(.72,.95,'mallorquina',.55,2.35,'#c9973f')],rails:[baranda(.26,1.7,.55,'#6e4a35')],
   overlays:[[.27,.42,6.95,.42,'#4b3b31'],[.73,.42,6.95,.42,'#4b3b31']],...alero}}},{paso:3.75}),
 ...f(5425,adobe,{19256:{2:{trim:'#c6ae95',ground:[puerta(.2,.95,'#a5a196'),reja(.65,1.4,negro)],patches:[[.5,4.55,0,3.2,'#efefea']],upper:[pane(.23,1,'mallorquina',.08,2.35,nogal),pane(.7,.95,'cerrada',.45,2.35,blanco)],rails:[forja(.23,1.6,.5)],
   overlays:[[.25,.42,6.95,.42,'#a4543f','celosia'],[.72,.42,6.95,.42,'#a4543f','celosia']],...alero}}},{paso:3.75}),
 ...f(5426,'#e6b995',{19258:{4:{trim:'#f0d3b8',ground:[reja(.12,.75,negro),puerta(.36,.9,'#7a5f4b'),garaje(.72,2.6,'#9aa0a3')],dado:['#cf8a68',1.05],cap:celosia(barro,.8)}}},{paso:3.4}),
 ...f(5427,'#f0f1ee',{19262:{3:{trim:'#2f5a48',ground:[reja(.27,1.35,negro),puerta(.75,1.15,'#7b6d5a')],dado:['#8f8f8b',.85],upper:[pane(.5,1.1,'mallorquina',.08,2.4,'#8a5a3c')],brow:'#2f6a50',rails:[forja(.5,2.1,.6)],...alero}}},{paso:3.35}),
 ...f(5428,amarillo,{19263:{7:{trim:'#7a7466',ground:[pane(.26,.95,'media',.5,2.4,'#8a5a3c',negro),pane(.72,1.35,'arco',.06,2.65,'#d0935a')],dado:['#8b8375',.7,'laja'],upper:[pane(.72,1.1,'mallorquina',.08,2.4,'#a5653c')],rails:[forja(.72,2,.6)],...alero}}},{paso:3.35}),
 ...f(5429,'#ebe9e0',{19265:{4:{trim:'#d9d6c9',ground:[pane(.55,.85,'media',.75,2.35,'#c98a4d',negro)],dado:['#3d64ab',3],upper:[pane(.5,.95,'mallorquina',.75,2.35,verde)],...alero},3:{trim:'#d9d6c9',ground:[pane(.5,1.5,'tijera',.06,2.6,'#6f6a62')],upper:[pane(.5,1,'mallorquina',.08,2.35,verde)],rails:[forja(.5,1.9,.55)],...alero},
   2:{trim:'#d9d6c9',ground:[pane(.5,1,'media',.55,2.45,'#c98a4d',negro)],dado:['#3d64ab',3],upper:[pane(.45,.95,'mallorquina',.75,2.35,verde)],...alero}}},{paso:3.35}),
 ...f(5430,'#efefea',{19268:{2:{ground:[reja(.2,.75,negro),puerta(.55,.9,'#a5a196'),puerta(.84,.8,negro)],dado:['#d3d1c8',.7],upper:[persiana(.2,.85,'#d9b06a'),balconera(.58,1.1,negro)],rails:[baranda(.58,1.8,.6,negro)],...alero}}},{paso:3.35}),
 ...f(5431,'#e6b3a0',{19269:{7:{trim:'#f0d0c2',boxes:[mirador(.27,2.5,.75,'#9a705a',1,1,'media',1.9,'#a3745c')],upper:[balconera(.73,1.2)],rails:[baranda(.73,3,.75,'#eceae4')],...alero},9:{ground:[],upper:[]}}},{paso:3.3}),
 ...f(5432,rosa,{19272:{0:{trim:'#efc6bb',ground:[puerta(.2,1,'#5a4a40'),reja(.62,1.1,negro)],dado:['#c98679',.8],upper:[pane(.17,.8,'media',.6,2.3,verde),balconera(.62,1.2)],rails:[baranda(.62,2,.6)],cap:pretil(negro,.85)},
   1:{ground:[reja(.2,.9,'#8d4a3f'),puerta(.88,.9,'#5a4a40')],upper:[pane(.3,.8,'media',.9,2.1,nogal),pane(.75,.8,'media',.9,2.1,nogal)],cap:antepecho(rosa,.35)}}},{paso:3.3}),
 // Offices with a stone box over a recessed glass front.
 ...f(5253,'#c9cac6',{18414:{0:{trim:'#dedfdb',ground:[pane(.5,6.6,'vitrinas',.06,2.85,'#454b50')],patches:[[.5,7.4,3.3,3.2,'#aeb0ab','laja']],upper:[],strips:[[.5,7.3,'#c07a4c','liston',2,3]],cap:antepecho('#c9cac6',.3)}}},{paso:3.25}),
 ...f(5255,limon,{18416:{9:{trim:'#f7f1da',ground:[reja(.14,1,nogal),puerta(.36,.95,negro),reja(.6,1.3,nogal),puerta(.86,.95,negro)],dado:['#c9a98a',.85],upper:[balconera(.3,1.4,nogal),balconera(.7,1.4,nogal)],rails:[baranda(.5,7.4,.85)],cap:pretil(negro,.8)},
   1:{tone:'#efefea',ground:[],upper:[]},5:{ground:[],upper:[hueco(.5)]}}},{paso:3.3}),
 ...f(5256,'#b98068',{18420:{11:{finish:'ladrillo',trim:'#d8c9ae',belt:'#d8c9ae',ground:[garaje(.1,2.3,verde,'chapaVertical'),puerta(.36,1.1,negro),garaje(.62,2.8,'#8b8d8c'),reja(.86,1.2,negro)],dado:['#bfa17c',2.9],
    strips:[.12,.31,.5,.69,.88].map(t=>[t,1.9,'#d9cbb0',undefined,1,5]),upper:[.12,.31,.5,.69,.88].map(t=>persiana(t,1.35)),cap:antepecho('#d8c9ae',.4)},
   10:{trim:'#d8c9ae',ground:[garaje(.35,2.2,'#6a7a68','chapaVertical')],dado:['#bfa17c',2.9],loggias:[{...terraza(.5,5.2,1.1,{tone:'#e3c9b0',rail:'#5f8a72'}),slots:[[.25,1.4,.13,2.25,'cerrada',blanco],[.72,1.4,.13,2.25,'media',blanco]]}],cap:antepecho('#d8c9ae',.4)}}},{paso:3.05}),
 ...f(5231,'#e6cc9a',{18340:{0:{trim:'#f0dcae',ground:[garaje(.12,2.7,'#8a6a4d'),puerta(.26,1.2,nogal),garaje(.4,2.6,'#8a6a4d'),reja(.55,1.4,negro),reja(.65,1.4,negro),puerta(.77,1.1,nogal),garaje(.9,2.6,'#4e6a52')],dado:['#8d5a45',.8],
    upper:[balconera(.12,1.3),persiana(.24,1),persiana(.34,1),persiana(.72,1),persiana(.81,1)],rails:[baranda(.12,2.4,.75),baranda(.92,2.4,.75)],boxes:[mirador(.5,1.9,.7,'#efeade',1,2,'galeria',1.6),mirador(.61,1.9,.7,'#efeade',1,2,'galeria',1.6)],rows:undefined,...alero}},
   18343:{6:{upper:[]},3:{upper:[]}}},{paso:3.05}),
 ...f(5232,'#ebd0a0',{18344:{5:{trim:'#f3dcb3',ground:[reja(.2,1,blanco,'#e9e7df'),reja(.42,1,blanco,'#e9e7df'),puerta(.62,.9),reja(.84,1,blanco,'#e9e7df')],dado:['#b9714f',.85],upper:[pane(.15,.95,'media',.95,2.2,blanco),pane(.45,.95,'media',.95,2.2,blanco),pane(.8,.95,'media',.95,2.2,blanco)],cap:antepecho('#ebd0a0',.3)},
   4:{ground:[]},3:{trim:'#f3dcb3',ground:[reja(.22,1,blanco,'#e9e7df'),puerta(.5,.95),reja(.8,1,blanco,'#e9e7df')],dado:['#b9714f',.85],upper:[balconera(.28,1.2),balconera(.72,1.2)],rails:[baranda(.5,5.6,.75)],cap:celosia(barro,.8)},2:{ground:[]}}},{paso:3.25}),
 ...f(5142,'#c9a78f',{17856:{1:{finish:'ladrillo',trim:'#e6d2bb',ground:[puerta(.2,1.1,humo,'luna'),garaje(.45,2.8),garaje(.75,2.8)],dado:['#ececea',2.95],upper:[.1,.3,.5,.7,.9].map((t,k)=>k%2?hueco(t,1.2):persiana(t,1.3)),...alero},
    3:{finish:'ladrillo',trim:'#e6d2bb',ground:[garaje(.5,2.4,'#8b8d8c')],dado:['#ececea',2.95],bows:[[.5,3.5,1.05,.4,'ladrillo',1,9,negro]],upper:[balconera(.5,1.8)],...alero},
    2:{finish:'ladrillo',ground:[],dado:['#ececea',2.95],upper:[]},0:{finish:'ladrillo',ground:[],dado:['#ececea',2.95],upper:[persiana(.5,1.2)],...alero}}},{paso:3.05}),
 ...f(5143,'#cf9478',{17859:{
    15:{trim:'#e6b08c',ground:[puerta(.5,1)],upper:[persiana(.5,1.2)],cap:antepecho('#cf9478',.45)},
    14:{trim:'#ecd394',loggias:[{...terraza(.25,5.1,1.05,{tone:'#e8ca82',rail:'#cfd3d3'}),slots:[[.27,1.5,.13,2.25,'cerrada',blanco],[.73,1.5,.13,2.25,'media',blanco]]},{...terraza(.75,5.1,1.05,{tone:'#e8ca82',rail:'#cfd3d3'}),slots:[[.27,1.5,.13,2.25,'cerrada',blanco],[.73,1.5,.13,2.25,'media',blanco]]}],cap:antepecho('#e8ca82',.45)},
    13:{trim:'#e6b08c',ground:[garaje(.5,2.7,'#c9cbc9')],upper:[persiana(.5,1.2)],cap:antepecho('#cf9478',.45)},
    2:{trim:'#e6b08c',ground:[puerta(.34,1)],upper:[persiana(.5,1.2)],cap:antepecho('#cf9478',.45)},
    1:{trim:'#ecd394',ground:[garaje(.2,2.7),garaje(.55,2.7),puerta(.85,1.1,humo,'luna')],upper:[hueco(.12,1.2),balconera(.37,1.4),balconera(.63,1.4),hueco(.88,1.2)],rails:[baranda(.5,4.8,.8,'#cfd3d3')],cap:antepecho('#cf9478',.45)},
    0:{trim:'#e6b08c',ground:[garaje(.5,2.8)],upper:[persiana(.5,1.2)],cap:antepecho('#cf9478',.45)}}},{paso:3.05}),
 ...f(5144,'#e8d6b0',{17863:{
    13:{trim:'#f3e8cd',ground:[puerta(.5,1)],dado:['#a98f78',2.9],upper:[persiana(.5,1.2)],cap:antepecho('#e8d6b0',.45)},
    12:{trim:'#f3e8cd',loggias:[{...terraza(.25,5.5,1.05,{tone:'#ecd28c',rail:'#6f8a86'}),slots:[[.27,1.5,.13,2.25,'cerrada',blanco],[.73,1.5,.13,2.25,'media',blanco]]},{...terraza(.75,5.5,1.05,{tone:'#ecd28c',rail:'#6f8a86'}),slots:[[.27,1.5,.13,2.25,'cerrada',blanco],[.73,1.5,.13,2.25,'media',blanco]]}],cap:antepecho('#e8d6b0',.45)},
    11:{trim:'#f3e8cd',ground:[garaje(.5,2.4)],dado:['#a98f78',2.9],upper:[persiana(.5,1.2)],cap:antepecho('#e8d6b0',.45)},
    2:{trim:'#f3e8cd',ground:[puerta(.5,1)],upper:[persiana(.5,1.2)],cap:antepecho('#e8d6b0',.45)},
    1:{trim:'#f3e8cd',ground:[garaje(.18,2.7),garaje(.48,2.7),puerta(.78,1.1,humo,'luna')],upper:[hueco(.12,1.2),balconera(.37,1.4),balconera(.63,1.4),hueco(.88,1.2)],rails:[baranda(.5,5,.8,'#6f8a86')],cap:antepecho('#e8d6b0',.45)},
    0:{trim:'#f3e8cd',ground:[garaje(.5,2.8)],upper:[persiana(.5,1.2)],cap:antepecho('#e8d6b0',.45)}}},{paso:3.05}),
]
