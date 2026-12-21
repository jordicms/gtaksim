import {blank,outline,pane,ivory} from './casas.js'

// The long, asymmetric gable and chimney are read from Europa.
// The arch and vent are on a separate low cadastral strip, BU 962.
const white='#fbfaf3',honey='#dfab86',teak='#ba8c64',wood='#895338',red='#b86b4a'
const wall=blank(honey),raw=blank(white),a=[-206,-297.3],b=[-181.7,-295.1]
const upper=p=>outline(p,honey,a,[2,6.143])
const low=p=>outline(p,honey,a,[1,3.073])
const shutter=(t,w,c=teak)=>pane(t,w,'mallorquina',.724,2.284,c)
const trim=(t,w,y,c=wood)=>[t,w,y,.416,.192,c,false]
const caps=[.031,.342,.651,.975]
export const balaustres=[
 [959,0,'-199.6,-288.7/-199.7,-287.6/2','34cs',upper([6,3,-206,-297.3,5,-198.8,-296.6])],
 [959,1,'-199.7,-287.6/-206.5,-288.2/2','34cr',{...wall,upper:[shutter(.526,1.376)]}],
 [959,2,'-206.5,-288.2/-206,-297.3/2','34cs',{...wall,upper:[shutter(.126,1.014),shutter(.482,1.614),shutter(.831,1.256)],
   ground:[shutter(.261,1.726),shutter(.484,1.694)],hoods:[trim(.386,4.291,2.387),trim(.521,9.633,6.154)],
   ledges:[[.972,.122,.102,5.984,.142,ivory]]}],
 [959,3,'-206,-297.3/-198.8,-296.8/2','34ct',{...wall,pitch:[1.232,9.025,.218,'#dc9e77',5.366,.091],trim:white,slab:white,guard:.868,
   upper:[pane(.564,1.082,'mallorquina',.122,2.348,teak)],
   rails:[[.501,7.194,1.194,'balaustre',white,1,1]],railPiers:caps.map(t=>[t,.25,1.194,white]),
   ledges:[[.5,7.26,3.917,.093,1.246,white,1.069]],hoods:[[.564,2.416,5.498,.786,.383,wood]],
   patches:[.216,.742].map(t=>[t,.308,5.991,.216,white,'rejilla'])}],
 [960,0,'-201.1,-285.1/-206.7,-285.7/1','34cr',{...low([11,5,-194.3,-288.1,10,-198.1,-284.8]),ground:[shutter(.551,2.715)],hoods:[trim(.5,5.912,2.761)]}],
 [960,1,'-206.7,-285.7/-206.5,-288.2/1','34cr',{...wall,ground:[shutter(.513,1.068)]}],
 [961,0,'-195.2,-278.6/-201.7,-279.1/1','34cr',{...low([5,2,-201.1,-285.1,4,-194.7,-284.5]),ground:[shutter(.563,2.224)],hip:[5.807,.683,.112,0,0,undefined,2.866,'#dca179']}],
 [962,0,'-198.8,-296.6/-198.8,-296.8/1','34ct',low([6,3,-205.9,-298.3,5,-197.5,-296.5])],
 [962,2,'-206,-297.3/-205.9,-298.3/1','34cs',{...wall,ground:[shutter(.49,.715)]}],
 [962,3,'-205.9,-298.3/-197.4,-297.6/1','34ct',{...wall,ground:[shutter(.363,2.761),pane(.651,1.234,'arco',.069,2.327,wood)],
    hoods:[[.501,5.763,2.573,.729,.398,'#8e432d']],
    ashlar:[[.097,.798,-.37,7.588,.575,-.737,'#b7a08a','mamposteria']],
    ledges:[[.096,.864,7.198,.287,.582,'#4e433d',-.744],[.096,1.039,7.485,.195,.691,red,-.823]]}],
 [963,0,'-194.3,-288.1/-199.6,-288.7/2','34cw',upper([5,2,-198.8,-296.6,4,-193.5,-296.1])],
 [963,3,'-197.5,-296.5/-193.5,-296.1/2','34cu',{...wall,hoods:[trim(.517,4.315,2.886)]}],
 [963,4,'-193.5,-296.1/-194.3,-288.1/2','34cw',{...wall,upper:[shutter(.247,1.137),shutter(.683,1.46)],ground:[shutter(.541,1.295)],
    hoods:[trim(.537,2.169,2.514)]}],

 // The BU crosses the grid line. Follow its roof and gable to the
 // end of that same house. The rest of the block is not surveyed here.
 [964,0,'-183.9,-277.9/-184.5,-277.9/1','34cv',outline([7,3,-186.7,-280.4,6,-183.5,-282.8],white,b,[1,2.563])],
 [965,0,'-170.8,-289.1/-167.8,-288.7/1','34cx',outline([4,2,-168.3,-283.4,3,-171.4,-283.8],white,b,[1,3.043])],
 [965,1,'-167.8,-288.7/-168.3,-283.4/1','34cx',{...raw,ground:[shutter(.627,2.12,ivory)],hoods:[trim(.5,5.464,2.922,white)]}],
 [966,0,'-179.6,-284.7/-182.9,-285.1/2','34cx',outline([11,5,-176.4,-292.9,10,-174.9,-284.2],white,b,[2,5.011])],
 [966,1,'-182.9,-285.1/-181.7,-295.1/2','34cv',{...raw,ashlar:[[.074,.527,-.251,5.398,.157,-.235,'#dac6ad','mamposteria']]}],
 [966,2,'-181.7,-295.1/-178.6,-294.7/2','34cx',{...raw,pitch:[1.562,9.875,0,'#e1bd9e',.057,.029],ashlar:[[.894,.711,-.198,5.321,.177,0,'#c7b59d','mamposteria']]}],
 [966,4,'-178.8,-293.2/-176.4,-292.9/2','34cx',{...raw,ground:[pane(.523,1.021,'liston',.062,2.19,white)],hoods:[trim(.541,2.069,2.372,white)]}],
 [966,6,'-176.3,-294.4/-170.2,-293.7/2','34cx',{...raw,pitch:[1.56,9.981,1,'#e1bd9e',.194,2.334]}],
 [967,0,'-174.9,-284.2/-175.2,-281.1/1','34cx',{...outline([4,2,-180,-281.5,3,-179.6,-284.7],white,b,[1,2.993]),porticoSide:true}],
 [967,1,'-175.2,-281.1/-180,-281.5/1','34cx',{...raw,cornerPorch:{width:4.586,depth:2.948,post:.308,inside:ivory,windows:[[2.461,2.651,.11,2.185,'persiana',white]]},
    hoods:[trim(.48,5.382,2.691,white)]}]
]
