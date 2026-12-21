import {bend} from '../parcelasB3/perimetros.js'
import {bed} from './huecos.js'

const block='#bcb8aa',post='#858578',wall=[1.143,.211,block,'viejo']
const fence={wall,top:[2.215,'tenis',post,1.816],noRim:true,stiles:[2.931,post,.051]}
const screen={...fence,mesh:['brezo','#548944',.064,1.023,3.713]}
const start=[-661.8,128],corner=[-659.4,115.8],knee=[-686.8,107.1]
const angle=[-700.8,116.15]
const chalk='#f4ddc9'
const grass='#818e54'

// Paint the red patch of the orthophoto on the actual garden slope.
// The faint service markings stay in the shared terrain surface even
// at distance. No equipment or court is added to the sports registry.
const court=[
 ['#939e78',[.067,.229],[12.042,.243],[15.01,3.754],[15.116,27.761],[13.187,31.049],[-.457,31.014],[-.826,3.909]],
 bed('#be7466',1.771,11.629,3.919,26.788),
 ...[1.721,3.053,10.207,11.589].map(u=>bed(chalk,u,u+.092,3.913,26.799)),
 ...[3.93,26.692].map(d=>bed(chalk,1.793,11.623,d,d+.096)),
 ...[9.281,21.352].map(d=>bed(chalk,3.057,10.304,d,d+.094)),
 bed(chalk,6.602,6.699,9.326,21.37)
]
const back=[[-715.6,137.6],[-713.7,135.2],[-713.1,133.3],[-710.9,129.3]]
// 20410 itself spans the space between the bend and this palisade.
// Never pierce it or send a parallel wall through the little building.
export const pistaJardin=[
 {id:'pista-seto-bajo',plot:5695,source:'42cq',a:[-706.7,123],b:angle,wall:[1.233,.178,'#ded4ba'],
   trees:[[1.016,1.701,4.059,'cypress',.749],[3.188,1.897,4.723,'cypress',.706],
     [5.016,1.55,4.061,'cypress',.941],[6.316,1.778,4.276,'cypress',.73],
     [-2.197,9.524,6.297,'orchard',1.357]]},
 ...bend('pista-curva',5695,'42cr',back,{wall:[1.493,.19,'#dad1ba']}),
 {id:'pista-quiebro',plot:5695,source:'42cv',a:corner,b:[-661.8,112.1],...fence},
 {id:'pista-fondo-romerets',plot:5695,source:'42cv',a:[-661.8,112.1],b:knee,...screen},
 ...bend('pista-malla',5695,'42cq',[knee,[-690.9,108.1],[-695.6,111.5],angle],screen),
 {id:'pista-red-romerets',plot:5695,source:'F5695',a:start,b:corner,...fence,
   reserve:[start,corner,[-661.8,112.1],knee,angle,[-706.7,123],[-710.9,129.3],back[0],[-670.2,169]],
   trees:[[-6.447,3.619,5.604,'orchard',1.211],[-11.481,8.084,4.361,'copa',1.066]],
   beds:[...court,[grass,[-8.964,1.287],[-7.69,23.118],[-14.982,29.046],[-31.529,15.409],
     [-39.473,1.713]],['#d5bb9e',[-5.74,24.113],[-14.501,29.839],[-18.91,22.706],[-8.026,17.503]]]}
]
