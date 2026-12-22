import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,grill,rail,chalk,iron} from '../parcelasB4/casas.js'
import {aboveShop,edges,mouth,vent} from '../parcelasB4/oeste/piezas.js'

// Les Oliveres south of Quatre Camins, and the salmon block across it.
const side=(tone,extra={})=>({...blank(tone),...extra})
const every=(n,f)=>Array.from({length:n},(_,k)=>f(k,(k+.5)/n))

// CP 5412. Orange render with brown brick strips. The mushroom shop keeps
// its three panels: the homes start above its own lintel.
const naranja='#dda878',ladrillo='#a87a66',claro='#f0dfc2'
const esquina=[-1142.1,-27.9],cinco=[5,15.8]
const alto=(t,w=1.413)=>pane(t,w,'persiana',.813,2.213,chalk)
const nicho=(t,w,n=1)=>({from:n,t,w,d:1.013,wall:.187,guard:.987,kind:'barras',rail:claro,lining:naranja,inside:'#cd9a6c',soffit:.247,
 relative:true,slots:[[.5,Math.min(1.813,w-.413),.063,2.187,'cerrada',chalk]]})
const cincoDoce=edges([
 [19215,1,'-1142.1,-27.9/-1135.7,-53.7/5','71h',aboveShop({tone:naranja,trim:claro,plain:true,ground:[],
   upper:[alto(.187),alto(.313),alto(.427),alto(.573),alto(.687),alto(.813)],
   strips:[.25,.373,.5,.627,.75].map(t=>[t,.613,ladrillo,'ladrillo',1,5]),
   loggias:[nicho(.063,2.413),nicho(.937,2.413)],crest:undefined,cap:['ático',0,.587,naranja]},2.95,26.58,3.16)],
 [19215,3,'-1132.8,-55.4/-1124,-52/5','71h',{tone:naranja,trim:claro,plain:true,ground:[mouth(.313,2.813,'#8f8b84',2.613),mouth(.747,2.613,'#8f8b84',2.613)],
   upper:[alto(.413,1.213),alto(.827,1.213)],strips:[[.613,.613,ladrillo,'ladrillo',1,5]],loggias:[nicho(.147,2.013)],cap:['ático',0,.587,naranja]}],
 [19215,2,'-1135.7,-53.7/-1132.8,-55.4/5','71h',side(naranja,{strips:[[.5,1.013,ladrillo,'ladrillo',1,5]],cap:['ático',0,.587,naranja]})],
 [19215,4,'-1124,-52/-1122.9,-51.6/5','71h',side(naranja,{cap:['ático',0,.587,naranja]})],
 [19215,0,'-1142.2,-27.3/-1142.1,-27.9/5','71h',side(naranja,{cap:['ático',0,.587,naranja]})],
 // A dark sheet was fixed over the rendered party wall by 2024.
 [19215,15,'-1129.8,-24/-1142.2,-27.3/5','71h',{...blank('#7b7d80'),finish:'chapaVertical'}]],esquina,cinco)

// CP 5413 · Quatre Camins 24. Granite below, green glass above.
const marfil='#efe6cf',granito='#55585c',verde='#9dbfb0'
const datum=[-1122.9,-51.6]
const vuelta=(t,w=2.813)=>rail(t,w,.913,verde,'mate')
const abierta=(t,w=2.013)=>pane(t,w,'galeria',.063,2.213,chalk)
const cincoTrece=[
 [19224,2,'-1116.5,-49.1/-1096.7,-41.3/3','71i',house([4,0,-1097.2,-37.2,2,-1116.5,-49.1],marfil,[3,9.613],datum,{trim:'#d9cdaf',plain:true,
   ground:[mouth(.063,2.013,'#a5a7a6',2.613),mouth(.175,2.013,'#a5a7a6',2.613),mouth(.287,2.013,'#a5a7a6',2.613),pane(.387,1.413,'reja',.06,2.613,iron),mouth(.487,2.213,'#a5a7a6',2.613),mouth(.599,2.213,'#a5a7a6',2.613),door(.713,1.213,iron,'reja',2.613),mouth(.813,1.713,'#a5a7a6',2.613),mouth(.927,1.913,'#a5a7a6',2.613)],
   recesses:[[3,.413,granito],[6,.413,granito]],patches:[[.5,21.267,-.1,3.187,granito]],
   upper:[abierta(.087),alto(.213,1.013),abierta(.347),alto(.473,1.013),abierta(.613),alto(.747,1.013),abierta(.887)],
   rails:[vuelta(.087),vuelta(.347),vuelta(.613),vuelta(.887)],slab:'#f6f0df',cap:['ático',0,.413,marfil]},blank(marfil))],
 [19223,2,'-1122.9,-51.6/-1116.5,-49.1/4','71i',house([4,0,-1117.5,-45.1,2,-1122.9,-51.6],marfil,[4,12.813],datum,{trim:'#d9cdaf',plain:true,
   ground:[mouth(.287,2.413,'#a5a7a6',2.613),mouth(.747,2.213,'#a5a7a6',2.613)],patches:[[.5,6.857,-.1,3.187,granito]],
   upper:[abierta(.313,2.213),alto(.787,1.213)],rails:[vuelta(.313,3.413)],slab:'#f6f0df',cap:['ático',0,.413,marfil]},blank(marfil))],
 [19218,8,'-1112.6,-19.4/-1129.8,-24/1','71i',house([23,0,-1098.9,-25,11,-1128,-31.3],'#c9c0ad',[1,3.513],[-1112.6,-19.4],{},blank('#c9c0ad'))]
]

// CP 5410 · les Oliveres 27.
const arena='#b9aa92',plomo='#7f929e'
const cincoDiez=[
 [19213,0,'-1145.9,-12.5/-1144.1,-19.6/5','71j',house([15,0,-1145.9,-12.5,7,-1135.5,-14.1],arena,[5,15.8],[-1145.9,-12.5],{finish:'ladrillo',trim:'#ded3bd',plain:true,
   ground:[door(.107,.947,'#6b4736','portal',2.413),grill(.273,.987,iron,.987,2.213),pane(.687,3.813,'chapaVertical',.06,2.487,plomo),pane(.687,3.813,'barras',2.513,2.987,plomo)],
   upper:[pane(.147,1.213,'persiana',.813,2.213,'#e9e3d6'),pane(.367,.813,'persiana',.813,2.213,'#e9e3d6')],
   loggias:[{from:1,t:.747,w:3.013,d:.987,wall:.187,guard:.947,kind:'barras',rail:'#5a4a40',lining:arena,inside:'#a3937b',soffit:.247,relative:true,slots:[[.5,2.013,.063,2.187,'galeria','#e9e3d6']]}],
   teja:true,eave:.413},blank('#cfc6b4'))],
 [19214,4,'-1142,-19.1/-1134.7,-17.2/6','71j',house([6,0,-1135.3,-14.7,3,-1142.7,-16.1],'#cfc6b4',[6,18.813],[-1145.9,-12.5],{},blank('#cfc6b4'))]
]

// CP 5409 · les Oliveres 29. Two drives go through the ground floor; their
// piers are striped in red and white.
const teja='#c09d82',crema='#efe3cb',oscuro='#3d3a38'
const nave=[-1151.9,12],planta=[5,15.8]
const franjas=t=>every(6,k=>[t,.387,k*.387+.063,.193,.073,'#b8504a'])
const paso=(t,w=2.813)=>pane(t,w,'cerrada',.06,2.813,oscuro)
const acristalado=(t,w=3.013)=>rail(t,w,.913,'#aebfc2','mate')
const cincoNueve=[
 [19211,1,'-1151.9,12/-1146.5,-9.7/5','71k',house([8,0,-1152.6,14.8,4,-1127.1,-7.7],teja,planta,nave,{finish:'ladrillo',trim:crema,plain:true,
   ground:[paso(.087),grill(.187,1.013,iron,.987,2.213),mouth(.287,2.213,'#a5a7a6',2.613),door(.387,1.313,iron,'reja',2.613),mouth(.493,2.213,'#a5a7a6',2.613),
     mouth(.607,2.213,'#a5a7a6',2.613),paso(.733),mouth(.853,2.013,'#a5a7a6',2.613),grill(.947,1.013,iron,.987,2.213)],
   recesses:[[0,1.213,oscuro],[3,.413,crema],[6,1.213,oscuro]],
   patches:[[.5,22.347,-.1,3.147,'#f3efe6']],
   upper:[abierta(.107),alto(.227,1.113),abierta(.347),alto(.447,.813),alto(.553,.813),abierta(.653),alto(.773,1.113),abierta(.893)],
   strips:[.167,.287,.5,.713,.833].map(t=>[t,.313,crema,null,1,5]),
   ledges:[...[1,2,3,4].map(n=>[.5,22.347,n*3.16-.113,.187,.047,crema]),...[.013,.157,.659,.807].flatMap(franjas)],
   rails:[acristalado(.107),acristalado(.347),acristalado(.653),acristalado(.893)],slab:crema,cap:['ático',0,.513,crema]},blank('#d6c5ab'))],
 [19211,0,'-1152.6,14.8/-1151.9,12/5','71k',side(teja,{finish:'ladrillo',trim:crema,patches:[[.5,2.877,-.1,3.147,'#f3efe6']],upper:[alto(.5,1.013)],cap:['ático',0,.513,crema]})],
 [19211,2,'-1146.5,-9.7/-1145.9,-12.5/5','71k',side(teja,{finish:'ladrillo',trim:crema,patches:[[.5,2.847,-.1,3.147,'#f3efe6']],ground:[grill(.5,1.013,iron,.987,2.213)],upper:[alto(.5,1.013)],cap:['ático',0,.513,crema]})]
]

// CP 5598 · Quatre Camins 18. The solid balconies swing in a long wave.
const salmon='#e3a184'
const ola=(t,lo)=>[t,5.013,.813,.387,'ciego',lo,lo,salmon]
const cincoNueveOcho=[
 [19960,7,'-1094,-49.7/-1107.7,-54.9/4','71l',house([8,0,-1107.7,-54.9,4,-1092.8,-56.8],salmon,[4,12.813],[-1107.7,-54.9],{trim:'#f2d9c4',plain:true,
   ground:[pane(.147,2.613,'barras',.06,2.613,plomo),door(.373,1.313,'#2d2b2b','portal',2.513),mouth(.627,3.613,'#54585c',2.713),vent(.813,.813),pane(.913,.813,'lamas',.913,2.213,'#8b8f92')],
   recesses:[[1,.387,'#d3937a']],
   upper:[abierta(.147,1.813),abierta(.333,1.413),alto(.5,1.013),abierta(.667,1.413),abierta(.853,1.813)],
   bows:[1,2,3].flatMap(n=>[ola(.227,n),ola(.773,n)]),teja:true,eave:.513},blank('#e8c4ae'))],
 [19959,5,'-1090.2,-70.9/-1090.6,-68.6/1','71l',house([7,0,-1104.9,-71.1,3,-1089,-77.9],'#e8c4ae',[1,3.513],[-1107.7,-54.9])]
]
export const oliveresSur=[...cincoDoce,...cincoTrece,...cincoDiez,...cincoNueve,...cincoNueveOcho]
