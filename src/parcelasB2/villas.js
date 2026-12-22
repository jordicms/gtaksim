import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,grill,rail,chalk} from '../parcelasB4/casas.js'
import {fourPitch,mouth,twoPitch} from '../parcelasB4/oeste/piezas.js'

// The houses on the slope behind la Comba: Montevideo 2, Uruguay 11 and 13
// and the villa across Montevideo. Garden sides nobody can see from the
// street keep a plain wall; no window is guessed there.
const roof='#c98a5e',grana='#8f2f33',ivory='#f4f0e6'
const side=(tone,extra={})=>({...blank(tone),...extra})

// CP 5652 · Montevideo 2.
const rosa='#c98a86',one=[1,3.187],baja=[-1253.3,-257.7]
const reja=(t,w=1.313)=>grill(t,w,chalk,.913,2.187)
const montevideo=[
 [20122,2,'-1256.7,-247.4/-1264.8,-250/1','72j',house([8,0,-1246.7,-255.6,4,-1260.7,-262.4],rosa,one,baja,{trim:ivory,ground:[reja(.293),reja(.713)],hip:fourPitch([12.813,0,0,8.51],1.587,roof)})],
 [20122,3,'-1264.8,-250/-1260.7,-262.4/1','72j',side(rosa,{trim:ivory,ground:[reja(.213),reja(.5,.913),reja(.787)]})],
 [20122,1,'-1253.3,-257.7/-1256.7,-247.4/1','72j',side(rosa,{trim:ivory,ground:[reja(.313),pane(.713,1.013,'cerrada',.06,2.213,chalk)]})],
 [20122,0,'-1246.7,-255.6/-1253.3,-257.7/1','72j',side(rosa,{trim:ivory,ground:[reja(.5,1.587)],ridge:twoPitch([4.313,0,1.813],.913,roof,.387)})]
]

// CP 5641 · Uruguay 11. A glazed porch over the garden, its yellow awning,
// and the orange annex with a chimney of its own.
const naranja='#d07a45',teja2=[2,5.913],patio=[-1249.7,-270]
const uruguay11=[
 [20090,0,'-1244.8,-269.6/-1249.7,-270/2','72k',house([4,0,-1244.8,-269.6,2,-1249.3,-276.5],rosa,teja2,patio,{trim:ivory,ground:[],upper:[pane(.5,4.213,'galeria',.613,2.387,'#e9e8e2')],
   rails:[rail(.5,4.813,.913,chalk)],shades:[[.5,4.413,1.013,'#dcc169',1,1]],ridge:twoPitch([6.513,.013,.013],1.013,roof,.413),flues:[[.313,3.613,1.913,.613,'#b8653d','#c98a5e']]})],
 [20090,2,'-1249.3,-276.5/-1244.3,-276.1/2','72k',side(rosa,{trim:ivory,upper:[reja(.287,.813),reja(.713,.813)]})],
 [20090,3,'-1244.3,-276.1/-1244.8,-269.6/2','72k',side(rosa,{trim:ivory,upper:[reja(.5,1.013)]})],
 [20091,1,'-1245.1,-264.8/-1251.6,-265.3/1','72k',house([10,0,-1244.8,-269.6,5,-1255.4,-271.1],rosa,[1,2.987],patio,{trim:ivory,ground:[grill(.287,1.487,chalk,.913,2.087),grill(.713,1.487,chalk,.913,2.087)],cap:['barras',0,.913,'#e9e6dc']})],
 [20091,7,'-1255.6,-277/-1249.3,-276.5/1','72k',side(naranja,{ground:[reja(.313,.813),pane(.713,.987,'mallorquina',.06,2.187,'#6b4a35')],ridge:twoPitch([5.713,0,0],.813,roof,.287)})],
 [20091,6,'-1256,-271.2/-1255.6,-277/1','72k',side(naranja,{ground:[reja(.5,.813)]})]
]

// CP 5654 · Uruguay 13. White lime, dark red joinery, terraces on the south.
const cal='#f2efe8',two=[2,6.087],alto=[-1248.6,-288.1]
const shut=(t,w=1.013,b=.913,h=2.087)=>pane(t,w,'mallorquina',b,h,grana)
const terraza=(w,n)=>({from:n,to:n,t:.5,w,d:1.213,wall:.063,guard:.987,kind:'barras',rail:grana,lining:cal,inside:'#e4ded0',soffit:.247,
 relative:true,slots:[[.287,1.487,.063,2.187,'mallorquina',grana],[.747,1.013,.913,1.187,'mallorquina',grana]]})
const uruguay13=[
 [20124,1,'-1242.1,-286.4/-1248.6,-288.1/2','72l',house([6,0,-1240.6,-291.5,3,-1248.2,-289.5],cal,two,alto,{trim:grana,loggias:[terraza(5.787,0),terraza(5.787,1)],ridge:twoPitch([8.087,.013,3.013],1.387,roof,.387)})],
 [20124,3,'-1248.2,-289.5/-1251.3,-290.4/2','72l',side(cal,{trim:grana,ground:[mouth(.5,2.213,grana,2.213,'chapaVertical')],upper:[shut(.5,.913)]})],
 [20124,4,'-1251.3,-290.4/-1250.2,-294.3/2','72l',side(cal,{trim:grana,ground:[shut(.713,.587,1.313)],upper:[shut(.313,.713),shut(.713,.587,1.313)]})],
 [20124,0,'-1240.6,-291.5/-1242.1,-286.4/2','72l',side(cal,{trim:grana,ground:[shut(.5)],upper:[shut(.5)]})],
 [20123,3,'-1247,-303.3/-1240,-301.2/1','72l',house([10,0,-1250.2,-294.3,5,-1241.2,-297.6],cal,[1,2.913],alto,{trim:grana,lean:[8.787,.413,undefined,roof]})]
]

// CP 5655, across Montevideo. Two storeys towards the road, although the
// cadastre only counts the upper one: the lower opens onto the yard.
const piedra='#9c7f6a'
const oeste=[
 [20126,1,'-1262.5,-289.4/-1272.9,-290.3/1','72m',house([5,0,-1262,-296.2,2,-1272.9,-290.3],cal,[2,5.613],[-1268.313,-287.413],{trim:'#e6d9ae',ground:[pane(.213,2.413,'galeria',.063,2.187,grana),door(.613,1.013,grana,'portal',2.187)],
   upper:[pane(.787,2.813,'persiana',.613,2.287,chalk),pane(.313,2.013,'galeria',.063,2.187,'#6d3a33')],rails:[rail(.287,5.813,.987,'#e9e3d4','barras')],
   shades:[[.313,3.013,1.087,'#d9c06b',1,1,9]],ridge:twoPitch([9.513,0,0],1.213,roof,.413)})],
 [20126,0,'-1262,-296.2/-1262.5,-289.4/1','72m',side(cal,{trim:'#e6d9ae',dado:[piedra,2.613,'laja'],upper:[pane(.387,.713,'carbon',.913,2.013,chalk)]})],
 [20127,3,'-1261.8,-298.7/-1262,-296.2/1','72m',house([4,0,-1262,-296.2,2,-1270.2,-299.4],cal,[2,5.613],[-1268.313,-287.413],{dado:[piedra,2.613,'laja']})],
 [20125,1,'-1275.8,-285.9/-1280.8,-287.1/1','72m',house([10,0,-1274.4,-285.6,5,-1278.1,-294.3],cal,[1,2.913],[-1275.8,-285.9],{trim:'#e6d9ae',ground:[pane(.287,1.013,'mallorquina',.913,2.087,grana),pane(.713,1.013,'mallorquina',.913,2.087,grana)],lean:[8.013,.413,undefined,roof]})]
]
export const villas=[...montevideo,...uruguay11,...uruguay13,...oeste]
