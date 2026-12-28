import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,blanco,negro,plomo,humo,nogal,barro} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Blocks between Oliveres, Font de Sant Josep, Sangüesa and Mestre Cubells.
const f=catalogo(plantas)
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const alero={teja:true,eave:.4}
const fila=(n,g,w=1.2,c=blanco)=>Array.from({length:n},(_,k)=>g((k+.5)/n,w,c))
const vano=(w,c=blanco)=>[[.3,w*.36,.13,2.25,'cerrada',c],[.72,w*.36,.13,2.25,'media',c]]

// CP 5140: ochre walls framed by brown lines.
const ocre='#e6c795',pardo='#a9795a'
const v5140=(n)=>({ground:fila(n,balconera,1.4),upper:fila(n,balconera,1.4)})
// CP 5141: salmon walls with a brown band at each floor.
const salmon='#e3b093',banda='#a8674f'
const p5141={trim:'#efc9b2',belt:banda,cap:antepecho(salmon,.45)}
// CP 5251: pale brick with dark glazed bays over a red brick base.
const pajizo='#d2bfa0',zocalo=['#b58472',2.95,'ladrillo']
const p5251={finish:'ladrillo',trim:'#e3d6bd'}
const cierre=w=>({...p5251,ground:[pane(.5,w-.35,'galeria',.5,2.6,'#5a646c')],upper:[pane(.5,w-.35,'galeria',.5,2.6,'#5a646c')]})
// CP 5434: brown brick and a white curved corner.
const tostado='#bda996'
const p5434={finish:'ladrillo',trim:'#dccbb9',cap:antepecho('#cbb39f',.4)}

export const oliveresNord=[
 ...f(5140,ocre,{
   17842:{11:{ground:[puerta(.5,1.1)],upper:[]},10:{upper:[]},6:{ground:[puerta(.5,1.1)],upper:[]},5:{upper:[]},2:{upper:[]},1:{upper:[]},0:{ground:[garaje(.35,2.7),puerta(.78,1)],upper:[]},
    4:{trim:pardo,upper:[.2,.42,.6,.82].map((t,k)=>pane(t,k%2?.7:1.1,'media',.9,2.2,blanco)),patches:[[.5,11.6,3.5,.12,pardo],[.5,11.6,14.6,.12,pardo]],cap:antepecho(ocre,.4)}},
   17843:{3:{ground:[puerta(.5,1.2,humo,'luna')],upper:[hueco(.5,1.2)]}},
   17837:{2:{belt:pardo,ground:fila(2,hueco,1.3),upper:fila(2,hueco,1.3)}},17841:{5:{belt:pardo,...v5140(4),rails:[baranda(.5,13.5,.1,'#6a5a4c')]}},17839:{2:{belt:pardo,ground:fila(3,hueco,1.3),upper:fila(3,hueco,1.3)}},
   17838:{0:{belt:pardo,ground:fila(2,persiana,1.3),upper:fila(2,persiana,1.3)}},17840:{0:{belt:pardo,...v5140(4),rails:[baranda(.5,11.6,.1,'#6a5a4c')]}},17836:{1:{belt:pardo,ground:fila(2,persiana,1.3),upper:fila(2,persiana,1.3)}}
 },{paso:3.09,alto:{17843:6}}),
 ...f(5141,salmon,{
   17851:{4:{...p5141,ground:[]},3:{...p5141,ground:[garaje(.5,3)],dado:['#c98f77',2.9],upper:[]},2:{...p5141,ground:[reja(.12,1,negro),puerta(.3,1),reja(.46,1,negro),garaje(.75,2.8)],dado:['#d9c6b2',2.9],loggias:[{...terraza(.27,5.3,1.05,{tone:'#e9bfa3',rail:'#5f4a40'}),slots:vano(4)},{...terraza(.75,5.3,1.05,{tone:'#e9bfa3',rail:'#5f4a40'}),slots:vano(4)}]},
    1:{...p5141,ground:[garaje(.25,2.9),garaje(.7,2.9)],dado:['#c98f77',2.9],upper:[]},0:{...p5141,ground:[]},
    9:{...p5141,ground:[garaje(.3,2.7,negro),puerta(.75,1.1)],dado:['#c98f77',2.9],upper:fila(2,hueco,1.3)},8:{...p5141,ground:[garaje(.5,3)],dado:['#c98f77',2.9],upper:[]},7:{ground:[]},16:{...p5141,ground:[puerta(.5,1)],upper:[]}},
   17849:{0:{...p5141,ground:fila(2,persiana,1.2),upper:fila(2,persiana,1.2)}},17847:{1:{...p5141,ground:fila(3,hueco,1.3),upper:fila(3,hueco,1.3)}},17850:{2:{...p5141,ground:fila(2,balconera,1.4),upper:fila(2,balconera,1.4),rails:[baranda(.5,5.7,.1,'#5f4a40')]}},
   17848:{3:{...p5141,ground:[],upper:[persiana(.5,1)]}}},{paso:3.05}),
 ...f(5147,'#bda58a',{
   17876:{13:{finish:'ladrillo',ground:[],dado:['#cfc2af',2.95],upper:[]},12:{finish:'ladrillo',trim:'#dfd0ba',ground:[garaje(.5,2.8)],dado:['#cfc2af',2.95],upper:[hueco(.3,1.1),persiana(.72,1.1)],...alero},
    14:{finish:'ladrillo',ground:[],dado:['#cfc2af',2.95],upper:[hueco(.5,1.3)],...alero},15:{finish:'ladrillo',trim:'#dfd0ba',ground:[garaje(.18,2.7),puerta(.48,1.1,humo,'luna'),garaje(.78,2.7)],dado:['#cfc2af',2.95],upper:fila(4,hueco,1.15),...alero},16:{ground:[],upper:[]}},
   17877:{4:{finish:'ladrillo',trim:'#dfd0ba',upper:fila(3,hueco,1.2),...alero},3:{finish:'ladrillo',ground:[],upper:[]},2:{finish:'ladrillo',trim:'#dfd0ba',ground:[],dado:['#cfc2af',2.95],loggias:[{...terraza(.5,2.6,1.05,{tone:'#a98c72',rail:'#7b4a3e'}),slots:[[.5,1.5,.13,2.25,'media',blanco]]}],...alero},
    1:{finish:'ladrillo',trim:'#dfd0ba',ground:[garaje(.25,3),garaje(.7,3)],dado:['#cfc2af',2.95],upper:fila(3,hueco,1.25),...alero}}},{paso:3.05}),
 // Unfinished frame over an old store: the slabs are still open.
 ...f(5148,'#c9b594',{17883:{0:{trim:'#a7a196',ground:[garaje(.62,2.8,'#4f8067','chapaVertical',2.7)],loggias:[{...terraza(.5,8.2,3.2,{tone:'#77726a',rail:'#77726a',guard:.2,wall:.12}),slots:[]}]},
   5:{trim:'#a7a196',ground:[garaje(.4,2.7,'#8b8d8c'),puerta(.78,.95)],loggias:[{...terraza(.5,8.1,3.2,{tone:'#77726a',rail:'#77726a',guard:.2,wall:.12}),slots:[]}]}}},{paso:3.35}),
 ...f(5149,'#ead9c0',{17886:{
   6:{trim:'#f3e8d6',ground:[garaje(.2,3.2,negro),puerta(.45,1,humo),garaje(.75,3.2)],strips:[.03,.31,.69,.97].map(t=>[t,.8,'#c08a72','ladrillo',1,3]),loggias:[{...terraza(.5,3.2,1.05,{tone:'#e3cfb3',rail:'#6b4a3f'}),slots:vano(2.6)}],upper:[persiana(.17,1.5),persiana(.83,1.5)],...alero},
   1:{trim:'#f3e8d6',ground:[garaje(.25,3.4,humo),puerta(.52,1,negro),garaje(.78,3)],strips:[.03,.31,.69,.97].map(t=>[t,.8,'#c08a72','ladrillo',1,3]),loggias:[{...terraza(.5,3.2,1.05,{tone:'#e3cfb3',rail:'#6b4a3f'}),slots:vano(2.6)}],upper:[persiana(.17,1.5),persiana(.83,1.5)],...alero}}},{paso:3.15}),
 ...f(5251,pajizo,{
   18406:{5:{...p5251,ground:[garaje(.3,2.7),puerta(.72,1.2,humo,'luna')],dado:zocalo,upper:fila(2,hueco,1.3)},4:{...p5251,ground:[],dado:zocalo,upper:[]},3:{...p5251,ground:[garaje(.5,2.8)],dado:zocalo,upper:fila(2,hueco,1.1)},2:{...p5251,ground:[],dado:zocalo,upper:[]},
    1:{...p5251,ground:[pane(.2,1.6,'celosia',1.9,2.5,'#8a5542'),garaje(.6,2.8)],dado:zocalo,upper:[hueco(.18,1.2)]},0:{...p5251,ground:[pane(.5,1.9,'celosia',1.9,2.5,'#8a5542')],dado:zocalo,upper:[]},
    23:{...p5251,ground:[garaje(.2,2.7),puerta(.43,1.1,humo,'luna'),garaje(.8,2.7)],dado:zocalo,upper:fila(4,hueco,1.2),...alero},22:{...p5251,ground:[],dado:zocalo,upper:[]},21:{...p5251,ground:[puerta(.5,1)],dado:zocalo,upper:[hueco(.5,1.2)],...alero}},
   18405:{1:cierre(3.8),2:{...p5251}},18408:{1:cierre(3.8)},18410:{1:cierre(3.8)}},{paso:3.05}),
 ...f(5257,'#e6dfcf',{
   18422:{7:{tone:'#ecdfb0',trim:'#f6eecf',ground:[puerta(.2,.95,negro),reja(.55,1,blanco,'#e9e7df'),reja(.85,.7,blanco,'#e9e7df')],dado:['#c9a398',.75],overlays:[1,2].flatMap(n=>[[.32,.75,n*3.15+.9,1.2,'#e9dfb9','celosia'],[.72,.75,n*3.15+.9,1.2,'#e9dfb9','celosia']]),cap:antepecho('#ecdfb0',.4)},5:{upper:[]}},
   18421:{9:{tone:'#ecdfb0',trim:'#f6eecf',ground:[puerta(.3,.95,blanco),reja(.75,.95,blanco,'#e9e7df')],dado:['#c9a398',.75],boxes:[mirador(.5,4.3,.75,'#c08a72',1,1,'cerrada',3.4,'#b06f56')],cap:antepecho('#8d4a3f',.35)}}},{paso:3.15}),
 ...f(5258,'#b3b2ac',{18427:{14:{trim:'#e6e6e1',boxes:[mirador(.5,6.2,.7,'#e9e9e5',1,1,'galeria',5.3)],strips:[],overlays:[[.05,.55,3.2,3.1,'#c98f5c','ladrillo',.74],[.55,.6,3.2,3.1,'#c98f5c','ladrillo',.74],[.95,.5,3.2,3.1,'#c98f5c','ladrillo',.74]],cap:antepecho('#e6e6e1',.4)}},
   18428:{3:{tone:'#c4c3be',ground:[puerta(.5,1,negro)],overlays:[1,2].map(n=>[.5,.95,n*3.2+.8,1.4,'#8a7f74','celosia'])}}},{paso:3.2}),
 ...f(5259,'#d2ccbd',{18429:{2:{cap:antepecho('#c4bdad',.3)}}},{paso:3.75}),
 ...f(5261,'#cfa878',{18438:{8:{cap:antepecho('#c39a68',.3)}}},{paso:3.75}),
 // Terracotta flats with a bowed glazed centre between two balcony stacks.
 ...f(5260,'#d3a78b',{
   18435:{16:{trim:'#ecd9b8',belt:'#ecd9b8',ground:[],upper:[]},2:{trim:'#ecd9b8',belt:'#ecd9b8',ground:[garaje(.5,2.7,'#6c7073')],upper:[]},
    // La medianera al solar: chapa beis con sus juntas sobre un muro gris, sin ventanas.
    22:{finish:'chapaVertical',tone:'#d6c9a6',trim:'#d6c9a6',ground:[],upper:[],dado:['#aeaba4',4.2],patches:[7,9.8,12.6].map(y=>[.5,21.3,y,.05,'#b9ab86'])}},
   18433:{0:{trim:'#ecd9b8',belt:'#ecd9b8',ground:[puerta(.5,1,humo)],upper:[]}},
   18434:Object.fromEntries([2,3,4,5,6,7,8,9,10].map(i=>[i,{belt:'#ecd9b8',trim:'#ecd9b8',ground:[pane(.5,i===4?.3:.66,'luna',.55,2.6,'#4f5a62')],upper:[pane(.5,i===4?.3:.66,'luna',.55,2.6,'#4f5a62')]}])),
   18430:{0:{ground:[puerta(.5,1.7,negro,'luna',2.6)]}},
   18432:{1:{ground:[pane(.5,2.4,'galeria',1,2.6,'#5a646c')],upper:[balconera(.5,1.8)],belt:'#ecd9b8',rails:[[.5,2.8,.1,'ladrillo','#c98f72',2,9]]}},18431:{1:{ground:[pane(.5,2.4,'galeria',1,2.6,'#5a646c')],upper:[balconera(.5,1.8)],belt:'#ecd9b8',rails:[[.5,2.8,.1,'ladrillo','#c98f72',2,9]]}}
 },{paso:3.05}),
 ...f(5408,'#b9a288',{19206:{1:{finish:'ladrillo',trim:'#ded2bf',ground:[garaje(.07,2.6),puerta(.19,1.1,humo,'luna'),garaje(.32,2.8),luna(.46,2.4),garaje(.6,2.8),garaje(.82,3,'#6c7073')],dado:['#ececea',2.95],
    upper:[.06,.16,.44,.52,.6,.68].map((t,k)=>k%2?persiana(t,1.2):hueco(t,1.3)),loggias:[{...terraza(.28,4,1.05,{tone:'#a98c72',rail:'#8d4a3f'}),slots:vano(3)},{...terraza(.86,4.6,1.05,{tone:'#a98c72',rail:'#8d4a3f'}),slots:vano(3.4)}],cap:antepecho('#b98068',.7)}}},{paso:3.05}),
 ...f(5409,'#ddd3c0'),
 ...f(5433,'#c9ab88',{
   19276:{3:{finish:'ladrillo',trim:'#eadcc4',ground:[garaje(.25,2.8),garaje(.7,2.8)],upper:[balconera(.27,1.4),balconera(.73,1.4)],rails:[[.5,7.6,.95,'peto','#ece3d0']],shades:[[.5,7,1,'#9a5561',1,2,3]],cap:pretil('#5b4a40',.8)}},
   19277:{4:{finish:'ladrillo',trim:'#eadcc4',upper:[balconera(.2,1.4),balconera(.5,1.4),persiana(.87,1.15)],rails:[[.36,6,.95,'peto','#ece3d0']],shades:[[.36,5.4,1,'#9a5561',1,2,3]],cap:pretil('#5b4a40',.8)}},19274:{3:{ground:[]}}},{paso:3.05,alto:{19276:4,19277:4}}),
 ...f(5434,tostado,{19280:{
   14:{...p5434,ground:[hueco(.2,1.6),hueco(.55,1.6),hueco(.85,.9)],upper:[pane(.25,2.2,'galeria',.9,2.2,blanco),pane(.68,1.8,'galeria',.9,2.2,blanco)]},13:{trim:'#f0f1ef',tone:'#eceeed',ground:[puerta(.5,1.1,negro,'luna')],dado:[tostado,3,'ladrillo'],upper:[balconera(.5,1.6)],rails:[baranda(.5,2.8,.75,'#d5d9da')]},11:{tone:'#eceeed',ground:[]},
   20:{tone:'#eceeed',trim:'#f0f1ef',dado:[tostado,3,'ladrillo'],upper:[balconera(.3,1.6),balconera(.72,1.6)],rails:[baranda(.5,5.6,.8,'#d5d9da')]},19:{...p5434,upper:[pane(.3,1.8,'galeria',.9,2.2,blanco),pane(.74,1.4,'galeria',.9,2.2,blanco)]}}},{paso:3.05}),
 ...f(5435,'#ecdfae',{19284:{5:{trim:'#f3ead0',ground:[garaje(.12,3.2),puerta(.35,1.2,nogal),garaje(.58,2.9),puerta(.74,1),garaje(.9,2.8)],patches:[[.12,4.6,2.6,.42,'#8a867c','celosia'],[.9,3,2.6,.42,'#8a867c','celosia']],
    upper:[balconera(.1,1.5),balconera(.34,1.4,humo),hueco(.48,1.2,humo),balconera(.63,1.4,humo),balconera(.9,1.4)],rails:[baranda(.1,3.2,.6),[.5,10.4,.95,'ladrillo','#c08a72'],baranda(.9,3,.6)],...alero}}},{paso:3.05}),
]
