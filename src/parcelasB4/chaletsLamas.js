import {blank,pane} from '../parcelasB3/casas.js'
import {house,shade,chalk} from './casas.js'

// The two upper windows look out over a shallow balcony of stone. The
// ochre porch occupies the one-storey outer ring, not a second dwelling.
const catorce=[-556.9,64],pareja=[-559.6,82.2]
const stone='#c6a179',butter='#f4d293',ash='#88776f',dark='#56514f',clay='#dbc29d'
const ivory='#f3eee1',nut='#744939',glass='#ccb294',inner={continuation:true}
const porch14={
 cornerPorch:{width:3.774,depth:8.782,post:.369,inside:'#dead7a',pier:['mamposteria',stone],
   insideFinish:['mamposteria','#d1ab85'],
   stair:['side',7.828,1.705,5,.292,.149,'mamposteria',stone,'barras',chalk],
   windows:[[2.226,2.081,.818,2.054,'media',nut,true],[5.415,1.827,.816,2.074,'vidrio',nut,true],
     [7.839,1.087,.769,2.166,'portal',nut,true]]}
}
const upper14={
 upper:[pane(.304,1.471,'media',.891,2.399,nut),pane(.684,1.651,'media',.749,2.399,nut)],
 shutters:[[.304,1.471,4.031,1.565,'#904d35',.516],[.684,1.651,3.88,1.684,'#904d35',.516]],
 patches:[[.475,6.789,3.756,.591,stone,'mamposteria']],
 ledges:[[.475,6.872,4.322,.107,.253,'#ffe9c9']],
 hip:[7.281,1.002,.424,.058,1.715,undefined,3.676,clay],
 flues:[[.454,4.246,1.273,.379,ivory,'huecos']]
}

// F5882. Recessed central bay between two single-storey wings. The
// central upper front changes colour at the joint of the two dwellings.
const west16={
 ground:[pane(.311,1.938,'galeria',.304,2.371,chalk),shade(.736,1.497)],
 hip:[4.899,.684,.336,-.115,.183,undefined,2.363,clay]
}
const hall={...blank(ivory),ground:[pane(.368,1.041,'liston',.143,2.367,nut),
 pane(.677,1.664,'persiana',.644,2.276,chalk)],
 ledges:[[.5,6.721,2.745,.182,1.631,ivory]]}
const lower18={...blank(ivory),ground:[pane(.351,2.278,'galeria',.198,2.291,ash),shade(.738,1.813)],
 hip:[5.027,.738,.422,.26,-.116,undefined,2.427,clay]}
const twin={
 patches:[[.243,3.813,3.017,2.957,ash]],
 upper:[pane(.21,1.251,'vidrio',.762,2.339,glass),shade(.728,1.396)],
 hip:[8.726,1.228,.422,3.923,4.093,[-1,.524,.972,1.372,[3,2]],4.369,clay],
 flues:[[.163,3.503,1.937,.511,dark,'huecos'],[.991,4.183,2.237,.659,chalk,'huecos']]
}
export const chaletsLamas=[
 [21075,2,'-571.7,53.7/-565.8,53.5/1','42af',house([7,5,-568.6,57],butter,[1,3.319],catorce,{hip:[3.426,.531,.269,0,0,undefined,1.598,clay]})],
 [21076,1,'-556.9,64/-560.8,64.2/1','42af',house([7,4,-563.2,55.3],butter,[1,3.639],catorce,porch14)],
 [21076,0,'-557.2,55.1/-556.9,64/1','42af',{domestic:true,porticoSide:true,aboveCorner:true,ground:[],plain:true,
   hip:[3.939,.948,.377,0,1.825,undefined,2.073,clay],valance:[.484,8.489,3.262,.622,.155,12,ivory,'#e6d3ac']}],
 [21076,2,'-560.8,64.2/-561.1,55.3/1','42af',inner],
 [21076,6,'-557.2,53.3/-557.2,55.1/1','42af',{...blank(butter),finish:'mamposteria'}],
 [21077,7,'-561.1,55.3/-560.8,64.2/2','42af',house([8,3,-565.4,56.7],butter,[2,6.328],catorce,upper14)],
 [21078,0,'-571,64.8/-577.5,65.1/1','42ag',house([4,2,-577.7,55.7],butter,[1,3.104],catorce,{hip:[9.374,.883,.233,0,0,undefined,3.136,clay]})],
 [21079,11,'-559.9,74.8/-559.6,82.2/1','42av',house([16,0,-559.3,96.2,5,-564,89.4],ivory,[1,3.059],pareja,west16)],
 [21079,13,'-561.3,82.3/-561.1,88.9/1','42ai',hall],
 [21079,15,'-559.4,88.8/-559.3,96.2/1','42aj',lower18],
 [21079,10,'-573.3,75.4/-559.9,74.8/1','42at',{...blank(ivory),ground:[shade(.292,1.464),shade(.514,1.481)]}],
 [21080,3,'-564.2,81.9/-564,89.4/2','42av',house([8,7,-572.8,93.8],chalk,[2,5.992],pareja,twin)],
 [21080,1,'-564.7,77.9/-564.5,81.9/2','42ai',{...blank(chalk),upper:[shade(.472,1.528)]}],
 [21080,5,'-564.3,89.5/-564.2,93.3/2','42ai',{...blank(ash),upper:[pane(.483,1.846,'vidrio',.788,2.321,glass)]}]
]
