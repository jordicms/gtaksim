import {screen} from '../../parcelasB3/perimetros.js'
import {hedge} from '../../parcelasA/lindes.js'
import {leaf,post,range,local} from '../huecos.js'

// Sea side of Avinguda de Ferrandis Salvador, numbers 17 to 27. North to
// south as seen from the pavement. Photographs: November 2024.
const white='#f8f6f0',cap='#e9e6dd',green='#5f7f4b',rough='#dcc6a4',red='#e0b3a4',gold='#f4e0b8'
const slats=(h=.787,c=white)=>({top:[h,'lamasBlancas',c,1.813],noRim:true})
const box=(u,w=.413,b=.613,h=.413)=>[u,b,w,h,'#a7a8a4',-.027,'chapa']
const plants=(a,b,...points)=>points.map(([x,z,...rest])=>[...local(a,b)([x,z]),...rest])

// The avenue draws its kerbs further apart than the cadastre allows, and it
// keeps 1.5 m of pavement clear on both sides. The fences give way: from
// nothing at number 17 up to 1.2 m at 25, back to the boundary at 27.
// See docs/fidelidad/parcelas/b5/viario.md for the measured kerbs.

// CP 6177 · number 19. Rubble plinth with short piers, white folded sheet
// above; plain slider at the north end.
const a19=[-91,205.78],b19=[-102.93,225.02]
const tapia19={id:'ferrandis-19',plot:6177,source:'58ac',a:a19,b:b19,wall:[.787,.247,rough,'mamposteria'],top:[.987,'chapaVertical',white,1.813],noRim:true,pierFinish:'mamposteria',
 entries:[leaf(2.613,4.013,1.813,white,'chapaVertical',{single:true}),leaf(6.213,1.187,1.813,white,'lisa')],piers:[post(.313,.413,1.887,white,cap),...[5.013,7.213,10.313,13.413,16.513,19.613,22.313].map(u=>post(u,.513,.987,rough,'#a69072'))],
 ...screen([[7.413,22.213]],2.413,.987,.413,.187,green)}

// CP 6176 · number 21. White wall, wide slider in front of the round
// tower, then low wall and slats with oleander behind.
// The public deck to the beach (1149637076, 145788275) is drawn across the
// south corner of the plot. Until it is realigned, the fence stands back
// from the deck and the corner of the cadastral boundary stays outside.
const deck=[-115.3,284.75]
const p25=[[-140.45,286.73],[-155.44,311.25],[-171.13,336.95]]
const p21=[b19,[-113.9,243.05],[-126.27,263.39],[-137.55,282.4]]
const tapia21=[
 {id:'ferrandis-21',plot:6176,source:'58ad',a:p21[0],b:p21[1],wall:[1.813,.223,white,'viejo',cap],entries:[leaf(13.013,5.013,1.813,white,'lisa',{single:true,back:'#dcdbd5'}),leaf(17.313,1.187,1.787,white,'lisa')],
  piers:[post(10.187,.413,1.987,white,cap),post(16.013,.513,1.987,white,cap),post(18.413,.413,1.987,white,cap)],boxes:[box(8.813)],numbers:[[16.013,1.387,21,.113,white,'#34466b']],...screen([[.313,9.613]],2.613,1.013,.313,.187,'#54703f')},
 {id:'ferrandis-21-medio',plot:6176,source:'58ae',a:p21[1],b:p21[2],wall:[.913,.223,white,'viejo'],...slats(),...screen([[.213,23.413]],2.113,.813,.313,.313,'#7a9654'),
  parasols:plants(p21[1],p21[2],[-117.4,258.6,10.413,5.813])},
 {id:'ferrandis-21-sur',plot:6176,source:'58ae',a:p21[2],b:p21[3],wall:[.913,.223,white,'viejo'],...slats(),...screen([[.213,21.913]],2.813,1.213,.313,.313,'#54703f'),
  fans:plants(p21[2],p21[3],[-127.5,272,9.413,.987],[-131.2,279.4,8.613,.913],[-124.7,277.2,8.013,.813])}
]
// Footpath down to the sand between 21 and 25.
const bajada=[
 {id:'bajada-21',plot:6176,source:'58af',a:p21[3],b:deck,wall:[1.187,.213,white,'viejo'],top:[.587,'celosia',white,.587],noRim:true},
 {id:'bajada-25',plot:6005,source:'58af',a:[-121.7,299.5],b:p25[0],wall:[.713,.247,red,'mamposteria'],...screen([[.213,22.313]],2.013,.813,.287,.113,green)}
]

// CP 6005 · number 25. Red and pale irregular masonry with short piers,
// hedge at both ends and the gates in the middle.
const plinth={wall:[.687,.263,red,'mamposteria'],pierFinish:'mamposteria'}
const tapia25=[
 {id:'ferrandis-25',plot:6005,source:'58ag',a:p25[0],b:p25[1],...plinth,entries:[leaf(24.813,1.087,1.713,white,'lisa'),leaf(27.413,2.413,1.713,white,'lisa',{arc:[.213,'#e2dfd6']})],
  piers:[...[.313,4.013,8.013,12.013,16.013,20.013].map(u=>post(u,.587,.987,red,'#a87a6b')),post(23.813,.713,1.713,red,'#a87a6b'),post(25.813,.613,1.713,red,'#a87a6b')],
  boxes:[box(23.813,.513,.987,.387)],...screen([[.613,23.313]],1.813,.913,.287,.113,green),fronds:plants(p25[0],p25[1],[-138.6,294.4,8.413,1.087])},
 {id:'ferrandis-25-sur',plot:6005,source:'58ah',a:p25[1],b:p25[2],...plinth,entries:[leaf(8.413,4.013,1.713,white,'lamasBlancas',{single:true,back:'#d4d2ca'}),leaf(12.613,1.187,1.713,white,'lisa')],
  piers:[post(.413,.687,1.713,red,'#a87a6b'),post(5.913,.587,1.713,red,'#a87a6b'),post(11.313,.587,1.813,red,'#a87a6b'),post(13.813,.587,1.813,red,'#a87a6b'),...[17.813,21.813,25.813,29.413].map(u=>post(u,.587,.987,red,'#a87a6b'))],
  panels:[[3.187,4.613,.687,.987,'lamasBlancas',white,-.013]],...screen([[14.313,29.813]],1.813,.913,.387,.113,green),fans:plants(p25[1],p25[2],[-160.4,328.3,7.413,1.013],[-163.8,333.8,7.013,.987])}
]

// CP 6004 · number 27. Pale golden rubble, white slats and oleander. The
// plot crosses Z = 360 and is closed whole.
const p27=[p25[2],[-180.4,350.8],[-184.8,360.5],[-188.1,370.6]]
const gilt={wall:[.813,.263,gold,'mamposteria'],...slats(),pierFinish:'mamposteria'}
const adelfa=(l,r,h=2.413)=>screen([[l,r]],h,.987,.387,.313,'#7a9654')
const tapia27=[
 {id:'ferrandis-27',plot:6004,source:'58ai',a:p27[0],b:p27[1],...gilt,entries:[leaf(7.713,1.187,1.613,white,'lamasBlancas',{back:'#d4d2ca'})],piers:[post(.313,.487,1.713,gold,'#b7a07a'),post(6.813,.487,1.713,gold,'#b7a07a'),post(8.613,.487,1.713,gold,'#b7a07a')],
  ...screen([[.613,6.413],[9.013,16.413]],2.413,.987,.387,.313,'#7a9654')},
 {id:'ferrandis-27-medio',plot:6004,source:'58aj',a:p27[1],b:p27[2],...gilt,...adelfa(.113,10.413),fronds:plants(p27[1],p27[2],[-176.7,348.6,8.613,1.087]),fans:plants(p27[1],p27[2],[-179.3,362.7,7.813,.913])},
 {id:'ferrandis-27-sur',plot:6004,source:'58aj',a:p27[2],b:p27[3],...gilt,piers:[post(10.313,.613,1.913,gold,'#b7a07a','farol')],...adelfa(.113,8.813)},
 {id:'camino-27',plot:6004,source:'58aj',a:p27[3],b:[-179.7,374.1],...gilt,entries:[leaf(3.413,4.813,1.613,white,'lamasBlancas',{single:true,back:'#d4d2ca'})],piers:[post(6.213,.487,1.713,gold,'#b7a07a')]},
 {id:'camino-27-este',plot:6004,source:'58pn',a:[-173.6,376.7],b:[-153.8,384.8],wall:[.813,.223,white,'viejo'],...screen([[.213,21.113]],2.013,.913,.313,.313,green)},
 {id:'camino-27-curva',plot:6004,source:'58pn',a:[-153.8,384.8],b:[-150,382.9],wall:[.813,.223,white,'viejo'],...screen([[.113,4.113]],2.013,.713,.313,.313,green)}
]

// Fronts on the sand: no street photographs. The fabric follows the aerial
// view and the cadastral pictures and is listed as an estimate.
const murete=(id,plot,a,b,h=1.187)=>({id,plot,source:'58pn',a,b,wall:[h,.213,white,'viejo',cap]})
const playa=[
 murete('playa-17-norte',6178,[-30.3,200.5],[-65.8,179.8]),murete('playa-17',6178,[-47.9,209.9],[-30.3,200.5],.987),
 {...murete('playa-19',6177,[-66.7,220.6],[-47.9,209.9],.987),...screen([[.413,21.213]],1.813,.813,.313,.213,green)},
 {...murete('playa-19-sur',6177,[-83.1,229.9],[-75.1,225.4],.987)},
 murete('playa-21',6176,[-88.6,238.1],[-93.1,244.7],.987),
 {...murete('playa-21-pinar',6176,deck,[-101.5,258.2],.987),...screen([[.413,29.513]],2.013,1.013,.313,.213,'#54703f'),parasols:plants(deck,[-101.5,258.2],[-116.8,277.4,8.613,5.213])},
 murete('playa-25-norte',6005,[-126.1,315.2],[-121.7,299.5]),murete('playa-25-quiebro',6005,[-124.8,316.8],[-126.1,315.2]),murete('playa-25',6005,[-129.9,335],[-124.8,316.8]),
 murete('playa-25-curva',6005,[-133.3,336.9],[-129.9,335]),murete('playa-25-patio',6005,[-135.5,344.4],[-133.3,336.9]),
 {...murete('playa-27',6004,[-150,382.9],[-140.9,352.7],.813),...screen([[.213,31.213]],2.013,1.013,.313,.213,green),fans:plants([-150,382.9],[-140.9,352.7],[-153.7,362.8,7.413,1.013],[-157.8,374.2,7.013,.987])}
]
const lindes=[
 hedge('linde-17-19',6177,'F6177',[-47.9,209.9],[-83.9,206.3],1.813,.613,green),hedge('linde-17-19-calle',6177,'F6177',[-83.9,206.3],[-90.3,205.7],1.813,.413,green),
 {id:'linde-19-21',plot:6176,source:'F6176',a:[-92.6,227.4],b:[-102.7,225],wall:[1.587,.187,white,'viejo']},
 hedge('linde-25-27',6005,'F6005',[-170.75,337.05],[-148.3,348.6],1.813,.713,green)
]
export const tapiasMar=[tapia19,...tapia21,...bajada,...tapia25,...tapia27,...playa,...lindes]
