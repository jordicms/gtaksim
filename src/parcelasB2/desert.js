import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,persiana,hueco,balconera,reja,baranda,mirador,terraza,celosia,antepecho,pretil,fila,vano,cierre,balcon,blanco,negro,plomo,humo,nogal,barro} from './fincas.js'
import {pane} from '../parcelasB3/casas.js'

// Desert, Il·lustració, Castelló and the blocks towards Pere el Ceremoniós.
const f=catalogo(plantas)
const luna=(t,w,c=humo)=>pane(t,w,'luna',.06,2.6,c)
const alero={teja:true,eave:.45}
const en=(ids,g)=>Object.fromEntries(ids.map(([id,...a])=>[id,g(...a)]))

// CP 5124: white bays and chamfers over brown brick walls.
const cal='#e8e5dc',pardo='#b1896f'
const m5124=(...t)=>({finish:'ladrillo',trim:'#dfd9cc',upper:t.map((x,k)=>k%2?persiana(x,1.2):hueco(x,1.3)),cap:antepecho(cal,.45)})
const claro=(...t)=>({tone:cal,trim:'#f3f1ea',upper:t.map(x=>pane(x,1.9,'galeria',.85,2.25,blanco)),cap:antepecho(cal,.45)})
const tira=(edge,w,k)=>({[edge]:{trim:'#f3f1ea',...(k?cierre(w):balcon(w,cal,'#7d8488'))}})

// CP 5126: long beige block with brown-capped bays above a closed base.
const arena='#dcc9a8',tapa='#a0755f'
const p5126={trim:'#ecdfc6',cap:antepecho(tapa,.6)}
const tramo=(n,puertas=[])=>({...p5126,ground:puertas,upper:n?fila(n,1.15):[]})
const bay=w=>cierre(w,blanco,{belt:tapa,trim:'#ecdfc6',cap:antepecho(tapa,.35)})

// CP 5137 and 5138.
const miel='#e3cfa4',caldera='#c08468',gris='#b3a898',granate='#9a5a4e'
const p5137={trim:'#efe2c4',cap:antepecho(miel,.5)}
const p5138={finish:'ladrillo',trim:'#cfc6b6',...alero}
const t5138=(t,w)=>({...terraza(t,w,1.05,{tone:'#cbbfae',rail:granate}),slots:vano(w-.6)})

export const desert=[
 ...f(5124,pardo,{
   17715:{1:m5124(.24,.46,.61)},17716:{6:m5124(.226,.363,.42,.56,.83),0:claro(.5),14:m5124(.165,.44,.6,.665,.83),4:claro(.5),1:{tone:cal,cap:antepecho(cal,.45)},5:{tone:cal,cap:antepecho(cal,.45)},
    3:{...m5124(.1,.3,.5,.7,.9),ground:[garaje(.2,3),garaje(.5,3),garaje(.8,3)],dado:['#c5b7cb',2.9]},2:{...claro(.5),ground:[puerta(.5,1.3,humo,'luna')],dado:['#c5b7cb',2.9]}},
   17712:{12:m5124(.46,.62),11:m5124(.3,.7),10:claro(.5),8:m5124(.52,.76),7:m5124(.14),6:m5124(),5:m5124(.3,.72),9:claro(.25,.72)},
   17717:{1:{...cierre(3.8)},2:{trim:'#f3f1ea',ground:[pane(.27,3,'galeria',.85,2.35),pane(.73,3,'galeria',.85,2.35)],upper:[pane(.27,3,'galeria',.85,2.35),pane(.73,3,'galeria',.85,2.35)]},3:cierre(3.8)},
   17724:{1:cierre(3.4),2:{trim:'#f3f1ea',ground:[pane(.27,3,'galeria',.85,2.35),pane(.73,3,'galeria',.85,2.35)],upper:[pane(.27,3,'galeria',.85,2.35),pane(.73,3,'galeria',.85,2.35)]},3:cierre(4.4)},
   17705:{1:cierre(3.3),2:cierre(3.7)},17729:{1:cierre(3.9),2:cierre(3.1)},17708:tira(2,2.9,0),17709:tira(2,3,1),
   ...en([17711,17710,17707,17706,17704,17731,17730,17728,17727,17718,17719,17720,17721,17722,17723,17725,17726].map((id,k)=>[id,1,3,k%3===1]),tira)
 },{paso:3.05,tonos:Object.fromEntries([17704,17705,17706,17707,17708,17709,17710,17711,17717,17718,17719,17720,17721,17722,17723,17724,17725,17726,17727,17728,17729,17730,17731].map(i=>[i,cal]))}),
 ...f(5125,'#e6e3da',{
   17750:{0:{},15:{upper:[.2,.5,.8].map(t=>hueco(t,1.3)),cap:antepecho('#e6e3da',.4)},12:{ground:[],dado:['#4c4a48',2.9],upper:[persiana(.5,1.3)],cap:antepecho('#e6e3da',.4)},11:{ground:[puerta(.7,1.1,humo,'luna')],dado:['#4c4a48',2.9],upper:[persiana(.35,1.2),hueco(.75,1.1)],cap:antepecho('#e6e3da',.4)},
    14:{ground:[luna(.5,2.8)],dado:['#4c4a48',2.9],upper:[pane(.5,2.4,'cerrada',.8,2.3,blanco)],cap:antepecho('#e6e3da',.4)},13:{ground:[luna(.5,2.4)],dado:['#4c4a48',2.9],upper:[pane(.5,1.9,'cerrada',.8,2.3,blanco)],cap:antepecho('#e6e3da',.4)}},
   17751:{1:balcon(3.1,'#e6e3da','#8a8f92')},17752:{2:balcon(2.3,'#8f8a84','#8a8f92')},17753:{2:cierre(1.8,'#7d9088'),3:{upper:[]}},17754:{2:cierre(2.9,'#7d9088'),1:{upper:[]},3:{upper:[]}}},{paso:3.05}),
 ...f(5126,arena,{17760:{
    39:tramo(),38:tramo(),37:tramo(2),36:tramo(),35:tramo(),34:tramo(),32:tramo(),30:tramo(),28:tramo(),27:tramo(),26:tramo(),25:tramo(3),24:tramo(),23:tramo(),22:tramo(),21:tramo(1),
    20:tramo(3,[garaje(.3,3),puerta(.75,1.2,humo,'luna')]),19:tramo(0,[luna(.5,2.2)]),18:tramo(2,[puerta(.5,1.2,humo,'luna')]),17:tramo(),16:tramo(1,[puerta(.5,1.2)]),15:tramo(0,[garaje(.5,2.5)]),13:tramo(0,[luna(.5,2.2)]),12:tramo(1,[puerta(.5,1.2,humo,'luna')]),11:tramo(),10:tramo(2,[garaje(.5,3)]),9:tramo(),
    0:tramo(1,[garaje(.5,3)]),51:tramo(),50:tramo(2,[puerta(.5,1.2,humo,'luna')]),49:tramo(),48:tramo(1,[garaje(.5,2.8)]),47:tramo(),46:tramo(),45:tramo(),44:tramo(1,[puerta(.5,1.2,humo,'luna')]),43:tramo(),42:tramo(2,[garaje(.5,3)]),41:tramo(),40:tramo(2,[garaje(.5,3)]),
    4:{...p5126,boxes:[mirador(.13,2.7,.8,'#e4d5b8',1,3,'galeria',2.3),mirador(.8,2.7,.8,'#e4d5b8',1,3,'galeria',2.3)],upper:[.05,.21,.35,.42,.48,.63,.7,.89,.95].map((t,k)=>k%2?persiana(t,1.15):hueco(t,1.15))},
    7:tramo(1),6:tramo(),5:tramo(1),3:tramo(1),2:tramo(),1:tramo(1)},
   ...en([[17779,2,2.8],[17781,2,2.8],[17784,2,2.7],[17786,2,2.7],[17787,2,2.8],[17785,1,3],[17783,1,3],[17782,1,3],[17780,1,3],[17772,1,2.7],[17773,1,2.7],[17775,1,2.7],[17777,1,2.8],[17778,1,3],[17774,1,2.8],[17771,1,2.9],[17776,1,2.8]],(edge,w)=>({[edge]:bay(w)}))},{paso:3.05}),
 ...f(5132,'#cbb28c',{17800:{3:{finish:'ladrillo',ground:[]}},17801:{2:{finish:'ladrillo',trim:'#e0cda8',ground:[puerta(.16,.75,blanco),garaje(.66,1.9,'#a9acad')],upper:[]}},
   17802:Object.fromEntries([2,3,4,5,6,7,8,9,10,11,12,13].map(i=>[i,{finish:'ladrillo',...([4,5,6,7,8,9,10,11].includes(i)?{ground:[pane(.5,i===5||i===10?.5:.28,'persiana',.85,2.2,blanco)],upper:[pane(.5,i===5||i===10?.5:.28,'persiana',.85,2.2,blanco)]}:{ground:[],upper:[]})}]))},{paso:3.05}),
 ...f(5133,'#ecebe6',{17807:{4:{upper:[pane(.5,2.3,'galeria',.75,2.3,blanco)],cap:antepecho('#ecebe6',.45)}}},{paso:3.2}),
 ...f(5134,'#cf8773',{17810:{2:{trim:'#e0a08d',upper:[pane(.5,3.1,'cerrada',.08,2.45,'#6b5a52')],rails:[baranda(.5,4.3,.6)],cap:antepecho('#cf8773',.75)}}},{paso:3.35}),
 ...f(5135,'#e2d3ab',{17812:{7:{trim:'#efe6cd',cap:antepecho('#efe6cd',.75)}}},{paso:3.7}),
 ...f(5136,'#efefea',{17815:{5:{ground:[puerta(.3,.95,'#3f5a4a')],dado:['#4f6b59',.85],upper:[],cap:antepecho('#efefea',.5)},4:{ground:[hueco(.5,1.2)],dado:['#4f6b59',.85],upper:[hueco(.5,1)],cap:antepecho('#5c7a68',.5)},
   3:{ground:[hueco(.3,1.1),puerta(.75,1.05,negro)],dado:['#4f6b59',.85],boxes:[mirador(.5,3.8,.7,'#efefea',1,1,'galeria',3,'#4f6b59')],cap:antepecho('#5c7a68',.5)},2:{ground:[puerta(.5,1.05,negro)],dado:['#4f6b59',.85],upper:[hueco(.5,1.4)],cap:antepecho('#efefea',.5)}}},{paso:3.25}),
 ...f(5137,miel,{17819:{
    17:{...p5137,upper:[]},16:{...p5137,upper:[]},15:{...p5137,upper:[]},14:{...p5137,upper:[]},13:{...p5137,ground:[garaje(.5,2.3)],upper:[]},12:{...p5137,ground:[garaje(.25,2.7),puerta(.75,1.1,humo,'luna')],upper:fila(2,1.2)},11:{...p5137,ground:[],upper:[persiana(.5,1.2)]},10:{...p5137,ground:[puerta(.4,1.1)],upper:[hueco(.5,1.2)]},
    0:{...p5137,ground:[],upper:[]},25:{...p5137,ground:[],upper:[hueco(.5,1)]},23:{...p5137,upper:[persiana(.5,1.3)]},22:{...p5137,upper:[]},21:{...p5137,upper:[pane(.5,1.1,'media',.9,2.2,blanco)]},20:{...p5137,upper:[]},19:{...p5137,upper:[pane(.5,1.1,'media',.9,2.2,blanco)]},18:{...p5137,upper:[]}},
   17822:{1:{trim:'#efe2c4',belt:caldera,upper:[pane(.5,3.4,'galeria',.8,2.5,blanco)]}},17823:{1:{trim:'#efe2c4',belt:caldera,upper:[pane(.5,3.5,'galeria',.8,2.5,blanco)]}},
   17824:{2:{trim:'#efe2c4',belt:caldera,ground:[pane(.5,3.6,'galeria',.8,2.5,blanco)],upper:[pane(.5,3.6,'galeria',.8,2.5,blanco)]}}},{paso:3.1}),
 ...f(5138,gris,{17831:{11:{...p5138,upper:[.05,.12,.31,.38,.57,.64,.83].map((t,k)=>k%2?persiana(t,1.2):hueco(t,1.3)),loggias:[t5138(.215,4.4),t5138(.475,4.4),t5138(.735,4.4),t5138(.935,3.6)]}},
   17832:{8:{...p5138,ground:[],upper:[]},7:{...p5138,strips:[.12,.3,.48,.66].map(t=>[t,.7,'#cfc6b6',undefined,1,5]),upper:[.21,.39,.57].map(t=>hueco(t,1.1)),loggias:[t5138(.86,4)]},6:{...p5138,bows:[[.5,2.6,1.1,.45,'barras',1,9,granate]],upper:[pane(.5,2.1,'galeria',.08,2.45,blanco)]},
    5:{...p5138,loggias:[t5138(.08,3.8),t5138(.36,4.2),t5138(.64,4.2),t5138(.92,3.8)],upper:[.19,.255,.475,.54,.75,.815].map((t,k)=>k%2?persiana(t,1.2):hueco(t,1.3))}}},{paso:3.05}),
 ...f(5139,'#e9dcbb',{17835:{1:{trim:'#a65e52',surround:'#a65e52',ground:[puerta(.17,.95,'#6d5348'),garaje(.65,2.6,'#c9cbc9')],dado:['#a65e52',.85],upper:[persiana(.5,1.6)],cap:antepecho('#a65e52',.35)}}},{paso:3.4}),
 ...f(5196,'#c08d73',{18177:{
    0:{finish:'ladrillo',trim:'#4f5356',ground:[],dado:['#dcd6c4',3.3],upper:[pane(.3,2.4,'galeria',1,1.9,'#4f5356'),pane(.72,2.4,'galeria',1,1.9,'#4f5356')],cap:antepecho('#b98068',.4)},
    1:{finish:'ladrillo',trim:'#4f5356',ground:[puerta(.12,1.6,negro,'luna'),...[.24,.28,.32].map(t=>pane(t,.4,'luna',1.9,2.3,humo)),luna(.6,2.6),luna(.7,2.6),luna(.8,2.6)],dado:['#dcd6c4',3.3],rows:undefined,upper:[pane(.1,3.2,'galeria',.9,2.1,'#4f5356'),pane(.24,1.6,'luna',.9,2.1,humo),pane(.36,1.6,'luna',.9,2.1,humo),pane(.62,1.4,'luna',.9,2.1,humo),pane(.74,1.4,'luna',.9,2.1,humo),pane(.86,1.4,'luna',.9,2.1,humo)],cap:antepecho('#b98068',.4)},
    2:{finish:'ladrillo',trim:'#4f5356',ground:[.3,.43,.56,.69].map(t=>pane(t,.4,'luna',2,2.4,humo)),dado:['#dcd6c4',3.3],strips:[[.12,.35,'#dcd6c4',undefined,1,3],[.88,.35,'#dcd6c4',undefined,1,3]],upper:[pane(.5,2.6,'galeria',.3,2.7,'#3f4346')],cap:antepecho('#b98068',.4)},
    3:{finish:'ladrillo',trim:'#4f5356',ground:fila(3,1.6,luna,humo),dado:['#dcd6c4',3.3],upper:fila(3,1.4),cap:antepecho('#b98068',.4)}},
   18176:{1:{ground:[]},0:{ground:[luna(.5,1.8)]}},
   18175:{4:{tone:'#dcd6c4',ground:fila(4,2.2,luna,humo),cap:['remate',0,.3,'#6e6a62']},1:{tone:'#dcd6c4',ground:fila(2,2.2,luna,humo),cap:['remate',0,.3,'#6e6a62']},0:{finish:'ladrillo',ground:[garaje(.5,3)],cap:['remate',0,.3,'#6e6a62']},26:{tone:'#dcd6c4',ground:[luna(.5,2.6)]},22:{tone:'#dcd6c4',ground:[puerta(.5,1.8,humo,'luna')]},18:{tone:'#dcd6c4',ground:[puerta(.3,1.8,humo,'luna'),luna(.75,2.2)]},17:{ground:[]},15:{tone:'#dcd6c4',ground:fila(4,2.2,luna,humo),cap:['remate',0,.3,'#6e6a62']},16:{tone:'#dcd6c4',ground:fila(2,2.2,luna,humo)},3:{ground:[]},2:{ground:[]}},
   18171:{1:{finish:'ladrillo',ground:[puerta(.5,1.2,humo,'luna')],upper:[pane(.5,1.4,'luna',.9,2.1,humo)]}},18172:{0:{finish:'ladrillo',ground:[puerta(.5,1.2,humo,'luna')],upper:[pane(.5,1.4,'luna',.9,2.1,humo)]},4:{finish:'ladrillo',ground:[],upper:[]}}},{paso:3.4,alto:{18175:1,18171:1,18172:1,18174:1}}),
 ...f(5242,'#c89a78',{18370:{3:{cap:['ático',0,1.05,'#5d6468']}}},{paso:3.6}),
 // Green corner tower with open balconies over the bank fronts.
 ...f(5243,'#8dab98',{
   18372:{11:{ground:[puerta(.5,1.3,humo,'luna')],dado:['#d8cdb8',2.95],upper:[]},10:{upper:[]}},18374:{33:{upper:[]},31:{upper:[]}},18377:{0:{upper:[.12,.88].map(t=>hueco(t,1.3)),strips:[[.5,.8,'#e6e3da','calado',1,6]],cap:antepecho('#8dab98',.5)}},
   18382:{0:{ground:[puerta(.5,1.3,humo,'luna')],dado:['#d8cdb8',2.95],upper:[]},16:{ground:[garaje(.5,3.2)],dado:['#d8cdb8',2.95],upper:[hueco(.3,1.2),persiana(.75,1.2)],cap:antepecho('#8dab98',.5)},12:{upper:[.12,.42,.72].map(t=>hueco(t,1.3)),cap:antepecho('#8dab98',.5)}},
   18383:{6:{ground:[],upper:[]},5:{upper:[pane(.5,1.8,'galeria',.9,2.2,blanco)]},4:{upper:[hueco(.5,1.2)]},3:{upper:[balconera(.5,1.8)],rails:[[.5,4.1,.9,'peto','#9dbba6']]}},
   18371:{1:balcon(3.5,'#dcc27a','#7f9f8b')},18373:{1:balcon(5.9,'#dcc27a','#7f9f8b')},18376:{1:balcon(4.6,'#dcc27a','#7f9f8b')},18381:{1:balcon(6.4,'#dcc27a','#7f9f8b')}},{paso:3.05}),
 ...f(5244,'#c98a94',{18386:{20:{trim:blanco,frame:blanco,surround:blanco,ground:[pane(.32,2.2,'medioPunto',.06,2.75,'#dcd7bd'),puerta(.8,1,nogal)],upper:[balconera(.3,1.1,nogal),pane(.75,1.3,'media',.85,2.2,nogal)],rails:[baranda(.3,2.2,.65,negro,'forja')],cap:antepecho('#c98a94',.8)}}},{paso:3.4}),
 ...f(5245,'#b3aca2',{18389:{12:{trim:'#cdb8a2',ground:[puerta(.25,1.2,negro),reja(.7,1.4,negro)],dado:['#dfb594',3.1],upper:[persiana(.25,1.1,nogal),hueco(.72,1.2,nogal)],cap:antepecho('#c9b49b',.6)}}},{paso:3.4}),
 ...f(5246,'#e9e7e1',{18394:{5:{ground:[]},4:{ground:[puerta(.5,1.2,blanco,'luna')],upper:[]}},18393:{1:{ground:[pane(.5,1.75,'luna',.8,2.35,'#7d95b5')],upper:[pane(.5,1.75,'luna',.8,2.35,'#7d95b5')]}}},{paso:3.2}),
]
