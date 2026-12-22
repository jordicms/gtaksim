import {screen} from '../../parcelasB3/perimetros.js'
import {leaf} from '../huecos.js'

const white='#efebe2',beige='#d3c6ae'
// CP 5214 has no BU between two houses. Only its street wall is seen.
const garage=leaf(3.787,2.613,2.487,'#a3a5a5','chapaVertical',{recess:.173,head:true})
const hedge=[[-742.4,263.2],[-745.6,273.4],[-751.8,282.7],[-760.2,297.4],[-766.2,305.3],[-770.8,313.7],[-765.6,367.9]]
// Two plain steel leaves, the only opening found in the avenue hedge.
const steel=leaf(41.431,2.087,2.143,'#77797c','lisa',{recess:.117})
const green=(l,j)=>j===5?{...screen([[.061,40.361],[42.713,l-.061]],2.173,.913,.231,.113,'#6f8a58'),entries:[steel],
   piers:[[42.594,.217,2.231,'#b9b8b2','#b9b8b2']]}:screen([[.061,l-.061]],2.173,.913,.231,.113,'#6f8a58')
const lengths=hedge.slice(1).map((b,j)=>Math.hypot(b[0]-hedge[j][0],b[1]-hedge[j][1]))

export const jardines=[
 {id:'hotel-peris',plot:5316,source:'45ap',a:[-814.1,193.9],b:[-815.261,180],
   wall:[.713,.247,white,null,'#d8d2c5'],...screen([[.071,13.813]],1.913,.613,.287,.651,'#7f9d62'),
   beds:[['#8a7c62',[.4,1.1],[13.4,1.1],[13.4,3.3],[.4,3.3]]],fans:[[6.613,2.471,10.887,.973],[8.061,3.027,10.113,.937]]},
 {id:'querol-52-patio',plot:5214,source:'45am',a:[-888.6,245.1],b:[-888,239.1],
   wall:[3.287,.297,beige,'viejo','#a89c86'],entries:[garage],
   panels:[[1.263,.423,1.413,.317,null,'#e2dfd6']]},
 // Cypress forms one screen over a kerb. The hedge itself is the edge.
 ...hedge.slice(1).map((b,j)=>({id:'boniche-seto-'+j,plot:5310,source:'45be',a:hedge[j],b,
   wall:[.187,.213,'#b9b2a4'],...green(lengths[j],j)}))
]
export const cortesJardines=[
 ['b',12828,0,'-815.2,180.7/-814.9,185.1',0,1,'45ap'],
 ['b',12829,0,'-814.9,185.1/-814.5,189.5',0,1,'45ap'],
 ['w',236,0,'-765.6,367.9/-770.8,313.7',0,1,'45be'],
 ['w',236,1,'-770.8,313.7/-766.2,305.3',0,1,'45be'],
 ['w',236,2,'-766.2,305.3/-760.2,297.4',0,1,'45be'],
 ['w',236,3,'-760.2,297.4/-751.8,282.7',0,1,'45be'],
 ['w',236,4,'-751.8,282.7/-745.6,273.4',0,1,'45be'],
 ['w',236,5,'-745.6,273.4/-742.4,263.2',0,1,'45be']
]
