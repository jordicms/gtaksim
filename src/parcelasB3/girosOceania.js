import {gate,posts} from '../parcelasA/lindes.js'
import {screen,bend,piers} from './perimetros.js'
import {field} from './rampas.js'

const white='#fbfaf2',dune='#e8ccaa',rock='#e6c6a9',elm='#916247',ash='#625d53'
const ochre='#e3b58f',pearl='#f8eee3',stone='#efe2cc'
const line=(points,id,plot,source,tone,height,width=.535,h=.354)=>
 bend(id,plot,source,points,{wall:[h,.214,tone,null,pearl]}).map(r=>{
   const w=Math.hypot(r.a[0]-r.b[0],r.a[1]-r.b[1])
   return {...r,...screen([[0,w]],height,width,.069,h-.081)}
 })
const upper=[-525.7,-342.5],pool=[-524.7,-336.5],lower=[-525.6,-296.5]
const hedge={wall:[.425,.17,white]}
const spindle={wall:[.666,.24,stone,'tosca','#efe1ce'],top:[.647,'balaustre',white,1.348],pierFinish:'tosca'}
const fence=[[-540,-208.133],[-533.8,-207.818],[-532.4,-208.006],[-531.2,-208.496],[-530.2,-209.41],[-529.6,-211.4],
 [-527.1,-242.8],[-527.3,-245.1],[-528.2,-246.8],[-529.7,-248.1],[-531,-248.7],[-532.2,-248.9],[-540,-249.613]]
const entrance=[-536.2,-199.3],bendEnd=[-531.6,-193.8]
export const girosOceania=[
 // Opposite corners. The pools come to within 1.5 m of the hedge.
 // Keep the entire radius inside the property line.
 {id:'oceania-madera',plot:6194,source:'33au',a:[-542.8,-343.5],b:upper,reserve:6.115,
   wall:[.278,.181,ochre],top:[1.21,'lamasBlancas',elm,1.737],noRim:true,
   piers:piers([.263,3.951,5.495,8.981],ash,1.643,.289),
   entries:[gate(2.104,3.362,1.517,elm,'lamasBlancas',.15,{scribed:true,pad:[5.944,'#ccbaa5'],back:'#7c5642'}),
     gate(4.713,1.197,1.54,ash,'lisa',.151,{pad:[5.727,'#cfbca3']})],
   ...screen([[9.088,17.114]],2.244,.571,.213,.228),
   beams:[[2.196,4.089,2.447,.214,3.291,4.865,pearl],[.297,.257,1.179,2.524,1.042,.257,pearl],[4.028,.257,1.179,2.524,1.042,.257,pearl]],
   solids:[[.158,.44,.913,1.171],[3.892,4.164,.913,1.171]]},
 ...line([upper,[-524.4,-342.9],[-523.2,-343.8],[-522.4,-344.8],[-521.9,-345.9],[-521.7,-347],[-522.5825,-360]],
   'oceania-datiles',6194,'33b',white,2.481,.618).map((r,j)=>j===5?{...r,reserve:7.518,
     fronds:[[6.027,3.282,9.296,.968],[8.013,3.479,5.961,.862]]}:r),

 {id:'oceania-borriana',plot:6196,source:'33aw',a:[-540.1,-297.4],b:lower,reserve:6.391,...hedge,
   piers:piers([.224,3.938,5.496],pearl,1.773,.431),
   entries:[gate(2.04,3.164,1.693,white,'lisa',.179,{scribed:true,pad:[7.383,'#ddc9ae']}),
     gate(4.72,1.072,1.718,pearl,'lisa',.248,{pad:[7.011,'#e1ceba']})],
   ...screen([[5.638,14.516]],2.587,.681,.093,.259)},
 ...line([lower,[-524.4,-296.6],[-523.4,-297],[-522.1,-298],[-521.1,-299.4],[-520.7,-301.7],[-519.6,-316.5]],
   'oceania-borriana-vuelta',6196,'33at',white,2.633,.648),
 ...line([[-519.6,-316.5],[-520.7,-332.7],[-521.3,-334.5],[-522.5,-335.8],[-523.9,-336.4],pool],
   'oceania-piscina',6196,'33c',dune,2.487,.542),
 {id:'oceania-ultima',plot:6196,source:'33av',a:pool,b:[-542.8,-337.7],reserve:8.2,
   wall:[.408,.214,dune,null,rock],top:[1.331,'puntas',ash,1.176],
   ...screen([[0,11.513]],2.465,.629,.131,.28),pierFinish:'tosca',
   piers:piers([11.755,13.418,17.433],rock,2.026,.498,pearl),
   beams:[[14.589,6.226,2.141,.288,.339,.777,pearl]],
   entries:[gate(12.594,1.109,1.881,elm,'liston',.263,{pad:[7.658,'#d7c3a9']}),
     gate(15.416,3.428,1.89,'#6b4739','liston',.267,{scribed:true,pad:[8.856,'#d9bfa9']})]},

 // Match the exact endpoints of the mesh on Asín and the wall on
 // Martí. A ends at the thick post beyond the bend on Oceania.
 ...bend('solar-oceania',6262,'33m',fence,field),
 {id:'marti-ultimo',plot:6226,source:'33n',a:[-532.9,-184.1],b:bendEnd,...spindle,reserve:6.157,
   ...screen([[0,9.788]],2.327,.676,.181,.537),piers:posts(1.307,9.564,3,.323,1.413,stone,white),
   trees:[[5.529,1.883,4.401,'copa',.865]]},
 ...bend('marti-giro',6226,'33n',[bendEnd,[-531.7,-194.7],[-532.2,-196.7],[-533.3,-198.1],[-534.8,-199],entrance],spindle)
   .map((r,j)=>({...r,...screen([[0,Math.hypot(r.a[0]-r.b[0],r.a[1]-r.b[1])]],2.328,.85,.132,.368),
     ...(j===2&&{trees:[[.816,1.917,4.968,'copa',.793]]})})),
]
