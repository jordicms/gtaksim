import {planks} from '../../parcelasA/lindes.js'
import {screen} from '../../parcelasB3/perimetros.js'
import {leaf,post,range,local} from '../huecos.js'

// East side of La Corte, north to south as seen from the pavement. The
// photographs are from November 2024; distances along a chord are read
// against the aerial view and the plot outline.
const white='#f8f6f0',cap='#e9e6dd',wood='#4d3a31',ochre='#c59a45',cypress='#5b7a4c'
const stone='#bba690',orange='#d58a52',sheet='#8593a3',cream='#ecdfc3',grey='#d4d5d3'
const box=(u,w=.413,b=.613,h=.413)=>[u,b,w,h,'#a7a8a4',-.027,'chapa']

// CP 1325 · number 45. Pale grey wall with flush piers, white slider.
const pale={wall:[1.613,.213,grey]}
const corte45=[
 {id:'corte-45-norte',plot:1325,source:'51af',a:[-135,-377.3],b:[-136.7,-363.1],...pale,piers:range(.213,14.087,4,.313,1.747,grey,cap)},
 {id:'corte-45',plot:1325,source:'51af',a:[-136.7,-363.1],b:[-137.7,-355],...pale,entries:[leaf(3.313,3.613,1.687,white,'lamasBlancas',{single:true,back:'#c9c9c4'})],
   piers:[post(1.287,.413,1.987,grey,cap),post(5.387,.487,1.987,grey,cap),post(7.947,.313,1.747,grey,cap)],panels:[[.513,.413,.513,.713,null,'#bfc0bd',-.021]],numbers:[[5.387,1.613,45,.113,white,'#34466b']]}
]
// CP 1326 · number 47. Dark arched gate and two panels of pierced block.
const corte47={id:'corte-47',plot:1326,source:'51af',a:[-137.7,-355],b:[-138.9,-344.8],wall:[.713,.213,white],top:[.913,'celosia',white,.913],noRim:true,
 entries:[leaf(2.213,2.913,1.713,'#3b3d3f','chapaVertical',{arc:[.287,'#3b3d3f'],filledArc:true})],
 piers:[post(.487,.413,1.987,white,cap,'pico'),post(3.947,.413,1.987,white,cap,'pico'),post(7.013,.313,1.713,white,cap),post(10.087,.313,1.713,white,cap)],bands:[[4.187,10.087,1.587,.087,white,-.013,.239]]}
// CP 1327 · number 49. Orange piers and blue-grey sheeting; the garage
// closes the south end. Big pines stand behind the first gate.
const corte49={id:'corte-49',plot:1327,source:'51ae',a:[-138.9,-344.8],b:[-142.013,-319.713],wall:[.587,.237,orange],top:[1.187,'chapaVertical',sheet,1.813],noRim:true,
 entries:[leaf(4.813,3.013,1.813,sheet,'chapaVertical'),leaf(18.287,3.413,1.813,sheet,'chapaVertical'),leaf(20.787,.987,1.813,sheet,'chapaVertical')],
 piers:[.213,2.987,6.613,10.313,13.187,16.213,21.613,25.013].map(u=>post(u,.413,1.913,orange,'#c67637')),bands:[[.413,2.787,1.787,.053,'#6d7a89',-.021,.267],[6.813,16.013,1.787,.053,'#6d7a89',-.021,.267]],
 parasols:[[8.813,7.213,12.813,6.413],[13.913,5.413,11.413,5.213]],specimens:[[12.013,15.813,7.413,'copa',3.413]],trees:[[22.813,1.413,6.813,'cypress',.587]]}
// CP 1328 · number 51. Ramp beside the garage, cream wall with upright
// slots, a black meter grille and the shared drive to the south.
const slots=(l,r,n)=>Array.from({length:n},(_,j)=>[l+(r-l)*(j+.5)/n,.127,.587,.713,null,'#a08f72',-.013])
const corte51={id:'corte-51',plot:1328,source:'51ad',a:[-142.6,-314.1],b:[-145.2,-292.7],wall:[1.487,.213,cream,null,'#f4ebd4'],
 entries:[{u:2.413,w:3.413,pad:[7.413,'#b9b2a4']},{u:18.487,w:3.887,pad:[7.213,'#a9a59b']}],
 piers:[post(4.387,.413,1.713,cream,'#f4ebd4'),post(12.713,.413,1.713,cream,'#f4ebd4'),post(16.287,.413,1.713,cream,'#f4ebd4'),post(20.713,.387,1.613,cream,'#f4ebd4')],
 panels:[...slots(5.213,8.013,9),...slots(8.613,11.413,9),[13.713,1.213,1.013,.313,'barras','#2f3031'],...slots(14.613,16.013,5)]}
// CP 1329 · number 53. Stone piers, grey double gate, board cladding with
// ivy above it and a second, pedestrian entrance to the south.
const board={wall:[.913,.213,'#8d847b','vertical']}
const corte53={id:'corte-53',plot:1329,source:'51ad',a:[-145.2,-292.7],b:[-148.2,-267.8],...board,
 entries:[leaf(2.913,3.513,1.613,'#c8cbcb','lamasBlancas',{back:'#a9aeb0'}),leaf(23.013,1.187,1.713,'#c8cbcb','lamasBlancas',{back:'#a9aeb0'})],pierFinish:'mamposteria',
 piers:[post(.613,.713,1.913,stone,cap),post(5.187,.713,1.913,stone,cap),post(21.813,.713,1.913,stone,cap),post(24.187,.713,1.913,stone,cap)],
 ...screen([[5.613,21.413]],1.713,.713,.187,.813,'#6f8f55'),numbers:[[21.813,1.387,'APARTAMENTOS',.087,'#34466b',white,.013]],
 araucarias:[[15.613,5.813,11.413,3.613]],specimens:[[12.013,2.613,3.013,'copa',1.813]]}
// CP 1331 · number 55. Long low wall under two old pepper trees.
const corte55={id:'corte-55',plot:1331,source:'51ac',a:[-148.2,-267.8],b:[-153.08,-227],wall:[1.013,.213,white,'viejo',cap],
 entries:[leaf(2.613,3.413,1.087,white,'lamasBlancas',{single:true,back:'#d4d2ca'}),leaf(36.713,4.013,1.087,white,'lamasBlancas',{single:true,back:'#d4d2ca'})],
 piers:[post(.613,.387,1.213,white,cap),post(4.613,.387,1.213,white,cap),post(34.413,.413,1.213,white,cap),post(39.013,.413,1.213,white,cap),post(40.787,.387,1.213,white,cap)],
 boxes:[box(6.013,.713,.313,.413)],trees:[[10.013,3.413,5.613,'copa',1.228],[25.613,3.413,5.813,'copa',1.277],[31.613,3.213,5.213,'copa',1.221]]}

// CP 1272 · Ordesa. White piers and two dark timber rails, two ochre
// sliding gates and three rows of metal car shelters behind them.
const rails=(...spans)=>spans.flatMap(([l,r])=>planks(l,r,.487,2,.387,.147,wood,.067,.071))
const ribs={wall:[.213,.213,white,'viejo']}
const A=[-153.35,-224.62],B=[-154.1,-217.8],C=[-155.6,-205.2],D=[-157.5,-188.6]
const inA=local(A,B),inB=local(B,C)
const shed=(points,n,tilt)=>({points,n,tilt,top:2.387,colour:'#a5604a',metal:'#6e4238'})
const ochreGate=u=>leaf(u,3.887,1.213,ochre,'lisa',{single:true})
const ordesa=[
 {id:'corte-ordesa-norte',plot:1272,source:'51ab',a:A,b:B,...ribs,bands:rails([.213,1.587]),entries:[ochreGate(4.613)],
   piers:[post(.187,.287,1.213,white,cap),post(2.013,.913,1.387,white,cap),post(6.687,.213,1.387,white,cap)],boxes:[box(2.013,.587,.187,.987)],
   canopies:[shed([[-152.913,-224.413],[-152.513,-222.213],[-106.387,-225.587],[-106.587,-227.787]].map(inA),6,-.287)]},
 {id:'corte-ordesa',plot:1272,source:'51aa',a:B,b:C,...ribs,bands:rails([.413,3.613],[3.913,7.113],[8.387,12.387]),
   piers:[post(.213,.387,1.387,white,cap),post(3.763,.287,1.213,white,cap),post(7.747,1.213,1.387,white,cap),post(12.487,.387,1.387,white,cap)],numbers:[[7.747,1.087,'ORDESA',.147,'#4b4945',white,.031]],
   canopies:[shed([[-154.013,-216.013],[-153.413,-210.787],[-119.187,-212.987],[-119.587,-218.187]].map(inB),5,-.387),shed([[-153.387,-210.587],[-152.787,-205.387],[-118.787,-207.587],[-119.187,-212.787]].map(inB),5,.387)]},
 {id:'corte-ordesa-sur',plot:1272,source:'51aa',a:C,b:D,...ribs,bands:rails([5.387,8.313],[10.313,13.187],[13.513,16.413]),entries:[ochreGate(2.413)],
   piers:[post(4.813,.713,1.387,white,cap),post(9.313,1.913,1.387,white,cap),post(13.347,.287,1.213,white,cap),post(16.513,.287,1.213,white,cap)],
   panels:[[4.813,.287,.287,.913,null,'#d9a52f',-.021]],...screen([[9.613,16.413]],1.913,.713,.387,.113,cypress)}
]
export const tapiasCorte=[...corte45,corte47,corte49,corte51,corte53,corte55,...ordesa]
