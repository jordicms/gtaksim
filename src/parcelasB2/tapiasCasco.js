import {screen} from '../parcelasB3/perimetros.js'
import {leaf,post} from '../parcelasB4/huecos.js'

// Gardens that open to the street between Castelló and Desert. Chords run
// left to right as seen from the street, on the parcel line.
const ladrillo='#b07a64',seto='#5b7a4a',tinta='#3b3d40',cal='#efeee9'

// CP 5339 · Castelló 19 and Colón. Grey wall with a brick coping and railings.
const villa={wall:[.813,.247,'#9aa1a2',undefined,'#a96e58'],top:[.813,'barras',tinta,1.613],noRim:true}
const castello19=[
 {id:'colon-villa',plot:5339,source:'F5339',frontage:[18961,6],a:[-947.9,161],b:[-992.2,158.6],...villa,
   entries:[leaf(5.113,1.413,1.713,tinta,'barras',{recess:.113}),leaf(27.913,1.413,1.713,tinta,'barras',{recess:.113})],
   piers:[post(4.187,.413,1.813,'#e9e3cf'),post(6.039,.413,1.813,'#e9e3cf'),post(26.987,.413,1.813,'#e9e3cf'),post(28.839,.413,1.813,'#e9e3cf')],
   ...screen([[7.113,26.213],[29.613,43.813]],1.413,.613,.313,.713,seto)},
 {id:'castello-villa',plot:5339,source:'F5339',a:[-992.2,158.6],b:[-993.4,173.5],...villa,...screen([[.613,14.213]],1.413,.613,.313,.713,seto)}
]
// CP 5221 · Castelló 28. Low brick wall, concrete lattice and a white gate.
const castello28={id:'castello-28',plot:5221,source:'F5221',frontage:[18305,7],a:[-998.7,251.7],b:[-999.3,260],wall:[.513,.247,'#b98f78','ladrillo',ladrillo],top:[.813,'perforada','#c9c6bd',1.413],noRim:true,
   entries:[leaf(5.213,1.913,1.413,cal,'barras',{recess:.113})],piers:[post(4.037,.413,1.513,ladrillo),post(6.389,.413,1.513,ladrillo),post(8.087,.413,1.513,ladrillo)],...screen([[.313,3.713]],1.787,.613,.313,.513,seto)}
// CP 5130 · Desert. Brick gateway with tiles and a clipped hedge on rubble.
const desert={id:'desert-portada',plot:5130,source:'F5130',frontage:[17796,2],a:[-1089,224.7],b:[-1101.5,224.9],wall:[.913,.287,'#cbb591','mamposteria'],noRim:true,
   entries:[leaf(2.313,3.013,2.213,'#5a3a38','barras',{recess:.113,head:true,canopy:['#c98a5e',2.913,4.613,.813]})],piers:[post(.387,.787,2.787,ladrillo),post(4.239,.787,2.787,ladrillo)],...screen([[4.813,12.313]],2.413,.813,.313,.813,seto)}
// CP 5252 · solar de García Sangüesa frente al 20. Murete bajo de bloque visto con
// postes finos y alambre. La nave de adobe del fondo no está en el Catastro.
const sanguesa={id:'sanguesa-solar',plot:5252,source:'F5252',a:[-1097.5,80.9],b:[-1164.2,64.6],wall:[.587,.187,'#c3b08f','viejo','#b5a384'],top:[.713,'alambre','#6e675c',1.313],stiles:[2.9,'#5d5248',.04],noRim:true}

export const tapiasCasco=[...castello19,castello28,desert,sanguesa]
export const cortesCasco=[
 ['b',12830,0,'-993.4,173.5/-993,168.6',0,1,'F5339'],
 ['b',12831,0,'-993,168.6/-992.6,163.6',0,1,'F5339'],
 ['b',12832,0,'-992.6,163.6/-992.2,158.6',0,1,'F5339'],
 ['b',12833,0,'-992.2,158.6/-987.3,158.9',0,1,'F5339'],
 ['b',12834,0,'-987.3,158.9/-982.4,159.1',0,1,'F5339'],
 ['b',12835,0,'-982.4,159.1/-977.4,159.4',0,1,'F5339'],
 ['b',12836,0,'-977.4,159.4/-972.5,159.7',0,1,'F5339'],
 ['b',12837,0,'-972.5,159.7/-967.6,159.9',0,1,'F5339'],
 ['b',12838,0,'-967.6,159.9/-962.7,160.2',0,1,'F5339'],
 ['b',12839,0,'-962.7,160.2/-957.7,160.5',0,1,'F5339'],
 ['b',12840,0,'-957.7,160.5/-952.8,160.7',0,1,'F5339'],
 ['b',12641,0,'-1164.2,64.6/-1159.7,65.7',0,1,'F5252'],
 ['b',12642,0,'-1159.7,65.7/-1155.3,66.8',0,1,'F5252'],
 ['b',12643,0,'-1155.3,66.8/-1150.8,67.9',0,1,'F5252'],
 ['b',12644,0,'-1150.8,67.9/-1146.4,69',0,1,'F5252'],
 ['b',12645,0,'-1146.4,69/-1141.9,70',0,1,'F5252'],
 ['b',12646,0,'-1141.9,70/-1137.5,71.1',0,1,'F5252'],
 ['b',12647,0,'-1137.5,71.1/-1133,72.2',0,1,'F5252'],
 ['b',12648,0,'-1133,72.2/-1128.6,73.3',0,1,'F5252'],
 ['b',12649,0,'-1128.6,73.3/-1124.1,74.4',0,1,'F5252'],
 ['b',12650,0,'-1124.1,74.4/-1119.7,75.5',0,1,'F5252'],
 ['b',12651,0,'-1119.7,75.5/-1115.2,76.6',0,1,'F5252'],
 ['b',12652,0,'-1115.2,76.6/-1110.8,77.7',0,1,'F5252'],
 ['b',12653,0,'-1110.8,77.7/-1106.4,78.7',0,1,'F5252'],
 ['b',12654,0,'-1106.4,78.7/-1101.9,79.8',0,1,'F5252'],
 ['b',12655,0,'-1101.9,79.8/-1097.5,80.9',0,1,'F5252']
]
