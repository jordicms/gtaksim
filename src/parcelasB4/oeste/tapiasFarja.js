import {screen} from '../../parcelasB3/perimetros.js'
import {bed,leaf,post} from '../huecos.js'

// Both sides of Farja and the footpath up to Peris. Chords run left to
// right as seen from the pavement or from the path.
const white='#f5f2ea',stone='#a8705c',coral='#d9a183',grey='#6d7478',salmon='#d8a78c'
const cypress='#5d7a4d'

// CP 5693 and 5694 on the path: brown render, then a long white wall with
// olive trees leaning over it and the garage beside the tower.
const camino=[
 {id:'camino-5',plot:5693,source:'46ae',a:[-696.813,179],b:[-698.013,193.8],wall:[.913,.213,'#a07a61','rustico'],top:[.813,'tenis',white,1.813],noRim:true,stiles:[2.413,'#dcd9d0',.047]},
 {id:'camino-21-torre',plot:5694,source:'46ae',a:[-698.013,193.8],b:[-698.4,199.2],wall:[1.613,.233,white,'rustico']},
 {id:'camino-21-chaflan',plot:5694,source:'46ad',a:[-698.4,199.2],b:[-695.8,201.7],wall:[1.613,.233,white,'rustico']},
 {id:'camino-21',plot:5694,source:'46ad',a:[-695.8,201.7],b:[-686.7,219.9],wall:[1.613,.233,white,'rustico'],
   entries:[leaf(3.013,2.913,2.013,'#8d8f8c','chapaVertical',{recess:.147,single:true})],piers:[post(1.313,.313,2.087,white),post(4.713,.313,2.087,white)],
   trees:[[7.213,1.213,4.413,'copa',1.613],[10.613,1.313,4.813,'copa',1.787],[14.413,1.213,4.213,'copa',1.613],[19.013,2.013,7.413,'cypress',.713]]},
 {id:'farja-21-esquina',plot:5694,source:'46ad',a:[-686.7,219.9],b:[-683.7,222.8],wall:[1.613,.233,white,'rustico'],piers:[post(3.913,.487,1.987,stone)]}
]
// The stone portal at the east end: a narrow leaf and two wide ones under
// one lintel, with a crazy-paved landing.
const narrow=leaf(27.013,1.013,2.013,grey,'puntas',{recess:.387,back:'#5b6266',head:true,pad:[3.013,'#b78f79',0,'mamposteria']})
const pair=leaf(30.613,3.313,2.013,grey,'puntas',{recess:.387,back:'#5b6266',head:true,pad:[6.213,'#b78f79',0,'mamposteria']})
const portal=[
 {id:'farja-21',plot:5694,source:'46af',a:[-683.7,222.8],b:[-658.137,224.237],wall:[.913,.313,stone,'mamposteria'],top:[.913,'tenis','#e6e3da',1.813],noRim:true,
   mesh:['cana','#d8d6cc',.021,.887,1.813],piers:[.213,5.313,10.413,15.513,20.613,25.387].map(u=>[u,.413,1.913,stone,'#c39a83']),pierFinish:'mamposteria',
   ...screen([[.413,25.2]],2.013,.713,.413,.813,cypress),shoots:[[17.413,24.813,1.413,.613,'#9a5a48']]},
 {id:'farja-21-portal',plot:5694,source:'46af',a:[-658.137,224.237],b:[-649.9,224.7],wall:[2.487,.387,stone,'mamposteria','#8f6250'],
   entries:[{...narrow,u:1.487},{...pair,u:5.087}],panels:[[2.713,.313,.313,1.387,null,'#2f3133',-.021]]}
]
// The path side is rubble on both hands; the gate of the empty plot opens
// on it, close to Farja.
const rubble={wall:[1.187,.293,stone,'mamposteria']}
const senda=[
 {id:'senda-21-esquina',plot:5694,source:'46af',a:[-649.9,224.7],b:[-650.1,217],...rubble},
 {id:'senda-21-garaje',plot:5694,source:'46af',a:[-650.1,217],b:[-650.3,210.9],...rubble},
 {id:'senda-21',plot:5694,source:'46af',a:[-650.3,210.9],b:[-650.9,194.9],...rubble,trees:[[5.413,1.813,4.213,'copa',1.413],[11.013,1.613,3.813,'copa',1.287]]},
 {id:'senda-5',plot:5693,source:'46af',a:[-650.9,194.9],b:[-651,183],...rubble},
 {id:'senda-solar',plot:5690,source:'46af',a:[-647.8,179.1],b:[-646.8,217.2],...rubble},
 {id:'senda-solar-puerta',plot:5690,source:'46af',a:[-646.8,217.2],b:[-646.6,224.3],...rubble,entries:[leaf(3.213,2.413,1.287,'#7b5648','barras',{recess:.187})]}
]
// CP 5690, empty in 2024. Rendered wall and wire over it.
const pickets={wall:[.713,.213,'#d9cbb2','viejo'],top:[.887,'alambre','#b9b5aa',2.013],noRim:true,stiles:[2.013,'#e8e5dc',.087]}
const solar=[
 {id:'farja-solar-oeste',plot:5690,source:'46ag',a:[-646.6,224.3],b:[-639.1,224.9],...pickets,trees:[[4.213,1.813,2.613,'copa',1.187]]},
 {id:'farja-solar',plot:5690,source:'46ag',a:[-639.1,224.9],b:[-618.2,226.4],...pickets,entries:[leaf(18.213,3.013,1.613,'#8f9290','alambre',{recess:.113})],
   trees:[[4.413,1.713,2.413,'copa',1.113],[9.613,2.013,2.813,'copa',1.287],[14.013,1.613,2.313,'copa',1.013]]}
]
// CP 5698, Farja 22.
const veintidos={id:'farja-22',plot:5698,source:'46ah',a:[-618.2,226.4],b:[-597.9,227.4],wall:[.713,.213,white],top:[1.013,'tenis','#4e5457',1.813],noRim:true,
 mesh:['cana','#565c5e',.021,.987,1.813],stiles:[2.513,'#4e5457',.047],entries:[leaf(2.713,3.813,1.787,white,'lamasBlancas',{recess:.131,back:'#b9b4a8',single:true})],
 piers:[post(.613,.313,1.887,white),post(4.813,.387,1.887,white)]}
// CP 5689. White slats over a rendered plinth, the shared dark gate with
// its number and the meter wall, and hedges along the private drive.
const slats={wall:[.913,.213,'#e9e3d3'],top:[1.013,'lamasBlancas',white,2.513],noRim:true}
const calle=leaf(18.813,1.013,1.887,'#dfe6ea','lamasBlancas',{recess:.131,back:'#a9b4ba'}),corredera=leaf(21.813,3.513,1.887,white,'lamasBlancas',{recess:.131,back:'#b9b4a8',single:true})
const seto=L=>({wall:[0,.213,'#456335'],...screen([[.213,L-.213]],1.913,.813,.087,.026,cypress)})
const veinte=[
 {id:'farja-23',plot:5689,source:'46ai',a:[-597.9,227.4],b:[-572.1,228.7],...slats,entries:[calle,corredera],
   piers:[[18.013,.387,1.987,'#efe9da',null,'farolMarfil'],[19.713,.313,1.987,'#efe9da'],[23.913,.387,1.987,'#efe9da',null,'farolMarfil']]},
 {id:'farja-20-verja',plot:5689,source:'46aj',a:[-572.113,229.213],b:[-567.813,229.313],wall:[1.913,.213,'#f1ede2',null,'#b8694a'],
   entries:[leaf(2.113,3.413,1.887,'#45494b','chapaVertical',{recess:.147})],panels:[[4.027,.313,.413,.913,null,'#c9c7bf',-.021]]},
 {id:'farja-20-seto-oeste',plot:5689,source:'46aj',a:[-572.1,228.7],b:[-572.4,213.2],...seto(15.5)},
 {id:'farja-20-seto-este',plot:5689,source:'46aj',a:[-568.1,213.6],b:[-567.8,229],...seto(15.4)},
 {id:'farja-20-este',plot:5689,source:'46ak',a:[-567.8,229],b:[-542.9,229.8],...slats,piers:[post(.213,.387,1.987,'#efe9da')],
   trees:[[10.213,2.413,4.613,'cypress',.613],[10.813,2.813,4.013,'cypress',.587]]}
]
// CP 5476, the fork. White pillar and black gate at the tip; pale wall
// with panelled mesh and cypress on Farja, one hedge on Romerets.
const cane=(plinth,paint,finish)=>({wall:[plinth,.213,paint,finish],top:[1.313,'tenis','#7f8380',1.813],mesh:['cana','#ece9df',.013,.987,1.813],noRim:true,stiles:[2.813,'#8b8f8c',.053]})
const row=(l,r,n,h=3.813)=>Array.from({length:n},(_,j)=>[l+(r-l)*(j+.5)/n,1.213,h+(j%3)*.413,'cypress',.787])
const punta=[
 {id:'farja-34',plot:5476,source:'46al',a:[-650.7,231.3],b:[-676.7,229.7],...cane(.713,'#dccdb3','rustico'),trees:row(1.013,24.813,7)},
 {id:'farja-34-verja',plot:5476,source:'46al',a:[-676.7,229.7],b:[-680.5,233.2],wall:[1.813,.267,white],
   entries:[leaf(2.613,3.013,1.813,'#34383a','chapaVertical',{recess:.147})],piers:[[.913,.413,2.013,white,null,'farolMarfil'],[4.387,.413,2.013,white,null,'farolMarfil']]},
 {id:'farja-34-romerets',plot:5476,source:'46al',a:[-680.5,233.2],b:[-643,283.3],wall:[.213,.213,'#b9b2a4'],...screen([[.213,62.37]],2.413,1.013,.213,.139,cypress)}
]
// CP 5481. Coral blockwork under the panelled mesh, a dense cypress row,
// two stone pines and palms; a rough pointed pier at each end.
const largo={id:'farja-32',plot:5481,source:'46am',a:[-599.9,234.2],b:[-650.7,231.3],...cane(.613,salmon,'ladrillo'),trees:row(9.613,46.813,11,4.213),
 parasols:[[6.413,3.213,13.813,7.213],[15.213,4.013,14.213,7.613]],fans:[[11.613,4.213,8.013,2.413],[31.413,5.213,9.413,2.313]],
 piers:[[.313,.613,2.287,coral,'#c98f74','pico'],[50.413,.487,2.013,'#9f978a','#8d857a','pico']]}
// CP 5482. Reeds on wire and a timber gate in a recess, under a small
// tiled hood that also covers the narrow leaf.
const patio={pad:[4.413,'#9b948c']}
const treinta=[
 {id:'farja-30',plot:5482,source:'46an',a:[-568.3,234.8],b:[-594.2,234.4],wall:[.413,.213,coral,'rustico'],top:[1.513,'tenis','#77705f',1.813],noRim:true,
   mesh:['cana','#a5825d',.021,1.487,1.813],stiles:[2.713,'#7d776a',.047],trees:row(1.213,20.613,6,4.413)},
 {id:'farja-30-retranqueo',plot:5482,source:'46an',a:[-594.2,234.4],b:[-595.1,236.3],wall:[2.013,.313,coral,'rustico'],piers:[[.313,.487,2.287,coral,'#b8694a']]},
 {id:'farja-30-puerta',plot:5482,source:'46an',a:[-595.1,236.3],b:[-599.3,236.2],wall:[2.087,.313,coral,'rustico'],
   entries:[leaf(2.313,3.013,1.913,'#94683f','chapaVertical',{recess:.147,head:true,canopy:['#b8694a',4.013,2.287,.713],...patio})]},
 {id:'farja-30-retranqueo-oeste',plot:5482,source:'46an',a:[-599.3,236.2],b:[-599.9,234.2],wall:[1.813,.313,coral,'rustico']}
]
// CP 5477. Site fence of a house that is not in the supplied map. The parcel
// line runs up to 1 m inside the carriageway; the fence of the 2024 photo does not.
const obra={id:'farja-obra',plot:5477,source:'46ao',a:[-522.71,237.63],b:[-568.3,234.95],wall:[.187,.187,'#bdb8ad','viejo'],top:[1.713,'alambre','#9a9d9b',2.413],noRim:true,stiles:[2.513,'#c9c5bb',.113],
 entries:[leaf(27.413,3.813,1.813,'#8f9290','alambre',{recess:.113})]}
export const tapiasFarja=[...camino,...portal,...senda,...solar,veintidos,...veinte,...punta,largo,...treinta,obra]
const cut=(id,seg,key,source)=>['w',id,seg,key,0,1,source]
export const cortesFarja=[
 cut(208,0,'-696.9,179/-698.1,193.8','46ae'),cut(207,0,'-698.4,199.2/-698.1,193.8','46ae'),cut(207,14,'-695.8,201.7/-698.4,199.2','46ad'),
 cut(207,13,'-686.7,219.9/-695.8,201.7','46ad'),cut(207,12,'-683.7,222.8/-686.7,219.9','46ad'),cut(207,11,'-649.9,224.7/-683.7,222.8','46af'),
 cut(207,10,'-650.1,217/-649.9,224.7','46af'),cut(207,9,'-650.3,210.9/-650.1,217','46af'),cut(207,8,'-650.9,194.9/-650.3,210.9','46af'),
 cut(208,8,'-650.9,194.9/-651,183','46af'),cut(209,1,'-647.8,179.1/-646.8,217.2','46af'),cut(209,2,'-646.8,217.2/-646.6,224.3','46af'),
 cut(209,3,'-646.6,224.3/-639.1,224.9','46ag'),cut(209,4,'-639.1,224.9/-618.2,226.4','46ag'),cut(210,5,'-597.9,227.4/-618.2,226.4','46ah'),
 cut(228,3,'-572.1,228.7/-597.9,227.4','46ai'),cut(228,2,'-572.4,213.2/-572.1,228.7','46aj'),cut(233,0,'-567.8,229/-568.1,213.6','46aj'),
 cut(233,3,'-542.9,229.8/-567.8,229','46ak'),
 cut(249,0,'-680.5,233.2/-676.7,229.7','46al'),cut(249,1,'-676.7,229.7/-650.7,231.3','46al'),cut(249,4,'-643,283.3/-680.5,233.2','46al'),
 cut(244,11,'-599.9,234.2/-650.7,231.3','46am'),cut(244,7,'-568.3,234.8/-594.2,234.4','46an'),cut(244,8,'-594.2,234.4/-595.1,236.3','46an'),
 cut(244,9,'-595.1,236.3/-599.3,236.2','46an'),cut(244,10,'-599.3,236.2/-599.9,234.2','46an'),
 cut(247,3,'-522.6,236.6/-568.3,234.8','46ao')
]
