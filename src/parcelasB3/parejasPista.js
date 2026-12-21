import {blank,outline,ivory,canopy,grille,blind,pane} from './casas.js'

// Four pairs are legible in plan. Each pair shares one low roof but
// has different porches and shutters. The centre house faces Jaume I.
const chalk='#faf7ec',fired='#b9785b',wood='#874a33'
const door=(t,w=1.198,c=wood)=>pane(t,w,'liston',.046,2.407,c)
const shutter=(t,w=1.416,s=.846,c=wood)=>pane(t,w,'mallorquina',s,2.274,c)
const wide=(t,w=3.271,s=1.212)=>pane(t,w,'galeria',s,2.276,'#8e9da0')
const garage=w=>pane(.511,w,'persiana',.036,2.47,'#f8f6e8')
const cap=(w,l,r,boards)=>({hip:[w,1.396,.563,l,r,boards,w*.395,'#d7ad94']})
const pv=[1,1.224,1.492,1.122,[5,3]]
const upper=[-505.1,-304],lower=[-507.4,-264.5]
const jaume=[-470.2,-300.9],middle=[-469.9,-280.5],south=[-470.1,-261.9]
function home(align,tone,h){
 const full=w=>outline(w,tone,align,[2,h])
 const low=w=>outline(w,tone,align,[1,h*.5])
 const wall=blank(tone)
 return {full,low,wall}
}
const pair=home(upper,chalk,6.182),park=home(lower,'#f7efe0',6.311)
const east=home(jaume,'#fbf8f0',6.25),single=home(middle,fired,6.24),corner=home(south,'#fffaef',6.339)
const shade=(w,y=2.935)=>[.5,w,y,.163,.527,chalk]
const stack=u=>[u,2.32,1.994,.63,ivory,'huecos']
const slit=(t,w=.822)=>pane(t,w,'vidrio',1.375,2.114,'#839495')
const guard=(w,d,c=ivory)=>[.5,w,d,'baranda',c]
const gallery=(w,d,h=1)=>({from:h,to:h,relative:true,t:.5,w,d,guard:h?.916:0,wall:h?.139:0,walkIn:h===0,kind:'baranda',
  rail:chalk,soffit:.186,lining:ivory,inside:'#c7b59d',
  slots:[[.493,w-.325,.166,2.338,'galeria','#a9b5b4']]})
export const parejasPista=[
 // Oceania at Borriana. Keep the low porch below its own terrace.
 [22534,0,'-493.8,-303.2/-505.1,-304/2','33ax',pair.full([9,4,-503.6,-307.5,8,-493.5,-307.4])],
 [22534,1,'-505.1,-304/-504.9,-307/2','33ax',{...pair.wall,ground:[door(.385),grille(.795,.64)],upper:[slit(.431)],ledges:[shade(3.287)]}],
 [22534,4,'-503.6,-307.5/-499.2,-307.2/2','33ax',{...pair.wall,upper:[blind(.5,1.826,.179)],ground:[wide(.531,2.244,.263)]}],
 [22534,7,'-493.3,-310.5/-493.5,-307.4/2','33ax',{...pair.wall,upper:[blind(.53,2.187)],ground:[grille(.52,1.741)]}],
 [22533,0,'-498.9,-310.9/-499.2,-307.2/1','33ax',pair.low([6,3,-503.6,-307,5,-504.6,-311.3])],
 [22533,4,'-504.9,-307/-504.6,-311.3/1','33ax',{...pair.wall,ground:[garage(3.311)],ledges:[shade(4.671)]}],
 [22537,0,'-501.2,-296/-500.8,-300.4/2','33f',{...pair.full([6,3,-505.1,-304,5,-494.3,-295.6]),upper:[blind(.487,1.51,.218)]}],
 [22537,2,'-505.3,-300.7/-505.1,-304/2','33f',{...pair.wall,...cap(11.637,7.718,6.893,pv),upper:[slit(.375,.931),slit(.817,.54)],
   ground:[wide(.534,2.269,.162)],flues:[stack(.158),stack(2.115)],ledges:[shade(3.391)]}],
 [22537,4,'-493.8,-303.2/-494.3,-295.6/2','33f',{...pair.wall,ground:[wide(.324,2.872),wide(.804,2.212)],upper:[blind(.328,1.581),blind(.799,1.453)]}],
 [22538,0,'-501.2,-296/-505.6,-296.3/1','33f',pair.low([4,2,-505.3,-300.7,3,-500.8,-300.4])],
 [22538,1,'-505.6,-296.3/-505.3,-300.7/1','33f',{...pair.wall,loggias:[gallery(3.924,3.519,0)],ledges:[shade(4.863)]}],
 [22536,0,'-494.4,-294/-501.3,-294.4/2','33f',{...pair.full([4,2,-501.2,-296,3,-494.3,-295.6]),upper:[blind(.276,1.551),blind(.718,1.543)]}],
 [22535,0,'-494.4,-294/-494.5,-292.4/1','33f',pair.low([4,2,-501.4,-293,3,-501.3,-294.4])],
 [22535,1,'-494.5,-292.4/-501.4,-293/1','33f',{...pair.wall,ground:[wide(.5,4.954,.189)],ledges:[shade(7.16)]}],

 // Park side. The two sides of the garage are not on the same datum
 // as the canopy. Its terrace starts over the garage door.
 [22541,0,'-503,-264.4/-507.4,-264.5/2','33h',park.full([12,6,-505.3,-267.6,11,-495.3,-264])],
 [22541,1,'-507.4,-264.5/-507.3,-266.2/2','33h',{...park.wall,...cap(11.906,5.34,7.642),upper:[shutter(.526,1.215)],
   ground:[door(.523)],ledges:[shade(1.943)]}],
 [22541,3,'-506.8,-266.2/-506.7,-267.4/2','33h',{...park.wall,upper:[shutter(.5,.911)],ground:[grille(.5,.82)]}],
 [22541,6,'-505.3,-267.6/-505.1,-271.4/2','33h',{...park.wall,loggias:[gallery(3.553,1.937)],ground:[wide(.553,2.784)]}],
 [22541,7,'-505.1,-271.4/-497.2,-271.3/2','33g',{...park.wall,upper:[shutter(.28),shutter(.647)],ground:[grille(.288,1.14)]}],
 [22540,0,'-505.1,-271.4/-505.3,-267.6/1','33h',park.low([4,2,-506.7,-267.6,3,-506.5,-271.5])],
 [22540,2,'-506.7,-267.6/-506.5,-271.5/1','33h',{...park.wall,ground:[garage(3.08)],ledges:[shade(4.195)]}],
 [22539,0,'-495.3,-264/-495.1,-268/1','33h',park.low([7,3,-497.2,-271.3,6,-494.7,-263.9])],
 [22543,0,'-497.9,-256.6/-505.9,-257.1/2','33j',{...park.full([12,6,-507.4,-264.5,11,-497.9,-259.9]),upper:[shutter(.191),shutter(.438),wide(.824,2.326)],
   ground:[grille(.224,1.481),door(.513),grille(.86,1.312)],ledges:[canopy(.5,8.35,.49,2.802)]}],
 [22543,1,'-505.9,-257.1/-505.7,-261.3/2','33s',{...park.wall,loggias:[gallery(3.815,1.127)],ground:[wide(.527,3.011)]}],
 [22543,3,'-507,-261.3/-507,-262.7/2','33s',{...park.wall,upper:[shutter(.498,.971)],ground:[door(.512,.977)]}],
 [22543,5,'-507.5,-262.7/-507.4,-264.5/2','33s',{...park.wall,upper:[shutter(.492,1.15)],ground:[grille(.497,1.141)]}],
 [22544,0,'-505.9,-257.1/-507.2,-257.1/1','33j',park.low([4,2,-507,-261.3,3,-505.7,-261.3])],
 [22544,1,'-507.2,-257.1/-507,-261.3/1','33s',{...park.wall,ground:[garage(3.528)],ledges:[shade(4.517)]}],
 [22542,0,'-494.9,-256/-497.7,-256/1','33s',park.low([9,4,-497.3,-259.8,8,-494.9,-257.8])],

 // Opposite side of the block. The projecting garage of the last
 // pair breaks the line of their terraces.
 [22532,0,'-470.2,-300.9/-481.4,-302.1/2','33x',east.full([7,3,-475.7,-304.4,6,-469.7,-308])],
 [22532,5,'-475.4,-308.3/-469.7,-308/2','33x',{...east.wall,upper:[blind(.5,2.355)],ground:[wide(.565,2.252)]}],
 [22532,6,'-469.7,-308/-470.2,-300.9/2','33x',{...east.wall,...cap(11.299,8.205,.035),ground:[garage(3.414),door(.865)],
   upper:[slit(.312,1.087),slit(.504,1.105),blind(.783,1.438)],ledges:[shade(7.524)],flues:[stack(.067)]}],
 [22531,0,'-475.4,-308.3/-475.5,-305.3/1','33x',east.low([5,2,-475.7,-304.4,4,-481,-308.7])],
 [22521,0,'-476.9,-293.3/-476.7,-296.5/2','33x',east.full([7,3,-481.4,-302.1,6,-470.6,-292.9])],
 [22521,4,'-470.2,-300.9/-470.5,-295.7/2','33x',{...east.wall,upper:[blind(.263,1.517),slit(.78,1.216)],ground:[garage(3.704)],
   ledges:[shade(5.246)]}],
 [22521,5,'-470.5,-295.7/-470.6,-292.9/2','33y',{...east.wall,upper:[wide(.453,2.119)],ground:[door(.433)]}],
 [22521,6,'-470.6,-292.9/-476.9,-293.3/2','33y',{...east.wall,upper:[blind(.69,1.797),blind(.352,1.576)],ground:[wide(.483,2.512)]}],
 [22522,0,'-476.9,-293.3/-481.9,-293.6/1','33y',east.low([4,2,-481.7,-296.7,3,-476.7,-296.5])],

 [22524,0,'-472.6,-276.1/-477.4,-276.6/2','33aa',{...single.full([9,4,-476.4,-285.3,8,-472.2,-280.7]),upper:[blind(.589,1.657)],ground:[grille(.717,1.635)]}],
 [22524,5,'-476.3,-286.1/-469.5,-285.5/2','33aa',{...single.wall,upper:[blind(.672,1.57)],ground:[wide(.482,2.659)]}],
 [22524,6,'-469.5,-285.5/-469.9,-280.5/2','33aa',{...single.wall,...cap(10.488,4.359,.073,[-1,1.326,1.437,1.078,[4,3]]),finish:'ladrillo',
   upper:[blind(.326,1.495),blind(.762,1.416)],ground:[door(.259),grille(.746,1.547)]}],
 [22524,7,'-469.9,-280.5/-472.2,-280.7/2','33aa',{...single.wall,upper:[blind(.525,1.085)],ground:[door(.536)]}],
 [22523,0,'-472.6,-276.1/-472.2,-280.7/1','33aa',single.low([4,2,-469.9,-280.5,3,-470.4,-276])],
 [22523,2,'-469.9,-280.5/-470.4,-276/1','33aa',{...single.wall,loggias:[gallery(4.115,1.841,0)],ledges:[shade(4.731)]}],

 [22526,0,'-476.8,-254.4/-481.6,-254.8/2','33ab',{...corner.full([13,6,-483.6,-261,12,-470.8,-253.9]),upper:[shutter(.513,1.681)],ground:[grille(.515,2.415)]}],
 [22526,9,'-470.1,-261.9/-470.5,-257.7/2','33ab',{...corner.wall,...cap(12.113,3.955,7.747,[-1,1.783,1.36,1.031,[4,3]]),
   ground:[wide(.56,2.571,.226)],upper:[shutter(.567,2.58,.181)],flues:[stack(-.091),stack(1.383)]}],
 [22526,10,'-470.5,-257.7/-470.6,-255.8/2','33ab',{...corner.wall,upper:[shutter(.506,1.311)],ground:[door(.539)]}],
 [22526,11,'-470.6,-255.8/-470.8,-253.9/2','33ab',{...corner.wall,upper:[blind(.49,1.066)],ground:[grille(.544,1.168)]}],
 [22526,12,'-470.8,-253.9/-476.8,-254.4/2','33ab',{...corner.wall,ground:[wide(.46,2.422)],upper:[shutter(.422),shutter(.765)]}],
 [22527,0,'-465.9,-261.5/-466.3,-257.3/1','33ab',{...corner.low([5,2,-470.5,-257.7,4,-466.7,-261.5]),ground:[garage(3.539)],ledges:[shade(4.382)]}],
 [22528,0,'-470.8,-253.9/-471,-251.2/1','33ab',corner.low([4,2,-477,-251.6,3,-476.8,-254.4])],
 [22528,1,'-471,-251.2/-477,-251.6/1','33ab',{...corner.wall,ground:[wide(.493,3.122)],ledges:[shade(6.221)]}],
 [22529,0,'-470.1,-261.9/-482.2,-263/2','33z',corner.full([10,5,-480.3,-269.7,9,-469.7,-265.5])],
 [22529,6,'-480.3,-270/-471.3,-269.7/2','33z',{...corner.wall,upper:[shutter(.332),shutter(.737)],ground:[grille(.492,2.237)]}],
 [22529,7,'-471.3,-269.7/-471.7,-265.6/2','33z',{...corner.wall,upper:[shutter(.517,2.955,1.022)],ground:[grille(.492,2.568)]}],
 [22529,9,'-469.7,-265.5/-470.1,-261.9/2','33z',{...corner.wall,upper:[blind(.477,2.31,.164)],ground:[wide(.467,2.99,.156)],
   shades:[[.44,3.566,1.253,'#495f91',0,0]],rails:[guard(3.479,.662)]}],
 [22530,0,'-481.9,-266/-482.9,-266.1/1','33z',corner.low([5,2,-482.6,-269.7,4,-481.3,-266])]
]
