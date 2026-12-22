import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,fila,vano,cierre,balcon,blanco,negro,plomo,humo,nogal,barro} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Strasse Bodolz, Il·lustració west and the first block of Desert and Oliveres.
const f=catalogo(plantas)
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const alero={teja:true,eave:.4}

// CP 5073: white flats with blue framed bays over a grey base.
const nata='#ebebe8',azul='#4f6b8c',zocalo=['#a3a4a2',2.95]
const modulos=(n,g,L)=>{
  const c=Array.from({length:n},(_,k)=>(k+.5)/n)
  return {trim:'#f5f5f2',ground:g,dado:zocalo,boxes:c.map(t=>mirador(t,3.1,.6,azul,1,3,'galeria',2.5)),upper:c.flatMap(t=>[hueco(t-2.7/L,1.1),persiana(t+2.7/L,1.1)]),cap:antepecho(nata,.45)}
}
const chaflan={tone:nata,trim:'#f5f5f2',upper:[pane(.27,1.7,'galeria',.08,2.4,blanco),persiana(.62,1.1),hueco(.85,1.1)],rails:[baranda(.27,2.3,.5,'#c9cdcf')],cap:antepecho(nata,.45)}
// CP 5145: balconies all along the white upper floors.
const p5145=(n,L)=>({trim:'#f1eee6',dado:['#e4e2db',2.95],upper:Array.from({length:n},(_,k)=>k%2?pane((k+.5)/n,1.5,'media',.08,2.35,blanco):balconera((k+.5)/n,1.6)),rails:[baranda(.5,L-.15,1,'#7f9a8f')],...alero})
// CP 5146 and 5156: red brick.
const p5146={finish:'ladrillo',trim:'#ddcba4',belt:'#ddcba4',cap:antepecho('#ddcba4',.4)},base5146=['#e6dcc0',2.95]
const p5156={finish:'ladrillo',trim:'#e6e4df',cap:antepecho('#b98270',.6)},base5156=['#dccaa8',2.95]
const galeria=(t,w=2.6)=>mirador(t,w,.6,'#ecebe7',1,3,'galeria',w-.5)
// CP 5155.
const trigo='#e2d0a0',p5155={trim:'#efe2bf',belt:'#efe2bf',cap:antepecho(trigo,.5)}
// CP 5152.
const teja='#dba27f'

export const bodolz=[
 ...f(5073,nata,{17453:{
   7:modulos(2,[garaje(.18,2.7),puerta(.5,1.2,humo,'luna'),garaje(.8,2.7)],17.8),6:modulos(3,[garaje(.08,2.8),garaje(.22,2.8),puerta(.38,1.2,humo,'luna'),garaje(.52,2.8),garaje(.68,2.8),puerta(.84,1.2,humo,'luna')],30.1),
   2:{...modulos(5,undefined,47.6),dado:undefined},4:{...modulos(2,undefined,22),dado:undefined},
   0:{ground:[],upper:[]},9:{...chaflan,ground:[garaje(.5,3)],dado:zocalo,rails:[]},5:{...chaflan,ground:[luna(.3,2.6),luna(.7,2.6)],dado:zocalo},1:{...chaflan,ground:[luna(.3,2.6),luna(.7,2.6)],dado:zocalo},8:{...chaflan,ground:[luna(.3,2.6),luna(.7,2.6)],dado:zocalo},3:{...chaflan}},
   17454:{10:{trim:'#f5f5f2',ground:[puerta(.5,1.3,humo,'luna')],dado:zocalo,upper:[hueco(.25,1.1),persiana(.75,1.1)],cap:antepecho(nata,.45)}}},{paso:3.05}),
 ...f(5127,'#e4e3dd',{17789:{2:{trim:'#e9e7e0',strips:[.03,.17,.31,.45,.59,.73,.97].map(t=>[t,.45,'#e9e7e0',undefined,0,2]),patches:[[.38,22,0,6,'#b58672','ladrillo']],ground:[puerta(.1,1.2,humo,'luna'),...[.24,.38,.52].map(t=>pane(t,2,'galeria',1,2.2,blanco)),pane(.85,5,'chapaVertical',.06,3.1,'#dcdad2')],upper:[.1,.24,.38,.52,.66].map(t=>pane(t,2,'galeria',.9,2.1,blanco)),cap:['ático',0,1,'#d9dcdc']},
    1:{ground:[],upper:[]},0:{ground:[puerta(.5,1.2)],upper:[],cap:['ático',0,1,'#d9dcdc']}},17788:{10:{ground:[.12,.3,.48,.66,.84].map(t=>pane(t,1.6,'galeria',2.3,3.1,'#8a8f92')),cap:['ático',0,1.1,'#d9dcdc']}}},{paso:3.5}),
 ...f(5128,'#ebe9e2',{17791:{0:{trim:'#f3f1ea',ground:[hueco(.1,1.2,'#7fa0b8'),puerta(.24,1.1,'#7fa0b8'),hueco(.4,1.2,'#7fa0b8'),garaje(.62,2.8),puerta(.8,1.1,negro),reja(.92,1.1)],dado:['#a3b7c4',3],patches:[.1,.33,.56,.79].map(t=>[t,2.2,3.35,2.7,'#c99f72','ladrillo']),upper:[.2,.43,.66,.9].map(t=>hueco(t,1.3)),...alero},1:{trim:'#f3f1ea',upper:[pane(.5,2.8,'galeria',.9,2.2,nogal)],...alero}},
   17790:{0:{ground:[garaje(.2,3),puerta(.45,1.1),garaje(.75,3)],cap:antepecho('#ebe9e2',.4)}}},{paso:3.15}),
 ...f(5129,'#bc8f76',{17795:{1:{finish:'ladrillo',trim:'#ebe7dc',upper:[pane(.28,1.7,'mallorquina',.75,2.3,'#a8745a'),pane(.72,1.7,'mallorquina',.75,2.3,'#a8745a')],strips:[[.5,5.6,'#ebe7dc',undefined,1,1]].slice(1),...alero}},17794:{3:{tone:'#ebe9e2',upper:[]}}},{paso:3.1}),
 ...f(5130,'#e8e3d6',{17796:{2:{trim:'#f1ede2',ground:[hueco(.2,1.3),puerta(.5,1.2),hueco(.8,1.3)],...alero}}},{paso:3.2}),
 ...f(5131,'#efeee9',{17798:{2:{trim:'#e6e3da',ground:[reja(.27,1.1,nogal),puerta(.72,1.5,'#a87448')],...alero,eave:.2}}},{paso:3.1}),
 ...f(5145,'#ece8dc',{17867:{17:{...p5145(6,21.2),ground:[garaje(.08,2.4,'#8fa9b8'),garaje(.24,2.4,'#8fa9b8'),puerta(.4,1.2,humo,'luna'),garaje(.55,2.4,'#8fa9b8'),garaje(.72,2.4,'#8fa9b8'),garaje(.89,2.4,'#8fa9b8')]},16:{...p5145(3,8.8),ground:[garaje(.25,2.6,'#8fa9b8'),puerta(.6,1.1)]},2:{ground:[],upper:[hueco(.5,1.2)]}},
   17866:{3:{...p5145(2,6.5),ground:[garaje(.5,2.8,'#8fa9b8')]}},17865:{2:{ground:[],upper:fila(2,1.1)},3:{ground:[],upper:[hueco(.5,1.1)]}}},{paso:3.05}),
 ...f(5146,'#b0796a',{17871:{12:{...p5146,ground:[garaje(.2,2.6,'#8fa9b8'),garaje(.55,2.6,'#8fa9b8'),puerta(.86,1.1,humo,'luna')],dado:base5146,upper:[]},1:{...p5146,ground:[garaje(.5,2.5,'#8fa9b8')],dado:base5146,upper:[]},0:{...p5146,ground:[],dado:base5146,upper:[]},11:{...p5146,ground:[],dado:base5146,upper:[]}},
   17873:{6:{...p5146,ground:[puerta(.3,1.2,humo,'luna'),garaje(.72,2.3,'#8fa9b8')],dado:base5146,upper:[]}},17872:{5:{...p5146,ground:[garaje(.5,2.5,'#8fa9b8')],dado:base5146,upper:[]}},
   17869:{1:{...p5146,ground:[balconera(.5,1.6)],upper:[balconera(.5,1.6)],rails:[baranda(.5,3.4,.3,negro,'barras',0)]},0:{...p5146,ground:[],upper:[]}},
   17874:{1:{...p5146,ground:[.13,.37,.63,.87].map((t,k)=>k%2?hueco(t,1.2):persiana(t,1.2)),upper:[.13,.37,.63,.87].map((t,k)=>k%2?hueco(t,1.2):persiana(t,1.2))},2:{...p5146,ground:[],upper:[]},0:{...p5146,ground:[],upper:[]}},
   17870:{1:{...p5146,ground:[.2,.5,.8].map((t,k)=>k%2?hueco(t,1.2):persiana(t,1.2)),upper:[.2,.5,.8].map((t,k)=>k%2?hueco(t,1.2):persiana(t,1.2))},2:{...p5146,ground:[],upper:[]}}},{paso:3.05}),
 ...f(5150,'#b98a78',{17888:{6:{finish:'ladrillo',trim:'#d8c7b3',ground:[puerta(.18,1,negro),garaje(.62,2.8,'#5b4a40')],dado:['#d3c8b6',2.95,'mamposteria'],upper:[persiana(.25,1.3),persiana(.7,1.5)],...alero},2:{finish:'ladrillo',trim:'#d8c7b3',ground:[puerta(.82,1,negro),garaje(.38,2.8,'#c9973f')],dado:['#d3c8b6',2.95,'mamposteria'],upper:[persiana(.3,1.4),persiana(.75,1.3)],...alero}}},{paso:3.25}),
 ...f(5151,'#eee1b4',{17891:{0:{ground:[garaje(.35,2.9,'#4a5648','chapaVertical',2.7)],...alero,eave:.2},5:{ground:[garaje(.6,2.9,'#4a5648','chapaVertical',2.7)],...alero,eave:.2}}},{paso:3.5}),
 ...f(5152,teja,{
   17899:{2:{ground:[],upper:[]},1:{trim:'#efc3a4',ground:[puerta(.3,1,nogal),garaje(.72,1.9)],upper:[hueco(.5,1.2)],cap:antepecho('#c98a68',.4)}},
   17892:{2:{trim:'#efc3a4',ground:[puerta(.5,1,nogal)],upper:[hueco(.5,1.2)],cap:antepecho('#c98a68',.4)},1:{trim:'#efc3a4',upper:[],cap:antepecho('#c98a68',.4)},0:{trim:'#efc3a4',upper:[]},14:{trim:'#efc3a4',upper:[],cap:antepecho('#c98a68',.4)}},
   17893:{1:{trim:'#efc3a4',tone:'#c08a72',finish:'ladrillo',ground:[balconera(.5,1.9)],rails:[baranda(.5,2.2,.12,negro,'forja',0,0)]}},17894:{1:{trim:'#efc3a4',tone:'#c08a72',finish:'ladrillo',ground:[balconera(.5,1.9)],rails:[baranda(.5,2.2,.12,negro,'forja',0,0)]}},
   17896:{1:{trim:'#efc3a4',tone:'#c08a72',finish:'ladrillo',ground:[balconera(.5,1.9)],upper:[balconera(.5,1.9)],rails:[baranda(.5,2.2,.12,negro,'forja')]}},
   17897:{0:{trim:'#efc3a4',ground:[puerta(.5,1.2,nogal,'arco')],upper:[]},8:{trim:'#efc3a4',ground:[garaje(.5,1.9,'#d9d6cb')],upper:[hueco(.5,1.3)],...alero},7:{ground:[],upper:[]},6:{ground:[],upper:[]}},
   17895:{15:{trim:'#efc3a4',ground:[garaje(.5,2.6,'#d9d6cb')],upper:[]},14:{trim:'#efc3a4',ground:[],upper:[],...alero},13:{trim:'#efc3a4',ground:[puerta(.5,1.1,nogal)],upper:[hueco(.5,1.3)],...alero}},
   17902:{1:{trim:'#efc3a4',tone:'#c08a72',finish:'ladrillo',ground:[pane(.27,1.9,'galeria',.85,2.3,blanco),balconera(.75,1.6)],upper:[balconera(.27,1.6),balconera(.75,1.6)],...alero}}},{paso:3.1}),
 ...f(5155,trigo,{
   17907:{0:{...p5155,ground:[puerta(.5,1.2,humo,'luna')],upper:[hueco(.5,1.2)]},7:{...p5155,ground:[garaje(.5,2.5)],upper:[]}},
   17909:{34:{...p5155,ground:[garaje(.5,2.5)],upper:[]},32:{...p5155,ground:[puerta(.5,1.2,humo,'luna')],upper:[persiana(.5,1.2)]},23:{...p5155,ground:[puerta(.5,1)],upper:[]}},
   17912:{0:{...p5155,ground:[luna(.5,1.5)],upper:[]},9:{...p5155,upper:[hueco(.3,1.2),persiana(.7,1.2)]},6:{...p5155,upper:[.08,.27,.67].map(t=>hueco(t,1.1))},7:{...p5155,upper:[]}},
   17908:{1:{...p5155,...cierre(3.4),ground:[pane(.5,2.6,'galeria',.75,2.55,blanco)],upper:[pane(.5,2.6,'galeria',.75,2.55,blanco)]}},17910:{1:balcon(3.4,trigo,'#4a5648')},17911:{1:balcon(2.6,trigo,'#4a5648')},17904:{1:{...p5155,ground:[pane(.5,2.2,'galeria',.75,2.45,blanco)],upper:[pane(.5,2.2,'galeria',.75,2.45,blanco)]}},
   17906:{1:balcon(2.7,trigo,'#4a5648')},17913:{1:cierre(2.3)},17914:{1:cierre(3.4)},17916:{1:{...cierre(3.4)}},17915:{3:{...p5155,ground:[garaje(.5,2)],upper:[]}}},{paso:3.05}),
 ...f(5156,'#b98270',{17917:{2:{...p5156,ground:[garaje(.07,2.7),puerta(.2,1.2,humo,'luna'),garaje(.33,2.7),garaje(.48,2.7),garaje(.63,2.7),puerta(.78,1.2,humo,'luna'),garaje(.91,2.7)],dado:base5156,boxes:[.12,.37,.63,.88].map(t=>galeria(t)),upper:[.02+.2,.27,.47,.53,.73,.78].map((t,k)=>k%2?persiana(t,1.1):hueco(t,1.1))},
   0:{...p5156,boxes:[.14,.4,.66,.9].map(t=>galeria(t)),upper:[.24,.3,.5,.56,.78].map((t,k)=>k%2?persiana(t,1):hueco(t,1))},1:{...p5156,ground:[garaje(.5,3)],dado:base5156,boxes:[galeria(.2),galeria(.8)],upper:[hueco(.5,1.2)]}}},{paso:3.05}),
 ...f(5247,'#d9bd86',{18396:{11:{ground:[pane(.16,1.6,'medioPunto',.06,2.65,'#f1ead6'),pane(.33,.5,'luna',1.9,2.4,'#6b5a45'),pane(.5,1.35,'medioPunto',.06,2.65,'#f1ead6'),pane(.67,1.35,'medioPunto',.06,2.65,'#f1ead6'),pane(.87,1.1,'medioPunto',.06,2.5,'#e9dcc0')],cap:antepecho('#d9bd86',1.1)}}},{paso:3.5}),
 ...f(5248,'#b6a18f',{18398:{9:{trim:'#d3c2b0',ground:[reja(.2,1.2,blanco,'#e9e7df'),reja(.56,1.1,blanco,'#e9e7df'),puerta(.87,.9,'#8f8d88')],dado:['#d6cbb8',.8,'mamposteria'],upper:[balconera(.27,1.15),balconera(.75,1.15)],rails:[baranda(.45,4.2,.7,'#c9b7a3')],cap:celosia('#d9a08c',.75)}}},{paso:3.35}),
 ...f(5249,'#cfd9e2',{18399:{3:{ground:[reja(.4,1.1,blanco,'#e9e7df'),puerta(.85,.95,blanco)],dado:['#4b4c50',1.6],cap:antepecho('#cfd9e2',1.1)}}},{paso:3.3}),
 ...f(5250,'#b98472',{18404:{2:{finish:'ladrillo',trim:'#eceae4',ground:[reja(.08,1.1,nogal),puerta(.2,1.1,nogal),...[.33,.46,.6,.74,.88].map(t=>reja(t,1.2,nogal))],dado:['#a8584f',3],patches:[[.5,20.1,0,.95,'#d6c6b2','mamposteria']],upper:[.1,.25,.4,.55].map(t=>pane(t,1.1,'mallorquina',.75,2.3,'#7a4c38')).concat([balconera(.8,1.4,nogal)]),rails:[baranda(.86,5.6,.9,'#eceae4','balaustre')],...alero},
   0:{finish:'ladrillo',trim:'#eceae4',ground:[reja(.2,1.3,nogal),puerta(.5,1.5,nogal),reja(.8,1.3,nogal)],dado:['#a8584f',3],patches:[[.25,4.2,0,.95,'#d6c6b2','mamposteria'],[.82,3.7,0,.95,'#d6c6b2','mamposteria']],upper:[balconera(.2,1.4,nogal),balconera(.5,1.4,nogal),balconera(.8,1.4,nogal)],rails:[baranda(.5,10.7,.9,'#eceae4','balaustre')],...alero},
   1:{finish:'ladrillo',trim:'#eceae4',ground:[reja(.5,1.2,nogal)],dado:['#a8584f',3],upper:[balconera(.5,1.4,nogal)],rails:[baranda(.5,2.4,.9,'#eceae4','balaustre')],...alero}}},{paso:3.3}),
]
