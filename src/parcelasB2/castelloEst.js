import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,antepecho,pretil,blanco,negro,plomo,humo,nogal} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Avinguda de Castelló, east pavement, from Colón to the old bank branch
// and the supermarket of Sequiota.
const f=catalogo(plantas)
const teja='#b87a64',pardo='#a07a5c',limon='#efdc9e',pan='#e9d5a4'
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const banco={tone:'#8b9380',trim:'#b9beb0',cap:antepecho('#a9b09f',.62),plain:false}

export const castelloEst=[
 // The former branch is one tall storey under a moulded parapet.
 ...f(5343,'#8b9380',{18972:{0:{...banco,patches:[[.5,16.2,4.72,.16,'#b9beb0']]},1:{...banco,patches:[[.5,9.6,4.72,.16,'#b9beb0']],crown:[3,.95,'#b9beb0']}},
   18973:{5:{tone:'#efe9dc',ground:[puerta(.5,.95)],upper:[persiana(.5,1.2)]}}},{paso:5.15,alto:{18973:1}}),
 // The cadastre counts one storey here. The photograph shows a gallery
 // on top of the shop, behind a long railing.
 ...f(5344,'#f0efea',{
   18975:{4:{trim:'#e4e1d8',loggias:[{...terraza(.7,11.4,1.5,{tone:'#cf7f52'}),slots:[.12,.31,.5,.69,.88].map(t=>[t,1.5,.13,2.2,'media','#efece4'])}],upper:[persiana(.09,1.2),persiana(.26,1.2)],cap:antepecho('#f0efea',.55)},
    2:{trim:'#e4e1d8',loggias:[{...terraza(.48,13.2,1.5,{tone:'#cf7f52'}),slots:[.1,.3,.5,.7,.9].map(t=>[t,1.6,.13,2.2,'media','#efece4'])}],cap:antepecho('#f0efea',.55)},
    5:{ground:[garaje(.2,3.4,'#a8abaa'),puerta(.42,1),garaje(.7,3.6,'#a8abaa')],upper:[hueco(.12,1.3),hueco(.3,1.3),persiana(.5,1.3),hueco(.7,1.3),persiana(.88,1.3)],cap:antepecho('#f0efea',.55)},
    14:{ground:[garaje(.5,3.4,'#a8abaa')],upper:[hueco(.3,1.3),hueco(.7,1.3)]},12:{ground:[]},10:{ground:[puerta(.2),reja(.6)],upper:[hueco(.3),hueco(.7)]}},
   18974:{1:{ground:[puerta(.5,1.3,negro,'luna')],upper:[pane(.5,1.1,'media',.9,2.2,negro)],dado:['#8c8984',.9]}},
 },{paso:3.3,alto:{18975:2,18974:3}}),
 ...f(5347,pardo,{18995:{0:{finish:'ladrillo',trim:'#c9b092',ground:[puerta(.07,1,humo,'luna'),luna(.27,2.6,negro),luna(.55,2.6,negro),luna(.83,2.4,negro)],dado:['#5b5049',.5],
   loggias:[.125,.375,.625,.875].map((t,k)=>({...terraza(t,2.15,.55,{tone:'#8a664a',rail:'#c9b092',kind:k%3?'barras':'ladrillo'}),slots:[[.5,1.95,.13,2.3,k%2?'galeria':'cerrada','#a58a6d']]})),
   cap:antepecho(pardo,.5)}}},{paso:3.05}),
 ...f(5348,teja,{19002:{1:{finish:'ladrillo',trim:'#efe6cf',loggias:[terraza(.13,1.9,.95,{tone:'#e9e0c9'})],
   strips:[[.42,1.75,'#efe6cf',undefined,1,5],[.82,1.75,'#efe6cf',undefined,1,5]],overlays:[1,2,3,4].flatMap(n=>[[.42,1.45,n*3.05+.9,1.4,nogal,'media',.06],[.82,1.45,n*3.05+.9,1.4,nogal,'media',.06],[.62,.8,n*3.05+1.1,1.1,nogal,'media',.06]]),cap:antepecho('#efe6cf',.4)}}},{paso:3.05}),
 ...f(5349,limon,{19006:{0:{trim:'#f5ead0',rows:[[hueco(.1,1,'#5e6a75'),hueco(.25,1,'#5e6a75'),hueco(.75,1,'#5e6a75'),hueco(.9,1,'#5e6a75')],[hueco(.1,1,'#5e6a75'),hueco(.25,1,'#5e6a75'),hueco(.75,1,'#5e6a75'),hueco(.9,1,'#5e6a75')],
   [.13,.37,.63,.87].map(t=>hueco(t,1.2,'#5e6a75'))],boxes:[mirador(.5,3.6,.75,'#8a6a4d',1,2,'galeria',3.3)],cap:pretil('#c9c4b6',.6)}}},{paso:3.05}),
 ...f(5350,'#bdb8ad',{19009:{0:{trim:'#cfcabf',boxes:[mirador(.5,4.3,.65,'#c2bdb2',1,1,'galeria',3.35,'#b06a55')],cap:antepecho('#b06a55',.45)}}},{paso:3.25}),
 ...f(5351,'#e6d59c',{19011:{6:{trim:'#d8a94f',boxes:[mirador(.56,3.7,.8,'#e6d59c',1,1,'cerrada',3.1)],upper:[pane(.1,.5,'media',.9,2.2,blanco)],cap:pretil(plomo,.75)}},
   19013:{3:{ground:[],upper:[persiana(.3,1.1),persiana(.72,1.1)]},2:{ground:[],upper:[]}},19014:{0:{ground:[puerta(.5)]}}},{paso:3.25}),
 ...f(5352,'#efe2b4',{
   19015:{3:{ground:[pane(.22,1.1,'media',1,2.3,blanco,negro),garaje(.52,2.2,'#8c7a63'),pane(.83,1.1,'media',1,2.3,blanco,negro)],dado:['#d8a698',.95],upper:[balconera(.24,1.1,nogal,'cerrada'),balconera(.72,1.1,nogal,'cerrada')],rails:[baranda(.24,1.8,.55,negro,'forja'),baranda(.72,1.8,.55,negro,'forja')],cap:antepecho('#efe2b4',.35)},
    4:{ground:[puerta(.18,.9,'#7d3a30'),reja(.55,.7,blanco)],dado:['#d8a698',.95],upper:[pane(.3,.85,'media',.95,2.2,nogal),pane(.75,.85,'media',.95,2.2,nogal)],cap:antepecho('#efe2b4',.35)},
    5:{ground:[puerta(.5,.95)],dado:['#d8a698',.95],upper:[pane(.5,.85,'media',.95,2.2,nogal)],cap:antepecho('#efe2b4',.35)}},
   19017:{2:{ground:[],upper:[]}},19018:{2:{ground:[puerta(.3,.9),reja(.72,.8)],cap:antepecho('#e4d6a8',.3)}}},{paso:3.3}),
 ...f(5356,teja,{
   19047:{9:{finish:'ladrillo',trim:'#e6ddcb',loggias:[terraza(.5,5.2,1.1,{tone:teja,slots:[[.27,1.6,.13,2.25,'cerrada',blanco],[.73,1.6,.13,2.25,'media',blanco]]})]},
    8:{finish:'ladrillo',trim:'#e6ddcb',upper:[.06,.17,.44,.56,.83,.94].map((t,k)=>persiana(t,1.25)),loggias:[terraza(.305,3.3,1,{tone:'#d8c9ae',rail:'#5c3a2e',slots:[[.5,2.2,.13,2.25,'galeria',blanco]]}),terraza(.695,3.3,1,{tone:'#d8c9ae',rail:'#5c3a2e',slots:[[.5,2.2,.13,2.25,'galeria',blanco]]})],cap:antepecho('#d8c9ae',.55)},
    2:{finish:'ladrillo',upper:[balconera(.5,1.7,blanco,'cerrada')]},0:{finish:'ladrillo',trim:'#e6ddcb',upper:[persiana(.27,1.35),persiana(.73,1.35)],cap:antepecho('#d8c9ae',.55)}},
   19046:{0:{finish:'ladrillo',trim:'#e6ddcb',loggias:[terraza(.5,3.1,1.1,{tone:teja,rail:'#5c3a2e'})]},3:{upper:[]}}
 },{paso:3.05,alto:{19046:5}}),
]
