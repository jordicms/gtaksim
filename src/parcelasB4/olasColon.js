import {blank,pane} from '../parcelasB3/casas.js'
import {house,door,shade,chalk,iron} from './casas.js'

// The two projecting BU end the runs on either side of the corner.
// 41ir shows FOUR pairs in the box marked 2 by BU. The storage doors,
// separate office and two brown shutters remain on the inner perimeter.
const ochre='#ebcfad',rose='#cbab97',pink='#e6ac98',salmon='#c88269',aluminium='#d5cec2'
const align=[-887.8,154],step=3.246
const base={...blank(ochre),commonFloors:true,trim:rose,dado:['#cd9880',.788]}
const under={...base,groundOnly:true}
const vent=(x,w)=>pane(x,w,'lamas',2.566,3.027,iron)
const vents={...under,ground:[vent(.324,.89),vent(.697,.874)]}
const closed=(x,w)=>shade(x,w,chalk,.122,2.411)
const short=(x,w)=>shade(x,w,chalk,.943,2.334)
const cut=(x,w)=>shade(x,w,chalk,1.677,2.337)
const valances=(t,w,d,colours)=>colours.map((c,i)=>[t,w,(i+2)*step-.326,.164,c,null,d+.015])
const rail=(edge,bulge=.081)=>[{from:1,to:4,edge,rail:'#343137',paint:rose,guard:1.034,bulge}]
const querol={...base,storeys:[5,5*step],align,
 ground:[pane(.119,.748,'chapaVertical',.124,1.797,'#8a9295'),
   ...[.495,.839].map(x=>pane(x,1.302,'vidrio',1.033,2.53,'#797a75','barras'))],
 upper:[closed(.18,.912),short(.456,1.61),short(.802,1.558)],
 rows:[[closed(.18,.912),short(.456,1.61),pane(.802,1.558)]],
 folded:rail([[.018,0],[.018,1.118],[.266,1.118],[.49,1.014],[.728,1.014],[.998,1.179],[.998,0]]),
 overlays:[...valances(.259,3.572,1.114,[pink,rose,pink,pink]),...valances(.737,3.501,1.091,[pink,pink,salmon,pink])],
 ledges:[[.5,7.44,step*5-.116,.162,1.204,rose]],
 dividers:[[.299,1.071,1.815,pink,1,1]],
 pots:[[.498,-.745,.714,step*3+.081],[.764,-.829,.465,step*3+.081]]}
const office={...under,ground:[vent(.235,.844),door(.68,1.877,'#83664c','vitrinas',2.537)],
 recesses:[[1,.562,'#9b7955']],overlays:[[.68,1.879,2.006,.348,'#604536','persiana',.057]]}
// No return rails at the BU joints on Colón. A fold in the outer edge,
// a soft change of awning colour and the divider mark the dwellings.
const services={...base,ground:[.265,.782].map(t=>door(t,.817,aluminium,null,2.203)),
 recesses:[[0,.074,iron],[1,.074,iron]],
 upper:[closed(.258,2.092),short(.776,1.38)],
 folded:rail([[0,1.012],[.306,1.012],[.559,1.212],[.784,1.212],[1,1.026]]),
 overlays:[...valances(.506,6.037,1.174,[chalk,salmon,pink,pink]),
   ...[.214,.835].map(x=>[x,.046,1.053,.14,iron,null,-.053])],
 ledges:[[.5,6.402,step*5-.118,.166,1.259,rose]],
 dividers:[[.033,1.047,2.102,chalk,1,1],[.952,1.081,2.121,chalk,1,1]],
 pots:[.127,.279,.44,.597,.736,.831].map((t,j)=>[t,-.845,j%2?.428:.629,step+.099])}
const shutters={tone:ochre,trim:rose,commonFloors:true,plain:true,
 upper:[short(.207,1.207),short(.442,.993),closed(.779,2.179)],
 folded:rail([[0,1.044],[.243,1.044],[.471,1.171],[.72,1.171],[1,1.012]]),
 overlays:valances(.502,5.931,1.087,[pink,pink,salmon,pink]),
 ledges:[[.5,6.106,step*5-.118,.166,1.259,rose]]}
const salon={...shutters,upper:[closed(.237,2.017),short(.716,1.622)],
 folded:rail([[0,1.026],[.267,1.203],[.463,1.203],[.731,1.044],[1,1.044]]),
 dividers:[[.54,1.073,2.273,chalk,1,2]],shades:[[.22,2.441,1.387,salmon,1,1]]}
const hidden={continuation:true,ground:[],upper:[]}
const returnWall={...blank(ochre),belt:rose}
const pair=[cut(.197,.754),short(.674,1.504)]
const colon={...returnWall,trim:chalk,ground:pair,upper:pair,ledges:[[.5,5.101,-.162,.208,.038,rose]]}
const side={...returnWall,trim:chalk,ground:[short(.479,1.63)],upper:[short(.479,1.63)],
 ledges:[[.5,3.612,-.155,.204,.039,rose]]}

export const olasColon=[
 [19675,14,'-878.3,143.4/-878.6,147/5','41il',vents],
 [19675,15,'-878.6,147/-879.4,154.4/5','41ih',querol],
 [19675,16,'-879.4,154.4/-884.5,154.2/5','41iu',office],
 [19675,17,'-884.5,154.2/-890.9,153.8/5','41is',services],
 [19675,18,'-890.9,153.8/-897,153.5/5','41it',shutters],
 [19675,19,'-897,153.5/-903.1,153.2/5','41ix',salon],
 [19673,0,'-884.6,155.2/-884.5,154.2/2','41ir',house([4,2,-879.4,154.4],ochre,[4,4*step],align,{cantilever:[step,1],bearing:[.004,.145],belt:rose})],
 [19673,1,'-884.5,154.2/-879.4,154.4/2','41ir',hidden],
 [19673,2,'-879.4,154.4/-879.5,155.4/2','41ja',returnWall],
 [19673,3,'-879.5,155.4/-884.6,155.2/2','41ir',colon],
 [19674,0,'-878.6,147/-878.3,143.4/4','41ii',house([4,2,-877.1,143.5],ochre,[4,4*step],align,{cantilever:[step,0],continuation:true})],
 [19674,2,'-877.1,143.5/-877.5,147.1/4','41ii',side],
 [19674,3,'-877.5,147.1/-878.6,147/4','41ii',returnWall],
 [19676,0,'-897.3,144.8/-897.4,146/6','F5518',house([9,3,-900.9,144.6,6,-898.5,141.5],ochre,[6,6*step],align)],
 [19678,0,'-897.3,144.8/-897.1,141.6/1','F5518',house([7,3,-892.4,142],ochre,[1,step],align)]
]
