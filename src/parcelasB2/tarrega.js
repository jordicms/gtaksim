import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,fila,vano,cierre,balcon,blanco,negro,plomo,humo,nogal,barro} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Estatut, Guitarrista Tárrega, Leopoldo Querol and Albéniz.
const f=catalogo(plantas)
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const alero={teja:true,eave:.45}
const patio=(t,w,tone,rail,d=1.05)=>({...terraza(t,w,d,{tone,rail}),slots:vano(w-.6)})

const p5203={trim:'#3a3b3d',cap:pretil('#8f979b',.9)}
const p5219='#dcab88',barro5219='#b97f68'
const m5219=(n,g=[])=>({trim:'#efcfb4',ground:g,strips:n>1?[[.5,.9,barro5219,'ladrillo',1,3]]:[],upper:fila(n,1.1),cap:antepecho(p5219,.45)})
const c5219=w=>({ground:[pane(.5,w-.5,'galeria',.08,2.5,blanco)],belt:barro5219,upper:[pane(.5,w-.5,'galeria',.08,2.5,blanco)],rails:[baranda(.5,w-.15,.35,'#eceae4')]})
const p5220={finish:'ladrillo',trim:'#dccbaa',...alero},arcilla='#a9685a'
const t5220=(t,w)=>patio(t,w,'#cdb693','#7f9a92')
const caoba='#a87263',p5223={finish:'ladrillo',trim:'#c39483',cap:antepecho(caoba,.6)}
const naranja='#c58873'
const p5338={finish:'ladrillo',trim:'#dfd0b0'}

export const tarrega=[
 ...f(5203,'#d9ba8f',{18253:{2:{...p5203,finish:'liston',ground:[puerta(.5,.95,negro)],upper:[]},1:{...p5203,tone:'#3d3f42',ground:[puerta(.3,.9,negro,'luna'),garaje(.72,.95,'#5d6470')],upper:[balconera(.5,1.5,negro)],rails:[baranda(.5,1.95,.6,'#4b4e52')]},0:{...p5203,finish:'liston',ground:[garaje(.5,1.95,'#5d6470')],upper:[pane(.7,.9,'luna',.5,2.4,negro)]}}},{paso:3.1}),
 ...f(5204,'#bfc3cb',{18258:{0:{trim:'#7a5a50',ground:[reja(.33,2,negro),puerta(.8,1.05,'#5b4138')],patches:[],upper:[pane(.52,3,'galeria',.55,2.3,'#e9eae6')],rails:[baranda(.52,3.2,.35)],cap:antepecho('#cfd1d2',.45)}}},{paso:3.25}),
 ...f(5205,'#efeee9',{18260:{0:{ground:[puerta(.22,.9,'#6b4a3c'),puerta(.55,.95),pane(.83,.9,'media',.9,2.2,'#8a4a42')],dado:['#d5d2c9',.6],cap:antepecho('#efeee9',.5)}}},{paso:3.6}),
 ...f(5206,'#e2b89b',{18266:{3:{trim:'#c98a72',ground:[],upper:[]},2:{trim:'#c98a72',belt:'#c98a72',ground:[puerta(.2,.95,blanco),garaje(.68,1.9,blanco)],dado:['#b39a82',2.95,'ladrillo'],upper:[pane(.5,2.4,'galeria',.7,2.4,blanco)],cap:antepecho('#c98a72',.35)},1:{trim:'#c98a72',ground:[],upper:[]}},
   18262:{1:{trim:'#c98a72',belt:'#c98a72',ground:[pane(.5,2.7,'galeria',.7,2.4,blanco)]}}},{paso:3.1}),
 ...f(5207,'#b08069',{18267:{0:{finish:'ladrillo',ground:[garaje(.34,2.7,'#8fa9b8','chapaVertical')],...alero}}},{paso:3.4}),
 ...f(5208,'#e8dba6',{18269:{0:{ground:[reja(.68,1.1,blanco),puerta(.25,.95,'#5b5a58')],dado:['#55524c',.95],cap:pretil('#6d5a4c',1)},6:{ground:[],upper:[]}}},{paso:3.4}),
 ...f(5209,'#c0c0bd',{18271:{8:{trim:'#dededb',ground:[puerta(.5,1,negro)],dado:['#8b8c8e',.85],upper:[balconera(.5,1.2)],strips:[[.12,.5,'#b98068','ladrillo',1,3]],rails:[baranda(.55,2.2,.6)]},6:{trim:'#dededb',ground:[reja(.5,1,blanco,'#e9e7df')],dado:['#8b8c8e',.85],upper:[hueco(.5,1.2)]},5:{ground:[],dado:['#8b8c8e',.85],upper:[]},4:{trim:'#dededb',ground:[puerta(.5,1)],dado:['#8b8c8e',.85],boxes:[mirador(.5,2.4,.7,'#b98068',1,2,'media',1.7)]}},
   18270:{6:{trim:'#dededb',ground:[puerta(.2,1),reja(.65,1.1,blanco,'#e9e7df')],dado:['#8b8c8e',.85],upper:[hueco(.3,1.1),hueco(.75,1.1)],cap:antepecho('#c0c0bd',.4)},5:{trim:'#dededb',ground:[reja(.5,1.2,blanco,'#e9e7df')],dado:['#8b8c8e',.85],upper:[hueco(.5,1.1)],cap:antepecho('#c0c0bd',.4)},4:{ground:[],dado:['#8b8c8e',.85],upper:[]},
    3:{trim:'#dededb',ground:[puerta(.2,1,negro),reja(.65,1.2,blanco,'#e9e7df')],dado:['#8b8c8e',.85],boxes:[mirador(.5,4.4,.7,'#b98068',1,1,'galeria',3.4)],cap:antepecho('#c0c0bd',.4)}}},{paso:3.15}),
 ...f(5210,'#d9b36c',{18273:{4:{trim:'#e6cd98',ground:[reja(.45,1.3,negro),puerta(.8,.9,negro)],dado:['#8f6550',.9],boxes:[mirador(.5,4.7,.75,'#c4a27e',1,1,'galeria',4,'#8f6550')],cap:celosia(barro,.45)}}},{paso:3.3}),
 ...f(5211,'#d9b777',{18274:{1:{ground:[garaje(.45,2.6,'#5f5b58','chapaVertical',2.75)],dado:['#8f6550',.9],ledges:undefined,cap:antepecho('#cda968',.25)}}},{paso:3.5}),
 ...f(5215,'#cfc07f'),
 ...f(5217,'#eceae5'),
 ...f(5218,'#c49275'),
 ...f(5219,p5219,{18292:{25:m5219(1),23:m5219(2,[garaje(.5,3)]),21:m5219(0,[reja(.25,1.3,blanco,'#e9e7df'),puerta(.7,1.2,humo,'luna')]),17:m5219(0,[garaje(.5,2.3)]),15:m5219(1,[puerta(.5,1.1,humo,'luna')]),3:m5219(1,[puerta(.5,1)]),2:m5219(0,[pane(.3,1.3,'cerrada',.85,2.2,blanco),pane(.72,1.3,'cerrada',.85,2.2,blanco)]),0:m5219(1)},
   18294:{0:{ground:[],upper:[]},1:c5219(4.9)},18295:{1:c5219(4.8)},18296:{1:c5219(3)}},{paso:3.05}),
 ...f(5220,'#c9ad83',{18303:{0:{...p5220,ground:[garaje(.25,2.8),puerta(.6,1.2,humo,'luna'),garaje(.85,2.6)],dado:[arcilla,2.95],upper:[persiana(.62,1.2),hueco(.8,1.2)],loggias:[t5220(.22,5)]},2:{...p5220,upper:[hueco(.12,1.2),persiana(.3,1.2),hueco(.88,1.2)],loggias:[t5220(.6,4.4)]},1:{...p5220,upper:[pane(.5,1.8,'galeria',.85,2.25,'#7a5a44')]}},
   18302:{28:{...p5220,loggias:[t5220(.07,4.2),t5220(.32,4.2),t5220(.57,4.2),t5220(.84,4.2)],upper:[.155,.225,.41,.48,.67,.745,.94].map((t,k)=>k%2?persiana(t,1.2):hueco(t,1.2))},26:{...p5220,ground:[garaje(.3,2.8),puerta(.7,1.2,humo,'luna')],dado:[arcilla,2.95],upper:[hueco(.7,1.2),persiana(.88,1.1)],loggias:[t5220(.32,4.2)]},27:{...p5220,upper:[pane(.5,1.8,'galeria',.85,2.25,'#7a5a44')]}}},{paso:3.05}),
 ...f(5221,'#c07f72',{18305:{7:{trim:'#b0654f',ground:[reja(.2,1.2,blanco),puerta(.5,1.1,nogal),reja(.8,1.2,blanco)],upper:[pane(.25,1.7,'mallorquina',.08,2.3,'#4a6150'),balconera(.52,1),pane(.8,1.7,'mallorquina',.08,2.3,'#4a6150')],rails:[baranda(.5,6.4,.8,'#e6e3dc')],cap:antepecho('#b0654f',.6)}},18304:{}},{paso:3.1}),
 ...f(5222,'#cfa88f',{18309:{0:{trim:'#d9c6a4',strips:[[.05,.45,'#b07a64','ladrillo',0,1],[.95,.45,'#b07a64','ladrillo',0,1]],ground:[reja(.2,.7,nogal),garaje(.64,2.9,'#a7abac')],cap:antepecho('#b07a64',.5)}}},{paso:3.1}),
 ...f(5223,caoba,{18314:{9:{ground:[]},8:{...p5223,ground:[puerta(.5,1.3,humo,'luna')],upper:[persiana(.3,1.1),hueco(.7,1.1)]}},
   18311:{3:{...p5223,upper:[.08,.25,.42,.59,.76,.92].map((t,k)=>k%2?hueco(t,1.4):persiana(t,1.4))},1:{...p5223,upper:[.08,.23,.39,.55,.7,.85].map((t,k)=>k%2?persiana(t,1.5):hueco(t,1.4))},2:{...p5223,upper:[pane(.5,1.9,'galeria',.85,2.2,'#d5d9da')]}},18310:{2:{ground:[],upper:[]}}},{paso:3.05}),
 ...f(5224,'#dcc28a',{18321:{6:{ground:[luna(.3,2.2,negro),luna(.75,1.7,negro)],dado:['#4c4a48',2.95],upper:[]},4:{trim:'#e9d8ad',ground:[puerta(.5,1.2,negro,'luna')],dado:['#4c4a48',2.95],strips:[[.5,1.6,'#b77a62','ladrillo',1,6]],upper:[pane(.5,1.3,'galeria',.85,2.2,blanco)],cap:pretil('#c9ccca',.9)}},
   18322:{2:{trim:'#e9d8ad',ground:[persiana(.5,1.6)],strips:[[.16,1.3,'#b77a62','ladrillo',0,6],[.84,1.3,'#b77a62','ladrillo',0,6]],upper:[persiana(.5,1.6)]}}},{paso:3.05}),
 ...f(5225,'#e6e6e2',{18323:{11:{ground:[],dado:['#9c9b98',.85],upper:[]},10:{ground:[garaje(.15,2.4,'#d9d9d5'),pane(.4,1.3,'reja',.9,2.2,'#d9d9d5'),garaje(.62,2.5,'#d9d9d5'),puerta(.86,1.1)],dado:['#9c9b98',.85],upper:[.12,.36,.62,.87].map(t=>persiana(t,1.4)),...alero},
    9:{ground:[pane(.5,1.5,'reja',.9,2.2,'#8d918f')],dado:['#9c9b98',.85],upper:[persiana(.5,1.5)],...alero},8:{ground:[garaje(.45,2.6,'#d9d9d5')],dado:['#9c9b98',.85],upper:[balconera(.3,1.3),balconera(.7,1.3)],rails:[baranda(.5,5.2,.85)],...alero}},
   18325:{4:{ground:[puerta(.5,1.1,negro)],dado:['#9c9b98',.85],upper:[balconera(.5,1.4)],rails:[baranda(.5,3.3,.8)],cap:antepecho('#d8d6cf',.4)}}},{paso:3.05}),
 ...f(5226,'#d6b765',{18327:{3:{ground:[puerta(.18,.95,'#a5a196'),reja(.65,1.6,negro)],upper:[pane(.62,1.5,'cerrada',.9,2.2,'#7a5038')],cap:antepecho('#d6b765',.45)}}},{paso:3.35}),
 ...f(5227,'#d6b765',{18329:{2:{ground:[garaje(.5,2.9,'#4c4a48','chapaVertical',2.8)],cap:antepecho('#d6b765',.2)}}},{paso:3.3}),
 ...f(5228,'#efe3b4',{18331:{2:{trim:'#f7f0d2',ground:[puerta(.18,.95,nogal),reja(.52,1,nogal),reja(.8,1,nogal)],dado:['#dcc3a0',.7],loggias:[{...terraza(.25,3,1.05,{tone:'#e9d9a4',rail:'#5b4a40'}),slots:[[.5,1.5,.13,2.2,'media','#6b4a3c']]}],upper:[pane(.7,2.9,'galeria',.95,2.2,'#6b4a3c')],cap:pretil('#c79a8a',.85)}}},{paso:3.25}),
 ...f(5229,'#c08d73',{18335:{8:{finish:'ladrillo',trim:'#dba',ground:[garaje(.5,2.4,'#e0ded6')],dado:['#e0cf8f',2.95],loggias:[{...terraza(.5,3.4,1.05,{tone:'#d9b48c',kind:'mate',rail:'#e6d58c'}),slots:vano(2.8)}],...alero},7:{ground:[reja(.2,.5,negro),puerta(.65,1.4,negro)],dado:['#e0cf8f',2.95],finish:'ladrillo',upper:[persiana(.5,1.5)]}},
   18333:{1:{finish:'ladrillo',trim:'#dba',ground:[persiana(.5,1.5)],upper:[persiana(.5,1.5)],...alero}}},{paso:3.05}),
 ...f(5230,'#e0cd9b',{18337:{5:{trim:'#efe2bd',ground:[reja(.3,1.1,blanco,'#e9e7df'),puerta(.75,1.2,blanco)],dado:['#b98068',.7],boxes:[mirador(.5,3.5,.7,'#e3d1a0',1,1,'media',2.6)],cap:antepecho('#c79a72',.5)}}},{paso:3.3}),
 ...f(5327,'#e6e4de',{18905:{0:{ground:[puerta(.12,1.1,negro),garaje(.4,2.4,'#d9d9d5'),garaje(.8,2.2,'#d9d9d5')],dado:['#b8a184',2.95,'ladrillo'],upper:[persiana(.2,1.2),hueco(.55,1.2)],cap:antepecho('#e6e4de',.4)},32:{ground:[garaje(.5,2.8,'#a9bac4','chapaVertical')],dado:['#b8a184',2.95,'ladrillo'],upper:[hueco(.3,1.2),persiana(.75,1.2)],cap:antepecho('#e6e4de',.4)},
    1:{ground:[garaje(.5,1.9,'#9a8f82')],dado:['#b8a184',2.95,'ladrillo'],bows:[[.5,2.4,1,.35,'mate',1,9,'#eceae4']],upper:[pane(.5,2.1,'galeria',.9,2.4,blanco)],cap:antepecho('#e6e4de',.4)},
    2:{tone:'#c3ad90',finish:'ladrillo',trim:'#dfd4c0',ground:[garaje(.2,2.6,'#c9cfd2'),garaje(.5,2.6,'#c9cfd2'),garaje(.8,2.6,'#c9cfd2')],upper:[persiana(.35,1.3)],loggias:[{...terraza(.78,2.8,1.05,{tone:'#e6e4de',kind:'mate',rail:'#e6e4de'}),slots:vano(2.4)}],cap:antepecho('#c3ad90',.4)}},
   18908:{3:{tone:'#e6e4de',ground:[puerta(.5,1.1,negro)],dado:['#b8a184',2.95,'ladrillo'],upper:[hueco(.5,1.2)],cap:antepecho('#e6e4de',.4)}}},{paso:3.05}),
 ...f(5328,'#dcc9bb',{18909:{0:{finish:'mamposteria',trim:'#b98068',surround:'#b98068',ground:[puerta(.18,.95,'#a5683c'),garaje(.65,2.6,'#b58452')],upper:[persiana(.35,1.1,'#d0a74e'),persiana(.68,1.1,'#d0a74e')],cap:antepecho('#b98068',.7)}}},{paso:3.25,alto:{18909:2}}),
 ...f(5332,'#c0a187'),
 ...f(5336,'#e8bd98',{18946:{13:{trim:'#f3d6bb',ground:[garaje(.5,2.3),puerta(.84,.9,'#a5a7a5')],dado:['#d9cdbb',.8],upper:[pane(.32,2.1,'cerrada',.8,2.35,'#d0a758'),balconera(.76,1.4)],rails:[[.32,2.6,.75,'ladrillo','#c08a72'],baranda(.78,2.4,.75,blanco)],cap:antepecho('#c98a6a',.35)}}},{paso:3.25}),
 ...f(5337,'#c2a180',{18949:{1:{tone:naranja,trim:'#cf9a84',upper:[balconera(.5,1.6)],cap:antepecho(naranja,.35)},2:{tone:'#cba88a',trim:naranja,belt:naranja,upper:[balconera(.18,1.5),persiana(.5,1.5),balconera(.82,1.5)],rails:[baranda(.5,10,1.05,'#6d4a42')],cap:antepecho(naranja,.35)},
    7:{finish:'ladrillo',trim:'#d8c1a2',strips:[[.09,1.9,naranja,undefined,1,5]],upper:[persiana(.32,1.2),hueco(.55,1.2),persiana(.78,1.2)],cap:antepecho('#c2a180',.4)}}},{paso:3.05}),
 ...f(5338,'#c6b08f',{18954:{9:{...p5338,ground:[garaje(.5,3)],upper:fila(2,1.2),...alero},8:{...p5338,ground:[garaje(.2,2.8),puerta(.5,1.1,humo,'luna'),garaje(.8,2.8)],upper:fila(3,1.2),...alero}},
   18955:{4:{ground:[],upper:[]},0:{ground:[],upper:[]}},18958:{1:{...p5338,belt:'#dfd0b0',upper:[hueco(.13,.8),hueco(.87,.8)],loggias:[patio(.5,3.6,'#c9ad84','#8f6a4c',.8)]}},18957:{1:{...p5338,belt:'#dfd0b0',upper:[hueco(.13,.9),hueco(.87,.9)],loggias:[patio(.5,3.9,'#c9ad84','#8f6a4c',.8)]}}},{paso:3.05,alto:{18958:5,18957:5}}),
 ...f(5340,'#e6e4de',{18966:{6:{ground:[garaje(.3,2.7,'#a7abac'),puerta(.6,1.2,negro),luna(.85,1.6)],dado:['#d9c08a',2.95],strips:[[.04,1,'#b77a62','ladrillo',1,5]],upper:[pane(.24,1.8,'galeria',.9,2.2,blanco),pane(.48,1.8,'galeria',.9,2.2,blanco)],loggias:[patio(.8,4.2,'#ded9cd','#8d5a4c')],cap:antepecho('#e6e4de',.4)},
    7:{ground:[puerta(.12,1.2),...[.35,.55,.75].map(t=>pane(t,2.2,'celosia',1.7,2.5,'#8f897b'))],dado:['#b77a62',1.6,'ladrillo'],strips:[.1,.34,.58,.96].map(t=>[t,1.3,'#b77a62','ladrillo',1,5]),upper:[.22,.46,.7].map(t=>persiana(t,1.4)),rails:[baranda(.84,2.6,.95)],cap:antepecho('#e6e4de',.4)},2:{ground:[],upper:fila(1,1.1)}}},{paso:3.05}),
 ...f(5341,'#ddc9a0',{18968:{6:{trim:'#cdb98f',ground:[pane(.08,4,'chapaVertical',.06,2.9,'#e6e4de'),...[.27,.4,.53,.66,.79,.92].map(t=>pane(t,2.4,'celosia',1.9,2.8,'#8f897b'))],dado:['#b77a62',1.5,'ladrillo'],cap:antepecho('#d3bd90',.3)}}},{paso:3.7}),
]
