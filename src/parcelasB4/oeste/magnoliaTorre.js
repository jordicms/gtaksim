import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../casas.js'

// CP 5474, Magnòlia 9. Pale brick, twin arched windows and blue glazed
// tiles over the main storey, the porch and the round stair tower.
const pale='#e8d49c',blue='#3f6d9f',glazed='#5f8cc6',cream='#f7efdb',one=[1,3.187],two=[2,6.313]
const brick={...blank(pale),trim:cream,finish:'ladrillo'}
const arch=(t,w=.987,b=.587,h=2.313)=>pane(t,w,'arco',b,h,blue)
const pairOf=(t,L,w=.987)=>[-1,1].map(s=>arch(t+s*(w*.5+.093)/L,w))
const narrow=pane(.5,.347,'arco',.913,2.213,blue)
export const magnolia9=[
 [19523,40,'-592.5,301.9/-587.8,302.1/2','46at',house([52,0,-586.5,318.2,26,-593.3,309.8],pale,two,[-592.5,301.9],{...brick,upper:pairOf(.5,4.7)},brick)],
 // The hip covers the straight body and leaves the turret outside.
 [19523,10,'-593.1,316.7/-593,313.3/2','46at',{...brick,ground:[pane(.5,1.213,'media',.913,2.227,blue)],upper:[arch(.5,1.213)],hip:[10.413,1.713,.387,11.4,1.413,undefined,5.593,glazed,'lamas']}],
 [19523,37,'-592.8,304.5/-592.8,302.9/2','46at',{...brick,upper:[arch(.5)],overlays:[[.5,.913,.813,1.113,'#f2ead2','flor',.052]]}],
 [19523,29,'-593,309.2/-593,307.9/2','46at',{...brick,upper:[pane(.5,.813,'arco',.587,2.313,blue)]}],[19523,33,'-592.9,306.9/-592.9,305.6/2','46at',{...brick,upper:[pane(.5,.813,'arco',.587,2.313,blue)]}],
 ...[[19523,13,'-593.7,313.2/-594.1,312.9/2'],[19523,17,'-594.6,312.2/-594.7,311.7/2'],[19523,22,'-594.5,310.6/-594.2,310.2/2'],[19523,23,'-594.2,310.2/-593.8,309.9/2']].map(key=>[...key,'46at',{...brick,ground:[narrow],upper:[narrow]}]),
 [19525,13,'-585.1,298.2/-580.6,298.4/1','46at',house([28,0,-583,317.4,14,-580.6,298.4],pale,one,[-587.6,298.1],{...brick,ground:[...pairOf(.31,4.5,.813),...pairOf(.73,4.5,.813)],
   hip:[4.013,.713,.287,0,2.713,undefined,2.293,glazed,'lamas']},brick)],
 [19525,11,'-587,297.9/-585.3,298/1','46at',{...brick,ground:[pane(.5,1.187,'arco',.06,2.487,blue)]}],
 [19525,8,'-587.8,302.1/-587.6,298.1/1','46at',{...brick,ground:pairOf(.5,4)}],
 [19525,16,'-580.5,299.4/-580.6,302.2/1','46cl',{...brick,ground:[arch(.5,1.187)]}],[19525,24,'-579.8,307.6/-580.1,315.2/1','46cl',{...brick,ground:[arch(.21),arch(.5),arch(.79)]}],
 [19522,0,'-586.5,318.2/-593.2,317.9/1','46cl',house([12,0,-586.5,318.2,6,-590.5,316.8],pale,one,[-593.1,316.7],{...brick,ground:[...pairOf(.29,6.71),...pairOf(.71,6.71)]},brick)],
 [19524,0,'-583.1,318.4/-583.1,318.6/1','46cl',house([16,0,-583.1,318.4,8,-584.9,319.9],pale,one,[-586.5,318.3],{...brick},brick)]
]

// CP 5457. One brick storey among pines. The gable faces Magnòlia over
// the hedge (2013); the openings of the other sides are estimates.
const old='#b7785a',timber='#7a5439'
const rough={...blank(old),trim:'#e6d8c0',plain:false,teja:true,eave:.313,finish:'ladrillo'}
const wood=(t,w=1.187)=>pane(t,w,'mallorquina',.913,2.227,timber)
export const magnolia4=[
 [19451,7,'-547.3,302/-536.1,301.8/1','46bc',house([14,0,-555.3,322.6,7,-547.3,302],old,[1,3.013],[-547.3,302],{...rough,ground:[pane(.17,1.187,'chapaVertical',.06,2.313,timber),wood(.41,1.487),pane(.77,2.813,'chapaVertical',.06,2.313,timber)]},rough)],
 [19451,1,'-555.4,316.4/-548.1,316.3/1','46cn',{...rough,ground:[wood(.31),wood(.73)]}],[19451,6,'-547.1,314.4/-547.3,302/1','46bc',{...rough,ridge:[11.313,1.487,5.657,.413,'#c98f6b',undefined,0,8.113],ground:[wood(.19),wood(.5),pane(.81,1.087,'portal',.06,2.387,timber)]}],
 [19451,0,'-555.3,322.6/-555.4,316.4/1','46cn',{...rough,ground:[wood(.5)]}],[19451,13,'-533.7,322.3/-555.3,322.6/1','46cn',{...rough,ground:[wood(.17),wood(.39),wood(.61),wood(.83)]}],
 [19451,12,'-534,309.6/-533.7,322.3/1','46cn',{...rough,ground:[wood(.23),wood(.5),wood(.77)]}],[19451,8,'-536.1,301.8/-536,306/1','46cn',{...rough,ground:[wood(.5)]}],
 [19451,11,'-539.3,309.7/-534,309.6/1','46cn',{...rough,ground:[wood(.5)]}]
]
export const magnoliaTorre=[...magnolia9,...magnolia4]
