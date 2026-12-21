import {gate,runs} from '../parcelasA/lindes.js'
import {bend,postSolid} from './perimetros.js'

// Las Vegas 3 and 5, looking south from the street. The pale spheres,
// paired rows of open blocks, two conifers and stepped concrete plinth
// remain legible as a sequence even without the number on the end pier.
const a=[-267.9,-233.6],b=[-287,-234.8],c=[-305,-235.8],d=[-308.5,-211.5]
const white='#fbfaf3',blue='#a6cae1',wood='#64473a',brown='#563834',sill='#d9cdbd',earth='#e6d9c2'
const ball=(u,c=blue,h=1.573)=>[u,.394,h,c,white,'bola']
const dry=(h,r)=>({wall:[h,.217,sill],top:[r,'nervios',wood,1.694],mesh:['nervios',brown,0,r,1.694],noRim:true})
const frame=(x,z,w,d)=>[-1,1].flatMap(s=>[-1,1].map(t=>postSolid(x+s*w/2,z+t*d/2,.117)))
const porch=[13.078,7.597,5.981,4.608],path=[.935,6.943,1.994,10.966]
const back={wall:[1.388,.196,'#eddfca'],top:[.387,'simple','#efeadb',1.398]}
export const lindesVegas=[
 {id:'vegas-azul',source:'34ef',plot:1154,a,b,reserve:12.817,
   wall:[.931,.211,blue,null,white],top:[.528,'aspaDoble',white,.536],noRim:true,
   piers:[ball(.203),ball(4.874,white,1.839),ball(6.415,white,1.839),ball(18.927)],
   numbers:[[6.418,1.354,'3',.144,'#475067']],
   entries:[gate(5.643,1.137,1.624,white,'nervios',.209,{handle:true,pad:[7.456,'#e1d7bc']})],
   bands:[[.21,4.846,1.54,.064,white,.012,.191],[6.473,18.963,1.54,.064,white,.012,.191]],
   canvas:[[6.637,16.187,7,'#617e56',1.237,.063,'simple','#5b7952']],
   araucarias:[[3.318,3.027,10.344,1.661],[8.628,3.815,9.743,1.713]],
   fronds:[[1.264,1.884,2.973,.74]],trees:[[17.298,2.377,5.738,'copa',.875]],
   trellises:[[...porch,2.659,'#95765d',.598,true]],solids:frame(...porch),
   beds:[[earth,[.284,.364],[4.776,.364],[4.776,6.382],[.317,9.897]]]},
 ...runs('vegas-cinco',1155,'34ej',b,c,[
   [5.08,{...dry(.493,1.212),reserve:5.637,fronds:[[2.461,2.402,5.571,.87],[3.093,5.758,3.657,.718]]}],
   [9.814,{...dry(.596,1.219),reserve:8.319}],
   [14.387,{...dry(.721,1.231),reserve:7.314,fronds:[[2.667,3.975,5.17,.816]],
     beds:[[earth,[1.699,.287],[4.912,.287],[4.912,6.917],[1.706,6.917]]]}],
   [18.028,{...dry(.745,1.269),source:'34el',
     trellises:[[...path,2.472,brown,.372]],solids:frame(...path),
     entries:[gate(.939,1.068,1.987,wood,'nervios',.133,{back:brown,handle:true,pad:[12.481,'#ae967e']})],
     piers:[[2.884,1.49,2.547,sill]],beams:[[3.251,.696,1.268,2.694,-.022,.052,brown],
       [2.876,1.56,2.585,.108,.745,1.569,sill],[.965,2.23,2.397,.127,.773,1.523,wood]],
     numbers:[[3.238,1.758,'5',.537,white,null,-.059]],boxes:[[1.701,1.42,.156,.232,'#706d66',-.024]],
     specimens:[[1.948,1.935,2.98,'yuca']],fronds:[[2.387,6.172,4.793,.961]]}]
 ]),
 // The 2024 white transverse grille at the mouth of Mossén Escoin
 // (34em) is outside the private line c..d. Preserve the through road.
 {id:'escoin-cinco',source:'34em',plot:1155,a:c,b:d,...back,reserve:2.331},
 ...bend('escoin-curva',1155,'F1155',[d,[-308.2,-210.2],[-307,-209.1],[-306.1,-208.6],[-304.5,-208.8]],back),
 {id:'escoin-trasera-cinco',source:'F1155',plot:1155,a:[-304.5,-208.8],b:[-292.8,-213.8],...back}
]
