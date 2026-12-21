import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../casas.js'
import {fourPitch} from './piezas.js'

// CP 5476, at the fork of Romerets and Farja. Brick under a white
// cornice; only the small upper room stands over the hedge.
const white='#f8f4e9',brick='#b8704f',one=[1,3.087],two=[2,6.113]
const plain={...blank(brick),trim:white,plain:false,eave:.247,finish:'ladrillo'}
const pale=(t,w=1.187,b=.913,h=2.241)=>pane(t,w,'persiana',b,h,white)
export const farja34=[
 [19540,6,'-661.7,239.7/-654.9,238.9/1','46al',house([9,0,-657.4,246.1,4,-665.2,239.3],brick,one,[-664.5,244.2],{...plain,ground:[pale(.23),pale(.53),pale(.81,.913)]},plain)],
 [19540,3,'-664.5,244.2/-665.2,239.3/1','46al',{...plain,ground:[pale(.29),pale(.71)]}],[19540,1,'-662.2,246.7/-662.6,244/1','46al',{...plain,ground:[pane(.5,1.087,'portal',.06,2.387,white)]}],
 [19540,7,'-654.9,238.9/-653.9,245.6/1','46cf',{...plain,ground:[pane(.33,2.213,'galeria',.273,2.387,white),pale(.77)]}],[19540,4,'-665.2,239.3/-661.8,239/1','46al',{...plain,ground:[pale(.5)]}],
 [19539,2,'-656,256/-660.1,250.2/1','46cf',house([10,0,-652.4,255.5,5,-662.2,247.5],brick,one,[-662.2,246.7],{...plain,ground:[pale(.23),pale(.71)]},plain)],
 [19539,3,'-660.1,250.2/-660.6,247.3/1','46cf',{...plain,ground:[pale(.5,.913)]}],[19539,0,'-652.4,255.5/-655.3,256/1','46cf',{...plain,ground:[pale(.5)]}],
 [19539,9,'-653.2,249.8/-652.4,255.5/1','46cf',{...plain,ground:[pane(.31,1.813,'galeria',.273,2.387,white),pale(.77)]}],
 [19538,2,'-657.4,246.1/-653.9,245.6/2','46al',house([4,0,-653.2,249.8,2,-657.4,246.1],brick,two,[-657.4,246.1],{...plain,upper:[pale(.5)]},plain)],
 [19538,1,'-656.9,250.2/-657.4,246.1/2','46al',{...plain,upper:[pale(.5,1.413)]}],[19538,3,'-653.9,245.6/-653.2,249.8/2','46cf',{...plain,upper:[pale(.5,1.413)]}]
]

// CP 5481. Reddish stone, white balustrades at each terrace and maroon
// louvred shutters. The three-storey body stands at the north-west.
const stone='#a5705a',maroon='#7b3737'
const rubble={...blank(stone),trim:white,finish:'mamposteria'}
const roof=(n,h=.813)=>['balaustre',n,h,white]
const shut=(t,w=1.087,b=.813,h=2.287)=>pane(t,w,'mallorquina',b,h,maroon)
const rail=(t,w,d=.613)=>[t,w,d,'balaustre',white,1,1]
export const farja32=[
 [19557,1,'-637.4,265/-637,260.1/3','46cg',house([4,0,-631.3,265.5,2,-637,260.1],stone,[3,9.387],[-637,260.1],{...rubble,cap:roof(3),ground:[shut(.5)],upper:[shut(.5)]},{...rubble,cap:roof(3)})],
 [19557,0,'-631.3,265.5/-637.4,265/3','46av',{...rubble,cap:roof(3),ground:[shut(.5)],upper:[shut(.29),shut(.71)]}],
 [19557,2,'-637,260.1/-630.9,260.6/3','46am',{...rubble,cap:roof(3),rows:[[],[shut(.5,1.287)]]}],[19557,3,'-630.9,260.6/-631.3,265.5/3','46av',{...rubble,cap:roof(3),upper:[shut(.5)]}],
 [19559,3,'-636,248/-625.5,248.8/2','46am',house([7,0,-630.9,260.6,3,-636,248],stone,two,[-636,248],{...rubble,cap:roof(5),ground:[shut(.19),pane(.5,1.413,'portal',.06,2.513,maroon),shut(.81)],
   upper:[shut(.19),shut(.5,1.413,.12,2.413),shut(.81)],rails:[rail(.5,2.913)]},{...rubble,cap:roof(4)})],
 [19559,5,'-625.9,253/-626.5,260.9/2','46am',{...rubble,cap:roof(4),ground:[shut(.31),shut(.73)],upper:[shut(.31),shut(.73)]}],
 [19559,1,'-637,260.1/-636.7,257.4/2','46cg',{...rubble,cap:roof(2),upper:[shut(.5)]}],
 [19560,4,'-640.5,247.6/-636,248/1','46am',house([6,0,-636.7,257.4,3,-640.9,253.6],stone,one,[-640.5,247.6],{...rubble,cap:roof(3),ground:[pane(.5,2.413,'arco',.06,2.587,maroon)]},{...rubble,cap:roof(3)})],
 [19560,3,'-640.9,253.6/-640.5,247.6/1','46cg',{...rubble,cap:roof(4),ground:[shut(.27),shut(.73)]}],[19560,1,'-639,257.3/-638.7,253.8/1','46cg',{...rubble,cap:roof(2),ground:[shut(.5)]}],
 [19561,0,'-625.5,248.8/-619.8,249.3/1','46am',house([4,0,-625.5,248.8,2,-620.2,253.5],stone,[1,2.287],[-625.5,248.8],{...rubble,cap:roof(4),ground:[pane(.5,3.613,'media',.613,1.887,'#d8d2c4')]},{...rubble,cap:roof(3)})],
 [19558,0,'-626.5,260.9/-627,267.6/1','46cg',house([5,0,-626.5,260.9,2,-631.4,267.2],stone,one,[-630.9,260.6],{...rubble,cap:roof(3),ground:[shut(.31),shut(.71)]},{...rubble,cap:roof(3)})],
 [19558,1,'-627,267.6/-631.4,267.2/1','46av',{...rubble,cap:roof(3),ground:[shut(.5)]}],
 [19556,1,'-629.1,277.7/-612.2,279/1','46cg',house([4,0,-629.5,283.2,2,-612.2,279],white,[1,2.813],[-629.1,277.7],{ground:[pane(.17,2.413,'chapaVertical',.06,2.313,maroon),shut(.43),shut(.63),shut(.83)],plain:false,teja:true,eave:.313},{...blank(white),plain:false,teja:true,eave:.313})],
 [19556,3,'-612.6,284.4/-629.5,283.2/1','46av',{...blank(white),plain:false,teja:true,eave:.313,ground:[shut(.2,.813,1.313,2.087),shut(.5,.813,1.313,2.087),shut(.8,.813,1.313,2.087)]}]
]

// CP 5482. Two ochre storeys over a semi-basement, with arched openings
// closed by white shutters and a ramp behind a white balustrade.
const ochre='#d3a07a'
// White louvres up to the springing and a fanlight closing the arch.
const bow=(t,w=1.313,b=.313,h=2.587)=>[pane(t,w,'persiana',b,h-w*.5,white),pane(t,w,'luneta',h-w*.5,h,white)]
const storey={...blank(ochre),trim:white,belt:white}
export const farja30=[
 [19562,3,'-588.7,241.6/-573.9,242.3/3','46an',house([5,0,-574,245.2,2,-589.1,252.5],ochre,[3,9.213],[-588.7,241.6],{...storey,ground:[pane(.17,2.813,'chapaVertical',.06,2.413,white),pale(.47,.913,1.313,2.087),pale(.63,.913,1.313,2.087),pale(.83,.913,1.313,2.087)],
   rows:[[...bow(.13),...bow(.37),...bow(.63),...bow(.87)],[pale(.13),pale(.37,1.413,.12,2.413),pale(.63,1.413,.12,2.413),pale(.87)]],
   rails:[[.5,14.413,.913,'balaustre',white,1,1],[.5,5.813,.713,'balaustre',white,2,2]],
   hip:fourPitch([10.907,0.037,0,14.817],1.913,'#d6986e',.513)},storey)],
 [19562,2,'-589.1,252.5/-588.7,241.6/3','46an',{...storey,ground:[pale(.5,.913,1.313,2.087)],rows:[[...bow(.27),...bow(.73)],[pale(.27),pale(.73)]]}],
 [19562,0,'-574,245.2/-574.4,253.1/3','46ch',{...storey,rows:[[...bow(.29),...bow(.71)],[pale(.29),pale(.71)]]}],
 [19562,1,'-574.4,253.1/-589.1,252.5/3','46av',{...storey,ground:[pane(.5,5.213,'galeria',.187,2.387,white)],rows:[[...bow(.15),...bow(.38),...bow(.62),...bow(.85)],[pale(.15),pale(.38),pale(.62),pale(.85)]],
   rails:[[.5,8.213,.813,'balaustre',white,1,1]]}]
]
export const farjaTorres=[...farja34,...farja32,...farja30]
