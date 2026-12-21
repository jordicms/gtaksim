import {gate,posts} from '../parcelasA/lindes.js'
import {bend,screen,piers} from './perimetros.js'

const pink='#e39181',wood='#925d3e',white='#fbf9ed',green='#364636',sand='#d6b79a',straw='#d1b084'
const start=[-449.756,-360],a=[-444.7,-353.6],b=[-420.4,-351.94],c=[-394.8,-350.213]
const d=[-393.7,-350.139],e=[-370.2,-348.554],f=[-349.5,-347.158]
const rose={wall:[.834,.229,pink,undefined,white],top:[.693,'liston',wood,2.104],noRim:true}
const door=(u,w,c,z=.194,t='lamasBlancas',p={})=>gate(u,w,1.812,c,t,z,{single:true,...p})
const chop=(u,w,c,depth)=>door(u,w,c,.173,'lamasBlancas',{pad:[depth,'#d7cdbf'],pull:[.198,white],scribed:true})
const grass=(l,r,width)=>['#8e9d54',[l,.278],[r,.278],[r,width],[l,width]]
export const cierresAmerica=[
 ...bend('america-rosa',1303,'33bp',[start,[-449.7,-359.4],[-448.9,-357],[-447.2,-355],[-445.9,-354],a],rose),
 {id:'america-arcos',plot:1303,a,b,source:'33ba',reserve:11.54,yard:1010,keepKerb:true,...rose,
   // Cane backing stops before the last bay, where the second
   // semi-circular opening can be seen above the timber.
   panels:[5.356,7.828,10.3,12.772,15.244].map(x=>[x,2.476,.741,1.066,'cana','#e9cea1',.19]),
   steps:[9.543,1.847,7.858,.331,3,.161,9.71],
   piers:[...piers([.245,2.117,3.892],pink,1.824,.454,white),...posts(8.065,20.295,3,.439,1.615,pink,white),
     [24.12,.411,1.809,pink,white]],
   entries:[chop(3.008,1.188,'#b57649',1.731),chop(22.209,3.271,'#b57c4a',22.861)],
   beds:[grass(.287,2.928,7.823),grass(4.093,20.149,6.661),
     ['#dcbf9f',[2.384,1.661],[3.607,1.653],[10.294,8.624],[8.778,8.668]]],
   fronds:[[4.948,4.918,6.854,1.161],[9.345,2.562,5.988,1.247]],
   specimens:[[10.972,2.241,5.343,'candelabro',1.145],[19.711,3.912,2.803,'poda',1.191]],
   trees:[[1.414,2.056,4.374,'copa',.974],[12.776,5.17,2.797,'copa',.641]],
   vines:[[.193,1.992,2.671,'#db6d92',.318]]},
 {id:'america-frutales',plot:1302,a:b,b:c,source:'33bd',reserve:8.544,wall:[.48,.203,sand,'tosca'],
   pierFinish:'tosca',piers:[...piers([.253,3.893,6.398,7.916],sand,1.672,.403,'#9b6047')],
   entries:[gate(2.069,3.115,1.612,green,'forja',.173,{pad:[22.959,'#cfb699'],apron:[.793,green]}),
    gate(7.145,1.046,1.621,green,'simple',.168,{pad:[4.827,'#d8bc99']})],
   top:[.807,'madera',straw,1.423],noRim:true,
   ...screen([[5.234,6.383],[7.917,16.908],[16.908,25.645,1.718]],2.182,.677,.23,.12),
   beds:[grass(3.888,6.387,8.913)],fronds:[[17.463,4.47,3.972,.794]],
   trees:[[5.197,5.011,2.853,'copa',.621],[8.497,3.444,3.316,'copa',.712],[22.239,2.843,2.854,'copa',.687]]},
 // Only a narrow strip leads back to CP 1301. Retain the survey
 // passage behind a private leaf. The roller next to it belongs to
 // the broad apron of CP 1305. The public street ends at the leaves.
 {id:'america-paso',plot:1301,a:c,b:d,source:'33bi',wall:[1.713,.183,sand,'tosca'],
   entries:[door(.532,.899,white,.194,'nervios')]},
 {id:'america-azul',plot:1305,a:d,b:e,source:'33bk',reserve:6.37,wall:[.414,.219,white],
   top:[1.301,'lamasBlancas',white,2.055],noRim:true,
   piers:[...piers([.283,4.357],white,2.151,.448),...piers([7.391,9.28],white,1.952,.401)],
   entries:[gate(2.308,3.554,2.038,white,'persiana',.2,{single:true,handle:false,pad:[13.063,'#ddd7c8']}),
     chop(8.337,1.335,white,3.161)],
   beams:[[2.302,4.488,2.146,.226,.183,.327,white]],
   beds:[grass(4.546,7.392,4.667),grass(9.306,23.134,4.07),
     ['#dbd3bc',[7.671,3.071],[9.001,3.067],[11.177,6.282],[9.834,6.757]]],
   trees:[[5.125,2.189,3.485,'copa',.713],[14.936,3.166,2.265,'copa',.516]]},
 {id:'america-lamas',plot:1304,a:e,b:f,source:'33bl',reserve:6.671,wall:[.517,.19,white],
   top:[1.327,'lamasBlancas','#ad8460',2.228],noRim:true,stiles:[2.514,wood,.053],
   piers:[...piers([.228,3.636,7.321,9.272],white,2.047,.424)],
   entries:[chop(1.928,2.904,'#a98261',9.423),chop(8.342,1.412,'#a98261',6.893)],
   fronds:[[5.236,2.914,4.126,.645],[10.491,2.356,3.964,.642]]}
]
