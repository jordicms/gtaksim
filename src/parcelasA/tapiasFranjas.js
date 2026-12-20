// Torre Sant Vicent 9 and the return to Remolins. In plan the shaded
// parking strips belong to two communities with different street gates.
const white='#fffefa',sage='#405e50',cream='#efd9b7',cap='#f8eedc'
const panel=(u,w)=>({u,w,leaf:'lamasBlancas',back:sage,h:1.343,c:sage,recess:.139,pad:[6.886,'#d7cdbf']})
const green=[panel(11.763,1.173),panel(25.912,1.245),panel(56.619,1.223),
 {u:67.928,w:3.85,h:1.573,leaf:'calada',iron:'varillas',c:sage,sections:1,handle:false,recess:.273},
 {u:82.384,w:3.97,h:1.567,leaf:'nervios',c:sage,back:sage,sections:1,handle:false,recess:.313}]
// Open gaps between the three green boards. Only extend between gates,
// following the grade of the white plinth.
const panels=[[.16,11.02,4],[12.511,23.803,4],[26.712,55.816,10],
 [57.437,65.798,3],[70.093,80.223,4],[84.56,89.684,2]]
const posts=([a,b,n])=>Array.from({length:n+1},(_,j)=>
 [a+(b-a)*j/n,j===0||j===n?.359:.288,1.369,white])
const front={
 id:'franjas-9',plot:1084,a:[-214.9,-56.2],b:[-304.7,-60.4],source:'6ca',
 reserve:[[-214.9,-56.2],[-304.7,-60.4],[-307.3,-18.9],[-216.9,-14]],
 wall:[.529,.219,white,null,'#e1dfd7'],entries:green,
 bands:panels.flatMap(([l,r])=>[.664,.911,1.157].map(y=>[l,r,y,.119,sage,.061,.066])),
 piers:[...panels.flatMap(posts),[25.074,.431,1.369,white],[24.42,.877,.865,white]],
 boxes:[[24.42,.254,.671,.351,'#585758',-.036,'chapa'],[25.063,1.096,.269,.079,white,-.035,'correo'],
  [70.102,1.093,.165,.161,'#d8aa54',-.046,'alarma']],
 numbers:[[26.705,1.168,9,.121,'#2d3430',white,-.041]],
 seats:[[33.443,2.788,1.964],[48.668,3.911,1.921]],
 palms:[[5.308,3.729,4.873,.59],[36.289,5.118,9.738,1.037],[49.936,5.612,9.418,.887],[52.719,5.647,11.652,.96]],
 specimens:[[1.996,5.716,3.706,'olivo',1.411],[3.761,2.417,1.608,'copa',.926],
  [9.514,3.662,2.79,'ramas',1.248],[20.953,3.613,3.094,'suelta',1.613],
  [23.978,3.612,3.176,'suelta',1.561],[28.791,3.66,3.166,'suelta',1.598],
  [31.327,3.562,3.139,'suelta',1.416],[40.607,3.862,3.018,'olivo',1.523],
  [43.774,3.071,2.634,'copa',1.276],[57.955,28.038,6.486,'suelta',3.755]],
 trees:[[54.919,31.12,8.159,'pine',2.2],[42.215,34.561,3.551,'orchard',1.447]],
 beds:[['#d5cdc1',[.013,.229],[89.684,.231],[89.942,41.332],[.36,41.328]],
   ['#96ad52',[.306,.245],[60.12,.245],[60.22,29.085],[57.262,29.365],[57.137,41.042],[1.23,41.087]],
   ['#d3cabf',[1.706,8.299],[60.263,8.299],[60.22,26.569],[1.706,26.422]],
   ['#d6cebb',[6.201,28.907],[30.193,28.886],[30.219,40.595],[6.201,40.611]]]
}

const wall={plot:1087,wall:[.756,.236,cream,'travertino',cap],pierFinish:'travertino',bond:1.732,
 top:[1.081,'lamasBlancas',white,3.38],noRim:true}
const pier=(u,w=.421,h=2.152)=>[u,w,h,cream,cap]
const repeat=(a,b,n)=>Array.from({length:n+1},(_,j)=>pier(a+(b-a)*j/n))
const gate=(u,w,d)=>({u,w,leaf:'lamasBlancas',back:'#dbd9d4',c:white,h:1.96,
  recess:d,cheeks:2.021,sections:1,pad:[3.812,'#c7c3ba']})
const end=[-200.6,38.6],bend=[[-198.3,38.1],[-196.3,36.7],[-195.2,35.6],[-194.7,33.9]]
export const tapiasFranjas=[
 front,
 {id:'franjas-ovales',plot:1084,a:[-275.444,-58.793],b:[-277.012,-26.91],source:'6cc',
   wall:[.471,.164,sage],top:[.523,'ovalos',white,1.262],noRim:true,
   piers:[.181,4.623,9.119,13.416,17.713,22.128,26.894,31.908].map(u=>[u,.237,1.108,white])},
 {...wall,id:'franjas-64',a:bend[3],b:[-186.7,-25.8],source:'6cl',
   reserve:[bend[3],[-186.7,-25.8],[-216.1,-27.6],[-223,8.912],[-210,27.2]],
   piers:[...repeat(.185,6.874,2),pier(8.302,.676,2.192),pier(10.21,.677,2.192),...repeat(12.304,59.928,14)],
   hippedGate:[9.254,2.872,2.393,1.646,.492],
   entries:[{...gate(9.254,1.231,.962),iron:'bastidor',h:2.064,pad:[9.552,'#d0bea6']}],
   numbers:[[10.243,1.732,64,.131,'#1d3038','#ece3cc',-.059]],
   boxes:[[8.335,.882,.249,.414,'#9b9285',-.032,'correo'],[10.186,1.132,.155,.238,'#b4b1a6',-.029,'caja']],
   palms:[[4.141,3.491,13.718,.814],[5.574,3.897,12.137,.782],[11.855,4.569,10.717,.892]],
   specimens:[[1.311,2.931,3.348,'copa',1.326],[14.738,3.821,3.955,'suelta',1.957],[19.132,3.321,3.546,'copa',1.827]],
   beds:[['#8fa76a',[.235,.41],[21.149,.328],[21.597,10.134],[.445,11.231]],
    ['#c5bfba',[21.353,.327],[59.914,.397],[57.524,28.825],[21.492,27.933]]]},
 ...bend.map((b,j)=>({...wall,id:'franjas-curva-'+j,a:j?bend[j-1]:end,b,source:'6cw',
   piers:j===2?[]:[pier(.189,.365,2.068)]})),
 {...wall,id:'franjas-remolins',a:[-256.825,35.242],b:end,source:'6cv',
   piers:repeat(.231,54.819,16),reserve:10.447,
   palms:[[52.167,4.88,10.882,.917],[53.72,4.053,9.865,.811]],
   trees:[[5.44,4.141,8.689,'pine',2.316],[30.278,4.127,9.615,'pine',2.952],[33.73,3.317,8.167,'pine',2.329]],
   specimens:[[15.657,4.522,5.347,'suelta',2.184],[24.46,3.477,2.436,'poda',1.356],[45.152,4.673,5.825,'suelta',2.455]],
   beds:[['#88a355',[.101,.273],[56.018,.27],[55.292,8.843],[.61,8.21]]]},
 {id:'franjas-seto',a:[-294.3,33],b:[-256.825,35.242],plot:1087,source:'6cs',rooted:true,
   reserve:34.446,wall:[.472,.216,cream,'travertino',cap],top:[1.139,'tenis',white],noRim:true,
   clipped:[[.046,37.493,.158,2.03,.944,.422]],palms:[[20.179,16.918,6.847,.819]],
   specimens:[[6.79,11.321,4.039,'suelta',1.912],[28.539,17.648,3.275,'copa',1.457]],
   beds:[['#93a864',[.174,.297],[37.341,.363],[37.08,24.34],[.263,24.847]],
    ['#ddd3c5',[6.252,1.855],[29.987,1.869],[29.915,14.879],[6.219,15.224]]]},
 {...wall,id:'franjas-coches',a:[-305.2,32.4],b:[-294.3,33],source:'6dd',reserve:40.032,
  piers:[pier(.314,.587,1.534),pier(4.566,.412),[9.135,.242,1.959,white],pier(10.639,.531,2.024)],
  barePiers:true,entries:[{...gate(6.89,4.25,.624),handle:false,leaf:'lisa',returns:['nervios',white,.116,1.872],h:1.872},
    {...gate(9.816,1.117,.624),returns:['nervios',white,.118,1.872],h:1.872,leaf:'lisa'}],
  boxes:[[10.657,1.206,.193,.206,'#a5a190',-.041,'caja']],
  beds:[['#c2bfb9',[.237,.266],[10.49,.261],[10.376,40.279],[.285,40.472]]]}
]
