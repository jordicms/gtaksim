import {hedge} from '../parcelasA/lindes.js'
import {bend,screen} from '../parcelasB3/perimetros.js'
import {leaf,jambs,post} from './huecos.js'

const sand='#d9cdb3',stone='#cecabb',wire='#837a6c',chalk='#f8f6ee'
const turn=[-715.6,137.6],yellow=[-725.7,165.6]
const corner=[-698.064,152.448],farSide=[-694.96,154.653]
const nose=[-694.875,155.99],rear=[-696.84,179],bend7=[-697.96,155.2],olive=[-699.946,180.9]
const screenEnd=[-722.55,146.47]
const bush=(a,b)=>screen([[0,Math.hypot(a[0]-b[0],a[1]-b[1])]],2.719,.938,.261,.172,'#92a963')
const green={wall:[.717,.263,stone,'viejo']}
const bay=leaf(3.691,3.257,1.933,chalk,'lisa',{single:true,handle:false,pad:[2.293,'#bcaa8f']})
const door=leaf(1.122,1.098,1.977,chalk,'lisa',{canopy:['#b56548',1.617,2.214,.829],pad:[.672,'#c7ab90']})
const gate=leaf(1.902,3.228,1.469,'#4e3933','simple',{apron:[.313,'#513a35'],handle:false,
  crest:['puntas','#432f2b',.135],recess:.146})

// The 2015 photograph is displaced down the lane. Use the actual CP
// corners for the ends. Keep the 2.75 m public centreline envelope free.
// No second fence in the entrance to the white house beside the bend.
export const olivar=[
 ...bend('romerets-pool',5486,'42cc',[turn,[-719.6,139.1],[-721,141.1],screenEnd],
   {wall:[1.037,.263,sand]}).map(r=>({...r,...bush(r.a,r.b)})),
 {id:'romerets-recorte',plot:5486,source:'42bt',a:screenEnd,b:[-725.24,162.734],...green,
   ...bush(screenEnd,[-725.24,162.734]),shoots:[[.23,2.706,.625,.36],[7.09,12.433,.692,.389]],fans:[[-5.048,1.963,8.312,1.031,2.067],[.727,8.807,5.017,.819,1.216]],
   trees:[[1.795,2.977,3.911,'orchard',.668],[11.643,3.521,4.829,'orchard',.883],[14.666,5.421,6.391,'copa',1.161]],
   reserve:[turn,screenEnd,yellow,[-720.7,169.5],olive,corner]},
 {id:'romerets-testero',plot:5486,source:'42bu',a:[-725.24,162.734],b:yellow,
   wall:[1.884,.194,sand],top:[.658,'perforada','#dcaf78',1.46],noRim:true},
 {id:'romerets-brezo',plot:5485,source:'42bw',a:yellow,b:[-727.2284,179.9984],
   wall:[.328,.173,stone,'viejo'],top:[1.776,'alambre',wire,2.566],
   mesh:['brezo','#72574c',.015,1.571,2.655],noRim:true,stiles:[2.675,wire,.036],
   trees:[[4.263,3.085,4.016,'orchard',.687],[11.372,3.484,4.702,'orchard',.883]]},
 ...bend('romerets-huerto',5485,'42bu',[yellow,[-720.7,169.5],[-711.1,173.7],olive],
   {wall:[1.704,.158,'#c9b091']}),
 hedge('romerets-seto-paso',5486,'42cd',bend7,corner,2.765,.554),
 {...hedge('romerets-seto',5486,'42cd',[-699.374,175.288],bend7,2.826,.655,'#b1ce88'),
   fans:[[2.681,4.362,5.101,1.137]],trees:[[4.437,3.417,5.98,'orchard',.991]]},
 {id:'romerets-blanca',plot:5486,source:'42cf',a:olive,b:[-699.374,175.288],
   wall:[2.046,.241,chalk],entries:[door,bay],barePiers:true,
   piers:[post(.286,.572,2.131,chalk),post(1.867,.392,2.154,chalk),post(5.476,.314,2.123,chalk)]},
 {id:'romerets-fondo',plot:5695,source:'42cd',a:corner,b:farSide,
   wall:[1.542,.21,sand],barePiers:true,piers:jambs(gate,.292,1.681,sand),entries:[gate]},
 {id:'romerets-punta',plot:5695,source:'42cj',a:nose,b:farSide,wall:[1.644,.224,sand]},
 {id:'romerets-patio-arcos',plot:5692,source:'F5692',a:nose,b:rear,wall:[1.443,.217,'#d7c6a9'],
   entries:[leaf(3.972,3.681,1.624,'#49403b','simple',{recess:.139,handle:false,crest:['puntas','#4d433d',.117]})],
   top:[1.067,'cuadricula',chalk,2.246],stiles:[2.33,chalk,.052],noRim:true,
   reserve:[nose,rear,[-667.9,182.1],[-667.3,172.3]],
   beds:[['#d7bea0',[.351,.084],[14.153,28.65],[22.707,28.368],[23.029,.066]]]},
 // The garden sheds meet the boundary. The small shed 20408 closes
 // the middle 6.91 m itself and the narrow strip stays on the patio side.
 hedge('romerets-diagonal',5695,'F5692',farSide,[-692.781,153.468],2.313,1.017),
 hedge('romerets-aperos',5695,'F5692',[-692.781,153.468],[-685.7,156.9],2.421,1.416),
 hedge('romerets-salida',5695,'F5692',[-680,160.8],[-670.2,167.6],1.934,.851),
 ...bend('romerets-retranqueo',5692,'F5692',[[-670.2,167.6],[-670.2,169],[-670.6,170.3],[-666.8,171.6]],
   {wall:[1.842,.184,chalk]}),
 hedge('romerets-retorno',5692,'F5692',[-666.8,171.6],[-667.5,178.3],2.213,.768),
 hedge('romerets-separa',5486,'42bv',turn,corner,2.342,.748),
 {id:'romerets-patio-fondo',plot:5692,source:'F5692',a:rear,b:[-682.5,179.9],wall:[1.887,.196,'#eae5da']}
]
