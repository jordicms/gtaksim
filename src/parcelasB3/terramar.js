import {blank,outline,ivory,clay,blind,grille,canopy,pane} from './casas.js'

// The two sides of the no-through street have different plans. The
// photographed salmon porch turns the corner, the opposite pair has
// a narrow landing window in the middle of the blank gable end.
const salmon='#db9979',pale='#f2e5d7',edge='#ffc7a6',warm='#d7ad93'
const first=[-707.7,-324.8],second=[-709.6,-345.9]
const house=(whole,point,tone=salmon)=>outline(whole,tone,point,[2,6.158])
const returnOfPorch=(t,w,d,n)=>({from:0,to:0,t,w,d,walkIn:true,guard:0,wall:0,soffit:.244,inside:salmon,lining:edge,
 posts:Array.from({length:n-1},(_,i)=>[(i+1)/n,.297,.068]),
 slots:[[.271,1.694,.136,2.526,'galeria','#a9a69b'],[.73,1.351,.828,1.673,'media','#f3eee1',ivory]]})
const gallery={...blank(salmon),trim:ivory,ground:[],upper:[grille(.164,1.261),blind(.493,1.731),grille(.816,1.335)],
 ledges:[canopy(.5,13.745,.458,5.971),[.5,13.431,2.827,.141,.196,edge]],loggias:[returnOfPorch(.496,12.473,1.223,4)]}
const porch={...blank(salmon),trim:ivory,upper:[blind(.195,1.513),grille(.555,1.279),grille(.854,1.319)],
 ledges:[canopy(.5,12.852,.461,5.962),[.5,12.646,2.821,.143,.198,edge]],loggias:[returnOfPorch(.543,9.862,1.738,3)]}
const redRoof=solar=>({...blank(salmon),ridge:[13.102,1.538,6.373,.447,'#e1a887',
  solar?[.427,5.844,.744,5.672,5,4]:null,0,1.263],trim:ivory,flues:[[.722,5.141,1.986,.462,salmon,'curva']]})
const warmSide={...blank(salmon),upper:[grille(.218,1.16),grille(.775,1.241)],ground:[grille(.672,1.172)]}

const south=[-686.5,-325.2],north=[-688.1,-349.7]
const cream=(whole,point)=>house(whole,point,pale)
const landing=t=>({...blank(pale),patches:[[t,.556,2.562,2.878,'#696963','luna'],
 ...[t-.264,t+.226].map(x=>[x,.316,5.695,.207,warm,'rejilla'])],ledges:[[t,2.857,5.746,.11,.217,ivory]]})
const side={...blank(pale),ground:[grille(.454,1.147)],upper:[blind(.5,1.287)],ledges:[canopy(.5,1.657,.344,5.576)]}
const sideDoor={...blank(pale),ground:[pane(.497,1.122,'lacado',.162,2.46,ivory)],surround:ivory,upper:[blind(.512,.887)],
 ledges:[canopy(.49,1.942,.588,2.719)]}
const gable=()=>({...landing(.51),pitch:[1.736,14.023,.502,'#ddb28d',.079,.163],
 rafters:[.585,ivory,ivory,.295],flues:[[.607,3.407,2.117,.594,ivory,'curva']]})
const window={...blank(pale),ground:[grille(.468,1.467)],upper:[blind(.456,1.319)]}
export const terramar=[
 [22362,0,'-710.7,-324.6/-707.7,-324.8/2','F6221',house([14,7,-712.6,-314.9,13,-710.5,-321.6],first)],
 [22362,1,'-707.7,-324.8/-706.8,-312.4/2','F6221',{...redRoof(false),...porch}],
 [22362,2,'-706.8,-312.4/-720.1,-311.4/2','32b',gallery],
 [22363,0,'-710.7,-324.6/-710.5,-321.6/2','F6221',house([17,8,-716.8,-314.6,16,-715.7,-324.2],first)],
 [22363,13,'-721.4,-320.4/-721.8,-325.7/2','32bf',warmSide],[22363,14,'-721.8,-325.7/-715.8,-326.2/2','32bf',warmSide],
 [22364,0,'-712.6,-345.6/-709.6,-345.9/2','F6221',house([14,7,-714.5,-336,13,-712.3,-342.7],second)],
 [22364,1,'-709.6,-345.9/-708.7,-333.4/2','F6221',{...redRoof(true),...porch}],[22364,2,'-708.7,-333.4/-722,-332.4/2','F6221',gallery],
 [22365,0,'-712.6,-345.6/-712.3,-342.7/2','F6221',house([17,8,-718.7,-335.7,16,-717.5,-345.3],second)],
 [22365,13,'-723.3,-341.5/-723.7,-346.8/2','32bf',warmSide],[22365,14,'-723.7,-346.8/-717.7,-347.2/2','32bf',warmSide],

 [22378,0,'-687.4,-300.5/-690.5,-300.7/1','32c',{...outline([5,2,-688.4,-303.3,4,-687.5,-302.1],'#bdb4a6',[-688.3,-302.1],[1,2.077]),
   patches:[[.546,2.06,.182,1.602,'#929286','rejilla']],ledges:[[.5,3.211,1.956,.154,.172,'#cdc7bc']]}],
 [22379,0,'-677,-318.9/-686.9,-318.1/2','32bg',{...cream([8,4,-686.5,-325.2,7,-677.3,-322.9],south),...gable()}],
 [22379,1,'-686.9,-318.1/-687.2,-321.6/2','32bf',side],[22379,3,'-686.2,-321.7/-686.5,-325.2/2','32bf',sideDoor],
 [22380,0,'-676.3,-326/-686.5,-325.2/2','32bf',cream([8,4,-688,-332.1,7,-676.5,-329],south)],
 [22380,1,'-686.5,-325.2/-686.7,-328.7/2','32bf',sideDoor],[22380,3,'-687.7,-328.6/-688,-332.1/2','32bf',side],[22380,4,'-688,-332.1/-678,-332.8/2','32bf',landing(.507)],
 [22381,0,'-676.1,-323/-674.8,-323.1/2','32bg',cream([6,3,-676.9,-317.9,5,-677.3,-322.9],south)],[22381,1,'-674.8,-323.1/-674.4,-318.1/2','32bg',window],
 [22382,0,'-676.5,-329/-677.7,-328.9/2','32bf',cream([6,3,-678.1,-333.9,5,-675.2,-329.1],south)],
 [22383,0,'-685.1,-342.9/-684.9,-341.2/1','32bf',{...outline([8,4,-688.1,-349.7,7,-688.6,-342.6],pale,north,[1,3.051]),cap:['ático',0,.211,ivory]}],
 [22383,2,'-690.1,-340.8/-690.8,-349.5/1','32bf',{...blank(pale),ground:[pane(.615,2.797,'galeria',.127,2.658,'#788485')]}],
 [22384,0,'-685.1,-342.9/-688.6,-342.6/2','32bf',{...cream([9,4,-688.1,-349.7,8,-678.6,-343.4],north),...landing(.716)}],
 [22384,1,'-688.6,-342.6/-688.8,-346.1/2','32bf',{...side,
   ridge:[10.014,1.728,5.148,.294,'#ddb38e',[.387,4.997,5.572,9.849,4,3],10.581,0]}],[22384,2,'-688.8,-346.1/-687.8,-346.2/2','32bf',sideDoor],
 [22385,0,'-677.9,-350.5/-688.1,-349.7/2','32bf',cream([8,4,-689.6,-356.6,7,-678.1,-353.5],north)],
 [22385,1,'-688.1,-349.7/-688.3,-353.2/2','32bf',sideDoor],[22385,3,'-689.3,-353.1/-689.6,-356.6/2','32bf',side],[22385,4,'-689.6,-356.6/-679.6,-357.4/2','32bf',landing(.493)],
 [22386,0,'-677.7,-347.5/-676.4,-347.6/2','32bf',cream([6,3,-678.5,-342.4,5,-678.9,-347.4],north)],
 [22387,0,'-678.1,-353.5/-679.3,-353.4/2','32bf',cream([6,3,-679.7,-358.4,5,-676.8,-353.6],north)]
]
