import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,blanco,negro,plomo,humo,nogal,barro} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Mare de Déu dels Dolors between Quatre Camins and Mestre Cubells, east side.
const f=catalogo(plantas)
const ladrillo='#b98068',ocre='#cbaa7c'
const alero={teja:true,eave:.32}
export const dolorsNord=[
 ...f(5358,'#a9abab',{19053:{0:{trim:'#c6c8c7',ground:[puerta(.2,1,negro),reja(.68,1.2,'#8b8f90')],dado:['#8f9191',.7],upper:[hueco(.16,.85,blanco),pane(.62,2.6,'media',.08,2.6,blanco)],rails:[baranda(.62,2.7,.12)],cap:pretil('#dfe1e0',.75)},
   10:{upper:[hueco(.5,1)]},11:{ground:[]},7:{ground:[]}},19052:{5:{tone:'#a9abab',ground:[garaje(.5,2.8,'#8b8d8c')],cap:antepecho('#9b9d9d',.4)}}},{paso:3.25}),
 ...f(5359,'#d6b688',{19056:{1:{finish:'ladrillo',trim:'#e6cf9f',ground:[puerta(.16,.85,negro),garaje(.62,2.7,'#f0f0ec')],dado:['#d9d5ca',2.9],boxes:[mirador(.63,3.1,.7,'#d6b688',1,2,'galeria',2.75,'#c9924f')],upper:[],...alero}}},{paso:3.1}),
 ...f(5360,'#dcc9a5',{},{paso:3.2}),
 ...f(5361,'#dccbae',{19060:{1:{finish:'mamposteria',ground:[garaje(.22,2.2,'#eceeec','chapaVertical',2.5),reja(.78,.6,'#7a5a43')],cap:antepecho('#a5673f',.12)}}},{paso:3.4}),
 ...f(5362,ocre,{19064:{0:{trim:'#ddbb85',ground:[garaje(.32,2.6,'#8b8175'),persiana(.68,.95),puerta(.9,.8,'#8a8073')],dado:['#a98251',.7],boxes:[mirador(.5,5.3,.6,'#b98a52',1,1,'persiana',2)],cap:antepecho(ocre,.35)}}},{paso:3.25}),
 ...f(5363,'#ecebe2',{19066:{0:{trim:'#dcd9cc',ground:[pane(.14,.9,'mallorquina',.8,2.4,'#3f5b46'),garaje(.5,1.9,'#7a5a43','liston',2.7),pane(.86,.9,'mallorquina',.8,2.4,'#3f5b46')],dado:['#b7b3a7',.95],upper:[pane(.5,1.05,'mallorquina',.08,2.4,'#3f5b46')],rails:[baranda(.5,1.9,.5,negro,'forja')],...alero}}},{paso:3.35}),
 ...f(5364,'#cdb591',{19068:{0:{finish:'laja',trim:'#8a6f4d',upper:[balconera(.25,1),persiana(.7,1.1)],rails:[baranda(.25,1.7,.5,negro,'forja')],...alero}}},{paso:3.25}),
 ...f(5365,'#d9bd8c',{19070:{1:{finish:'ladrillo',trim:'#efe0b8',rows:[[balconera(.32,1.5),persiana(.76,1)],[balconera(.32,1.5),persiana(.76,1)]],rails:[baranda(.32,2.3,.16)],cap:antepecho('#d9bd8c',.45)}}},{paso:3.1,alto:{19070:3}}),
 ...f(5389,'#b9bcbd',{19136:{2:{ground:[reja(.5,1.3,blanco)],dado:['#39465e',2.95],upper:[]},3:{ground:[puerta(.5,.9,negro)],dado:['#39465e',2.95],upper:[]},1:{ground:[puerta(.5,.8,negro)],dado:['#39465e',2.95],upper:[]}},
   19134:{1:{tone:'#eeeeea',ground:[pane(.5,2.2,'cerrada',.55,2.45,blanco)],cap:celosia(barro,.6)}}},{paso:3.2}),
 ...f(5390,'#ddbd84',{19139:{0:{trim:'#ecd9a8',ground:[puerta(.2,.95,humo),reja(.72,1.3,blanco)],patches:[[.5,5.85,0,3.1,'#efe6cb']],dado:['#c5ab84',.7,'laja'],loggias:[{...terraza(.5,5.1,1.1,{tone:'#ddbd84'}),to:1,slots:[[.2,1,.13,2.2,'cerrada','#7a5a43'],[.62,1.5,.9,1.3,'media',blanco]]}],cap:celosia(ladrillo,.75)}}},{paso:3.25}),
 ...f(5391,'#cfcfca',{19140:{0:{trim:'#ecece6',ground:[garaje(.36,2.7,'#8b8d8c'),puerta(.78,1.15,'#4a3a30')],dado:['#9ea0a0',2.95],boxes:[mirador(.5,7.4,.6,barro,1,1,'cerrada',4.2,ladrillo)],cap:celosia(ladrillo,.75)}}},{paso:3.25}),
]
