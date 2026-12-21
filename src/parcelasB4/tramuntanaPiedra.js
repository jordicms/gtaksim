import {hedge} from '../parcelasA/lindes.js'
import {bed,leaf,post} from './huecos.js'

const white='#fffcf4',warm='#f6e5cb',pale='#fff0d9',green='#364636',grey='#6c6967'
const stone={pierFinish:'tosca',bond:1.304}
const shaft=(u,w,h)=>post(u,w,h,pale)
const balustrade=[.558,'balaustre',white,1.007]
const end8=[-547.2,13.1],end10=[-546.6,31.5],end12=[-546,49.4]
const notch=[-547.035,18.131]
// Four openings at equal pitch. The continuation beside the drive of
// number 12 can only be seen from further south (42ad).
const pitch=Math.hypot(end10[0]-notch[0],end10[1]-notch[1])/4
const points=[[0,2.369]]
for(let i=0;i<4;i++)points.push([pitch*(i+.177),2.369],[pitch*(i+.323),1.838],
 [pitch*(i+.677),1.838],[pitch*(i+.823),2.369])
points.push([pitch*4,2.369])

const gate10=(u,w,extra)=>leaf(u,w,1.721,green,'puntas',{recess:.403,
 apron:[.541,green],mid:[.727,.053,green],back:'#c8c0ab',...extra})
const gate12=(u,w,extra)=>leaf(u,w,1.547,grey,'puntas',{recess:.382,
 rings:[grey,[[.445,.543,1,w>2?4:2],[.962,1.06,1,w>2?4:2]]],...extra})

export const tramuntanaPiedra=[
 // The first point on A is a pier, 4az, rather than a CP corner.
 {...stone,id:'tramuntana-8',plot:5907,source:'42ab',a:end8,b:[-547.54044,4.6],
   wall:[.778,.247,pale,'tosca'],top:balustrade,
   piers:[shaft(.439,.878,1.477),shaft(4.527,.442,1.407)],
   panels:[[.446,.526,.452,.251,null,'#86827a',-.03],[.444,.501,.412,.764,'alambre','#4c4a3c',-.03]],
   reserve:13.681,plainHedge:true,clipped:[[.048,.992,.147,2.553,.771,1.463],[.992,8.507,.152,2.702,.779,.861]],
   shoots:[[1.197,4.627,2.27,.486],[5.613,8.407,2.189,.593]],
   fans:[[6.797,10.36,5.481,1.137],[1.843,11.02,5.277,1.107]],
   trees:[[5.516,8.698,3.456,'copa',.839]],
   beds:[bed('#889a58',.71,8.498,.266,13.682)]},
 // The cut for the basement starts inside the metal leaf. The other
 // opening is a raised foot gate. No trench under its first step.
 {...stone,id:'tramuntana-10-puntas',plot:5908,source:'42ac',a:end10,b:notch,
   wall:[2.369,.293,warm,'tosca'],profile:{points,iron:'#aba492',top:2.667},
   reserve:16.157,trees:[[2.24,11.685,4.172,'copa',1.014],[10.297,9.327,3.119,'copa',.821]],
   fans:[[9.597,10.534,3.588,.845],[8.614,10.39,3.073,.711]],
   beds:[bed('#8d9d5a',.046,13.361,.298,16.165),bed('#e4cba9',1.426,11.044,2.25,9.82)]},
 {...stone,id:'tramuntana-10-verde',plot:5908,source:'42au',a:notch,b:end8,
   wall:[1.638,.274,pale,'tosca'],barePiers:true,reserve:16.211,
   piers:[shaft(1.235,.604,1.792),shaft(4.743,.576,1.77)],
   entries:[gate10(.4665,.933,{steps:[.4665,.917,.013,.342,1,.177,1.031]}),
     gate10(2.996,2.918,{basement:[16.224,1.973,-.029,'#d7c6a9'],shutter:'#a29d91',handle:false})],
   panels:[[1.255,.208,.044,1.094,null,'#473a2e',-.029],[4.744,.389,.262,.256,'alambre',grey,-.029]],
   beds:[bed('#e6c6ad',-.906,1.39,.015,15.913)]},
 // Inside the property the white guard turns across the basement door.
 {id:'tramuntana-10-paso',plot:5908,source:'42au',a:[-548.82,19.162],b:[-561.11,19.609],
   wall:[.529,.213,pale,'tosca'],top:[.718,'balaustre',white,1.114],
   piers:[post(.164,.327,1.297,white),post(6.084,.352,1.302,white),post(12.12,.331,1.294,white)]},
 {id:'tramuntana-10-balaustres',plot:5908,source:'42au',a:[-563.24,17.321],b:[-563.322,14.064],
   wall:[.346,.211,warm],top:[.702,'balaustre',white,1.065],
   piers:[post(.173,.345,1.134,white),post(3.094,.324,1.122,white)]},
 // Both lateral greens are present on F5908 and F5909. Stop at the
 // shared rear vertices of the map fences, behind the end of each BU.
 hedge('tramuntana-8-cipres',5907,'42au',[-585.6,13.8],[-547.527,13.106],2.638,.668),
 hedge('tramuntana-10-cipres',5908,'42ad',[-584,31.8],[-546.918,31.503],2.136,.632),
 {...stone,id:'tramuntana-12',plot:5909,source:'42ad',a:end12,b:end10,
   wall:[1.221,.307,'#ffe9c9','tosca'],top:[.574,'balaustre',white,1.162],barePiers:true,
   piers:[shaft(4.193,.673,1.902),shaft(8.409,.61,1.906),shaft(12.518,.547,1.923),
     shaft(14.135,.785,1.538),shaft(17.649,.523,1.573)],
   entries:[gate12(13.267,.951,{steps:[13.267,.931,.018,.334,1,.158,1.079]}),
     gate12(15.9575,2.86,{pad:[23.523,'#ccb29b',0,'ceramica'],handle:false})],
   panels:[[14.154,.278,.043,1.269,null,'#5b5148',-.029],[15.712,.177,.237,1.143,null,'#a84f42',.338]],
   reserve:10.624,plainHedge:true,
   clipped:[[.016,4.184,.312,3.247,1.04,1.316],[4.184,12.611,.329,3.393,1.096,1.171],
     [11.578,12.642,1.425,3.213,8.796,-.227]],
   shoots:[[.293,4.067,1.371,.606,'#aa4a8f'],[4.019,8.743,3.019,.447],[9.914,12.459,2.947,.535]],
   beds:[bed('#93a265',.098,11.8,.26,10.539),bed('#ceb9a6',12.398,14.629,.061,10.591)]},
 hedge('tramuntana-12-cipres',5909,'42af',[-583,51.3],[-546.431,49.419],2.767,.739)
]
