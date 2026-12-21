import {blank,pane} from '../../parcelasB3/casas.js'
import {house,door,shade,rail,chalk,iron} from '../casas.js'
import {aboveShop,flight,floors,mouth,vent} from './piezas.js'

// Querol, west side between Tárrega and Albéniz. Two shops keep their
// catalogue panels at the first corner. The next door has no BU: its
// yard wall is in cierres.js.
const cream='#ecdcb2',clay='#a9785c',slate='#5b636b',graphite='#3b4046',white='#f4f2ec'
const brick='#a5553c',rust='#b4704e'
const shops=[-887,231],at50=[-888.9,248],at52=[-889.5,253.7],at56=[-890,259.2],at58=[-891,267.5]
const s50=3.127,s52=3.108,s56=3.153,s58=3.206

// Two storeys. The corner window turns through both ends of the chamfer.
const h=3.361,top=2*h
const bands=w=>[[.5,w,h-.206,.357,.324,clay],[.5,w,top-.483,.239,.177,clay]]
const flat={align:shops,storeys:[2,top],commonFloors:true,tone:cream,trim:clay,plain:true,cap:['barras',6,.926,iron]}
const dark=(t,w)=>pane(t,w,'vidrio',.796,2.413,'#81868a')
const querol50={...flat,upper:[dark(.066,1.014),dark(.156,1.018),dark(.745,1.822),dark(.968,.921)],
 loggias:[{t:.351,w:3.294,d:1.247,wall:.092,guard:.963,kind:'barras',rail:iron,lining:cream,inside:'#dfcda3',
   relative:true,slots:[[.42,1.812,.058,2.283,'cerrada','#a9927c']]}],
 patches:[[.968,.955,h+.65,.141,'#d9cdb5']],ledges:bands(15.27)}
const chamfer50={...flat,cap:['barras',2,.926,iron],upper:[dark(.5,1.913)],ledges:bands(1.936)}
const tarrega50={...flat,cap:['barras',3,.926,iron],upper:[dark(.077,.927),shade(.369,1.106,'#8d8880',.864,2.416),shade(.779,1.031,'#8d8880',.864,2.416)],
 ledges:bands(6.197)}
const south50={...flat,cap:['barras',4,.926,iron],upper:[],ledges:[]}

const slab=(t,w,y,h)=>[t,w,y,h,slate,'sillar']
const no52={tone:slate,trim:graphite,finish:'sillar',plain:true,
 ground:[pane(.321,2.628,'seccional',.06,2.236,graphite),pane(.841,.874,null,.06,2.247,graphite),
   pane(.667,.538,'media',.814,1.759,'#69747e'),pane(.671,.473,'lamas',.341,.602,'#aeb1b2')],
 recesses:[[0,.319,'#40464c'],[1,.196,'#40464c']],
 upper:[pane(.323,2.496,'persiana',.692,1.973,graphite),pane(.814,.914,'persiana',.692,1.973,graphite)],
 ledges:[[.5,5.796,s50-.224,.219,.114,graphite],[.672,.214,s50-.834,.612,.108,graphite]],
 patches:[[.934,.229,1.302,.281,'#27292c']]}

const post=(t)=>[t,.541,brick,'ladrillo',1,2]
const no54={tone:white,trim:'#dedbd3',plain:true,dado:['#d9d4c8',.377],
 ground:[mouth(.664,2.672,'#8d8f90',2.614),pane(.147,.946,'barras',.06,2.462,'#76706a')],
 recesses:[[0,.152,'#c6c1b6'],[1,.231,'#aaa49a']],
 bays:[[0,0,{tone:white}],[.071,.587,{tone:white,trim:'#dedbd3',
   upper:[pane(.29,1.443,'persiana',.857,2.426,chalk),pane(.707,1.443,'persiana',.857,2.426,chalk)],
   strips:[post(.056),post(.499),post(.944)]}],[.966,0,{tone:white}]],
 cap:['ático',0,.284,white]}

const no56={tone:white,trim:'#dedbd3',plain:true,dado:['#ccc6bb',.309],
 ground:[mouth(.32,2.176,'#85898c',2.293),pane(.32,2.176,'lamas',2.306,2.631,'#6d7175'),
   pane(.814,.844,'barras',.06,2.434,'#8b8f91')],
 recesses:[[0,.147,'#b9b5ac'],[2,.158,'#b9b5ac']],cap:['barras',4,.977,'#8d9190']}
const ribbon56={tone:white,trim:'#dedbd3',plain:true,...floors(pane(.27,1.841,'galeria',.921,2.442,'#a7a9a7'),pane(.734,1.841,'galeria',.921,2.442,'#a7a9a7'))}

// Corner with Albéniz. The projecting white screens go round the arris.
const screen=(w,n)=>({tone:'#e9e5db',trim:'#d7cfbd',plain:true,
 upper:Array.from({length:n},(_,j)=>pane((j+.5)/n,w/n-.128,j%2?'media':'persiana',.394,2.843,'#f5f3ed')),
 ledges:[1,2].map(k=>[.5,w,k*s58-.054,.216,.071,'#d9cdb4'])})
const wall={tone:rust,finish:'ladrillo',trim:'#d9cdb4',plain:true}
const base58={tone:'#f0ebe0',trim:'#d9cdb4',plain:true,align:at58,storeys:[3,3*s58],commonFloors:true,dado:['#8c8f94',1.037,'laja'],cap:['barras',5,.884,'#6b6460']}
const balcony=(t,w)=>({upper:[pane(t,w*.62,'media',.097,2.402,chalk)],rails:[rail(t,w,.694,'#8f9390')]})
const querol58={...base58,ground:[pane(.166,2.186,'luna',.71,2.614,'#4c4f52'),pane(.428,1.832,'luna',.71,2.614,'#4c4f52'),
   vent(.654,1.106,2.106,2.741),mouth(.883,1.026,'#8a8d90',2.417,null)],
 recesses:[[3,.176,'#c6c0b2']],
 bays:[[0,.688,screen(4.606,3)],[.408,0,{...wall,upper:[pane(.284,.612,'media',.973,2.119,chalk)]}],[.717,0,{...wall,...balcony(.561,1.842)}]]}
const albeniz58={...base58,cap:['barras',8,.884,'#6b6460'],
 ground:[pane(.072,.744,'media',.971,2.281),pane(.157,.744,'media',.971,2.281),pane(.243,.744,'media',.971,2.281),
   door(.419,1.543,'#6f5b48','portal',2.592),pane(.584,.971,'media',.971,2.281),pane(.742,2.186,'luna',.71,2.614,'#4c4f52'),
   mouth(.917,1.853,'#7c7f82',2.627)],
 recesses:[[3,1.387,'#d6cab4'],[6,.187,'#c6c0b2']],
 bays:[[0,0,{...wall,...balcony(.462,1.763)}],[.131,.688,screen(3.352,2)],[.308,0,{...wall,...balcony(.329,1.741)}],
   [.482,.688,screen(3.182,2)],[.65,0,{...wall,upper:[pane(.284,1.064,'media',.097,2.402,chalk),pane(.782,.912,'media',.873,2.402,chalk)],
     rails:[rail(.284,1.572,.694,'#8f9390')]}],[.783,.688,screen(4.108,3)]]}

export const querolTierra=[
 [18278,12,'-886.3,223.2/-887.9,238.4/2','45ae',aboveShop(querol50,3.32,15.28,3.361)],
 [18278,11,'-887.4,221.6/-886.3,223.2/2','F5213',chamfer50],
 [18278,10,'-893.6,221.5/-887.4,221.6/2','F5213',tarrega50],
 [18278,0,'-887.9,238.4/-888,239.1/2','45ae',{...flat,cap:['barras',2,.926,iron],ledges:bands(.704)}],
 [18278,1,'-888,239.1/-896,239.1/2','45ae',south50],
 [18282,0,'-908,250.9/-907.9,249.1/2','45am',house([14,0,-908,250.9,7,-898.4,245],slate,[2,2*s50],at50)],
 [18282,8,'-888.6,245.1/-889.2,250.9/2','45am',no52],
 [18282,7,'-898.4,245/-888.6,245.1/2','45am',blank('#b9b2a7')],
 [18283,0,'-906.5,256.3/-906.5,253.2/2','45am',house([17,0,-906.5,256.3,8,-893.5,256.5],white,[2,2*s52],at52)],
 [18283,6,'-889.2,250.9/-889.8,256.5/2','45am',no54],
 [18287,0,'-900.1,261.8/-901.6,261.8/2','F5217',house([16,0,-900.1,261.8,8,-889.8,257],white,[2,2*s56],at56)],
 [18287,8,'-889.8,257/-890.3,261.3/2','F5217',no56],
 [18287,7,'-889.8,256.5/-889.8,257/2','F5217',blank(white)],
 [18287,9,'-890.3,261.3/-890.3,261.9/2','F5217',blank(white)],
 [18289,0,'-889.8,257/-888.8,257.2/1','F5217',flight([4,0,-889.8,257,2,-889.3,261.4],white,1,s56,at56,3)],
 [18289,1,'-888.8,257.2/-889.3,261.4/1','F5217',ribbon56],
 [18290,4,'-890.3,261.9/-891.7,273.1/3','F5218',querol58],
 [18290,5,'-891.7,273.1/-910.6,272/3','F5218',albeniz58]
]
