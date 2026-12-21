import {gate,hedge} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

const white='#fbfaf4',terra='#d9a287',gateRed='#9a4641',gravel='#c7baa8'
const a=[-400.4,-311.2],b=[-353.6,-309.1],c=[-349.2,-305.2],d=[-352.2,-251.6]
const e=[-357,-244.9],f=[-363.2,-245.3],g=[-399.5,-248.2],h=[-401.8,-248.4]
const wall=[.291,.195,terra,null,white]
const hedgeRow=(id,a,b,source,extra={})=>{
 const w=Math.hypot(a[0]-b[0],a[1]-b[1])
 return {id,plot:1180,a,b,source,wall,reserve:6.733,...screen([[0,w]],2.139,.548,.181,.164),...extra}
}
const verge=[[-352.6,-248.4],[-353.9,-246.6]]
const stone=(l,r,width)=>[gravel,[l,.793],[r,.793],[r,width],[l,width]]
export const setoTorres=[
 {id:'europa-roja',plot:1180,source:'33cc',a:b,b:a,reserve:7.716,wall,
   ...screen([[0,33.733],[35.511,46.84]],2.061,.612,.11,.182),
   piers:piers([33.827,35.402],white,2.142,.374),
   entries:[gate(34.605,1.119,2.056,gateRed,'lamasBlancas',.342,{pull:[.204,white],cheeks:2.021,pad:[13.183,'#ceafa2']})],
   beams:[[34.614,2.038,2.203,.262,.248,.472,white]],
   boxes:[[35.387,1.095,.185,.359,'#514f4a',-.023,'caja']],
   beds:[stone(1.319,33.335,8.118),stone(35.438,46.447,6.246)]},
 hedgeRow('europa-palma',[-351.1,-307.8],b,'33cj'),
 hedgeRow('europa-palmito',c,[-351.1,-307.8],'33cj',{fronds:[[1.214,2.785,8.324,1.135]]}),
 hedgeRow('africa-cubierta',d,c,'33cr',{beds:[stone(.422,53.026,7.823)]}),
 hedgeRow('africa-curva',verge[0],d,'33dm'),
 hedgeRow('africa-giro',verge[1],verge[0],'33dm'),
 hedgeRow('africa-salida',e,verge[1],'33dm'),
 // Vehicle opening set back into the corner. No change to public
 // parking or to the pavement in front of this inset red grille.
 {id:'vegas-puerta-roja',plot:1180,source:'33cu',a:f,b:e,wall,reserve:7.737,
   ...screen([[0,.825],[5.385,6.206]],1.992,.59,.133,.123),
   entries:[gate(3.094,4.228,1.397,gateRed,'alambre',1.227,{strut:gateRed,handle:false,sections:2,
     mid:[.301,.084,gateRed],pad:[18.557,gravel],returns:['alambre',gateRed,.071,1.324]})]},
 hedgeRow('vegas-cubierta',g,f,'33cw',{beds:[stone(.51,35.963,9.247)]}),
 {id:'vegas-paso-blanco',plot:1180,a:h,b:g,source:'33cy',wall,reserve:16.308,
   entries:[gate(1.159,2.084,1.192,white,'liston',.186,{pad:[12.421,'#ceb09b']})]},
 hedge('vegas-mediana',1180,'33cx',[-399.5,-248.2],[-398.4,-260.421],2.326,.467),
 hedge('vegas-patio-lateral',1180,'33cr',[-398.5,-285.8],[-401.8,-248.4],1.791,.523),
 {id:'vegas-jardin',plot:1180,a:[-390.137,-272.543],b:[-360.2,-270.961],source:'33cr',reserve:13.771,wall:[0,.12,white],
   beds:[['#91a961',[.761,.372],[29.459,.314],[29.071,13.701],[1.028,13.754]]],
   fronds:[[4.116,7.021,8.37,1.019],[26.773,6.664,5.75,.849]]}
]
