import {gate,posts,planks,runs} from './lindes.js'

const white='#fbfaf3',cap='#e7e5de',cedar='#744735',coal='#544945'
const hedge='#3c6050',lawn='#94ab61',path='#d2c2aa',paving='#b5aa9a'
const brick='#c1755c',bar='#68483d'
const pole=(u,w=.376,h=1.419)=>[u,w,h,white,cap]
const west=[-167.2,-111.6],bend=[-172.8,-67.8],turn=[-169,-62.6],end=[-109.9,-58.6]
const tables=(l,r)=>planks(l,r,.538,3,.274,.134,cedar,.087,.096)
const mound=(l,r)=>[l,r,.316,1.683,.754,.06,'#94b370']
const stone=[.377,.19,white,'viejo',cap]
const tin=(points,n,tilt)=>({points,n,tilt,top:2.249,colour:'#b58478',metal:'#723531'})
const westGate={plot:1278,id:'torre-71',source:'7ap',a:west,b:bend,
 wall:stone,piers:[pole(.219),pole(2.549),pole(4.752,.48),pole(9.332,.482),...posts(12.991,43.979,9,.374,1.386,white,cap)],
 bands:[...tables(.231,4.728),...tables(12.992,44.021)],
 entries:[{u:7.047,w:4.089,recess:2.587,returns:['viejo',white,.26,1.158],pad:[6.128,paving]}],
 numbers:[[9.334,1.194,71,.147,white,'#34466b',-.043]],
 // The control hut lies just inside the entrance, independent of the
 // metal roof stretching the full length of the plot behind it.
 beams:[[3.421,2.532,.798,2.481,2.671,2.442,white],[3.421,2.779,2.074,.146,2.671,2.718,'#b4a894'],
   [3.598,.573,1.368,.228,1.407,.111,'#5b6065'],[4.703,.084,.886,1.979,3.319,.958,coal],
   [11.178,3.538,.521,.125,.129,.071,white],
   [11.178,3.538,1.321,.114,.129,.071,white]],
 slats:[[9.531,12.827,.493,.811,12,white,.079,.13]],
 boxes:[[4.574,.914,.262,.312,white,-.056,'caja']],
 solids:[[2.156,4.687,1.45,3.891]],
 canopies:[tin([[11.645,.311],[11.995,5.592],[42.498,7.686],[42.659,.311]],6,-.237)],
 parking:[[12.097,30.196,.536,4.832,12,.182]],
 clipped:[[13.107,42.559,.221,1.317,.267,.136]],
 beds:[[paving,[.06,1.47],[4.771,.45],[9.414,.45],[43.86,.448],[43.91,7.479],[10.297,6.287],
     [9.482,39.328],[8.65,95.325],[5.112,95.229],[5.254,4.24],[.14,4.09]],
    [lawn,[10.531,6.341],[42.157,7.726],[41.18,12.549],[10.274,10.289]]],
 trees:[[11.624,12.448,7.521,'orchard',.596],[12.25,28.685,7.737,'orchard',.532]],
 palms:[[11.422,36.082,9.238,.757]],
 reserve:[west,bend,[-161.64,-67.243],[-159.24,-99.212],[-125,-96.92],[-125,-108.2]]}
const chamfer=[bend,[-172.1,-65.3],[-170.8,-63.3],turn]
const corner=chamfer.slice(1).map((b,j)=>{
 const a=chamfer[j],len=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {plot:1278,id:'torre-curva-'+j,source:'7g',a,b,wall:stone,bands:tables(0,len),
   piers:j?[pole(.106,.29)]:[],clipped:[mound(.087,len-.087)]}
})

const gate6=gate(17.834,1.961,1.423,white,'lamasBlancas',.083,{sections:2,pad:[1.372,path]})
const entry6={wall:stone,source:'7aq',piers:[...posts(.194,16.599,5,.396,1.381,white,cap),
  [19.053,.445,1.417,white,cap,'farolClaro'],...posts(22.511,39.018,5,.383,1.373,white,cap)],
 entries:[gate6],bands:[...tables(.147,16.704),...tables(19.035,39.102)],
 clipped:[mound(.241,16.604),mound(19.017,39.102),[15.855,16.558,1.12,1.326,5.973],[19.132,19.936,1.13,1.427,5.877]],
 numbers:[[19.05,1.113,6,.124,white,'#353441',-.051]],
 steps:[17.806,2.16,7.353,.366,4,.151,12.212],
 beams:[...[16.604,19.114].map(x=>[x,.268,.268,.962,9.691,4.867,white]),
  [8.764,15.46,.713,.082,9.157,.124,white]],
 solids:[[16.466,16.738,7.28,12.124],[18.975,19.247,7.28,12.082]],
 trees:[[3.892,3.674,6.982,'orchard',.661],[32.666,5.897,8.647,'pine',.66],[38.11,4.58,7.856,'pine',.629]],
 specimens:[[9.802,3.17,1.379,'copa',.964],[20.453,5.471,2.514,'copa',.925],[30.719,4.798,1.583,'pala',.97]],
 beds:[[lawn,[.017,.223],[39.294,.213],[39.192,11.613],[.12,10.71]],
  [path,[16.73,.144],[18.945,.144],[18.944,10.643],[16.778,10.761]],
  [path,[1.745,8.943],[37.318,9.28],[37.552,12.437],[1.68,11.951]]],reserve:10.997}
const carPark={wall:[.461,.213,white,'viejo'],source:'7ah',top:[1.26,'cipres',hedge,1.614],noRim:true,
 piers:posts(3.127,19.818,5,.335,1.314,white,cap),
 canopies:[tin([[.428,.335],[5.451,.335],[6.341,20.88],[.981,20.83]],4,.351),
  tin([[14.644,.365],[19.873,.369],[19.712,20.612],[14.749,20.537]],4,-.352)],
 palms:[[9.467,23.471,8.919,.791],[11.117,23.086,9.284,.952]],
 beds:[[paving,[.08,.24],[19.872,.249],[19.471,21.413],[.918,20.998]]],reserve:21.234}
const south=runs('torre-6',1278,'7h',turn,end,[[39.21,entry6],[null,carPark]])

// The central restaurant railings, clear paths to the shopfronts and
// their tables are already surveyed in plazaPlan. Stop at each end.
const red={wall:[.624,.202,brick,'ladrillo'],top:[.653,'barras',bar,1.892]}
const post=u=>[u,.372,1.372,brick,cap]
const entry4={...red,plot:1279,id:'torre-4-oeste',source:'7as',a:end,b:[-97.795,-57.785],
 piers:[post(.216),post(3.094),post(6.804),post(11.925)],
 entries:[{u:4.946,w:3.277,pad:[3.262,paving]}],numbers:[[11.917,1.154,4,.124,white,'#36364b',-.041]],
 carports:[[1.642,.613,2.841,12.173,1.943,.592,'cana','#bea792']],
 solids:[[.207,.336,.538,.712],[3.003,3.126,.536,.711],[.207,.336,12.713,12.863],[3.003,3.126,12.709,12.854]],
 beds:[[paving,[.201,.232],[8.206,.224],[7.415,13.964],[.009,13.887]]],reserve:3.362}
const side4={...red,plot:1279,id:'torre-4-este',source:'7ak',a:[-74.264,-56.183],b:[-62.5,-55.4],
 piers:[post(2.541),post(5.782),post(10.746)],entries:[{u:8.274,w:4.555,pad:[3.612,paving]}],
 canopies:[{...tin([[5.644,8.885],[11.404,8.886],[11.448,13.745],[5.593,13.736]],1,.207),stem:.565}],
 beds:[[lawn,[.129,.241],[5.446,.214],[5.527,3.406],[.131,3.457]],
  [paving,[5.552,.129],[11.699,.172],[11.7,13.676],[5.426,13.664]]],reserve:3.376}
// The gate pillars, palms, hedge and the broad steps already belong to
// the two commercial premises. Paint the paths behind that entrance and
// the planted strip on the end of the shelter, without closing it again.
const promenade={id:'torre-36',plot:1278,source:'7au',a:[-24.3,-67.5],b:[-24.4,-100.1],
 wall:[0,.081],beds:[
   [lawn,[.012,.059],[32.553,.07],[32.42,10.393],[26.66,10.527],[26.37,16.383],[.181,14.663]],
   [paving,[3.656,.238],[18.387,.243],[18.635,12.663],[3.764,12.674]],
   [path,[19.63,.036],[21.673,.034],[21.074,16.918],[18.849,17.093]],
   [paving,[24.341,13.114],[25.832,13.135],[32.54,10.753],[34.101,27.291],[35.76,50.482],
      [37.893,84.698],[41.18,134.24],[36.394,134.202],[31.829,84.336],[29.316,50.774],[27.674,24.877]],
   [lawn,[2.338,36.996],[9.116,36.942],[11.146,67.49],[21.279,80.023],[15.125,103.685],[9.207,100.02],[6.003,74.656]],
   [path,[10.042,13.859],[12.784,13.679],[16.29,72.451],[14.194,72.873]]],
 clipped:[[23.72,31.642,4.918,1.339,.87,.024],[24.488,31.121,9.522,1.513,1.344,.054]],
 araucarias:[[25.692,8.885,11.154,2.093]],trees:[[30.065,6.108,6.482,'orchard',.666],[4.441,26.103,9.693,'pine',.533]],
 specimens:[[24.71,7.833,3.951,'suelta',1.68],[22.23,1.93,2.486,'yuca',1.374],
    [1.71,3.22,1.512,'copa',1.052],[5.131,39.964,3.911,'candelabro',1.721]],
 reserve:10.482}
export const tapiasTorre=[westGate,...corner,...south,entry4,side4,promenade]
