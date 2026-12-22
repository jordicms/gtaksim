import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,blanco,negro,plomo,humo,nogal} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Avinguda de Castelló, west pavement, from García Sangüesa to Dolors and
// the corner of Mestre Cubells.
const f=catalogo(plantas)
const ladrillo='#b98068',caña='#cda77c',crema='#efe5cd',gris='#a4adb3',azul='#3f78b5'
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)

// Two columns of recessed balconies with ochre jambs and glass fronts.
const hondo=t=>({...terraza(t,2.5,.85,{tone:'#d9a24b',kind:'mate',rail:'#bccacd'}),slots:[[.5,1.7,.13,2.25,'galeria','#f3f3f0']]})
const cubells5239={tone:gris,trim:'#b9b3a8',dado:[azul,3.02],cap:antepecho('#b0483b',.34)}
const ventanas=(n,w=1.15,c=blanco)=>Array.from({length:n},(_,k)=>persiana((k+.5)/n,w,c))

export const castelloOest=[
 ...f(5239,gris,{
   18359:{1:{...cubells5239,ground:[luna(.3,1.5,'#e9eef0'),luna(.72,1.5,'#e9eef0')],upper:ventanas(2)},2:{...cubells5239,ground:[puerta(.28,1.1,humo,'luna'),luna(.7,1.4,'#e9eef0')],upper:[persiana(.5,1.5)]}},
   18360:{3:{...cubells5239,ground:[luna(.13,2.2,'#e9eef0'),garaje(.38,2.6),puerta(.55,1.1,humo,'luna'),garaje(.8,2.7)],upper:ventanas(5)},
    1:{...cubells5239,upper:[persiana(.5)]},2:{...cubells5239,ground:[puerta(.2,1,'#e8edf0'),garaje(.65,2.6)],upper:[]},6:{...cubells5239,ground:[puerta(.3,1,'#e8edf0'),reja(.72,1)],upper:[persiana(.5,1.4)]}},
   18358:{1:{...cubells5239,upper:ventanas(2,1.3)}}
 },{paso:3.05,alto:{18359:5}}),
 ...f(5240,'#aab4ba',{18364:{5:{trim:blanco,frame:blanco,ground:[puerta(.27,1.05,negro),reja(.74,1.25)],dado:['#8d979d',.9],
   upper:[pane(.74,.95,'media',1.02,2.24,blanco)],boxes:[mirador(.27,2.3,.5,'#f3f3ef',1,1,'cerrada',1.75)],ledges:[[.74,1.35,5.62,.13,.33,'#b2664a']],
   cap:pretil('#dfe3e4',.72)}}},{paso:3.25}),
 ...f(5241,'#efd696',{18366:{
   8:{trim:'#f6ecd0',frame:'#f6ecd0',brow:'#f6ecd0',upper:[balconera(.24,1.1,nogal),balconera(.72,1.1,nogal)],rails:[baranda(.24,1.9,.55,negro,'forja'),baranda(.72,1.9,.55,negro,'forja')],
    patches:[[.5,5.98,3.38,.12,'#f6ecd0']],cap:antepecho('#efd696',.5),crown:[2.6,.62,'#f6ecd0']},
   7:{trim:'#f6ecd0',frame:'#f6ecd0',brow:'#f6ecd0',ground:[puerta(.34,1.1,nogal),reja(.76,.7,blanco,'#e9e7df')],dado:['#c9b27c',.85],upper:[balconera(.5,1.05,nogal)],rails:[baranda(.5,1.7,.5,negro,'forja')],cap:antepecho('#efd696',.5)},
   9:{ground:[]},11:{ground:[]}}},{paso:3.4}),
 ...f(5373,'#f0f1ef',{
   19090:{1:{trim:'#e2e3e0',upper:[.1,.19,.36,.45,.62,.71,.88].map(t=>pane(t,1.05,'persiana',.9,2.25,'#7a4f39')),cap:antepecho('#f0f1ef',.6)},
    2:{trim:'#e2e3e0',upper:[balconera(.3,1.5,'#7a4f39'),persiana(.78,1,'#7a4f39')],bows:[[.36,3.3,1.15,.5,'ciego',1,9,'#f4f5f3']],cap:antepecho('#f0f1ef',.6)}},
   19091:{5:{trim:'#e2e3e0',ground:[puerta(.5,1.2,'#7a4f39','luna')],upper:[persiana(.27,1,'#7a4f39'),persiana(.73,1,'#7a4f39')]}}
 },{paso:3.08}),
 ...f(5374,'#f1f2f0',{19095:{2:{trim:blanco,upper:[pane(.47,3.3,'media',.08,2.45,negro)],rails:[baranda(.47,3.5,.1,'#c4d0d2','mate')],cap:antepecho(blanco,.4)}}},{paso:3.4}),
 ...f(5375,'#cfe0cf',{19098:{2:{trim:'#f3f4ec',frame:'#f3f4ec',surround:'#f3f4ec',ground:[pane(.3,1.95,'arco',.06,2.85,nogal),pane(.75,1.15,'arco',.95,2.6,'#e6e6dc',negro)],dado:['#a7a091',.95,'laja'],
   upper:[balconera(.27,1.05,blanco,'cerrada'),pane(.74,1.05,'cerrada',.75,2.35,blanco)],rails:[baranda(.27,1.75,.45,negro,'forja'),baranda(.74,1.3,.12,negro)],teja:true,eave:.3}}},{paso:3.65,alto:{19098:2}}),
 ...f(5376,'#e8cc84',{19102:{6:{trim:'#f3ddb0',frame:'#8a5c3c',upper:[balconera(.24,1.05,nogal,'cerrada'),balconera(.72,1.05,nogal,'cerrada')],rails:[baranda(.24,1.65,.5,negro,'forja'),baranda(.72,1.65,.5,negro,'forja')],cap:antepecho('#e8cc84',.45)}}},{paso:3.4}),
 ...f(5377,'#efdcae',{19103:{4:{trim:'#fbf3dd',frame:'#fbf3dd',upper:[balconera(.27,1,blanco,'cerrada'),balconera(.73,1,blanco,'cerrada')],rails:[baranda(.5,4,.62,negro,'forja')],cap:antepecho('#efdcae',.42),crown:[1.9,.5,'#fbf3dd']}}},{paso:3.4}),
 ...f(5378,'#f3f3f0',{19107:{4:{ground:[puerta(.5,.95,negro,'luna')]},
   3:{ground:[luna(.5,2.4)],loggias:[hondo(.5)]},2:{loggias:[hondo(.53)]}}},{paso:3.1}),
 ...f(5379,'#f1f2f1',{
   19113:{9:{trim:blanco,upper:[pane(.5,5.9,'cerrada',.55,2.75,'#fafaf7')],cap:celosia('#eceae2',.7)},
    10:{trim:blanco,ground:[garaje(.17,2.7),puerta(.31,1),garaje(.52,3,'#a7abad'),garaje(.83,3.2,'#a7abad')],dado:['#8d8f8e',2.95,'laja'],upper:[pane(.72,8.6,'cerrada',.55,2.75,'#fafaf7'),hueco(.12,1.3),hueco(.27,1.3),persiana(.4,1.3)],cap:celosia('#eceae2',.7)}},
   19111:{3:{tone:'#e5e3dc',ground:[garaje(.35,2.8),garaje(.75,2.6)],cap:antepecho('#d9d5ca',.3)}}},{paso:3.25}),
 ...f(5393,'#efe6d2',{19155:{5:{trim:'#f6f1e2',upper:[persiana(.25,1.25)],boxes:[mirador(.72,2.65,.55,ladrillo,1,1,'cerrada',1.85,ladrillo)],teja:true,eave:.22}}},{paso:3.3}),
 ...f(5394,'#c4cfd6',{19158:{3:{trim:'#dfe5e8',ground:[puerta(.36,1.05,'#6f2b26'),garaje(.76,1.9,'#8b9195','tijera')],dado:['#4f5558',1.05],upper:[balconera(.27,1.35,blanco,'cerrada'),balconera(.72,1.35,blanco,'cerrada')],
   rails:[baranda(.5,4.7,.68,'#8f3a31')],cap:celosia(ladrillo,.8)}}},{paso:3.35}),
 ...f(5395,'#eeeade',{19162:{2:{trim:blanco,upper:[pane(.1,.55,'media',.9,2.25,blanco),pane(.9,.55,'media',.9,2.25,blanco)],bows:[[.5,2.7,.95,.5,'oriel',1,9,blanco]],cap:antepecho('#eeeade',.5)}}},{paso:3.05}),
 ...f(5396,caña,{19165:{7:{finish:'ladrillo',trim:'#e6d9bd',upper:[persiana(.35,1.5)],loggias:[terraza(.81,1.9,.95,{tone:caña})].map(q=>({...q})),cap:antepecho(caña,.5)}}},{paso:3.05}),
 ...f(5397,caña,{19167:{9:{finish:'ladrillo',trim:'#e6d9bd',upper:[persiana(.22,1.25),persiana(.68,1.5)],cap:antepecho(caña,.5)},
   8:{finish:'ladrillo',trim:'#e6d9bd',ground:[puerta(.5,1.3,humo,'luna')],loggias:[terraza(.5,2.9,1.05,{tone:caña})],cap:antepecho(caña,.5)}}},{paso:3.05}),
 ...f(5398,'#e3c275',{19170:{14:{trim:'#ecd596',ground:[reja(.27,1.05,nogal),puerta(.62,.85),puerta(.86,.8)],dado:['#b98f3a',.8],patches:[[.5,4.38,3.42,3.35,'#c9c6b6','sillar']],
   upper:[pane(.27,1.05,'medioPunto',.08,2.6,blanco),pane(.73,1.05,'medioPunto',.08,2.6,blanco)],rails:[baranda(.5,3.95,.62,negro,'forja')],teja:true,eave:.35}}},{paso:3.4}),
 ...f(5399,'#ece3c0',{19173:{7:{trim:'#fbf7e6',frame:'#fbf7e6',upper:[pane(.27,.95,'medioPunto',.08,2.6,blanco),pane(.73,.95,'medioPunto',.08,2.6,blanco)],rails:[baranda(.5,2.95,.66,negro,'forja')],slab:'#ece3c0',teja:true,eave:.28}}},{paso:3.4}),
 ...f(5400,'#c98556',{
   19174:{0:{finish:'ladrillo',trim:'#d99a6c',ground:[garaje(.25,3.3,'#3c4043'),garaje(.72,3.3,'#3c4043')],dado:['#4a4b4d',2.95],upper:[persiana(.2,1.3),persiana(.52,1.3),persiana(.83,1.3)]}},
   19176:{1:{finish:'ladrillo',ground:[garaje(.5,3,'#3c4043')],dado:['#4a4b4d',2.95],upper:[persiana(.5,1.6)]}},
   19177:{19:{finish:'ladrillo',ground:[],dado:['#4a4b4d',2.95],upper:[persiana(.5,1.1)]},16:{finish:'ladrillo',ground:[puerta(.5,1.2,'#3c4043','luna')],dado:['#4a4b4d',2.95],upper:[persiana(.5,1.2)]},
    13:{finish:'ladrillo',ground:[garaje(.5,2.8,'#3c4043')],dado:['#4a4b4d',2.95],upper:[]},14:{finish:'ladrillo',ground:[],dado:['#4a4b4d',2.95],upper:[persiana(.5,1.1)]},9:{finish:'ladrillo',ground:[luna(.5,2.4)],dado:['#4a4b4d',2.95],upper:[persiana(.5,1.3)]}},
   ...Object.fromEntries([[19178,1],[19180,1],[19181,1],[19182,1]].map(([id,i])=>[id,{[i]:{tone:'#efefeb',ground:id===19181?[]:[garaje(.5,id===19182?3.6:2.7,'#3c4043')],dado:id===19181?undefined:['#4a4b4d',2.95],
    upper:[pane(.5,id===19182?3.7:2.6,'lamas',.2,2.75,'#fbfbf8')]}}]))
 },{paso:3.05,tonos:{19178:'#efefeb',19180:'#efefeb',19181:'#efefeb',19182:'#efefeb'},alto:{19178:4,19180:4,19182:4}}),
]
