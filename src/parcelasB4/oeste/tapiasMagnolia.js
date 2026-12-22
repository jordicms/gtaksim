import {screen} from '../../parcelasB3/perimetros.js'
import {leaf,post} from '../huecos.js'

// Romerets east side and both sides of Magnòlia.
const white='#f6f4ed',ink='#4a4f51',pad='#cfc7ba'
const slats=(h,c,plinth,paint=white)=>({wall:[plinth,.213,paint],top:[h-plinth,'lamasBlancas',c,2.413],noRim:true})

// CP 5473. White wall and dark heather mesh round the corner; the timber
// gate and its numbered pillar on Magnòlia, beside the entrance block.
const heather={wall:[.813,.213,white],top:[1.013,'tenis','#4c4e4b',1.813],mesh:['cana','#4b463f',.021,.987,1.813],noRim:true,stiles:[2.613,'#55585a',.047]}
const once=leaf(8.413,1.087,1.913,'#8a6243','lisa',{recess:.147}),coche=leaf(12.413,3.213,1.913,'#8a6243','lamasBlancas',{recess:.147,back:'#5f4631',single:true})
export const quince=[
 {id:'magnolia-15-romerets',plot:5473,source:'46ap',a:[-634,292.5],b:[-622.8,309],...heather},
 {id:'magnolia-15-chaflan',plot:5473,source:'46ap',a:[-633.4,291.113],b:[-634,292.5],...heather},
 {id:'magnolia-15',plot:5473,source:'46ap',a:[-617,291.713],b:[-633.4,291.113],...heather},
 {id:'magnolia-11',plot:5473,source:'46aq',a:[-597.2,292.7],b:[-613.7,291.9],wall:[1.813,.213,white],entries:[once,coche],
   piers:[post(7.513,.387,1.987,white),post(9.313,.387,1.987,white),post(14.313,.313,1.913,white)],panels:[[7.513,.213,.213,1.413,null,'#4c5052',-.021]]}
]
// CP 5472 and 5471 on Romerets, each with its own slats and gate.
const quinceR=leaf(11.313,3.387,1.813,white,'lamasBlancas',{recess:.131,back:'#b9b4a8',single:true}),puertaR=leaf(14.413,1.013,1.813,white,'lamasBlancas',{recess:.131,back:'#b9b4a8'})
const veintitres=leaf(4.613,1.013,1.787,ink,'lamasBlancas',{recess:.131,back:'#33373a'}),cocheR=leaf(17.613,3.413,1.787,ink,'lamasBlancas',{recess:.131,back:'#33373a',single:true})
export const casasRomerets=[
 {id:'romerets-15',plot:5472,source:'46ar',a:[-622.8,309],b:[-613.4,323.5],...slats(1.813,white,.913),entries:[quinceR,puertaR],
   piers:[post(9.413,.313,1.887,white),post(13.413,.387,1.887,white),post(15.213,.387,1.887,white)],panels:[[15.213,.287,.413,.813,null,'#b9b6ae',-.021]]},
 {id:'romerets-15-sur',plot:5472,source:'46ar',a:[-613.4,323.5],b:[-610.4,328.5],...slats(1.813,white,.913)},
 {id:'romerets-23',plot:5471,source:'46as',a:[-610.4,328.5],b:[-600.2,349.4],...slats(1.787,ink,.713),entries:[veintitres,cocheR],
   piers:[post(3.913,.313,1.887,white),post(5.313,.313,1.887,white),post(15.713,.313,1.887,white),post(19.513,.313,1.887,white)],panels:[[3.913,.187,.187,1.413,null,ink,-.021]]}
]
// CP 5474. Curved piers with blue finials, a blue panelled gate and a
// fence of black rings.
const brick='#c9a274',blue='#3f6d9f'
const wide=leaf(13.713,3.913,2.013,blue,'chapaVertical',{recess:.187,single:true})
const nueve={id:'magnolia-9',plot:5474,source:'46at',a:[-573.1,293.8],b:[-597.2,292.7],wall:[.887,.267,brick,'mamposteria'],
 top:[.913,'ovalos','#33363a',1.313],noRim:true,entries:[wide],
 piers:[[.213,.387,2.087,brick,blue],[5.713,.387,1.987,brick,blue],[11.513,.413,2.287,brick,blue,'bola'],[15.913,.413,2.287,brick,blue,'bola'],[20.213,.387,1.987,brick,blue],[23.913,.387,1.987,brick,blue]],
 trees:[[3.113,1.413,3.413,'copa',1.187],[18.113,1.513,3.213,'copa',1.213]]}
// CP 5475. In 2013 the dark gate stood back under a flat grey lintel. Its
// place between the two garages of the later houses is an estimate.
const grey='#a4a3a1'
const siete=leaf(5.313,3.687,2.013,'#3a3d40','barras',{recess:.613,cheeks:2.187,canopy:[grey,4.913,2.413,.713],pad:[6.213,pad]})
const garajes={id:'magnolia-7',plot:5475,source:'46au',a:[-560.2,294.2],b:[-573.1,293.8],...slats(1.813,white,.913,grey),entries:[siete],
 piers:[post(3.213,.387,2.313,grey),post(7.413,.387,2.313,grey)],trees:[[9.413,1.013,2.913,'copa',.813]]}
// CP 5457. Overgrown hedge and oleander over green wire, July 2013.
const cinco={id:'magnolia-5',plot:5457,source:'46bc',a:[-524.1,295.3],b:[-560.2,293.9],wall:[.187,.187,'#b9ad96','viejo'],top:[1.187,'tenis','#5d7a5a',1.813],noRim:true,
 ...screen([[.213,17.413],[21.013,35.9]],1.613,.987,.273,.187,'#8b9460'),entries:[leaf(19.213,3.313,1.513,'#5d7a5a','tenis',{recess:.113,pad:[7.413,'#b8a98f']})],
 trees:[[11.413,2.213,3.613,'copa',1.613],[15.013,2.013,3.813,'copa',1.713],[25.013,2.313,3.913,'copa',1.787],[30.213,2.113,3.513,'copa',1.613]]}
// North side of Magnòlia: hedge behind chain link, then the tennis court.
// The survey puts part of both fence lines inside the lane. They stand back
// just enough to leave the carriageway clear.
const link={wall:[.213,.187,'#b9ad96','viejo'],top:[1.813,'tenis','#7a7466',1.813],noRim:true,stiles:[2.813,'#7d776a',.047]}
export const norteMagnolia=[
 {id:'magnolia-pimenteros',plot:5481,source:'46av',a:[-643,283.3],b:[-641.3,283.3],...link},
 {id:'magnolia-pimenteros-esquina',plot:5481,source:'46av',a:[-641.3,283.3],b:[-640.6,286.3],...link,trees:[[1.513,1.613,5.213,'copa',2.013]]},
 {id:'magnolia-seto',plot:5481,source:'46av',a:[-640.6,286.3],b:[-601.3,287.9],...link,...screen([[.213,39.1]],2.413,1.013,.287,.187,'#73905a'),
   trees:[[3.413,2.613,6.013,'copa',2.213],[9.613,2.813,5.613,'copa',1.987]]},
 {id:'magnolia-pista',plot:5482,source:'46av',a:[-601.3,287.9],b:[-562.4,289.4],...link,...screen([[.213,38.7]],2.813,1.013,.287,.187,'#64824f')}
]
export const tapiasMagnolia=[...quince,...casasRomerets,nueve,garajes,cinco,...norteMagnolia]
const cut=(id,seg,key,source)=>['w',id,seg,key,0,1,source]
export const cortesMagnolia=[
 cut(258,0,'-622.8,309/-634,292.5','46ap'),cut(258,1,'-634,292.5/-633.4,290.8','46ap'),cut(258,2,'-633.4,290.8/-617,291.7','46ap'),
 cut(258,3,'-617,291.7/-613.7,291.9','46aq'),cut(258,4,'-613.7,291.9/-597.2,292.7','46aq'),
 cut(257,8,'-610.4,328.5/-613.4,323.5','46ar'),cut(257,9,'-613.4,323.5/-622.8,309','46ar'),cut(255,0,'-610.4,328.5/-600.2,349.4','46as'),
 cut(256,2,'-573.1,293.8/-597.2,292.7','46at'),cut(254,0,'-573.1,293.8/-560.2,294.2','46au'),cut(253,6,'-524.1,293.9/-560.2,292.6','46bc'),
 cut(244,2,'-643,283.3/-641.3,283.3','46av'),cut(244,3,'-641.3,283.3/-640.6,286.3','46av'),
 cut(244,4,'-640.6,286.3/-601.3,288.1','46av'),cut(244,5,'-601.3,288.1/-562.4,289.9','46av')
]
