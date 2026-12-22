import {blank,pane} from '../parcelasB3/casas.js'
import {door} from '../parcelasB4/casas.js'
import {edges} from '../parcelasB4/oeste/piezas.js'

// CP 5846, the public training centre between les Oliveres and Metge
// Segarra. A2 already draws 20874/1, 20876/6 and 20879/4: leave those and
// sign only the sides that were still inferred as housing.
const placa='#e6e2d6',hormigon='#b3aa9c',crema='#e9e0c6',tinta='#33383f',marco='#77818a'
// A2 left these BUs on their own datum and height: keep both.
const dos=[2,6.5],uno=[1,3.5]
const win=(t,w=1.213,b=.813,h=2.213)=>pane(t,w,'carbon',b,h,marco)
const juntas=(L,y,h,n)=>Array.from({length:n},(_,k)=>[(k+1)/(n+1),.024,y,h,'#c6c1b4'])

// The large box runs round the north corner on a lower wall of blockwork.
const caja=(L,...ts)=>({tone:placa,trim:'#c9c3b6',plain:true,dado:[hormigon,2.413,'sillar'],upper:ts.map(t=>win(t)),
 ground:[pane(.5,L*.613,'vitrinas',1.713,2.613,tinta)],patches:[...juntas(L,3.313,3.113,Math.round(L/1.813)),[.5,L-.013,4.013,.024,'#c6c1b4']],cap:['ático',0,.413,placa]})
const cuerpo={tone:hormigon,trim:'#cfc8ba',plain:true,upper:[win(.187),win(.347),win(.747),win(.907)],
 ground:[pane(.247,1.313,'lamas',1.013,2.213,'#6c6a66'),door(.713,1.413,tinta,'portal',2.413)],cap:['ático',0,.313,hormigon]}
// The cream base under the terrace. Its openings are deep and regular, and
// the dark crossed railing runs round the whole platform.
const hueco=(t,w)=>pane(t,w,'carbon',.313,2.613,'#7d776c')
const base=(L,n)=>({tone:crema,trim:'#d9cfb3',plain:true,ground:Array.from({length:n},(_,k)=>hueco((k+.5)/n,L/n-.587)),
 recesses:[],cap:['tijera',0,.947,tinta]})
const pie=[
 ...edges([
  [20878,1,'-1077.5,-232/-1088.1,-233/1','72n',base(10.65,8)],
  [20878,2,'-1088.1,-233/-1087.8,-235.9/1','72n',base(2.92,2)],
  [20878,0,'-1077.1,-234.9/-1077.5,-232/1','72n',base(2.93,2)]],[-1077.1,-234.9],uno),
 ...edges([[20874,0,'-1063.5,-248.4/-1064.8,-232.3/1','72n',base(16.15,12)]],[-1063.5,-248.4],uno),
 ...edges([
  [20872,0,'-1086.2,-250.6/-1084.9,-255.2/1','72n',{...blank(hormigon),cap:['tijera',0,.947,tinta]}],
  [20872,1,'-1084.9,-255.2/-1081.5,-254.9/1','72n',blank(hormigon)]],[-1086.2,-250.6],uno)
]
const alto=(L,...ts)=>({tone:crema,trim:'#d9cfb3',plain:true,ground:[],upper:ts.map(t=>win(t,1.313,.413,2.287)),cap:['ático',0,.313,crema]})
export const municipal=[
 ...edges([
  [20879,3,'-1081.5,-254.9/-1080.8,-262.7/2','72n',caja(7.83,.147,.383,.617,.853)],
  [20879,5,'-1063.9,-261.6/-1064.6,-253.2/2','72n',caja(8.43,.147,.383,.617,.853)]],[-1064.6,-253.2],dos),
 ...edges([
  [20876,0,'-1087.8,-235.9/-1086.5,-249.8/2','72n',cuerpo],
  [20876,1,'-1086.5,-249.8/-1086.2,-250.6/2','72n',blank(hormigon)],
  [20876,2,'-1086.2,-250.6/-1082,-250.2/2','72n',blank(hormigon)],
  // Above the terrace only: the lower half of these edges is party wall.
  [20876,7,'-1077.1,-234.9/-1087.8,-235.9/2','72n',alto(10.75,.107,.303,.5,.697,.893)],
  [20876,5,'-1066.2,-233.8/-1072.2,-234.4/2','72n',alto(6.03,.313,.687)],
  [20876,4,'-1065,-248.5/-1066.2,-233.8/2','72n',alto(14.75,.087,.253,.42,.587,.753,.913)],
  [20876,3,'-1082,-250.2/-1065,-248.5/2','72n',alto(17.08)]],[-1087.8,-235.9],dos),
 ...pie
]
