import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,blanco,negro,plomo,humo,nogal,barro} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Between Sequiota and Colón: Mestre Segarra, l'Estatut and their corners.
const f=catalogo(plantas)
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const paja='#e9dcc0',grana='#8d4a3f',naranja='#cc8a66',rosa='#ecc9b2',amarillo='#e8d6a4',hormigon='#d9d6ce',gris='#83878a'
const franjas=(n,L,c)=>Array.from({length:n},(_,k)=>[.5,L,(k+1)*3.05-.16,.3,c])
const teja={teja:true,eave:.42}
const col=(n,w=1.2,c=blanco,g=persiana)=>Array.from({length:n},(_,k)=>g((k+.5)/n,w,c))

// CP 5345. Cream walls between maroon bands above a dark mural.
const alto=(n,L)=>({trim:'#efe6d2',upper:col(n,1.25),patches:franjas(5,L,grana)})
const mural=['#4b5054',2.9]
// CP 5342. Glazed bays with a green parapet on a white tiled wall.
const verde='#9cc4ba',balcon5342=(t,w)=>({boxes:[mirador(t,w,.85,'#c9a98a',1,2,'galeria',w-.12)],patches:[1,2].map(n=>[t,w,n*3.1+.02,.02,verde])})
const blanco5342={trim:'#dfe2de',dado:['#c4c2bb',2.95],cap:antepecho('#eceeea',.35)}
// CP 5537. Dark grey body with white glazed bays under one eave.
const plomo5537={tone:gris,trim:'#c4c6c5',dado:['#b9bab7',.7],...teja,eave:.55}
const bahia=(w,n=1)=>({...plomo5537,ground:[hueco(.5,Math.min(1.6,w-.6),blanco,1.2,2.2)],boxes:[mirador(.5,w-.3,.7,gris,1,2,'cerrada',w-.75)]})

export const segarra=[
 ...f(5345,paja,{
   18988:{4:{...alto(5,18.3)},6:{ground:[]},7:{ground:[puerta(.5,.95,humo,'luna')],...alto(1,2.1)},5:{ground:[luna(.5,2.4)],dado:mural,...alto(1,3.8)}},
   18989:{3:{...alto(4,14.2)}},18977:{0:{...alto(3,11.9),loggias:[terraza(.18,2.6,1,{tone:'#d7bfa0',rail:'#e9dcc0',kind:'ladrillo'})],upper:[persiana(.52,1.3),persiana(.82,1.3)]}},
   18980:{0:{...alto(4,11.9),ground:[garaje(.18,3),puerta(.42,1.1,humo,'luna'),luna(.72,3.4)],dado:mural},10:{...alto(1,3.5),ground:[puerta(.5,1.1)]}},
   18984:{6:{...alto(1,2.8),ground:[puerta(.5,.95)]},7:{ground:[]},5:{...alto(1,3.7),ground:[puerta(.5,1)]}}
 },{paso:3.05}),
 ...f(5346,naranja,{18993:{6:{trim:'#e6a173',upper:[balconera(.13,1.15,humo),balconera(.87,1.15,humo),balconera(.69,1.15,humo),pane(.38,2.6,'lamas',.3,2.5,'#7d8184')],
   rails:[baranda(.13,1.7,.45),baranda(.87,1.7,.45),baranda(.69,1.6,.45)],cap:antepecho(naranja,.5)}}},{paso:3.15}),
 // Municipal building: board-marked walls and a single ribbon of glass.
 ...f(5353,hormigon,{
   19030:{6:{ground:[garaje(.72,2.6,humo,'chapaVertical',2.7)],patches:[[.5,10.1,3.55,.55,'#74787a','lamas']]},5:{ground:[],patches:[[.5,18.3,3.55,.55,'#74787a','lamas']]},4:{ground:[]},
    7:{ground:[pane(.5,10.4,'vitrinas',.75,3.1,'#454b50')]}},
   19023:{12:{ground:[puerta(.5,1.8,humo,'luna',2.6)],upper:[]},11:{ground:[],upper:[pane(.5,3.2,'lamas',2,3.1,'#74787a')]}},
   19028:{8:{ground:[pane(.5,8,'vitrinas',.75,3.1,'#454b50')]}},19032:{9:{ground:[puerta(.2,1.6,humo,'luna',2.6),pane(.62,6.8,'vitrinas',.75,3.1,'#454b50')],upper:[pane(.5,8,'lamas',2.2,3.1,'#74787a')]}},19031:{0:{ground:[]}}
 },{paso:4.15,alto:{19020:2,19022:2}}),
 ...f(5354,amarillo,{19038:{3:{trim:'#f3e3bb',ground:[pane(.24,2.1,'arco',.06,2.5,'#7a4a35'),pane(.43,2.1,'arco',.06,2.5,'#7a4a35'),puerta(.61,1.1,humo,'luna'),garaje(.84,2.9)],dado:['#dcc2c6',2.9],
   loggias:[terraza(.09,2.9,1.1,{tone:'#e3c27c'}),terraza(.62,2.7,1,{tone:'#e3c27c'})],upper:[persiana(.25,1.1),persiana(.4,1.1),hueco(.79,1.2),persiana(.93,1.1)],...teja}}},{paso:3.05}),
 ...f(5355,rosa,{19042:{
   8:{trim:'#d8b49c',upper:[.24,.33,.55,.64,.8].map(t=>persiana(t,1.2,'#a9826a')),loggias:[terraza(.09,4.3,1.15,{tone:rosa,rail:'#6d4b3f'}),terraza(.445,3.4,1.1,{tone:rosa,rail:'#6d4b3f'}),terraza(.92,4,1.1,{tone:rosa,rail:'#6d4b3f'})],cap:antepecho(rosa,.45)},
   7:{trim:'#d8b49c',ground:[puerta(.12,1.1,blanco,'luna'),pane(.36,1.5,'arco',.9,2.5,blanco,'#e9e6de'),pane(.6,1.5,'arco',.9,2.5,blanco,'#e9e6de'),garaje(.86,2.5)],dado:['#7e2e2e',2.9],upper:[persiana(.36,1.2,'#a9826a'),persiana(.55,1.2,'#a9826a')],
    loggias:[terraza(.85,3.4,1.15,{tone:rosa,rail:'#6d4b3f'})],shades:[[.85,3.3,1.1,'#b8392f',3,3]],cap:antepecho(rosa,.45)}}},{paso:3.05}),
 ...f(5357,'#e9e2cc',{19051:{4:{ground:[garaje(.53,2.4,'#6b4334')],dado:['#d3a590',.95],cap:antepecho('#ded6bd',.2)}}},{paso:3.55}),
 ...f(5524,'#b98068',{19724:{4:{finish:'ladrillo',trim:'#c98c6c',upper:[balconera(.25,1.3),balconera(.72,1.3)],rails:[baranda(.25,2.3,.85),baranda(.72,2.3,.85)],...teja}}},{paso:3.05}),
 ...f(5525,'#eee3b4',{19726:{15:{trim:'#f8f0cf',upper:[persiana(.07,1.1),persiana(.21,1.1),persiana(.39,1.2),persiana(.6,1.2),persiana(.77,1.3),persiana(.92,1.1)],cap:antepecho('#eee3b4',.4)}},
   19727:{1:{ground:[balconera(.5,1.5)],upper:[balconera(.5,1.5)],rails:[baranda(.5,3,.1,humo)]}},19728:{1:{ground:[balconera(.5,1.5)],upper:[balconera(.5,1.5)],rails:[baranda(.5,2.3,.1,humo)]}}},{paso:3.09}),
 ...f(5526,'#b06157',{
   19732:{0:{trim:'#ecdcc0',belt:'#ecdcc0',upper:[persiana(.3,1.3),persiana(.75,1.2)]},1:{trim:'#ecdcc0',belt:'#ecdcc0',upper:[persiana(.3,1.3),persiana(.75,1.3)]}},
   19733:{4:{trim:'#ecdcc0',belt:'#ecdcc0',ground:col(4,1.3),upper:col(4,1.3)},0:{belt:'#ecdcc0'}},
   19734:{21:{belt:'#ecdcc0',upper:[persiana(.08,1.1),persiana(.91,1.1)]},2:{belt:'#ecdcc0',upper:[persiana(.5,1.1)]}}
 },{paso:3.09,alto:{19732:5}}),
 ...f(5537,gris,{
   19776:{8:{...plomo5537,ground:[]},7:{...plomo5537,dado:undefined,upper:[hueco(.285,1),persiana(.66,1.2),persiana(.76,1.2)],boxes:[.115,.46,.915].map((t,k)=>mirador(t,k===2?3.3:4.5,.7,gris,1,2,'cerrada',k===2?2.8:3.9))}},
   19775:{11:{...plomo5537,ground:[]},10:bahia(4.9),9:{...plomo5537,ground:[pane(.5,1.5,'media',1.2,2.2,blanco)],upper:[pane(.5,2.2,'cerrada',.55,2.5,blanco)]},8:{...plomo5537,ground:[]},7:bahia(5),6:{...plomo5537,ground:[puerta(.5,1.2,blanco,'luna')],upper:[hueco(.5,1)]},5:bahia(5),
    4:{...plomo5537,ground:[garaje(.5,2.7,'#6c7073')],upper:[persiana(.5,1.4)]}}},{paso:3.05}),
 ...f(5538,'#ece7da',{19781:{3:{ground:[puerta(.5,1)],cap:antepecho('#ddd7c8',.3)}}},{paso:3.3}),
 ...f(5535,'#f1f0ec',{19773:{2:{trim:blanco,ground:[reja(.32,1.35,blanco),puerta(.78,.95,negro,'luna')],dado:['#a7a49d',2.95],upper:[pane(.62,1.2,'persiana',.55,2.35,'#c7c9c8')],cap:antepecho('#f1f0ec',.4)}}},{paso:3.25}),
 ...f(5536,'#dbb585',{19774:{6:{trim:'#f0dfc0',ground:[garaje(.36,3.1,'#6a412b','portal',2.75),reja(.85,1.1,blanco,'#e9e7df')],surround:'#f0ead9',cap:antepecho('#dbb585',.45)}}},{paso:3.4}),
 // The villa behind its hedge. Cream corner tower over a low arcade.
 ...f(5339,'#b9bfb0',{
   18961:{6:{tone:'#ece6d3',trim:'#5b5f5c',ground:[puerta(.16,1.1,nogal),pane(.45,1.6,'arco',.4,2.4,'#7b8a72'),pane(.76,1.6,'arco',.4,2.4,'#7b8a72')],upper:col(4,1.05,'#6b4638'),teja:true,eave:.3},
    5:{tone:'#ece6d3',ground:[hueco(.3,1.2),hueco(.7,1.2)],upper:col(3,1.1,'#6b4638')},7:{tone:'#ece6d3',upper:[pane(.5,1,'media',.9,2.2,'#6b4638')]}},
   18964:{16:{tone:'#ece6d3',ground:[pane(.2,1.6,'arco',.06,2.4,'#8c9a80'),pane(.5,1.6,'arco',.06,2.4,'#8c9a80'),pane(.8,1.6,'arco',.06,2.4,'#8c9a80')],patches:[[.5,9.6,2.95,.2,barro]],teja:true,eave:.35},14:{tone:'#ece6d3',ground:[puerta(.2,1.1,nogal),hueco(.45,1.3),hueco(.72,1.3)],cap:antepecho('#8b8f88',.35)}}
 },{paso:3.25}),
 ...f(5342,'#edefeb',{18970:{
   11:{...blanco5342,ground:[garaje(.3,2.9,'#d8d9d6'),puerta(.75,1.1,plomo,'luna')],upper:[persiana(.25,1.2),persiana(.72,1.2)]},10:{...blanco5342,ground:[hueco(.5,1.6,blanco,1)],...balcon5342(.5,3.4)},
   8:{...blanco5342,ground:[garaje(.5,3.2,'#d8d9d6')],upper:[persiana(.3,1.2),hueco(.72,1.2)]},7:{...blanco5342,ground:[hueco(.5,1.8,blanco,1)],...balcon5342(.62,3.6)},
   6:{...blanco5342,ground:[hueco(.5,1.6,blanco,1)],...balcon5342(.47,3.3)},5:{...blanco5342,ground:[puerta(.5,1,plomo,'luna')],upper:[hueco(.5,1.1)]},
   4:{...blanco5342,dado:undefined,boxes:[mirador(.15,2.9,.85,'#c9a98a',1,2,'galeria',2.75),mirador(.58,3.3,.85,'#c9a98a',1,2,'galeria',3.15)],upper:[persiana(.88,1.2),hueco(.36,1)]}}},{paso:3.1}),
]
// Western pavement of l'Estatut, against the blocks already closed by B4.
const estatutBow=(id,i,L,c)=>({[id]:{[i]:{ground:[],upper:[persiana(.5,1.5)],rails:[baranda(.5,L-.1,.1,negro)],tone:c}}})
export const estatutPonent=[
 ...f(5519,'#e3d5b8',{19686:{1:{tone:grana,ground:[pane(.5,3,'cerrada',.55,2.5,blanco)],upper:[pane(.5,3,'cerrada',.55,2.5,blanco)]}},19685:{1:{tone:grana,ground:[pane(.5,3,'cerrada',.55,2.5,blanco)],upper:[pane(.5,3,'cerrada',.55,2.5,blanco)]}},
   19687:{3:{ground:[garaje(.5,3)],dado:['#8d4a3f',2.95],upper:[]},1:{ground:[puerta(.3,1.1,humo,'luna'),luna(.72,1.8)],dado:['#8d4a3f',2.95],upper:[]}},19688:{}},{paso:3.05,tonos:{19687:'#e3d5b8',19688:'#e3d5b8'}}),
 ...f(5539,amarillo,{19784:{0:{trim:'#f6e9c4',ground:[puerta(.2,.95,nogal),garaje(.65,2.6,nogal)],upper:[hueco(.28,1.2,humo),hueco(.72,1.2,humo)],...teja,eave:.32}}},{paso:3.3}),
 ...f(5540,'#aeb0ae',{19786:{1:{trim:'#d5d6d2',rows:[[balconera(.5,2.2)],[balconera(.5,2.2)],[balconera(.5,2.2)],[pane(.3,1.5,'arco',.5,2.6,blanco),pane(.7,1.5,'arco',.5,2.6,blanco)]],rails:[baranda(.5,4.7,.16,negro)],cap:antepecho('#aeb0ae',.35)}},19787:{},19788:{}},{paso:3.05,alto:{19786:5},tonos:{19787:'#d9d6cc',19788:'#d9d6cc'}}),
 ...f(5542,'#a9c39b',{19791:{0:{trim:'#e8ecdf',ground:[puerta(.25,.95,nogal),reja(.7,1.4,blanco)],dado:['#c3b79c',.9],cap:antepecho('#a9c39b',.35)}}},{paso:3.45}),
 ...f(5543,'#e6d5a2',{19796:{0:{trim:'#f5e6b8',ground:[puerta(.22,.95,nogal),garaje(.66,2.3,'#8c7a63')],dado:['#b49a66',.9],boxes:[mirador(.55,3.6,.7,'#e6d5a2',1,1,'cerrada',3)],cap:antepecho('#e6d5a2',.45)}}},{paso:3.25}),
 ...f(5544,'#eceae4',{19799:{2:{ground:[puerta(.5,1,humo,'luna')],upper:[persiana(.5,1.15,'#c5c3bb')],dado:['#a09a92',2.95,'laja']},1:{ground:[garaje(.45,2.5,'#e3d9bf')],dado:['#a09a92',2.95,'laja'],upper:[]}},19800:{1:{trim:'#dedbd2',ground:[pane(.5,2.9,'galeria',.55,2.55,blanco)],upper:[pane(.5,2.9,'galeria',.55,2.55,blanco)]}}},{paso:3.1}),
 ...f(5545,'#e3c98f',{19803:{0:{ground:[puerta(.5,1,nogal)],dado:['#a09a92',2.95,'laja'],upper:[persiana(.5,1.1)]}},19805:{0:{trim:'#c9a98a',ground:[luna(.5,2.2,negro)],dado:['#a09a92',2.95,'laja'],boxes:[mirador(.5,3,.75,barro,1,1,'cerrada',2.3,'#b06a55')],shades:[[.5,3.3,1.3,'#efeadb',0,0]],cap:pretil(plomo,.7)}}},{paso:3.2,alto:{19803:2}}),
 ...f(5546,'#e8d8a4',{19807:{1:{trim:'#d3a03f',ground:[reja(.3,1,nogal),puerta(.75,.95,negro)],dado:['#cba868',1.1],boxes:[mirador(.4,2.9,.6,'#d8b87c',1,1,'persiana',1.9)],cap:antepecho('#e8d8a4',.45)},2:{ground:[puerta(.5,.95,negro)],dado:['#cba868',1.1],cap:antepecho('#e8d8a4',.45)}}},{paso:3.2}),
 ...f(5547,'#e8d8a4',{19810:{1:{trim:grana,upper:[balconera(.3,1.2,nogal,'cerrada'),balconera(.72,1.2,nogal,'cerrada')],rails:[baranda(.5,4.6,.16,negro)],patches:[[.5,5,6.1,.24,grana],[.5,5,9.2,.24,grana]],cap:antepecho('#e8d8a4',.45)}}},{paso:3.15,alto:{19810:3}}),
]
