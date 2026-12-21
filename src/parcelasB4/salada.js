import {blank,pane} from '../parcelasB3/casas.js'
import {house,joined,door,rail,grill,iron} from './casas.js'

// The longest Sequiota side and the portal on Querol are interrupted
// by small BU edges. Preserve each commercial panel on its own index.
const white='#fbfaf5',brick='#f5ebe1',rim='#f0e9e3',oxide='#b45641',wine='#93444a',black='#532734'
const pins=[-863.1,91.7],storeys=[3,10.566],tallShop=1.137
const roof=['barras',0,.889,'#3b3334']
const common={tone:rim,trim:rim,plain:true,tallShop,commonFloors:true}
const pearl={cap:roof,tone:brick,finish:'ladrillo',trim:white,plain:true}
const glass=(t,w,closed=true,b=.971,h=2.478)=>pane(t,w,closed?'persiana':'media',b,h,wine)
const grille=(t,w)=>rail(t,w,.143,black,'barras')
const casement=(t,w)=>glass(t,w,false,.169,2.447)
const whiteBlock={...pearl,upper:[]}
function gallery(n,w){
 const row=Array.from({length:n},(_,j)=>(j+.5)/n)
 return {tone:rim,trim:white,cap:roof,rows:[row.map((t,j)=>glass(t,w/n-.048,j!==n-1,.897,2.928)),
   row.map((t,j)=>glass(t,w/n-.048,j===n-1,.896,2.913))],belt:'#d9cfc5',
   ledges:[4.009,7.144].map(y=>[.5,w+.08,y,.074,.098,'#d3c7b9'])}
}
const corner={...common,groundOnly:true,upper:[]}
const fascia={...common,tone:oxide,patches:[[.5,2.993,1.58,1.575,rim]]}
const porch={...common,
 ground:[pane(.307,2.186,'vidrio',.06,2.906,'#797070','#473933'),pane(.717,.919,'cuatro',.693,2.695,'#cabfab')],
 recesses:[[0,.758,'#bcac97']],
 bays:[[0,.026,{...pearl,upper:[glass(.313,1.329),glass(.747,.782,false)]}]],
 patches:[[.151,2.11,1.911,.174,'#a3988e']]}
const screen={...common,ground:[],bays:[[0,.043,whiteBlock]],
 patches:[[.5,.949,-1.453,3.174,oxide]]}
const catchWall={...common,tone:oxide,ground:[],patches:[[.5,4.647,1.686,1.453,rim],
   [.5,4.646,-.618,.051,rim],[.169,.405,2.411,.381,'#a09a97','lamas']]}
const garnet=blank('#943d3b')
export const salada=[
 [19644,0,'-865.2,114.7/-865,112.2/3','41cn',{...common,align:pins,storeys,ground:[],
   bays:[[0,.043,{...pearl,upper:[casement(.505,1.323)],rails:[grille(.506,1.324)]}]],
   patches:[[.5,2.51,1.878,1.025,'#545251','lamas']]}],
 [19644,1,'-865,112.2/-864.5,107.3/3','41cq',{...common,
   bays:[[0,.891,gallery(3,4.774)],[.968,.037,whiteBlock]]}],
 [19644,2,'-864.5,107.3/-864,101.7/3','41cm',porch],
 [19644,3,'-864,101.7/-863.5,96.7/3','41cl',{...common,ground:[],
   patches:[[.5,5.024,-1.552,3.124,oxide],[.5,5.024,-.618,.051,rim],[.823,.494,2.262,.241,'#545251','lamas']],
   bays:[[0,.047,whiteBlock],[.105,.863,gallery(2,3.737)],[.856,.047,whiteBlock]]}],
 [19644,4,'-863.5,96.7/-863.4,95.7/3','41cl',screen],
 [19644,5,'-863.4,95.7/-863.1,91.7/3','41cl',{...corner,cornerRibbon:{width:.611,depth:.887,sill:.897,paint:wine,rim,rail:roof}}],
 [19644,6,'-863.1,91.7/-859.5,93.2/3','41ck',corner],
 [19644,7,'-859.5,93.2/-858.7,93.6/3','41bz',{...screen,patches:[[.5,.893,-1.453,3.174,oxide]]}],
 [19644,8,'-858.7,93.6/-855.9,94.7/3','41ck',{...fascia,
   ground:[grill(.542,1.801,iron,.729,2.706)],bays:[[0,.866,gallery(2,3.007)]]}],
 [19644,9,'-855.9,94.7/-851.6,96.6/3','41ck',{...catchWall,
   ground:[grill(.455,2.473,iron,1.244,2.347)],
   bays:[[0,.033,{...pearl,upper:[casement(.298,1.244),casement(.699,1.231)],
     rails:[grille(.298,1.243),grille(.699,1.233)]}]]}],
 [19643,6,'-856.3,115.7/-859.5,115.3/4','41cb',house([8,2,-856.2,108.2],white,[4,12.732],pins,garnet)],
 [19643,7,'-859.5,115.3/-861.1,115.2/4','41cb',garnet],
 [19646,1,'-859.3,97.7/-851.8,100.9/4','41bw',house([6,3,-852.2,106],white,[4,12.734],pins)],
 [19647,0,'-860.3,107.7/-861.9,107.6/5','F5513',house([8,5,-855.7,103.2],white,[5,14.622],pins)]
]

const body=[[-866.2,123.9],[-865.2,114.7],[-861.1,115.2],[-856.3,115.7],[-856.7,118.5],
 [-853.2,118.8],[-853.6,121.7],[-854,124.9],[-857.7,124.6]]
const low={
 ground:[door(.178,1.021,'#a39888','forja',2.334),grill(.465,1.458,iron,.851,2.382),grill(.821,1.509,iron,.893,2.379)],
 dado:['#b97558',.698,'sillar'],cap:['rombos',0,.845,iron],trim:iron,
 patches:[[.056,.304,2.114,.167,'#84857e','lamas'],[.104,.315,2.114,.168,'#84857e','lamas']],
 ledges:[[.178,1.763,2.565,.128,.401,'#bc7256'],[.5,9.273,3.192,.134,.112,white]],
 pots:[[.067,.191,.691],[.192,.213,.412],[.416,.196,.604]]
}
export const casaQuerol=[
 [19642,0,'-853.2,118.8/-853.6,121.7/1','41cb',joined([13,6,-866.2,123.9,9,-861.1,115.2],
   white,[1,3.284],[-865.7,119.7],body,{0:low})]
]
