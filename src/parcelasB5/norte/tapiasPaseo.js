import {planks} from '../../parcelasA/lindes.js'
import {screen} from '../../parcelasB3/perimetros.js'
import {leaf,post,range} from '../huecos.js'

// Garden fronts on the promenade of Bernat Artola, south to north as seen
// from the sea. Read from user panoramas (2018, 2024) and the 2015 pass.
// None of these rows moves the edge of the paving.
const white='#f8f6f0',cap='#e9e6dd',wood='#7b4a35',stone='#c8b79c',slate='#8794a1',green='#5b7a4c'
// The avenue palm takes 7,700 triangles and has no distant version. The
// first palm of a garden is the low B3 one (660); those behind, `fans` (82).
const palm=(u,d,h,s=.987)=>[u,d,h,s]

// CP 1272 · Ordesa. White piers, two brown rails, picket gates at both ends.
const rails=(...spans)=>spans.flatMap(([l,r])=>planks(l,r,.613,2,.333,.147,wood,.067,.071))
const picket=u=>leaf(u,1.787,1.187,wood,'barras',{iron:'varillas'})
const low={wall:[.487,.213,white,'viejo']}
const ordesa=[
 {id:'artola-ordesa',plot:1272,source:'51ba',a:[-37,-195.9],b:[-40.3,-220.9],...low,entries:[picket(3.013)],bands:rails([.413,1.613],[4.413,8.013],[8.313,12.013],[14.013,17.387],[17.687,21.187],[21.487,24.987]),
   piers:[post(.213,.387,1.287,white,cap),post(1.887,.413,1.387,white,cap),post(4.147,.413,1.387,white,cap),...[8.163,17.537,21.337,25.013].map(u=>post(u,.313,1.187,white,cap)),post(13.013,1.813,1.387,white,cap)],
   numbers:[[13.013,1.113,'ORDESA',.147,'#4b4945',white,.031]],...screen([[4.413,25.013]],1.287,.913,.413,.113,green),fans:[palm(9.813,5.013,8.013,.887),palm(19.413,6.213,8.813,.913)]},
 {id:'artola-ordesa-norte',plot:1272,source:'51ba',a:[-40.3,-220.9],b:[-41.9,-233.2],...low,entries:[picket(10.187)],bands:rails([.213,4.013],[4.313,8.713]),
   piers:[post(4.163,.313,1.187,white,cap),post(9.013,.413,1.387,white,cap),post(11.387,.413,1.387,white,cap)],...screen([[.213,8.713]],1.287,.913,.413,.113,green),fans:[palm(4.613,5.613,8.413,.887)]}
]
// CP 1330 · Venecia. Pale rubble plinth, stone piers, white bars.
const rubble=(h,c=stone)=>({wall:[h,.293,c,'mamposteria'],pierFinish:'mamposteria',noRim:true})
const pot=u=>post(u,.413,.513,'#efece4',cap,'tiestoClaro')
const venecia={id:'artola-venecia',plot:1330,source:'51ba',a:[-43.3,-234.7],b:[-46.8,-270.6],...rubble(.813),top:[.787,'barras',white,1.813],
 entries:[leaf(18.387,1.413,1.487,white,'barras',{iron:'varillas'}),leaf(33.013,3.013,1.513,white,'lisa',{back:'#d9d7cf'})],
 piers:[.313,4.813,9.313,13.413,17.287,19.487,23.187,27.187,31.113,34.913].map(u=>post(u,.587,1.687,stone,'#a99a83')),
 numbers:[[19.487,1.487,'VENECIA',.087,'#34509a',white,.013]],...screen([[.713,17.013],[19.813,31.013]],1.513,.913,.413,.113,green),fronds:[palm(6.813,3.813,8.813,1.087)],fans:[palm(12.413,5.813,9.213,.987),palm(26.813,4.613,8.213,.887)]}
// CP 1329 · Artola 27. The same rubble under one continuous hedge.
const artola27={id:'artola-27',plot:1329,source:'51bb',a:[-46.8,-270.6],b:[-47.4,-283.5],...rubble(.813),entries:[leaf(2.013,1.187,1.613,wood,'barras',{iron:'varillas'}),leaf(11.213,1.187,1.687,white,'lisa')],
 piers:[.313,3.113,7.013,10.213,12.387].map(u=>post(u,.513,1.713,stone,'#a99a83')),...screen([[3.413,9.913]],1.687,.913,.347,.113,green)}
// CP 1328 · Villamar. White balustrade between stone piers and a name
// plate beside the north door.
const villamar={id:'artola-villamar',plot:1328,source:'51bc',a:[-47.4,-283.5],b:[-48.8,-315.1],...rubble(.613),top:[.813,'balaustre',white,.713],
 entries:[leaf(29.613,1.287,1.787,white,'lisa')],piers:[.313,5.013,9.713,14.413,19.113,23.813,28.613,30.613].map(u=>post(u,.513,1.587,stone,'#a99a83')),
 bands:[[.613,28.313,1.413,.093,white,.047,.213]],panels:[[27.013,1.413,.413,1.613,null,white,.187]],numbers:[[27.013,1.913,'VILLAMAR',.127,'#4b4945',white,.027]],
 ...screen([[.613,28.313]],1.487,.913,.413,.113,green),fronds:[palm(5.413,3.813,7.813)],fans:[palm(12.013,5.013,8.613,.987),palm(20.413,4.213,8.213,.913)]}
// CP 1327 · Artola 25. Blue-grey sheets with a saw-tooth top and a dense
// evergreen screen behind them.
const artola25={id:'artola-25',plot:1327,source:'51bd',a:[-48.8,-315.1],b:[-50,-343],...rubble(.613,'#b3a48f'),top:[1.187,'chapaVertical',slate,1.813],
 entries:[leaf(21.013,1.287,1.787,slate,'chapaVertical')],piers:[.313,3.813,7.313,10.813,14.313,17.813,20.013,22.013,25.013,27.587].map(u=>post(u,.413,1.887,'#b3a48f','#94866f')),
 ...screen([[.513,19.713],[22.313,27.413]],2.687,1.213,.413,.113,'#5f7f4b'),trees:[[8.013,2.813,8.813,'cypress',1.213],[14.813,3.213,9.413,'cypress',1.313]],fans:[palm(24.213,4.013,7.413,.887)]}
// CP 1326 and 1325. White piers with grey slats, then white bars.
const artola24={id:'artola-24',plot:1326,source:'51be',a:[-50,-343],b:[-50.5,-354.5],wall:[.713,.213,white],top:[.987,'lamasBlancas','#9aa09c',1.813],noRim:true,entries:[leaf(8.413,1.287,1.813,'#45494b','lisa')],
 piers:[.213,3.613,7.413,9.413,11.313].map(u=>post(u,.387,1.913,white,cap)),numbers:[[9.413,1.587,24,.113,white,'#34466b']],fans:[palm(3.013,4.813,6.413,.813)]}
const bars={wall:[.413,.267,stone,'mamposteria'],top:[1.213,'barras',white,1.813],noRim:true,stiles:[2.513,white,.053]}
const artola23=[
 // Villa El Barco keeps its own railing, piers and path between z -372 and
 // -356 (src/gardens.js). Only the two short joints beside it are new.
 {id:'artola-23-sur',plot:1325,source:'51bf',a:[-50.5,-354.5],b:[-50.53,-355.94],...bars,stiles:undefined},
 {id:'artola-23',plot:1325,source:'51bf',a:[-51.47,-372.06],b:[-51.8,-376.9],...bars,...screen([[.213,4.613]],1.613,.813,.413,.113,'#7c9a58')}
]
// The promenade used to infer one low wall along all these gardens. The
// sea wall, its openings, the lawns and the furniture do not change.
export function paseoMedido(map){
 if(map.buildings?.[1188]?.p[1]?.join()!=='-69,-336.4'||map.buildings[879]?.p[2]?.join()!=='-58.8,-220.5')return ()=>false
 const lo=artola23[1].b[1],hi=ordesa[0].a[1]
 return z=>z>=lo&&z<=hi
}
export const tapiasPaseo=[...ordesa,venecia,artola27,villamar,artola25,artola24,...artola23]
