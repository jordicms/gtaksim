import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,shade,chalk} from './casas.js'

// The two sets of blinds beyond the olive grove sit on the projecting
// corner. The ground floor stops at the original wall of 19568. Carry the
// eaves of 19568 across its span instead of building a second storey.
const tin='#dfdcd2',ochre='#e4b46a',lemon='#efbd70',honey='#efd195',clay='#e3b182'
const inside={continuation:true,domestic:true}
const datum=[-709.1,165.6]
const shutter=(x,w=1.383)=>shade(x,w,'#f3f1e7',.787,2.411)
const grille={...blank(chalk),ground:[.371,.668].map(x=>pane(x,.926,'carbon',2.16,2.532,'#aca89a')),
 ledges:[[.5,6.356,2.989,.119,.232,'#dfdcd3']]}
const annex={...blank(ochre),ground:[door(.592,2.889,'#ece8d6','persiana',2.322)]}
const aile={ground:[door(.616,1.116,chalk,'liston')],hip:[4.368,.585,.174,.04,4.739,undefined,2.009,clay]}
const main={
 upper:[shutter(.276,1.379),shutter(.751,1.364)],ground:[shutter(.532,1.819)]
}
const fan={...blank(lemon),groundOnly:true,ground:[shutter(.429,1.513)]}
const pair={...blank(lemon),groundOnly:true,ground:[shutter(.413,1.052)]}
const cross={...blank(lemon),upper:[shutter(.482,1.268)],
 hip:[4.697,1.015,.247,1.745,0,undefined,2.252,clay]}
const glass={...blank(honey),ground:[shutter(.291,1.409),shutter(.756,.767)],
 hip:[8.443,1.326,.277,.012,6.724,undefined,3.843,clay],trim:chalk}
const side={ground:[shade(.585,1.428)],hip:[2.38,.444,.223,0,.022,undefined,1.343,clay]}
export const amarilla=[
 [19565,0,'-719.7,171.9/-714.1,173/1','42bu',house([8,4,-709.2,176],chalk,[1,3.019],[-714.1,173],{roofTone:tin})],
 [19565,7,'-720.8,178/-719.7,171.9/1','42cn',grille],
 [19566,0,'-724.6,165.6/-722.7,162.8/1','42bu',house([6,3,-713.8,165.8],ochre,[1,3.215],[-721.7,167.5],{ground:[shade(.433,1.27)],roofTone:clay})],
 [19566,4,'-714.7,169.3/-721.7,167.5/1','F5486',annex],
 [19567,3,'-704.2,167.5/-706.4,169.1/1','F5486',house([6,0,-703.1,161.1],ochre,[1,3.067],datum,aile)],
 [19567,4,'-706.4,169.1/-709.1,165.6/1','42bt',{...blank(ochre),ground:[shade(.511,1.322)]}],
 [19567,5,'-709.1,165.6/-703.1,161.1/1','F5486',inside],
 [19568,1,'-709.1,165.6/-713.1,160.2/2','42cp',house([9,4,-710.5,153.3,7,-703,155.4],lemon,[2,6.014],datum,main)],
 [19568,2,'-713.1,160.2/-715.5,157/2','42bt',fan],
 [19568,3,'-715.5,157/-710.5,153.3/2','42bw',pair],
 [19568,4,'-710.5,153.3/-706.7,150.4/2','42co',{...blank(lemon),ground:[shade(.558,1.569)],upper:[pane(.733,1.115,'carbon',.88,2.091,'#dcd3ba')]}],
 [19568,5,'-706.7,150.4/-704,154/2','42bt',cross],
 [19568,6,'-704,154/-703,155.4/2','42cd',{...blank(lemon),partyTop:3.191}],
 [19568,7,'-703,155.4/-705.7,157.5/2','42cd',{...blank(lemon),partyTop:3.191}],
 [19568,8,'-705.7,157.5/-703.1,161.1/2','42cd',{...blank(lemon),partyTop:3.233}],
 [19568,0,'-703.1,161.1/-709.1,165.6/2','F5486',{...blank(lemon),partyTop:2.994,upper:[shade(.35,1.388)]}],
 [19569,0,'-713.1,160.2/-713.9,160.7/1','42cn',house([6,3,-711.1,152.5],honey,[1,3.007],datum,{cantilever:[3.007,5]})],
 [19569,1,'-713.9,160.7/-716.9,156.8/1','42cm',glass],
 [19569,2,'-716.9,156.8/-711.1,152.5/1','42cm',{...blank(honey)}],
 [19569,3,'-711.1,152.5/-710.5,153.3/1','42cm',{...blank(honey)}],
 [19569,4,'-710.5,153.3/-715.5,157/1','42bt',inside],
 [19569,5,'-715.5,157/-713.1,160.2/1','42bt',inside],
 [19570,1,'-702.1,152.5/-698.4,157.6/1','42bv',house([6,4,-705.7,157.5],ochre,[1,3.246],datum,side)],
 [19570,3,'-703.1,161.1/-705.7,157.5/1','42bv',inside],
 [19570,4,'-705.7,157.5/-703,155.4/1','42bv',inside],
 [19570,5,'-703,155.4/-704,154/1','42bv',inside],
 [19571,0,'-711.1,141.9/-708,144.4/1','42bt',house([4,2,-710.5,147.6],ochre,[1,2.426],[-711.1,141.9],{hip:[4.103,.538,.217,0,0,undefined,1.916,clay]})]
]
