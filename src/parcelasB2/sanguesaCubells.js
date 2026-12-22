import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,blanco,negro,plomo,humo,nogal,barro,crudo} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Low terraces of García Sangüesa and Mestre Cubells.
const f=catalogo(plantas)
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const piedra='#dccbae',ladrillo='#b98068',tinto='#8d4238'
const alero={teja:true,eave:.32}

export const sanguesa=[
 // Two old yards of rubble masonry: hardly an opening in either.
 ...f(5366,piedra,{19074:{1:{finish:'mamposteria',ground:[puerta(.16,1.05,'#6b4a34','liston'),reja(.42,.75,'#7a5a43'),reja(.63,.75,'#7a5a43'),puerta(.86,1.05,'#6b4a34','liston')],cap:antepecho('#a5673f',.12)},
   0:{finish:'mamposteria',ground:[reja(.28,.75,'#7a5a43'),reja(.7,.75,'#7a5a43')],cap:antepecho('#a5673f',.12)}}},{paso:3.5}),
 ...f(5367,piedra,{19075:{7:{finish:'mamposteria',ground:[garaje(.3,2.3,'#7d5638','liston',2.6),hueco(.7,.75,'#4b3a2e',1.35,2.35),reja(.09,.6,'#7a5a43')],cap:antepecho('#a5673f',.12)}}},{paso:3.6}),
 ...f(5368,'#e0cba6',{19077:{1:{trim:'#efe2c8',ground:[garaje(.27,2.3,'#6b4a34','liston'),reja(.62,1.1,blanco),puerta(.87,.8,blanco)],dado:['#c5ab84',.6],upper:[balconera(.27,1.2),persiana(.7,1.15)],rails:[baranda(.27,2,.75,'#efe2c8','peto')],...alero}}},{paso:3.25}),
 ...f(5369,'#eff0ef',{19082:{6:{trim:'#e6ddc8',ground:[puerta(.16,.85,blanco),puerta(.38,.95,nogal),reja(.73,1.1,nogal)],dado:['#6f4437',.75],patches:[[.5,6,.75,2.4,'#e8dbb9']],upper:[balconera(.23,1.05),persiana(.65,1.15)],rails:[baranda(.23,1.7,.6,'#dfe0de')]}}},{paso:3.25}),
 ...f(5370,'#98999a',{19083:{4:{ground:[pane(.5,2.5,'luna',.06,2.45,'#e2e6e6')],cap:antepecho('#8b8c8d',.35)}}},{paso:3.4}),
 ...f(5371,'#e4e2da',{19084:{1:{ground:[garaje(.3,2.5,'#6d4634','liston')],cap:antepecho('#d3d0c5',.25)}}},{paso:3.5}),
 ...f(5372,'#ead9a0',{19086:{3:{trim:'#f4e8c0',ground:[puerta(.08,.95,nogal),garaje(.27,2.5,'#7a6a58'),reja(.5,1.1,blanco),puerta(.66,.95,nogal),garaje(.86,2.4,'#7a6a58')],dado:['#c9b27c',.8],
   upper:[balconera(.42,1.4),balconera(.57,1.2)],boxes:[mirador(.16,3.1,.75,'#ead9a0',1,1,'cerrada',2.5),mirador(.86,3.1,.75,'#ead9a0',1,1,'cerrada',2.5)],rails:[baranda(.5,4.6,.75,negro,'barras',1,1)],cap:antepecho('#ead9a0',.4)}}},{paso:3.25}),
 ...f(5401,'#c7a789',{19184:{8:{trim:'#b8b3a8',patches:[[.5,7.7,0,3.2,'#b4b0a7']],finish:'ladrillo',ground:[garaje(.5,2.7,tinto,'chapaVertical'),reja(.14,.6,plomo)],upper:[]}}},{paso:3.3}),
 ...f(5402,'#dfbe78',{19187:{10:{trim:'#eecf87',ground:[garaje(.35,2.7,'#8b8d8c'),puerta(.82,.9,blanco)],dado:['#b99a62',.6],boxes:[mirador(.5,5.2,.65,barro,1,1,'cerrada',4.5,ladrillo)],cap:antepecho(ladrillo,.4)}}},{paso:3.25}),
 ...f(5403,'#dfb3a5',{19190:{7:{trim:'#ecd0c6',upper:[persiana(.27,1.8)],loggias:[{...terraza(.75,1.9,.8,{tone:'#dfb3a5',rail:'#d9d9d6'}),to:1}],cap:antepecho('#dfb3a5',.45)}}},{paso:3.25}),
 ...f(5404,'#e9dcc3',{19193:{4:{trim:'#d9c9cc',strips:[[.07,.7,'#b9a6ad',undefined,1,9],[.93,.7,'#b9a6ad',undefined,1,9]],upper:[persiana(.32,1.3),pane(.7,1.3,'media',.9,2.3,blanco)],cap:antepecho('#e9dcc3',.4)}}},{paso:3.1}),
 ...f(5405,'#d9c2a2',{
   19195:{0:{trim:'#8a6249',belt:'#8a6249',ground:[garaje(.25,3,'#8b8d8c'),garaje(.72,3,'#8b8d8c')],dado:['#9b7b60',2.95],upper:[persiana(.2,1.3),persiana(.5,1.3),hueco(.8,1.3)]},1:{ground:[],belt:'#8a6249'},
    3:{belt:'#8a6249',ground:[puerta(.5,1.1)],dado:['#9b7b60',2.95],upper:[persiana(.5,1.4)]},2:{belt:'#8a6249',ground:[garaje(.5,2.4,'#6d7072')],dado:['#9b7b60',2.95],upper:[hueco(.5,1.6)]}},
   19196:{4:{belt:'#8a6249',trim:'#8a6249',ground:[persiana(.12,1.3),balconera(.35,1.5),persiana(.62,1.3),balconera(.86,1.5)],upper:[persiana(.12,1.3),balconera(.35,1.5),persiana(.62,1.3),balconera(.86,1.5)],rails:[baranda(.35,2,.12),baranda(.86,2,.12)]}},
   19198:{8:{upper:[]},7:{upper:[persiana(.5,1)]}},19199:{6:{ground:[puerta(.5,1,humo,'luna')],upper:[hueco(.5,.9)]}}},{paso:3.09,alto:{19195:5}}),
]
export const cubells=[
 ...f(5233,'#cf9f7d',{
   18347:{7:{trim:'#e4c7a4',ground:[reja(.12,.75,blanco,'#e9e7df'),puerta(.33,.9,nogal),reja(.55,.75,blanco,'#e9e7df'),garaje(.82,2.2,'#8c7a63')],dado:['#d9c9a8',.95],upper:[]},8:{trim:'#e4c7a4',ground:[reja(.3,.75,blanco,'#e9e7df'),puerta(.72,.9,nogal)],dado:['#d9c9a8',.95],upper:[persiana(.5,1.2)]},6:{trim:'#e4c7a4',ground:[puerta(.3,.9,nogal),reja(.72,.75,blanco,'#e9e7df')],dado:['#d9c9a8',.95],upper:[persiana(.5,1.2)]}},
   18346:{1:{tone:'#cf9f7d',trim:'#e4c7a4',ground:[persiana(.13,1.3),balconera(.45,1.3,nogal),balconera(.78,1.3,nogal)],patches:[]}}},{paso:3.2}),
 ...f(5234,'#efe8d2',{18349:{2:{trim:tinto,ground:[reja(.42,1.4,blanco,'#e9e7df'),puerta(.82,.9,'#8b8f8e')],dado:['#b9b3a4',.85,'laja'],strips:[[.06,.6,tinto,undefined,0,1],[.94,.6,tinto,undefined,0,1]],cap:pretil('#eeeeea',.95)}}},{paso:3.4}),
 ...f(5235,'#e8bfae',{18351:{5:{trim:'#f0d6c9',ground:[puerta(.2,.95,nogal),reja(.66,1.1,nogal)],dado:['#c99482',.85],upper:[persiana(.62,1.15)],...{cap:antepecho('#e8bfae',.35)}},4:{ground:[puerta(.45,.85,nogal)],dado:['#c99482',.85],boxes:[mirador(.5,1.4,.5,'#efd2c5',1,1,'cerrada',1.1)],cap:antepecho('#e8bfae',.35)}}},{paso:3.3}),
 ...f(5236,'#e8d8a2',{18353:{6:{trim:'#f3e3ac',ground:[puerta(.25,1.05,negro),reja(.67,.75,'#6d6a5c')],dado:['#d3b668',.9],upper:[balconera(.25,.95,'#c9a552','mallorquina')],rails:[baranda(.25,1.6,.5,negro,'forja')],...alero}}},{paso:3.35}),
 ...f(5237,'#c6c7c3',{18355:{1:{trim:'#d9dad6',ground:[puerta(.3,1.1,'#7a4a38'),reja(.75,.8,'#7c7f7d')],dado:[tinto,1.05],upper:[balconera(.28,1,'#6b4a34','cerrada')],rails:[baranda(.28,1.8,.55,'#5d8a70','forja')],...alero}}},{paso:3.35}),
 ...f(5238,'#f2f3f1',{18357:{7:{trim:'#e4e4df',ground:[garaje(.23,1.5,'#7a5a43','liston',2.4),reja(.72,1.5,negro)],dado:['#dcc98f',.75],cap:celosia('#f2f3f1',.95)}}},{paso:3.4}),
 ...f(5380,'#dfb579',{19114:{10:{trim:'#eed9b0',ground:[pane(.27,.95,'media',.9,2.45,'#38513f',negro),pane(.68,1.9,'arco',.06,2.7,'#7a4f33')],dado:['#cbb893',3,'sillar'],upper:[pane(.27,1,'mallorquina',.75,2.45,'#38513f'),pane(.68,1.05,'mallorquina',.08,2.45,'#5a3e2e')],rails:[baranda(.68,1.9,.5,negro,'forja')],...alero}}},{paso:3.4}),
 ...f(5381,crudo,{19118:{14:{trim:'#d9c69d',ground:[garaje(.36,2.5,'#4e5254','tijera'),puerta(.84,.85,blanco)],dado:['#c5ab84',.7],loggias:[{...terraza(.8,1.55,.8,{tone:ladrillo}),to:1}],upper:[persiana(.35,1.7)],patches:[[.29,2.75,3.42,2.95,ladrillo,'ladrillo']],...alero}}},{paso:3.3}),
 ...f(5382,'#f3f3f0',{19121:{6:{trim:tinto,upper:[balconera(.45,1,'#8a6a35')],rails:[baranda(.45,1.6,.5,'#6d3a2e','forja')],patches:[[.5,5.8,6.05,.18,tinto]],cap:antepecho('#f3f3f0',.7)}}},{paso:3.3}),
 ...f(5383,'#d9b27c',{19124:{13:{trim:'#ecd9b4',ground:[reja(.18,.8,'#6f7f63'),pane(.62,2,'arco',.06,2.75,'#b59f66')],dado:['#c7a978',.8,'sillar'],upper:[pane(.2,.85,'mallorquina',.8,2.35,'#efe9db'),pane(.63,1.05,'mallorquina',.08,2.45,'#5a3e2e')],rails:[baranda(.63,2.2,.65,'#d9c7a2','balaustre')],...alero}}},{paso:3.4}),
 ...f(5384,'#ebe2b4',{19127:{15:{trim:'#f3eac0',ground:[reja(.2,.8,nogal),garaje(.68,2.4,'#6b4a34','liston')],dado:['#d6a191',.85],cap:celosia(barro,.85)}}},{paso:3.4}),
 ...f(5385,'#d8ae7e',{19129:{18:{trim:'#e9c493',ground:[reja(.22,.9,blanco),garaje(.72,1.7,'#8b8d8c')],dado:['#b07b45',.8],upper:[pane(.25,1.15,'media',.9,2.25,blanco)],cap:pretil(plomo,.85)},17:{ground:[puerta(.5,.9,blanco)],dado:['#b07b45',.8],upper:[balconera(.5,1.15)],rails:[baranda(.5,1.9,.6)],cap:pretil(plomo,.85)}}},{paso:3.25}),
]
