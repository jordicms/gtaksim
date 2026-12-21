import {gate} from '../parcelasA/lindes.js'
import {bend,screen,piers} from './perimetros.js'

const a=[-255.7,-333.3],b=[-256.9,-313.4],c=[-252.9,-308.369],d=[-226.7,-306.813]
const split=[-215.03,-306.119],e=[-193.2,-304.822],f=[-173.5,-303.652]
const white='#fbfaf2',warm='#ebc4a8',ochre='#e0b372'
const small={wall:[.677,.213,white],top:[.526,'ondas',white,.854],noRim:true}
const pot=(x,h=1.414,w=.44,c=white)=>[x,w,h,c,white,c===white?'tiestoClaro':'tiesto']
const hooked={wall:[.632,.208,warm],top:[1.104,'barras','#555944',1.759],noRim:true}
const behind=(l,r)=>['#8a9e51',[l,.72],[r,.72],[r,5.876],[l,5.876]]
export const macetasEuropa=[
 {id:'america-ondas',plot:1335,source:'34ac',a,b,reserve:6.938,yard:1225,keepKerb:true,...small,
   piers:[pot(3.094),pot(7.167),[11.422,.88,1.255,white],pot(18.001,1.312)],
   entries:[gate(5.136,3.519,1.391,white,'lisa',.302,{single:true,basement:[7.171,1.531,1.317,white],
      shutter:white,pull:[.172,'#777872']})],
   boxes:[[11.429,.693,.647,.737,'#d7cdb5',-.026,'caja']],
   ...screen([[7.426,10.43,2.597],[11.718,17.832,2.812]],2.72,.826,.289,.394),
   fronds:[[9.643,2.065,7.821,1.237]],specimens:[[16.694,2.18,5.851,'candelabro',1.257]]},
 {id:'america-macetas',plot:1335,source:'34ab',a:b,b:[-256.114,-310.542],wall:[1.132,.227,white],
   piers:[pot(.142,1.285,.424),pot(2.789,1.285,.367)],
   entries:[gate(1.471,2.172,1.11,white,'lisa',.146,{sections:2,pad:[1.259,'#e1d3b9']})]},
 ...bend('america-copa',1335,'34ae',[[-256.114,-310.542],[-254.82,-309.265],c],{}).map(t=>({
    ...t,wall:[.632,.248,white],...screen([[0,Math.hypot(t.a[0]-t.b[0],t.a[1]-t.b[1])]],2.75,.738,.026,.29)})),
 {plot:1335,id:'europa-araucaria',a:c,b:d,source:'34af',...small,reserve:3.72,
   ...screen([[0,12.611],[12.611,26.236,2.617]],2.907,.812,.088,.487),araucarias:[[.924,3.051,8.704,1.387]],
   trees:[[7.577,3.414,5.88,'copa',1.345]]},

 // Only the narrower wicket lines up with the garden path. The
 // second leaf goes up the side, not through the middle of the hedge.
 {id:'europa-salmon',plot:1340,source:'34ak',a:d,b:split,...hooked,yard:1247,keepKerb:true,reserve:6.408,
   piers:[[.253,.402,1.661,warm],[4.099,.409,1.661,warm],pot(7.158,1.315,.396,warm),pot(8.805,1.315,.382,warm)],
   entries:[gate(2.176,3.36,1.248,white,'barras',.155,{sections:2,apron:[.826,white],pad:[14.841,'#ad8676']}),
     gate(7.985,1.182,1.271,white,'liston',.154,{pad:[3.024,'#d3a68a']})],
   ...screen([[4.31,6.943],[9.038,11.692]],2.78,.709,.226,.541),
   beds:[behind(4.547,6.913),behind(9.166,11.692)],vines:[[.554,4.681,2.119,'#936a72',.362]]},
 {id:'europa-datileras',plot:1340,source:'34aj',a:split,b:e,...hooked,yard:1249,keepKerb:true,reserve:6.156,
   ...screen([[0,5.982],[5.982,21.871,2.644]],2.78,.709,.226,.541),beds:[behind(0,19.722)],
   fronds:[[3.426,4.658,5.738,1.367],[16.062,4.789,5.945,.984],[19.786,3.496,6.536,1.122]]},
 {id:'europa-ocre',plot:1332,source:'34al',a:e,b:f,wall:[.839,.223,ochre],reserve:6.143,
   piers:piers([.691,1.01,5.788,6.182],ochre,1.773,.281),
   entries:[gate(3.394,4.449,1.618,white,'lisa',.288,{single:true,pad:[9.578,'#d7ab8e']})],
   // 34al and 34am show the step in the planting over the ochre base.
   // The lower run reveals the fins behind it. The break is estimated.
   ...screen([[0,.611],[6.291,10.914],[10.914,19.689,2.117]],2.849,.974,.083,.696),
   beds:[behind(6.228,19.661)]},

 // Finish the hedge at the car shelter on the same property.
 // The northern CP segment is at the rear of the small enclosure.
 // Its other two sides retain their surveyed internal separation.
 ...bend('america-caseta-fondo',1335,'34i',[a,[-248.9,-332.5],[-248.8,-335.3]],{wall:[1.542,.213,white]}),
 ...bend('america-vuelta-fondo',1335,'34i',[[-224.4,-332],[-238.3,-333.6]],{wall:[1.439,.172,white]})
]
