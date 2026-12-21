import {gate} from '../parcelasA/lindes.js'
import {bend,wire,piers,upright,postSolid} from './perimetros.js'

const peach='#e1b599',green='#264737',grey='#5d656d',cream='#f7f4e7'
const fence={wall:[.899,.236,peach],top:[1.039,'tenis',green,1.547],stiles:[2.689,green]}
const roof='#f6f2e7',steel='#b1ab97'
const trusses=[18.942,30.798],legs=[6.938,12.58,18.176].flatMap(d=>trusses.map(u=>[u,d]))
const shade={wall:[.243,.199,'#9b9289'],top:[1.557,'lamasBlancas','#505960',2.441],stiles:[2.371,'#41494f',.135],noRim:true}
const mesh={wall:[.738,.19,'#aba8af'],top:[.881,'alambre',grey,1.329],stiles:[1.517,grey],mesh:['tenis',grey,.033,.813,1.395]}
const grass='#799454'
const door=u=>gate(u,1.108,1.674,grey,'alambre',.113,{pad:[6.337,'#ccbeb3'],strut:grey,mid:[.048,.418,grey]})
const car=u=>gate(u,4.145,1.669,grey,'alambre',.127,{pad:[16.11,'#c7c0b7'],strut:grey,mid:[.041,.41,grey],sections:2,scribed:true})
const outer={...mesh,reserve:6.013}
// These entrances face Tirant, including both driveways either side
// of the dividing wall. Do not cut a new entrance through the pool end.
export const patio=[
 // This fenced enclosure is an extension of the school west of the
 // recorded parcel polygon. Its bounds follow the aerial and 32b, 32g.
 {id:'aula-patio',plot:6254,source:'32g',a:[-721.63,-270.874],b:[-689.5,-269.116],...fence,reserve:25.48,
   beds:[[grass,[.352,.441],[12.68,.441],[12.68,25.521],[.352,25.521]],
    ['#ceb391',[12.68,.373],[31.7,.373],[31.7,25.412],[12.68,25.412]],
    ['#48796e',[18.34,6.214],[31.78,6.214],[31.78,18.792],[18.34,18.792]]],
   springs:[[6.12,12.732,.16,'#637caa'],[8.879,11.44,.08,'#b95541']],
   trees:[[2.156,18.131,5.183,'orchard',1.201],[11.523,11.054,5.461,'copa',1.098],
     [15.772,6.573,5.446,'orchard',1.286],[25.312,22.545,5.733,'copa',1.172]],
   // Shade above the green play pad, to the west of the taller orange box.
   beams:[...legs.map(([u,d])=>upright(u,d,3.319,steel,.155)),
    ...trusses.map(u=>[u,.191,3.157,.217,12.581,12.529,steel]),
    ...Array.from({length:10},(_,i)=>[24.87,12.382,3.341,.158,6.34+i*1.388,.176,roof]),
    [24.87,12.482,3.495,.136,12.581,1.193,roof]],
   solids:legs.map(([u,d])=>postSolid(u,d,.155))},
 {id:'aula-entrada',plot:6254,source:'32g',a:[-689.5,-269.116],b:[-689.5,-274.2],...fence},
 {id:'aula-mercado',plot:6254,source:'32b',a:[-722.185,-296.505],b:[-721.63,-270.874],...fence},
 {id:'aula-borriana',plot:6254,source:'32b',a:[-689.956,-294.871],b:[-722.185,-296.505],...fence},
 {id:'aula-curva',plot:6254,source:'32b',a:[-688.6,-289.7],b:[-689.956,-294.871],...fence},
 // House across the crossing. CP 6246 has a dark slatted bend,
 // distinct from the very fine, lighter enclosure opposite.
 {id:'tirant-sombra',plot:6246,source:'32aw',a:[-709.3,-259.8],b:[-732.6,-261.1],...shade,reserve:5.279,
   entries:[gate(15.508,1.237,1.961,'#46474b','lisa',.148,{pull:[.367,'#cececb'],back:grey,pad:[5.842,'#d8cfc0']}),
     gate(20.219,5.715,1.828,grey,'lamasBlancas',.116,{back:grey,pad:[6.327,'#d8cfc0'],single:true})],
   piers:[[23.215,.146,.847,cream],[14.749,.139,2.079,grey],[16.249,.137,2.079,grey]],
   trees:[[16.853,2.195,3.764,'copa',1.019]]},
 ...bend('tirant-canto',6246,'32ao',[[-704.6,-255.1],[-705.2,-257],[-706.4,-258.5],[-708.1,-259.5],[-709.3,-259.8]],shade),
 {id:'tirant-junto',plot:6246,source:'32h',a:[-703.4,-247.2],b:[-704.6,-255.1],...shade,reserve:6.47,
   panels:[[.525,.712,.488,.611,'chapa','#aaa49b']],fronds:[[.978,3.258,2.742,1.201]]},
 {id:'tirant-campo',plot:6247,source:'32am',a:[-696.9,-203],b:[-703.4,-247.2],...wire,
   wall:[.304,.159,cream,'viejo'],reserve:7.723},
 ...bend('tirant-patio',6257,'32al',[[-695,-254.1],[-694.7,-256.3],[-693.4,-258],[-692.1,-258.8],[-690.6,-259]],mesh),
 {id:'tirant-clara1',plot:6257,source:'32al',a:[-695,-254.1],b:[-692.7,-238.1],...outer,
   entries:[door(8.468),car(13.438)],piers:piers([7.671,9.246,11.118,15.734],'#bab7b7',1.678,.428),
   beds:[[grass,[.335,.318],[7.54,.318],[7.54,8.723],[.335,8.723]]]},
 {id:'tirant-clara2',plot:6256,source:'32i',a:[-692.7,-238.1],b:[-689.7,-217.7],...outer,
   entries:[car(2.92),door(10.278)],piers:piers([.621,5.236,9.506,11.058],'#b3b0bb',1.68,.417),
   beds:[[grass,[11.259,.482],[20.304,.482],[20.304,9.317],[11.259,8.462]]],
   araucarias:[[18.38,4.497,9.218,1.909]]},
 ...bend('tirant-ramon',6256,'32p',[[-689.7,-217.7],[-689.3,-216.3],[-688.3,-215.939],[-687.5,-215.641]],mesh),
 {id:'tirant-corrida1',plot:6257,source:'32j',a:[-642.3,-255.9],b:[-690.6,-259],...outer,
   reserve:14.33,mesh:['brezo','#456056',.043,.796],
   beds:[[grass,[.465,.352],[21.803,.354],[21.803,17.361],[.576,17.361]]]},
 {id:'tirant-corrida2',plot:6256,source:'32p',a:[-687.5,-215.641],b:[-644.5,-213.452],...outer,reserve:13.33,
   beds:[[grass,[.323,.31],[43,.31],[43,18.972],[31.755,18.972],[21.306,6.777],[.323,6.777]]]},
 {id:'tirant-divisoria',plot:6257,source:'32j',a:[-643.3,-235.6],b:[-642.3,-255.9],wall:[1.652,.178,cream]}
]
