import {pane} from '../parcelasB3/casas.js'
import {house,door,grill,rail,chalk,iron} from './casas.js'

// Even side of Querol. The cadastral image still shows a workshop at
// No. 10. Follow the dated view for the strips and the two recesses.
const soot='#393434',ochre='#e7ae54',sand='#f9e3b1',saffron='#ebcd6e'
const wood='#703a23',cream='#f2ebdd',brick='#bc7356',belt='#f9ead9'
const battens=(lo,n)=>Array.from({length:n},(_,i)=>[lo+.0315*i,.138,.021,3.239,i%3?'#bd7845':'#c68153',null,.037])
const eyes={tone:soot,trim:chalk,wallFinish:'pelado',
 ground:[door(.224,1.41,'#bab5ae','persiana',2.658),door(.723,.874,'#e1e3df','cerrada',2.144)],
 recesses:[[0,.685,'#8e775e'],[1,.197,'#928879']],
 overlays:[...battens(.015,3),...battens(.362,9),...battens(.89,4)],
 patches:[[.224,1.48,2.687,.562,'#9b7958','liston'],[.727,1.259,2.173,.97,'#9c8b7b'],
  ...[.23,.719].map(x=>[x,1.775,3.581,2.724,chalk])],
 upper:[pane(.23,1.269,'media',.111,2.391),pane(.719,1.18,'persiana',.392,2.38)],
 frame:soot,friezes:[.23,.719].map(t=>[t,.686,6.469,.686,'ojo']),
 rails:[rail(.23,1.943,.816),rail(.719,1.471,.129)],
 ledges:[[.23,1.943,3.189,.383,.809,chalk],[.5,6.019,7.304,.119,.243,chalk]]}

const brass='#e3c88a',green='#4f6859'
const three={tone:ochre,trim:belt,dado:['#bc925e',1.012,'travertino'],
 ground:[door(.504,1.911,green,'vidrio',2.712),pane(.82,1.034,'carbon',.581,2.782,'#94958c','rombos')],
 recesses:[[0,.419,'#b5864d']],
 upper:[.178,.503,.803].map((t,j)=>pane(t,1.041,j===2?'cerrada':'media',.109,2.448,cream)),
 pots:[[.139,-.493,.541,3.611],[.806,-.492,.539,3.611]],
 rails:[rail(.492,5.195,.701,brass,'forja')],slab:chalk,
 friezes:[.181,.503,.802].map(t=>[t,.483,6.453,.482,'lazada']),
 ledges:[[.5,6.021,6.213,.097,.116,belt],[.5,6.024,7.018,.112,.233,brick]]}

const diamonds={tone:sand,trim:cream,dado:['#d4b28e',.824,'sillar'],
 ground:[door(.21,1.21,'#aa775b','portal',2.43),grill(.68,1.11,iron,.694,2.358)],
 recesses:[[0,.189,wood]],upper:[pane(.244,1.162,'cerrada',.096,2.336,'#c79878'),
  pane(.719,1.102,'media',.988,2.317)],
 rails:[rail(.244,2.108,.788,iron,'rombos')],slab:brick,
 patches:[[.719,1.437,5.769,.24,brick,'ladrillo'],...[.589,.849].map(x=>[x,.16,4.924,.843,brick,'ladrillo'])],
 ledges:[[.5,4.912,3.247,.111,.139,brick],[.5,4.912,6.798,.105,.281,brick]]}
const lattice={tone:saffron,trim:cream,dado:['#cdb48a',.754,'sillar'],
 ground:[door(.151,.827,'#935534','talla',2.167),door(.349,1.23,wood,'portal',2.513),
  grill(.73,1.069,chalk,.418,2.472)],
 recesses:[[0,.099,'#746246'],[1,.382,'#9e7f52']],
 upper:[pane(.368,.983,'media',.113,2.271),pane(.735,1.072,'mallorquina',.862,2.302,'#ba9b79')],
 rails:[rail(.368,1.98,.682,saffron,'balaustre')],cap:['calado',3,.731,saffron],
 ledges:[[.5,6.119,6.531,.141,.165,belt],[.368,1.988,3.117,.112,.758,brick]]}

const warehouse={tone:cream,trim:cream,
 ground:[door(.375,3.067,chalk,'seccional',3.331)],recesses:[[0,.273,'#aa9b8a']],
 patches:[[.811,.885,.076,2.333,'#d7c8b5','pelado'],[.811,1.029,2.414,.138,'#c5b5a2']],
 ledges:[[.5,6.212,4.103,.121,.113,'#bdafa1']]}

export const querolPares=[
 [19830,8,'-864.9,17/-865.5,23/2','41gk',house([10,1,-876.8,16.4,4,-873.4,16.3],cream,[2,7.36],[-865.21,20.106],eyes)],
 [19835,7,'-865.5,23/-866.2,29/2','41gm',house([11,10,-872.5,28.5,3,-880.5,25.4],ochre,[2,7.097],[-865.87,26.115],three)],
 [19839,1,'-866.2,29/-866.7,33.9/2','41go',house([5,3,-870.1,33.6],sand,[2,6.879],[-866.489,31.775],diamonds)],
 [19845,6,'-867.2,39/-867.9,45.1/2','41hb',house([10,9,-878,41.2,2,-882,39.8],saffron,[2,6.68],[-867.535,42.026],lattice)],
 [19847,2,'-868.5,50.8/-869.2,57/1','41gq',house([4,0,-879.3,56.1],cream,[1,4.217],[-868.826,53.739],warehouse)]
]
