import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,grill,rail,chalk,iron} from '../parcelasB4/casas.js'
import {edges,flight,mouth,vent} from '../parcelasB4/oeste/piezas.js'

// Les Oliveres, from the corner of Mossén Oliver to Bad Salzdetfurth.
const teja='#cf9478',blanco='#f4efe4',losa='#d9d5cb',piedra='#b98a6a',granate='#c98f86'
const side=(tone,extra={})=>({...blank(tone),...extra})

// CP 5833. White arches over the top windows, two depths of balcony and a
// white ground floor of shutters and stone porches.
const tres=[3,9.613],pico=[-1104.8,-175.2],paso=3.204
const arco=(t,w=1.187)=>pane(t,w,'media',.813,2.213,chalk)
// One white band ties both windows of a bay together.
const marco=(t,L,w=1.713)=>[...[-1,1].map(s=>[t+s*(w-.107)/2/L,.107,paso+.613,paso*2-1.013,blanco]),[t,w,paso+.613,.107,blanco],[t,w,paso*3-.507,.107,blanco]]
const zocalo=L=>[[.5,L-.013,-.1,2.887,'#eeeae0'],[.5,L-.013,2.787,paso-2.787,losa]]
const balcon=(t,w=1.913,d=.813)=>[1,2].map(n=>rail(t,w,d,granate,'barras',n,n))
const largo={trim:blanco,plain:true,frame:blanco,dado:['#c9c4ba',.313],
 ground:[pane(.043,.813,'carbon',.413,2.513,'#c2c4c2'),pane(.093,.713,'carbon',.413,2.513,'#c2c4c2'),mouth(.187,1.613,'#a9aba8',2.613),
  door(.273,1.213,piedra,'nogal',2.613),mouth(.363,1.913,'#a9aba8',2.613),mouth(.463,1.913,'#a9aba8',2.613),door(.553,1.213,piedra,'nogal',2.613),
  mouth(.643,1.813,'#a9aba8',2.613),mouth(.733,1.813,'#a9aba8',2.613),door(.823,1.213,piedra,'nogal',2.613),mouth(.927,1.913,'#a9aba8',2.613)],
 recesses:[[3,.713,piedra],[6,.713,piedra],[9,.713,piedra]],
 patches:[...zocalo(22.93),...[.067,.387,.587,.937].flatMap(t=>marco(t,22.93))],
 upper:[.067,.187,.303,.387,.503,.587,.703,.827,.937].map((t,k)=>[1,2,4,7].includes(k)?pane(t,1.413,'galeria',.063,2.313,chalk):arco(t)),
 rails:[...balcon(.187),...balcon(.303),...balcon(.503),...balcon(.827)],slab:blanco,
 disks:[],teja:true,eave:.513}
const cochera={trim:blanco,plain:true,frame:blanco,ground:[pane(.5,3.813,'chapaVertical',.06,2.587,'#d59aa0')],
 patches:[...zocalo(5.24),...marco(.5,5.24,1.787)],upper:[arco(.5,1.313)],teja:true,eave:.513}
const ochoTresTres=[
 [20824,2,'-1104.8,-175.2/-1088,-190.8/3','71b',house([14,0,-1107.4,-168.8,7,-1092.3,-180.7],teja,tres,pico,largo,blank('#e9dfcc'))],
 [20824,1,'-1106.2,-173.9/-1104.8,-175.2/3','71b',side(teja,{trim:blanco,plain:true,ground:[door(.5,.913,'#2d2b2b','portal',2.413)],patches:zocalo(1.9),teja:true,eave:.513})],
 [20824,0,'-1107.4,-168.8/-1106.2,-173.9/3','71b',side(teja,cochera)],
 [20825,9,'-1085.7,-188.3/-1074,-175.5/4','71b',house([23,0,-1104.4,-167,11,-1074,-175.4],'#e4d3bb',[4,12.713],pico,{},blank('#e4d3bb'))]
]

// CP 5832. In November 2024 the ground floor was dark grey again; the blue
// and white front of the charity in the cadastral photograph is older.
const crema='#e3cd9b',antracita='#4b4e52',claro='#f0e6cd'
const vertical=(t,w=1.013,h=2.287)=>pane(t,w,'cerrada',.063,h,chalk)
const bajo={trim:claro,plain:true,dado:['#e7e4dc',.813,'sillar'],finish:undefined}
const ranuras=(L,t)=>[0,1,2,3].flatMap(k=>[paso,2*paso].map(y=>[t,1.313,y+1.213+k*.187,.067,'#cdb27c']))
const cuerpo=(L,ground,upper,rails=[],extra={})=>({...bajo,ground,upper,rails,slab:claro,
 patches:[[.5,L-.013,.813,2.187,antracita],...(extra.patches??[])],teja:true,eave:.413})
const ochoTresDos=[
 [20818,3,'-1109.9,-158.3/-1108.5,-164.1/3','71c',house([16,0,-1111,-153.8,8,-1104.4,-167],crema,tres,[-1109.9,-158.3],cuerpo(5.97,[mouth(.313,2.213,'#2f3133',2.587),pane(.787,1.313,'media',.987,2.187,antracita)],
   [vertical(.187),vertical(.507),vertical(.813)],[1,2].flatMap(n=>[rail(.187,1.313,.413,'#e8e6de','barras',n,n),rail(.507,1.313,.413,'#e8e6de','barras',n,n),rail(.813,1.313,.413,'#e8e6de','barras',n,n)])),blank('#e8dcc0'))],
 [20818,5,'-1108.2,-165.3/-1107.7,-167.5/3','71c',side(crema,cuerpo(2.26,[mouth(.5,1.813,'#2f3133',2.587)],[vertical(.5,1.313)],[rail(.5,1.813,.913,'#e8e6de')]))],
 [20818,6,'-1107.7,-167.5/-1107.4,-168.8/3','71c',side(crema,cuerpo(1.33,[],[],[],{patches:ranuras(1.33,.5)}))],
 [20818,4,'-1108.5,-164.1/-1108.2,-165.3/3','71c',side(crema,cuerpo(1.24,[],[],[],{patches:ranuras(1.24,.5)}))],
 [20818,1,'-1110.7,-155/-1110.1,-157.4/3','71c',side(crema,cuerpo(2.47,[door(.5,1.013,'#2d2b2b','portal',2.413)],[vertical(.5,1.213)],[rail(.5,1.713,.413,'#e8e6de')]))],
 [20818,2,'-1110.1,-157.4/-1109.9,-158.3/3','71c',side(crema,cuerpo(.92,[],[]))],
 [20818,0,'-1111,-153.8/-1110.7,-155/3','71c',side(crema,cuerpo(1.24,[],[]))],
 [20819,8,'-1088.9,-157.9/-1091.5,-149/4','71c',house([14,0,-1107.3,-152.4,7,-1090.1,-158.5],'#e8dcc0',[4,12.713],[-1109.9,-158.3],{},blank('#e8dcc0'))]
]

// CP 5831. Brown brick over an ochre base. The west box is a BU of its own
// (four storeys above the street) and the corner balconies turn with it.
const pardo='#a07f6d',ocre='#e3c48c',canto='#f1e0b8'
const alto=3.087,esquina=[-1112,-149.9]
const win=(t,w=1.387)=>pane(t,w,'media',.887,2.213,chalk)
const brick={finish:'ladrillo',trim:canto,plain:true}
const oeste31={...brick,ground:[win(.107),win(.287),pane(.5,.913,'media',.887,2.213,chalk),win(.713),win(.887)],
 upper:[win(.107),win(.287),pane(.5,.913,'media',.887,2.213,chalk),win(.713),win(.887)],
 strips:[[.5,2.413,'#e6cd92',null,0,4]],patches:[],teja:true,eave:.413}
const curva=(w,extra={})=>({...brick,ground:[pane(.5,w,'galeria',.063,2.213,chalk)],upper:[pane(.5,w,'galeria',.063,2.213,chalk)],teja:true,eave:.413,...extra})
const base31={trim:canto,plain:true,groundOnly:true,dado:['#c9a873',.313]}
const persianas=(...ts)=>ts.map(t=>mouth(t,2.187,'#8f918f',2.513))
const ochoTresUno=[
 [20816,3,'-1115.9,-134.3/-1112,-149.9/5','71d',house([21,0,-1112.9,-131.3,10,-1103.4,-151],pardo,[5,15.587],esquina,{...base31,tone:ocre,ground:persianas(.107,.287,.467,.647,.847)},{...blank(ocre)})],
 [20816,4,'-1112,-149.9/-1111.2,-153.1/5','71d',{...brick,tone:pardo,groundOnly:false,ground:[],upper:[win(.5,1.213)],patches:[[.5,3.287,-.1,3.087,ocre]],teja:true,eave:.413}],
 [20816,1,'-1114.4,-131.4/-1116.1,-133.5/5','71d',{...brick,tone:pardo,ground:[mouth(.5,1.613,'#8f918f',2.513)],upper:[pane(.5,1.587,'galeria',.063,2.213,chalk)],patches:[[.5,2.687,-.1,3.187,ocre]],
   rails:[rail(.5,2.613,.813,'#f1eee6')],slab:'#f1eee6',teja:true,eave:.413}],
 [20816,0,'-1112.9,-131.3/-1114.4,-131.4/5','71d',{...blank(pardo),finish:'ladrillo',patches:[[.5,1.487,-.1,3.187,ocre]]}],
 [20816,2,'-1116.1,-133.5/-1115.9,-134.3/5','71d',{...blank(pardo),finish:'ladrillo',patches:[[.5,.813,-.1,3.187,ocre]]}],
 [20816,20,'-1109.2,-131/-1112.9,-131.3/5','71d',{...base31,tone:ocre,ground:[mouth(.313,1.813,'#8f918f',2.513),door(.787,1.013,'#4b3a30','portal',2.413)]}],
 [20816,18,'-1105.9,-131.1/-1109,-131.8/5','71d',{...base31,tone:ocre,ground:[mouth(.5,2.187,'#8f918f',2.513)]}],
 [20812,5,'-1106.5,-130.7/-1109.2,-131/3','71d',house([6,0,-1109.2,-131,3,-1106,-130.7],pardo,[3,9.413],esquina,{...brick,ground:[door(.5,1.213,'#4b3a30','portal',2.413)],upper:[win(.5,1.213)],patches:[[.5,2.697,-.1,3.187,ocre]]},{...blank(pardo),finish:'ladrillo'})],
 [20814,0,'-1117,-134.5/-1113.1,-150.2/4','71d',flight([4,0,-1117,-134.5,2,-1112,-149.9],pardo,4,alto,esquina,2,oeste31,{...blank(pardo),finish:'ladrillo'})],
 [20815,0,'-1109.4,-130.5/-1109.2,-131/4','71d',flight([8,0,-1109.4,-130.5,4,-1106.6,-130.2],pardo,4,alto,esquina,3,{...blank(pardo),finish:'ladrillo'},{...blank(pardo),finish:'ladrillo'})],
 [20815,7,'-1107.1,-129.9/-1109.4,-130.5/4','71d',{...blank(pardo),...curva(1.413,{rails:[]})}],
 [20813,0,'-1113,-130.8/-1112.9,-131.3/4','71d',flight([8,0,-1113,-130.8,4,-1109.5,-130.3],pardo,4,alto,esquina,3,{...blank(pardo),finish:'ladrillo'},{...blank(pardo),finish:'ladrillo'})],
 [20813,7,'-1110.1,-130.1/-1113,-130.8/4','71d',{...blank(pardo),...curva(1.813)}]
]

// CP 5830, the twin of 5833 on Bad Salzdetfurth. The bar and the shop of
// the photograph are not in the business list and keep no name here.
const gris='#5d6468'
const cinco=[4,12.713],largoSalz=[-1093.9,-129.4]
const tresCero={trim:blanco,plain:true,frame:blanco,
 ground:[pane(.187,2.613,'vitrinas',.06,2.613,'#3a3d40'),pane(.403,.813,'lamas',.913,2.413,gris),door(.547,1.313,'#2b2c2e','portal',2.513),pane(.827,2.213,'vitrinas',.06,2.613,'#e5e6e3')],
 recesses:[[0,.313,gris],[2,.613,gris],[3,.313,gris]],patches:[],dado:undefined,
 rows:[1,2].map(()=>[pane(.207,1.513,'galeria',.063,2.313,chalk),arco(.427,.987),arco(.613,.987),pane(.827,1.313,'galeria',.063,2.313,chalk)]),
 rails:[...[1,2].map(n=>rail(.207,3.013,.913,'#efece4','barras',n,n)),...[1,2].map(n=>rail(.827,2.013,.613,'#efece4','barras',n,n))],slab:blanco,
 strips:[[.427,.047,blanco,null,1,3],[.613,.047,blanco,null,1,3]],teja:true,eave:.413}
const ochoTresCero=[
 [20809,2,'-1093.9,-129.4/-1106,-130.7/4','71e',house([11,0,-1092.5,-133.4,5,-1105.5,-133.8],teja,[3,9.613],largoSalz,tresCero,blank('#e9dfcc'))],
 [20810,16,'-1089.5,-146/-1091.5,-137.6/5','71e',house([18,0,-1092.5,-133.4,9,-1098.1,-149.5],'#e4d3bb',[4,12.713],largoSalz,{},blank('#e4d3bb'))]
]

// CP 5829 · Bad Salzdetfurth 10.
const mostaza='#e8cf98'
const ochoDosNueve=[
 [20808,4,'-1088.5,-129/-1093.3,-129.4/2','71f',house([5,0,-1093.3,-129.4,2,-1091.5,-137.6],mostaza,[2,6.313],[-1093.3,-129.4],{trim:'#efd28c',plain:true,
   ground:[grill(.287,1.413,chalk,.913,2.187),mouth(.767,1.913,'#aab3bb',2.313,'chapaVertical')],
   upper:[pane(.187,1.213,'persiana',.713,2.213,'#efe6d2'),vertical(.473,.813),vertical(.673,.813),pane(.887,.613,'media',.887,2.213,chalk)],
   rails:[rail(.5,4.613,.947,'#efece4')],slab:'#efd28c',teja:true,eave:.413},blank('#e6d3a4'))],
 [20808,2,'-1091.5,-137.6/-1084.4,-136.5/2','71f',side('#e6d3a4')]
]
export const terracota=[...ochoTresTres,...ochoTresDos,...ochoTresUno,...ochoTresCero,...ochoDosNueve]
