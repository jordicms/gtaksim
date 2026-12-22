import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,hueco,persiana,reja,balconera,fila,antepecho,celosia,blanco,humo,negro,plomo,nogal} from '../parcelasB2/fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Houses with their own ground at the edge of the town: Montevideo, the
// Marinus Rich farm, the huts on the Passeig and the two villas of Molinàs.
const f=catalogo(plantas)
const alero={teja:true,eave:.35},plana=antepecho('#f2f1ed',.35)
const nave=n=>({ground:fila(n,1.3,(t,w,c)=>hueco(t,w,c,1.2,2.2),'#cfd2d0'),...alero,eave:.2})
export const masies=[
 ...f(5656,'#efeeea',{
   20129:{1:{trim:'#f6f5f1',ground:[persiana(.16,1.2),balconera(.42,1.6),persiana(.67,1.2),hueco(.88,1)],...alero},2:{ground:[hueco(.5,1.1)],...alero},4:{ground:[puerta(.3,1,nogal),persiana(.72,1.3)],...alero}}},{paso:3,datum:[-1288.9,-255.4],sin:[20128,20130]}),
 ...f(5656,'#efeeea',{
   20128:{1:{ground:[garaje(.5,2.8,blanco)],...alero},0:{ground:fila(3,1.1),...alero}},20130:{2:{ground:[hueco(.5,1)],...alero}}},{paso:3,datum:[-1270.1,-274.9],sin:[20129]}),
 // CP 599 · the main house is a white flat-roofed porch, the sheds have tiles.
 ...f(599,'#f0efeb',{
   3606:{2:{trim:'#f7f6f2',ground:[pane(.3,2.2,'galeria',.5,2.4,humo),puerta(.66,1,humo),hueco(.87,.9)],cap:plana},0:{ground:fila(2,1.2),cap:plana},1:{ground:fila(2,1.1),cap:plana},3:{ground:fila(2,1.1),cap:plana}},
   3609:{2:{ground:[puerta(.5,1.8,plomo,'chapaVertical',2.5)],...alero,eave:.2},1:nave(7),3:nave(7),0:{ground:[],...alero,eave:.2}},
   3608:{1:nave(7),3:nave(7),2:{ground:[puerta(.5,1.8,plomo,'chapaVertical',2.5)],...alero,eave:.2},0:{ground:[],...alero,eave:.2}},
   3607:{0:nave(7),2:nave(7),1:{ground:[puerta(.5,1.8,plomo,'chapaVertical',2.5)],...alero,eave:.2},3:{ground:[],...alero,eave:.2}},
   3610:{5:{ground:fila(3,1.3),...alero},4:{ground:[puerta(.2,1.1,nogal),...[.5,.8].map(t=>hueco(t,1.2))],...alero}},
   3611:{1:{ground:[puerta(.25,1,nogal),hueco(.65,1.3)],...alero},3:{ground:fila(2,1.2),...alero}},3612:{}},{paso:3.1}),
 ...f(655,'#efeeea',{3626:{3:{ground:[hueco(.25,1.1,humo),puerta(.6,1,humo),hueco(.85,.9,humo)],cap:['ático',0,.3,'#a5584a']},0:{ground:fila(3,1.1,hueco,humo),cap:['ático',0,.3,'#a5584a']},1:{ground:[],cap:['ático',0,.3,'#a5584a']},2:{ground:fila(3,1.1),cap:['ático',0,.3,'#a5584a']}}},{paso:2.9}),
 ...f(656,'#efeeea',{3627:{0:{ground:[pane(.35,1.8,'galeria',.9,2.2,humo),puerta(.8,.95,humo)],...alero,eave:.2},1:{ground:fila(3,1.1,hueco,humo),...alero,eave:.2},2:{ground:[],...alero,eave:.2}},3628:{3:{ground:[garaje(.5,2,'#a9aba6')],...alero,eave:.2}}},{paso:2.8}),
 ...f(4718,'#e4c98a',{
   15832:{3:{trim:'#ecd8a8',ground:[hueco(.2,1.2,nogal),puerta(.5,1.1,nogal),hueco(.8,1.2,nogal)],upper:[hueco(.2,1.2,nogal),balconera(.5,1.2,nogal),hueco(.8,1.2,nogal)],...alero},5:{ground:[balconera(.5,1.6,nogal)],upper:[hueco(.5,1.2,nogal)],...alero},6:{ground:[puerta(.3,1.1,nogal),hueco(.72,1.1,nogal)],upper:fila(2,1.1,hueco,nogal),...alero},4:{ground:[hueco(.5,1.1,nogal)],upper:[hueco(.5,1.1,nogal)],...alero}},
   15830:{0:{ground:[garaje(.5,2.5,nogal)],...alero}},15831:{1:{ground:[hueco(.5,1.1,nogal)],...alero}}},{paso:3.1}),
 // CP 4869 · brick villa with a tiled roof and a small raised lantern.
 ...f(4869,'#b98e74',{
   16597:{2:{finish:'ladrillo',trim:'#ddd2c4',ground:[persiana(.3,1.4),hueco(.75,1.2)],upper:[hueco(.12,.5,humo,.7,2.2),persiana(.62,1.4)],...alero},0:{finish:'ladrillo',trim:'#ddd2c4',ground:[puerta(.5,1.1,nogal)],upper:fila(2,1.3,persiana),...alero},1:{finish:'ladrillo',trim:'#ddd2c4',ground:fila(3,1.2,persiana),upper:fila(3,1.2,persiana),...alero}},
   16598:{1:{tone:'#ddd2c4',ground:[balconera(.3,2),balconera(.7,2)],cap:['calado',0,.8,'#e9e4d8']},0:{tone:'#ddd2c4',ground:[],cap:['calado',0,.8,'#e9e4d8']},2:{tone:'#ddd2c4',ground:[],cap:['calado',0,.8,'#e9e4d8']}},16599:{},16596:{}},{paso:3.05}),
 // CP 542 is a bare concrete transformer hut; CP 543, the walls of an old tank.
 ...f(542,'#a39d92',{3596:{0:{ground:[puerta(.5,1.2,plomo,'chapaVertical',2)],cap:['ático',0,.18,'#b98a5c']},1:{ground:[],cap:['ático',0,.18,'#b98a5c']},2:{ground:[],cap:['ático',0,.18,'#b98a5c']},3:{ground:[],cap:['ático',0,.18,'#b98a5c']}}},{paso:2.4}),
 ...f(543,'#b3a897',{3597:{0:{ground:[]},1:{ground:[]},2:{ground:[]},3:{ground:[]}}},{paso:1.1})
]
