import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,celosia,antepecho,pretil,fila,blanco,negro,plomo,humo,nogal} from '../parcelasB2/fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Font Tallada, Font d'Arrufat and Font de la Teula: narrow village houses,
// one or two storeys, most with a lattice or a stepped parapet on the roof.
const f=catalogo(plantas)
const alero={teja:true,eave:.3}
const visera=(t,w,c='#c98a68')=>[t,w,.42,c,2.52,2.62]
const ciega={ground:[],upper:[]}
const cubo=(tone,q={})=>({...ciega,tone,...q})

export const arrufat=[
 // East side, from the Font Tallada corner towards the hill.
 ...f(4957,'#e8cbae',{16895:{2:{trim:'#f0cba4',dado:['#ae8474',.95],ground:[reja(.28,1.1),puerta(.84,.95,plomo)],cap:antepecho('#e8cbae',.45)},1:{trim:'#f0cba4',dado:['#ae8474',.95],ground:[persiana(.32,1),persiana(.47,1),puerta(.74,.95,nogal),reja(.9,1)],cap:antepecho('#e8cbae',.45)},0:cubo('#e8cbae',{dado:['#ae8474',.95],cap:antepecho('#e8cbae',.45)})}}),
 ...f(4958,'#e3d3d2',{16896:{0:{trim:'#ece0df',dado:['#5e6260',1.25],ground:[reja(.42,1.15,nogal),puerta(.82,.9,nogal)],cap:celosia('#f0e6e4',.8)}}}),
 ...f(4959,'#dbb08d',{16898:{3:{trim:'#e6c3a6',ground:[puerta(.17,1.05,plomo),reja(.64,1.05,'#5c6b58')],upper:[pane(.55,2.1,'galeria',.8,2.15,blanco)],shades:[[.55,2.5,.5,'#efe9dc',5.35,5.62]],cap:celosia('#d3a27c',.6)}}}),
 // CP 4960: the brick bay is the raised strip in front.
 ...f(4960,'#e9e4d6',{16901:{5:{dado:['#a98f74',.9,'mamposteria'],ground:[puerta(.24,1,humo),garaje(.7,2,'#5f86a4')],upper:[]}},16902:{},16903:{},16900:{1:{tone:'#a08268',finish:'ladrillo',trim:'#d8cbb8',ground:[persiana(.28,1.2),hueco(.72,1.2)],...alero}}},{alto:{16900:1}}),
 ...f(4961,'#f0efeb',{16904:{1:{trim:'#f6f5f1',dado:['#a9adb0',1],ground:[puerta(.16,1,plomo),reja(.66,1.4,blanco)],cap:celosia(blanco,.95)}}},{alto:{16904:1}}),
 ...f(4962,'#e3a890',{16906:{0:{trim:'#ebbba6',ground:[hueco(.07,.7,nogal),puerta(.27,.95,plomo),pane(.5,1.15,'media',.9,2.2,'#9a6a35'),pane(.8,1.45,'media',.9,2.2,'#9a6a35')],cap:antepecho('#c98a72',.35)},1:cubo('#efeeea')}}),
 ...f(4963,'#ecebe7',{16907:{1:{ground:[garaje(.5,2.4,'#6d7478','chapaVertical',2.45)],cap:antepecho('#ecebe7',.5)},3:cubo('#ecebe7')}}),
 ...f(4964,'#d9d5cc',{16908:{0:{trim:'#e4e0d7',ground:[puerta(.72,1,nogal),reja(.28,1.1)],upper:[balconera(.28,1.05,nogal),balconera(.72,1.05,nogal)],rails:[baranda(.28,1.35,.18,negro,'forja'),baranda(.72,1.35,.18,negro,'forja')],shades:[visera(.72,1.4)],cap:['ático',0,.75,'#b98a78']},2:cubo('#f0efeb')},
   16909:{5:{tone:'#f0efeb',ground:[garaje(.5,2.6,'#5c6166','chapaVertical'),],upper:[hueco(.3,1),hueco(.7,1)],cap:antepecho('#f0efeb',.6)},1:cubo('#f0efeb')}}),
]
export const arrufatOest=[
 // West side, from the open ground down to Font Tallada.
 ...f(4972,'#cfc6bd',{16924:{3:{trim:'#d9d1c8',dado:['#c49a90',1.5],ground:[reja(.27,1.5,negro),puerta(.57,.95,nogal),reja(.84,1.1,negro)],cap:antepecho('#cfc6bd',.7)}}}),
 // CP 4973 has two bare brick storeys over the old ground floor.
 ...f(4973,'#cb9684',{16925:{2:{finish:'ladrillo',trim:'#d9d0c0',belt:'#d9d0c0',dado:['#b9afa0',3.05],ground:[pane(.4,1.9,'media',.06,2.45,'#a06f3e'),hueco(.86,.6,nogal,1.1,2.2)],upper:[pane(.28,1.05,'media',.12,2.2,humo),pane(.72,1.05,'media',.12,2.2,humo)],cap:['ático',0,.7,'#d9d0c0']}}},{alto:{16925:3}}),
 ...f(4974,'#cbb78c',{16927:{3:{trim:'#d6c5a0',dado:['#b3a285',1.05,'mamposteria'],ground:[reja(.42,1.5,'#d8dadb',blanco),puerta(.86,.9,plomo)],cap:antepecho('#cbb78c',.5)}},16926:{}}),
 ...f(4975,'#a5766c',{16928:{7:{trim:'#b2877e',dado:['#e4e1da',.95],ground:[puerta(.17,1,plomo),reja(.58,1.2,blanco,blanco),puerta(.9,.85,plomo)],upper:[persiana(.32,1.5),persiana(.76,1.5)],cap:celosia('#b2877e',.6)}}}),
 ...f(4976,'#a9babd',{16929:{4:{trim:'#b8c6c8',dado:['#a8916c',1.05,'mamposteria'],ground:[reja(.42,1.45,negro),puerta(.85,.95,humo)],cap:celosia('#e6ebea',.85)}}}),
 ...f(4977,'#d7ab8d',{16931:{1:{trim:'#e2bda3',belt:'#c08d6e',ground:[pane(.23,2.6,'galeria',.06,2.5,humo),puerta(.62,.95,nogal),reja(.87,.95,negro)],upper:[persiana(.3,1.25),persiana(.8,1.1)],rails:[baranda(.3,1.7,.28,negro,'forja'),baranda(.8,1.5,.28,negro,'forja')],cap:pretil(negro,.85)},4:{tone:'#f0efeb',ground:fila(2,1),upper:fila(2,1)}},16930:{}}),
 ...f(4978,'#dcd2a6',{16933:{4:{trim:'#e2d69c',dado:['#b59a72',1.15],ground:[reja(.52,1.2,nogal),puerta(.91,.8,nogal)],cap:pretil(plomo,.8)},7:cubo('#dcd2a6')},16932:{}}),
 ...f(4979,'#efeeea',{16934:{7:{trim:'#8a4240',surround:'#8a4240',dado:['#8a4240',.5],ground:[garaje(.38,2.9,plomo),puerta(.84,.95,plomo)],cap:celosia('#f0efeb',.7)},8:cubo('#efeeea'),9:cubo('#efeeea',{cap:antepecho('#efeeea',.7)}),0:{ground:fila(2,1),upper:[]}}}),
]
export const teula=[
 // West side.
 ...f(4965,'#dcca8b',{16913:{3:{trim:'#e6d8a2',dado:['#b7ab93',1.1],ground:[puerta(.16,.95,blanco),reja(.62,1.4,blanco,blanco)],cap:['ático',0,.95,'#dcca8b'],overlays:[[.25,1.3,3.45,.5,'#8d8a80'],[.52,.5,3.45,.5,'#8d8a80'],[.8,1.3,3.45,.5,'#8d8a80']]},2:cubo('#efeeea',{cap:antepecho('#efeeea',.6)}),1:cubo('#efeeea')},16912:{}}),
 ...f(4966,'#c2a488',{16914:{13:{trim:'#d8c4ae',dado:['#b1a89b',.95],strips:[[.5,.3,'#e6ddcf',undefined]],patches:[[.25,5.2,3.95,1.75,'#eceae5'],[.75,5.2,3.95,1.75,'#eceae5']],ground:[puerta(.13,1,'#3f6f94'),reja(.33,1,negro),puerta(.58,.95,blanco),garaje(.82,2.4,'#8a8f92')],upper:[persiana(.13,1.7,'#6f5140'),persiana(.36,1.5,'#6f5140'),persiana(.63,1.5),hueco(.87,1.4)],cap:antepecho('#c2a488',.8)},11:cubo('#c2a488')}}),
 ...f(4967,'#ebe6da',{16915:{6:{trim:'#f1ede3',dado:['#b9aea0',.75],ground:[puerta(.2,1.05,'#8b7a45'),reja(.66,1.2,negro)],cap:antepecho('#ebe6da',.95)}}}),
 ...f(4968,'#d493a0',{16916:{6:{trim:'#dda3ae',ground:[puerta(.18,1.2,humo),reja(.7,1.1,negro)],cap:celosia('#a96a5c',.4)}}}),
 // CP 4969: a glazed brick bay flies over the dark tiled ground floor.
 ...f(4969,'#ddd3bd',{16917:{5:{dado:['#6f7276',2.9],ground:[puerta(.2,.75,blanco),puerta(.68,.95,'#d8d2c2')],upper:[],...alero},4:cubo('#ddd3bd')},16918:{},16919:{},16920:{2:{tone:'#d6c6a4',finish:'ladrillo',trim:'#e6dcc4',ground:[pane(.5,2.5,'galeria',.85,2.35,humo)],...alero}}}),
 ...f(4970,'#f0f0ed',{16921:{5:{trim:'#f7f6f3',dado:['#9fa5a9',.95],ground:[reja(.27,1.35,negro),puerta(.63,1,plomo),reja(.86,.85,negro)],shades:[visera(.63,1.3,'#eceae4')],cap:celosia(blanco,.95)}}}),
 // CP 4971: the red upper floor overhangs the footway side a little.
 ...f(4971,'#b4806f',{16922:{8:{trim:'#c08f7f',belt:'#a6766c',ground:[puerta(.12,.95,plomo),reja(.3,1.3,'#8a5a44'),reja(.68,1.5,'#8a5a44')],upper:[.07,.2,.31,.43,.57,.72,.9].map((t,k)=>k%3===1?persiana(t,1.2,'#e9dcc8'):hueco(t,k>4?1.7:1.1,'#8a5a30')),cap:['ático',0,.7,'#a97a70']},7:{trim:'#c08f7f',ground:[garaje(.5,1.5,humo)],upper:[hueco(.5,1.2,'#8a5a30')],cap:['ático',0,.7,'#a97a70']}},16923:{}}),
]
export const teulaEst=[
 ...f(5085,'#f0efeb',{17470:{0:{tone:'#a98f7a',trim:'#c4b09d',ground:[reja(.42,1.05,negro),puerta(.86,.95,nogal)],cap:['ático',0,1.05,'#f0efeb']},1:cubo('#f0efeb',{cap:['ático',0,1.05,'#f0efeb']})},17471:{1:cubo('#f0efeb'),2:cubo('#f0efeb')}}),
 ...f(5084,'#ddd1c1',{17469:{0:{trim:'#e7ddd0',dado:['#a9a39b',.95],ground:[reja(.3,1.5,negro),puerta(.67,.95,'#8a7a5c'),reja(.88,.95,negro)],cap:['ático',0,1,'#ddd1c1']},4:cubo('#d9d4ca')}}),
 ...f(5083,'#d6c184',{17468:{0:{trim:'#dcc074',dado:['#e2ddd2',.9],ground:[reja(.32,1.35,plomo),puerta(.8,1,'#b9a98a')],shades:[visera(.32,1.7),visera(.8,1.4)],cap:['ático',0,.95,'#d6c184']}}}),
 ...f(5082,'#dcd8da',{17467:{0:{trim:'#c9c4c6',ground:[puerta(.13,.85,plomo),reja(.48,1.3,negro),puerta(.86,.95,nogal)],upper:[pane(.4,1.2,'media',.85,2.2,'#a8a49c'),persiana(.68,1.2,'#e6dcc6')],...alero}}}),
 ...f(5081,'#dccb8c',{17465:{2:{trim:blanco,surround:blanco,dado:['#a8988a',.9],ground:[reja(.3,1.25,negro),puerta(.76,1.05,plomo)],cap:celosia('#96584a',.95)}},17466:{5:cubo('#d8d0bd',{ground:[hueco(.5,1.1)],upper:[hueco(.3,1.1),hueco(.7,1.1)]})}}),
 ...f(5090,'#e6e5e1',{17481:{2:{trim:'#c7c8c6',belt:'#a6abad',ground:[reja(.14,1.1),puerta(.36,.95,plomo),reja(.58,1.1),reja(.82,1.1)],upper:[.14,.36,.58,.82].map((t,k)=>k%2?persiana(t,1.05):hueco(t,1.05)),...alero},0:{trim:'#c7c8c6',belt:'#a6abad',ground:[.12,.3,.48,.66,.84].map((t,k)=>k===2?puerta(t,1,plomo):reja(t,1.1)),upper:[.12,.3,.48,.66,.84].map((t,k)=>k%2?persiana(t,1.05):hueco(t,1.05)),...alero},1:cubo('#e6e5e1',{belt:'#a6abad',upper:[]})},17482:{3:{tone:'#e8cba6',dado:['#aaa59b',1.05,'mamposteria'],ground:[puerta(.5,1,nogal,'arco')],cap:antepecho('#e8cba6',.4)},2:{tone:'#e8cba6',dado:['#aaa59b',1.05,'mamposteria'],ground:[]}}}),
]
// Corner of Font Tallada: two orange houses with a stone skirting, the pale
// curved block and the little grey workshop behind.
const naranja='#e8cba6',piedra=['#a9a59d',1.05,'mamposteria']
const casita=(g,q={})=>({tone:naranja,trim:'#f0cda0',dado:piedra,ground:g,cap:antepecho(naranja,.5),...q})
export const tallada=[
 ...f(5089,naranja,{17479:{17:casita([puerta(.7,.95,plomo,'arco')]),14:casita([reja(.5,1.1)]),1:casita([reja(.5,1.2)]),0:casita([]),13:casita([])},17480:{}}),
 ...f(5088,naranja,{17478:{16:casita([reja(.5,1.3)]),15:casita([puerta(.5,1,'#8b7a45','arco')]),8:casita([])}}),
 ...f(5087,'#e4dccd',{17474:{0:{finish:'ladrillo',trim:'#eee8db',ground:[pane(.13,1.2,'galeria',1.4,2.5,'#9fb4b8'),puerta(.42,1.5,humo,'luna'),hueco(.78,.8,humo,1.3,2.2)],upper:[pane(.13,1.2,'galeria',1,2.1,'#9fb4b8'),hueco(.6,1,humo),hueco(.78,1,humo),hueco(.93,.9,humo)],cap:antepecho('#e4dccd',.5)}},17475:{7:{finish:'ladrillo',ground:[hueco(.5,1,humo,1.3,2.2)],rows:[[hueco(.5,1.2,humo)],[pane(.5,3,'galeria',.7,2.5,'#6f8790')]]}},17477:{5:{finish:'ladrillo',ground:[garaje(.5,2.4,humo)],upper:[hueco(.5,1.2,humo)],cap:antepecho('#e4dccd',.5)}}}),
 ...f(5086,'#b8afa2',{17472:{3:{trim:'#a69d90',ground:[puerta(.2,1.05,nogal),garaje(.64,2.8,humo,'chapaVertical',2.5)],shades:[[.5,5.7,.55,'#b8afa2',3.0,3.12]],cap:['ático',0,.75,'#b9715f']},2:cubo('#c6bdae',{cap:antepecho('#c6bdae',.7)})}}),
 ...f(5076,'#ddcf9f',{17462:{4:{trim:'#eee7cf',ground:[puerta(.42,1.05,blanco),persiana(.8,1.1,'#9a7238')],cap:['ático',0,.25,'#a3a29b']},0:cubo('#ddcf9f'),3:cubo('#ddcf9f',{ground:[hueco(.5,1)]}),2:{ground:fila(2,1),upper:[]}}}),
 // CP 5075 is a store of bare concrete block.
 ...f(5075,'#b1aea6',{17461:{0:cubo('#b1aea6'),1:cubo('#b1aea6',{ground:[garaje(.5,1.3,'#c9cbca','chapaVertical',2.2)]}),2:cubo('#b1aea6'),3:cubo('#b1aea6'),7:cubo('#b1aea6'),5:cubo('#b1aea6')}}),
 ...f(5080,'#dcc3a0',{17463:{6:{trim:'#e6d2b4',ground:[hueco(.25,1.1,nogal),puerta(.62,1.05,nogal)],upper:[hueco(.3,1,nogal),hueco(.72,1,nogal)],...alero},3:{ground:[hueco(.3,1,nogal)],upper:[hueco(.25,1,nogal),balconera(.6,1.1,nogal),hueco(.85,.7,nogal)],...alero},2:{ground:fila(2,1.1,hueco,nogal),upper:fila(2,1.1,hueco,nogal),...alero}}}),
]
