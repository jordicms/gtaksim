import {screen} from '../../parcelasB3/perimetros.js'
import {leaf,post,range} from '../huecos.js'

// West side of La Corte, from the corner of Las Vegas to Europa and the
// open field. South to north as seen from the pavement.
const white='#f8f6f0',cap='#e9e6dd',green='#5b7a4c',stone='#e8d6b6',ochre='#dba45a',pale='#dcdcd8'
const slats=(h=.713)=>({top:[h,'lamasBlancas',white,1.813],noRim:true})

// CP 1156 and 1157 · Toronto. Tiled plinth, white folded mesh and the blue
// name plate over the entrance pier.
const tiled={wall:[.813,.213,'#b98f72','laja'],top:[.987,'tenis',white,1.813],noRim:true,stiles:[2.413,white,.053]}
const inner=L=>screen([[.213,L-.213]],1.613,.813,.347,.113,'#7f9a4d')
const toronto=[
 {id:'toronto-sur',plot:1157,source:'51cf',a:[-170.7,-163.9],b:[-167.3,-192],...tiled,...inner(28.3)},
 {id:'toronto-puerta',plot:1157,source:'51cf',a:[-167.3,-192],b:[-166.7,-197],...tiled,entries:[leaf(2.413,3.213,1.487,white,'barras',{iron:'varillas'})],
   piers:[post(.587,.387,1.687,'#b98f72',cap),post(4.413,.713,2.013,'#b98f72',cap)],pierFinish:'laja',numbers:[[4.413,1.813,'TORONTO',.187,'#2d4a94',white,.037]]},
 {id:'toronto',plot:1156,source:'51cf',a:[-166.7,-197],b:[-166,-202.7],...tiled,...inner(5.74),fans:[[4.013,6.013,9.013,.813]]},
 {id:'toronto-norte',plot:1156,source:'51cf',a:[-166,-202.7],b:[-163.7,-222.4],...tiled,...inner(19.83),fans:[[7.013,5.613,8.613,.787],[11.013,6.813,9.413,.847]]}
]
// The corner with Las Vegas keeps the rounded kerb clear.
const corner=[[-163.7,-222.4],[-163.8,-223.6],[-164.3,-224.8],[-165,-225.9],[-166,-226.7],[-167.1,-227.2],[-168.7,-227.413]]
const esquina=corner.slice(1).map((b,j)=>({id:'toronto-esquina-'+j,plot:1156,source:'51cf',a:corner[j],b,...tiled,stiles:undefined}))

// CP 1292 · number 44. One clipped cypress hedge on a low white kerb.
const seto=(id,a,b)=>{
 const L=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {id,plot:1292,source:'51cg',a,b,wall:[.387,.213,white,'viejo'],...screen([[.013,L-.013]],2.313,.813,.093,.313,'#6b7f45')}
}
const curva=[[-176.1,-234.8],[-166.9,-234.3],[-165,-234.7],[-163.6,-235.7],[-162.9,-237.3],[-162.6,-238.4],[-161.5,-246.6]]
const corte44=curva.slice(1).map((b,j)=>seto('corte-44-'+j,curva[j],b))
// CP 1291 · number 42. Rubble wall with plumbago and timber gate.
const corte42={id:'corte-42',plot:1291,source:'51cc',a:[-161.5,-246.6],b:[-160.2,-256.3],wall:[1.013,.313,stone,'mamposteria'],pierFinish:'mamposteria',
 entries:[leaf(7.813,2.687,1.687,'#a8683f','vertical',{arc:[-.113,'#8b5231']})],piers:[post(6.187,.487,1.713,stone,'#a99578'),post(9.447,.487,1.713,stone,'#a99578')],
 ...screen([[.213,5.813]],1.513,.613,.347,.987,'#8fae6b'),specimens:[[3.413,2.013,3.813,'copa',2.013]]}
// CP 1290 · number 40. White slatted gate and wall, black letter box.
const corte40={yard:972,keepKerb:true,id:'corte-40',plot:1290,source:'51cb',a:[-160.2,-256.3],b:[-158.9,-266.2],wall:[.813,.213,white],...slats(),entries:[leaf(2.413,3.213,1.587,white,'lamasBlancas',{single:true,back:'#d4d2ca'})],
 piers:[post(.487,.387,1.713,white,cap),post(4.387,.387,1.713,white,cap),post(9.713,.313,1.587,white,cap)],boxes:[[.487,1.087,.313,.287,'#2f3031',-.027,'caja']],...screen([[4.713,9.513]],1.913,.713,.313,.113,green),fans:[[7.213,4.813,5.813,.887]]}
// CP 1289 · number 38. Stone blocks, white slats and a plain double leaf.
const corte38={yard:968,keepKerb:true,id:'corte-38',plot:1289,source:'51ca',a:[-158.9,-266.2],b:[-157.6,-276.4],wall:[.913,.267,'#d5c5a8','sillar'],...slats(.587),pierFinish:'sillar',
 entries:[leaf(7.213,2.987,1.587,white,'lisa',{back:'#d9d7cf'})],piers:[post(.313,.413,1.587,'#d5c5a8',cap),post(5.413,.487,1.587,'#d5c5a8',cap,'tiestoClaro'),post(9.013,.487,1.587,'#d5c5a8',cap,'tiestoClaro')],
 numbers:[[9.013,1.287,38,.113,white,'#34466b']],trees:[[2.813,2.613,5.413,'copa',1.176]]}
// CP 1288 · number 36. Smooth pale wall with slatted inserts, round the
// corner into Europa, where B3 already drew the gates.
const wide=(L,n)=>Array.from({length:n},(_,j)=>[L*(j+.5)/n,L/n-1.013,.413,.887,'lamasBlancas',white,-.013])
const liso=(L,n)=>({wall:[1.513,.223,pale,null,cap],piers:range(.187,L-.187,n,.313,1.613,pale,cap),panels:wide(L,n)})
const corte36=[
 {id:'corte-36',plot:1288,source:'51ch',a:[-157.6,-276.4],b:[-155.8,-293.6],...liso(17.29,5),parasols:[[12.013,3.613,10.813,5.413]],specimens:[[2.413,2.413,3.813,'yuca',2.013]]},
 {id:'corte-36-chaflan',plot:1288,source:'51ch',a:[-155.8,-293.6],b:[-158.1,-296],...liso(3.32,1)},
 {id:'europa-36',plot:1288,source:'51ch',a:[-158.1,-296],b:[-174.934,-297.439],...liso(16.9,5)}
]
// CP 1332 · Europa 2. Ochre wall with a hedge towards Europa and tall
// white louvres towards La Corte.
const mustard={wall:[1.013,.223,ochre]}
const europa2=[
 {id:'europa-ocre-este',plot:1332,source:'51ci',a:[-173.5,-303.652],b:[-156.2,-302.1],...mustard,...screen([[6.213,17.313]],2.413,.813,.213,.187,green)},
 {id:'europa-ocre-chaflan',plot:1332,source:'51ci',a:[-156.2,-302.1],b:[-154,-303.6],...mustard,...slats(1.013)},
 {id:'corte-ocre',plot:1332,source:'51cd',a:[-154,-303.6],b:[-152,-320],...mustard,...slats(1.013),stiles:[1.813,white,.067],piers:[.213,5.513,10.813,16.213].map(u=>post(u,.387,1.187,ochre,'#c98f45')),
   trees:[[14.613,1.613,7.413,'cypress',.913]]}
]
export const tapiasOeste=[...toronto,...esquina,...corte44,corte42,corte40,corte38,...corte36,...europa2]
