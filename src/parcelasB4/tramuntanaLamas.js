import {runs,hedge} from '../parcelasA/lindes.js'
import {bed,leaf,post} from './huecos.js'

const stone='#ffe9cb',white='#fffcf4',ivory='#efe9dd',metal='#adaba5'
const louvres=[1.142,'lamasBlancas',white,1.971]
const grille=(u,w,extra={})=>leaf(u,w,2.025,white,'lamasBlancas',{back:'#d3cfc5',...extra})
const circle=(u,w,h,rise,pad)=>leaf(u,w,h,white,'lisa',{recess:.242,
 arc:[rise,white],filledArc:true,rings:['#dedcd5',[[.241,h-.044,10,w>2?3:1]]],
 strut:'#e4e0d8',sections:w>2?4:1,pad:[pad,'#d7ad8a',0,'ceramica']})
const meter=(u,z)=>[[u,.534,.456,z,null,metal,-.025],[u,.514,.421,z+.014,'alambre','#726a5c',-.038]]
const vent=(u,z)=>[[u,.429,.266,z,null,'#706c60',-.018],[u,.438,.28,z,'cuadricula',ivory,-.023]]
const pier=(u,w,h)=>post(u,w,h,stone,'#ddc6a9')
const ash={wall:[1.102,.28,stone,'tosca'],pierFinish:'tosca',bond:1.398}
const end14=[-545.3,68.7],end18=[-544.3,100.8],return14=[-554.63,69.085]

// Keep the long shutter and its lintel. The pool in the supplied map
// reaches to within 1.7 m of this opening. Do not cut a drive through it.
export const tramuntanaLamas=[
 ...runs('tramuntana-14',5881,'42ag',end14,[-546,49.4],[
   [5.82,{...ash,wall:[2.576,.334,stone,'tosca'],
     entries:[leaf(2.94,5.074,1.984,ivory,'lamasBlancas',{head:true,handle:false,recess:.304,
       repeat:1,sections:1,pad:[1.152,'#cebeae']})],
     panels:[.5,1.5,2.5].map(i=>[i*1.94,1.94,.697,2.569,'lamasBlancas',white,.143]),
     beams:[.04,1.94,3.88,5.78].map(u=>[u,.068,2.905,.766,.143,.093,white]),
     bands:[[.015,5.794,3.206,.059,ivory,.097,.097]],reserve:11.39,
     beds:[bed('#a2ac5d',.126,6.11,.279,11.291)]}],
   [0,{...ash,source:'42af',top:louvres,barePiers:true,reserve:11.354,
     piers:[pier(3.36,.652,1.719),pier(7.473,.729,1.781),pier(9.094,.461,1.782),pier(12.928,1.128,1.891)],
     entries:[circle(8.35,1.026,1.713,.162,11.11),circle(10.844,3.039,1.737,.485,22.64)],
     panels:[[9.094,.264,.04,1.109,null,'#443e3d',-.026],[12.958,.64,.839,.296,null,white,-.026],
       [12.957,.343,.142,.922,'galon',metal,-.032]],
     beds:[bed('#a2ac5d',.027,6.297,.309,10.869),bed('#d8b088',6.311,13.119,.151,12.69)],
     trees:[[6.553,8.118,2.833,'copa',.714]]}]]),
 // The level of the slats follows the shutter around the narrow return.
 {id:'tramuntana-14-retorno',plot:5881,source:'42at',a:return14,b:end14,
   wall:[2.542,.192,'#efe6d5'],top:[.68,'lamasBlancas',white,1.968],stiles:[1.943,white,.054]},
 {id:'tramuntana-14-fondo',plot:5881,source:'42at',a:[-581.1,71.5],b:return14,
   wall:[1.811,.237,'#efe6d5']},
 ...runs('tramuntana-pareja',5882,'42aj',end18,end14,[
   // The wicket is drawn within the car leaf. Only ONE clear span
   // faces the pavement. The second pedestrian entrance is set back.
   [16.544,{wall:[1.116,.23,white],top:[.954,'lamasBlancas',white,2.721],
     entries:[grille(2.055,3.449,{recess:.272,repeat:1,sections:1,pad:[10.317,'#d9b795',0,'ceramica']})],
     stiles:[2.716,white,.046],piers:[[3.979,.399,2.043,white,ivory,'farolClaro'],post(16.143,.801,2.113,white)],
     panels:[[2.918,.065,1.955,.046,null,ivory,.23],[3.954,.28,.349,1.008,null,'#42443e',-.044],
       ...vent(4.942,.383),...meter(15.992,.589),[15.981,.551,.457,.09,null,metal,-.022]],
     trees:[[7.81,3.722,5.044,'copa',1.227],[13.185,9.954,4.782,'copa',1.104]],
     canopies:[{points:[[.852,1.32],[5.902,1.239],[5.969,9.565],[.864,9.547]],n:1,top:2.451,tilt:.036,
       metal:'#f8ebd3',colour:'#e5cead'}],
     reserve:15.237,beds:[bed('#89a05e',.128,16.358,.181,15.151),bed('#dec7a4',.38,6.109,.131,11.12)]}],
   [0,{source:'42ah',wall:[1.518,.243,white],top:[.541,'lamasBlancas',white,2.536],reserve:14.576,
     entries:[leaf(.558,1.116,2.042,white,'lisa',{recess:.863,cheeks:2.098,pad:[9.804,'#ded1bf',.074]}),
       grille(13.247,3.069,{recess:1.181,repeat:1,sections:3,cheeks:2.152,pad:[25.104,'#d6b898',0,'ceramica']})],
     stiles:[2.427,white,.053],piers:[post(1.386,.54,2.086,white),post(11.461,.502,2.111,white),post(15.171,.779,2.187,white)],
     panels:[...vent(10.18,.561),[15.194,.523,.473,.722,null,ivory,-.034],[15.136,.275,.047,1.063,null,'#665c4d',-.048]],
     beds:[bed('#92a457',1.111,11.52,.184,15.131),bed('#e5c4a4',11.426,15.447,.214,23.41)],
     fans:[[10.046,4.012,3.528,.614]],
     trees:[[3.243,2.698,4.762,'copa',1.253],[8.614,3.647,5.177,'copa',1.343]]}]]),
 hedge('tramuntana-18-linde',5882,'42aq',[-578.9,102.5],[-544.57,100.814],2.026,.52)
]
