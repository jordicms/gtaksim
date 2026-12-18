import {brown,post} from './bronce.js'

// Tower street, south side before Gran Avinguda. One front is reached
// from around Tramuntana. The next one has both doors under red tiles.
const pale='#f4e3cd',ash='#a39381',metal='#383338',white='#fffcf3'
const anchor=[-512.9,-71.3],break29=[-490.865,-70.383],turn=[-468.2,-69.2]
const ring={h:2.141,leaf:'lisa',back:'#5b5652',recess:.223,c:'#625d59',strut:'#29262b',iron:'rosetas'}
const cornice=(l,r)=>[l,r,2.273,.562,'#d57f5b','#f2d1af']
const low=(u,w=.329)=>[u,w,2.162,pale,'#b4a894']
const post29=(u,w=.412)=>[u,w,2.283,pale]
const cap=(u,w,h=1.838,lamp)=>[u,w,h,'#ebd9c5','#d4c6b5',lamp]
const slatted={bond:1.369,wall:[.811,.288,'#fbedda','tosca'],top:[.988,'lamasBlancas',white,1.832],pierFinish:'tosca'}
export const brisas=[
 {...brown,id:'torre-31',source:'5g',a:anchor,b:[-537.4,-72.7],reserve:10.212,
   piers:[post(.264,.509),post(5.093),post(10.169),post(15.281,.73,1.997),post(17.084,.727,1.999),post(22.177)],
   boxes:[[15.368,1.201,.21,.062,'#5e5346'],[17.257,.922,.222,.073,'#63544d',-.022,'galon']],
   numbers:[[17.04,1.13,31]],
   entries:[{u:16.184,w:1.074,c:'#594133',leaf:'liston',strut:'#443629',back:'#403328',h:1.894,recess:.218,
     pad:[9.578,'#d3b597',.07,'ceramica']}],
   bands:[[15.642,16.724,.031,.087,'#dcac81',0,.211]],
   clipped:[[.673,9.812,1.082,1.986,.826]],
   hedges:[[12.396,14.555,4.315,1.784,.817],[17.71,19.212,6.369,1.739,.542]],
   trees:[[21.167,4.644,3.682,'orchard',1.139],[19.561,3.018,3.493,'orchard',.785]],
   specimens:[[17.918,6.501,3.016,'yuca']],
   beds:[['#739745',[.145,.233],[24.343,.333],[24.33,9.341],[.149,9.661]],
    ['#ceb596',[15.719,.037],[16.821,.06],[16.81,5.982],[19.615,8.059],[14.78,8.661],[14.478,5.719]]]},
 // Central divider beside the pool. Leave only one hedge on each pair of edges.
 {id:'torre-31-seto',source:'5t',plot:5897,a:anchor,b:[-512.9,-51.5],
   wall:[1.101,.175,'#e1d4b8'],clipped:[[.521,18.586,.117,2.073,.444]]},
 {id:'torre-29',source:'5j',plot:5897,a:break29,b:anchor,reserve:14.18,bond:1.327,
   wall:[1.886,.273,pale,'tosca',ash],pierFinish:'tosca',spikes:['#393337',.431],
   piers:[low(.302,.572),low(3.616),low(6.758),low(9.743),low(12.654),post29(14.532),post29(15.991),
     post29(18.367,.502),post29(21.79,.488)],
   tileCaps:[cornice(14.321,16.203),cornice(18.079,22.047)],
   entries:[{...ring,u:15.265,w:1.038,pad:[7.644,'#e7d5bf',.038,'ceramica']},
     {...ring,u:20.077,w:2.927,sections:1,handle:false,pad:[7.783,'#d6ccc5']}],
   numbers:[[16.387,1.275,29,.078,white,'#372e2c',-.071]],
   boxes:[[.36,.213,.422,.341,'#797464',-.049,'rejilla'],[.379,.611,.362,.312,'#615853',-.049,'caja'],
     [15.967,1.049,.077,.139,metal]],
   shelters:[[2.739,3.461,3.203,3.143,2.297,.641,'#638571']],
   solids:[1.214,4.264].flatMap(x=>[1.968,4.955].map(z=>[x-.032,x+.032,z-.032,z+.032])),
   beds:[['#79994c',[.138,.19],[14.467,.037],[14.487,7.372],[.143,7.671]],
     ['#ddcbb1',[4.11,4.187],[21.838,1.913],[21.712,7.752],[4.369,7.728]],
     ['#c5b794',[3.792,4.172],[8.711,3.553],[8.133,33.32],[2.011,31.514]]]},
 {id:'torre-29-celosia',source:'5k',plot:5897,a:break29,b:[-490.6,-47.9],
   wall:[1.613,.192,'#f0dfc9'],top:[.768,'calado',white],conifers:[[5.024,14.596,.381,2.232,.52]]},
 {...slatted,id:'gran-96-vado',source:'5k',plot:5897,a:turn,b:break29,reserve:9.12,
   piers:[cap(3.023,.455),cap(8.522,.449),cap(14.144,.452),cap(19.047,.521,1.628,'bola'),cap(22.363,.546,1.642,'bola')],
   entries:[{u:20.709,w:2.795,leaf:'lamasBlancas',h:1.551,c:white,back:'#b4b1b2',single:true,recess:.244,
     mid:[.659,.054,'#dad9d7'],handle:false,pad:[12.922,'#dec6a3',.047]}],
   boxes:[[22.392,.424,.477,.244,metal,-.025,'rejilla']],araucarias:[[12.138,4.503,8.344,2.821]],
   trees:[[5.731,4.758,2.65,'scrub',.769],[16.811,6.31,1.913,'scrub',.773]],
   beds:[['#799446',[.086,.092],[17.113,.079],[17.039,6.418],[.115,8.127]],
     ['#d4c9b8',[17.277,.288],[21.856,.046],[21.918,14.683],[16.418,13.191]]]},
 ...[[-463.6,-63.8],[-463.85,-65.774],[-464.89,-67.683],[-466.36,-68.957],turn].slice(0,4)
  .map((a,i,p)=>({...slatted,id:'gran-96-curva-'+i,plot:5897,source:'5f',a,b:p[i+1]??turn,
    piers:i===1?[cap(.531,.401)]:i===3?[cap(1.124,.446)]:[],
    specimens:i===1?[[1.212,3.858,4.621,'candelabro',1.373]]:[]}))
]
