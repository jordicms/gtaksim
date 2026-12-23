import {plantas} from './plantas.js'
import {vertices} from '../parcelasB2/piezas.js'
import {screen} from '../parcelasB3/perimetros.js'
import {leaf,post} from '../parcelasB4/huecos.js'

// Chords run left to right as seen from the street, on the parcel line.
const plomo='#4b5157',crema='#d8cdb9',seto='#5b7a4a',cal='#f1efe9'

// CP 5264 · low cream walls. Every house has its own dark gate between two
// thick piers, in line with its wing.
const murete={wall:[.913,.213,crema],top:[.613,'barras',plomo,1.513],noRim:true}
function hilera(id,a,b,ids,frontage){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L]
 const us=ids.map(id=>{
   const ring=vertices(plantas[5264].find(r=>r[0]===id)[2])
   const c=[0,1].map(k=>(Math.min(...ring.map(p=>p[k]))+Math.max(...ring.map(p=>p[k])))/2)
   return +((c[0]-a[0])*d[0]+(c[1]-a[1])*d[1]-1.287).toFixed(3)
 }).map(u=>Math.max(u,1.187))
 return {id,a,b,entries:us.map(u=>leaf(u,.987,1.713,plomo,'barras',{recess:.113})),piers:us.flatMap(u=>[post(u-.787,.587,1.713,crema),post(u+.787,.587,1.713,crema)]),...frontage&&{frontage}}
}
// The base plan had guessed a front garden for five of these houses. Each one
// is retired by the stretch that names it, so a row with two is cut in two
// between gates. The dropped kerbs stay where they were.
const partida=({id,a,b,entries,piers,...row},u,yards)=>{
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=[0,1].map(k=>+(a[k]+(b[k]-a[k])*u/L).toFixed(3))
 const tramo=(list,k)=>list.filter(e=>e.u>u===!!k).map(e=>k?{...e,u:+(e.u-u).toFixed(3)}:e)
 return [[a,m],[m,b]].map(([a,b],k)=>({...row,id:id+(k?'-2':''),a,b,entries:tramo(entries,k),piers:tramo(piers,k),yard:yards[k],keepKerb:true}))
}
const muntaner=[
 hilera('muntaner-nou-tarrega',[-1508.9,-100.9],[-1425,-80.6],[18456,18458,18460,18462,18464,18466,18468,18470,18472,18474,18476,18478,18480]),
 {id:'muntaner-nou-se',a:[-1425,-80.6],b:[-1416.2,-85.7]},
 ...partida(hilera('muntaner-nou-cuarter',[-1416.2,-85.7],[-1405.1,-123.7],[18487,18495,18500,18506,18512,18516,18520,18523,18526]),22.17,[18501,18524]),
 {id:'muntaner-nou-ne',a:[-1405.1,-123.7],b:[-1408,-131.3]},
 ...partida(hilera('muntaner-nou-nord',[-1408,-131.4],[-1501.1,-153.8],[18522,18519,18515,18511,18509,18505,18503,18499,18497,18493,18490,18488]),38.65,[18510,18508]),
 {id:'muntaner-nou-no',a:[-1501.9,-154],b:[-1509.5,-148.8]},
 {id:'muntaner-nou-vallejo',a:[-1509.5,-148.8],b:[-1514.2,-109.4],frontage:[18457,2],yard:18457,keepKerb:true,
   entries:[leaf(20.013,3.213,1.713,plomo,'barras',{recess:.113}),leaf(37.213,1.013,1.713,plomo,'barras',{recess:.113})],
   piers:[post(18.113,.587,1.713,crema),post(21.913,.587,1.713,crema),post(36.413,.587,1.713,crema),post(38.013,.587,1.713,crema)]},
 {id:'muntaner-nou-so',a:[-1514.1,-109.2],b:[-1508.9,-100.9]}
].map(r=>({plot:5264,source:'F5264',...murete,...r}))

// CP 5442 · the school ground: white pales on a low wall all around, with the
// sign and gates on la Comba drawn by the town centre.
const palos={wall:[.613,.213,'#e4e0d6'],top:[1.613,'barras','#dfe7ea',2.313],noRim:true}
const puertaPatio=(u,w)=>({entries:[leaf(u,w,2.213,'#c9d6db','barras',{recess:.113})],piers:[post(u-w/2-.213,.313,2.413,'#e4e0d6'),post(u+w/2+.213,.313,2.413,'#e4e0d6')]})
const escola=[
 {id:'escola-ne',a:[-1368.4,-235],b:[-1373.4,-242.5]},
 {id:'escola-comba-est',a:[-1373.4,-242.5],b:[-1394.9,-245.04],...puertaPatio(12.013,4.513)},
 {id:'escola-porta-est',a:[-1408.6,-246.64],b:[-1409.4,-246.74]},
 {id:'escola-porta-oest',a:[-1418.4,-247.8],b:[-1419.7,-247.95]},
 {id:'escola-comba-mig',a:[-1443.9,-250.75],b:[-1452,-251.75]},
 {id:'escola-comba-oest',a:[-1458.9,-252.55],b:[-1489.6,-256.1]},
 {id:'escola-no',a:[-1489.6,-256.1],b:[-1497.3,-250]},
 {id:'escola-vallejo',a:[-1497.3,-250],b:[-1505.5,-180.8]},
 {id:'escola-so',a:[-1505.5,-180.8],b:[-1499.6,-172.3]},
 {id:'escola-muntaner',a:[-1499.6,-172.3],b:[-1401.2,-148.6],...puertaPatio(48.013,3.013)},
 {id:'escola-se',a:[-1401.2,-148.6],b:[-1392.4,-153.7]},
 {id:'escola-cuarter',a:[-1392.4,-153.7],b:[-1368.4,-235],...puertaPatio(58.013,3.013)}
].map(r=>({plot:5442,source:'F5442',...palos,...r}))

// CP 5438 · concrete footing and grey sheet, one sliding gate on Cuarter.
const chapa='#aab4ba',cuartel=[
 {id:'cuartel-nord',a:[-1367.6,-203.1],b:[-1369.2,-197.1]},
 {id:'cuartel-cuarter',a:[-1375.6,-174.8],b:[-1380.4,-157.3],entries:[leaf(6.013,5.013,2.213,'#9aa5ab','chapaVertical',{recess:.113})],piers:[post(3.313,.347,2.313,'#c9c7c0'),post(8.713,.347,2.313,'#c9c7c0')]},
 {id:'cuartel-garita',a:[-1380.4,-157.3],b:[-1383.1,-149.2]},
 {id:'cuartel-colom',a:[-1380.2,-143.413],b:[-1365.4,-143.6]}
].map(r=>({plot:5438,source:'F5438',wall:[.987,.213,'#c9c7c0'],top:[1.213,'chapaVertical',chapa,2.213],noRim:true,...r}))

// CP 5656 · rubble wall and white lattice under a bougainvillea.
const montevideo=[
 {id:'montevideo-comba',a:[-1293.1,-246.6],b:[-1274.6,-244.2],frontage:[20129,4],entries:[leaf(9.413,1.013,2.013,cal,'barras',{recess:.113})],piers:[post(8.713,.347,2.113,cal),post(10.113,.347,2.113,cal)],...screen([[12.013,17.813]],1.913,.513,.313,1.113,'#8a6a86')},
 {id:'montevideo-est',a:[-1274.6,-244.2],b:[-1265.5,-273.4],frontage:[20128,1],entries:[leaf(26.013,3.213,2.013,cal,'barras',{recess:.113})],piers:[post(24.187,.347,2.113,cal),post(27.839,.347,2.113,cal)]}
].map(r=>({plot:5656,source:'F5656',wall:[1.113,.287,'#c9b594','mamposteria'],top:[.813,'perforada',cal,1.913],noRim:true,...r}))

// CP 4718 · dark low wall under the trees; CP 4869, pink wall and green mesh.
const molinas=[
 {id:'molinas-nord-sud',plot:4718,source:'F4718',a:[-1619.1,179.9],b:[-1606.3,181.6],...screen([[.513,12.213]],1.813,.613,.313,.913,seto)},
 {id:'molinas-nord-est',plot:4718,source:'F4718',a:[-1606.3,181.6],b:[-1607.6,149.3],entries:[leaf(16.013,1.213,1.613,'#3d4043','barras',{recess:.113})],piers:[post(15.187,.413,1.813,'#5c5f62'),post(16.839,.413,1.813,'#5c5f62')],...screen([[.513,14.013],[18.013,31.413]],1.813,.613,.313,.913,seto)}
].map(r=>({wall:[.987,.227,'#5c5f62'],noRim:true,...r}))
const rosa='#dba890',villa=[
 {id:'molinas-sud-nord',a:[-1606.6,189.9],b:[-1621.2,188],entries:[leaf(9.613,2.813,1.713,'#4f6a5c','barras',{recess:.113})],piers:[post(7.987,.413,2.013,rosa),post(11.239,.413,2.013,rosa),post(.387,.413,1.913,rosa)]},
 {id:'molinas-sud-est',a:[-1609.7,221.4],b:[-1606.6,189.9],piers:[post(.387,.413,1.913,rosa),post(10.413,.413,1.913,rosa),post(20.813,.413,1.913,rosa),post(31.213,.413,1.913,rosa)]}
].map(r=>({plot:4869,source:'F4869',wall:[1.013,.227,rosa],top:[.713,'barras','#5f8470',1.713],mesh:['cana','#5f8470',.021,1.013,.613],noRim:true,...r}))

// CP 4941 · Fobesa keeps its mouth open to the works yard.
const fobesa=[{id:'fobesa-reixa',plot:4941,source:'F4941',a:[-1279.7,287.367],b:[-1283.97,291.72],wall:[.913,.247,'#ddd6c6'],top:[.987,'barras','#41597f',1.913],noRim:true,piers:[post(.213,.427,2.013,'#ddd6c6'),post(5.87,.427,2.013,'#ddd6c6')]}]

// Font d'Arrufat and Font Tallada: the white yard gate of CP 4963, the
// clipped hedge of CP 5090 and the paling along the track to CP 5080.
const fonts=[
 {id:'arrufat-porto',plot:4963,source:'F4963',a:[-1363,269.8],b:[-1363.1,274.8],wall:[2.713,.213,'#ecebe7'],noRim:true,entries:[leaf(2.313,2.813,2.313,'#6d7478','chapaVertical',{recess:.086})]},
 {id:'tallada-seto',plot:5090,source:'F5090',a:[-1310.6,300],b:[-1300.9,289.9],wall:[.413,.213,'#c9c5bb'],noRim:true,entries:[leaf(7.013,1.413,1.513,plomo,'barras',{recess:.113})],piers:[post(6.087,.313,1.613,'#c9c5bb'),post(7.939,.313,1.613,'#c9c5bb')],...screen([[.413,5.713],[8.313,13.613]],1.513,.613,.313,.413,seto)},
 {id:'masia-estacas',plot:5075,source:'F5075',a:[-1335.6,227.1],b:[-1336.1,221.3],wall:[.313,.187,'#a89b86','mamposteria'],top:[.813,'liston','#8a7357',1.113],noRim:true}
]

// CP 655 and 656 · white sheeting on a wire fence and a grey double gate, from
// the undated Catastro photos. The parcel line falls inside the track, so the
// fence stands just behind it. The gate of 656 and both positions are estimated.
const casetes=[
 {id:'casetes-655',plot:655,source:'F655',a:[-1399.4,139.9],b:[-1385.2,141.35],entries:[leaf(10.213,4.813,1.513,'#8b9a90','barras',{recess:.086})],piers:[post(7.613,.147,1.713,'#8d9293'),post(12.813,.147,1.713,'#8d9293')]},
 {id:'casetes-656',plot:656,source:'F656',a:[-1385.2,141.35],b:[-1371.4,142.9],entries:[leaf(11.713,3.213,1.513,'#8b9a90','barras',{recess:.086})],piers:[post(9.913,.147,1.713,'#8d9293'),post(13.513,.147,1.713,'#8d9293')]}
].map(r=>({wall:[1.313,.113,'#ecebe6'],top:[.413,'cuadricula','#8d9293',1.713],noRim:true,...r}))
export const tapias=[...casetes,...fonts,...muntaner,...escola,...cuartel,...montevideo,...molinas,...villa,...fobesa]
