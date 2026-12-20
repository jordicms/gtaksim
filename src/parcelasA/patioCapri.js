// The gate beside the pharmacy opens inwards. Across the corner
// the pedestrian gate (60) and the black driveway gate are closed.
const chalk='#fbfaf8',slate='#414951',shadow='#30363d',green='#455e51'
const grass='#82a545',path='#d2c2ad',sidewalk='#b5aa9a'
const west=[-284.6,-69.6],end=[-184.9,-64.6],cut=[-183,-66.2],east=[-179.1,-96.8]
const property={plot:1095}
const fence={...property,wall:[.532,.211,'#d7c09d','tosca',chalk],inside:chalk,bond:1.291}
const leaves=[.608,.822,7,slate,shadow,2.388]
const pillar=(u,w=.384,h=1.462)=>[u,w,h, chalk, chalk]
const gate=(u,w=1.183)=>({u,w,leaf:'lamasBlancas',c:slate,h:1.43,back:shadow,recess:.077,pad:[1.166,path]})
const wire={...property,source:'6ax',wall:[.035,.059,'#b3b3af'],
 top:[1.288,'tenis',green,1.744],stiles:[1.982,green]}
const divider={...property,source:'6bd',wall:[.138,.093,chalk],top:[.939,'barras','#383638',1.538]}
const row=[.23,3.892,7.143,11.75,16.414,21.04,25.72,30.064,34.935,36.686,41.451,46.13,
 50.812,55.487,59.643,62.153,63.931,68.451,72.934,77.422,81.934,86.051,87.744,89.913,94.832,99.648]
export const patioCapri=[
 {...fence,id:'capri-torre',source:'6au',a:west,b:end,louvres:leaves,
   reserve:[west,end,cut,east,[-281.1,-102.3]],rooted:true,
   piers:row.map(u=>pillar(u,u===34.935||u===36.686?.574:.399,u===89.913?1.138:1.482)),
   entries:[gate(35.81,1.166),gate(63.042,1.363),{u:88.826,w:1.773,pad:[2.187,path]}],
   numbers:[[34.928,1.284,8,.112,chalk,'#425f71',-.043]],
   palms:[[12.653,2.898,8.932,.785],[23.527,2.764,7.856,.883],[32.929,2.935,8.668,.76],
    [46.014,2.562,8.318,.795],[60.835,2.051,7.996,.792],[67.947,2.423,8.759,.875]],
   clipped:[[8.87,14.072,5.992,.693,.544,.014],[16.117,25.912,5.936,.601,.627,.013],
    [28.87,33.101,5.972,.583,.727,.021],[37.144,55.356,6.11,.648,.67,.011],
    [95.963,99.143,.779,.791,.602,.053]],
   specimens:[[8.895,1.659,2.058,'copa',1.186],[19.851,4.417,.947,'suelta',.639],[21.809,4.719,.916,'suelta',.512]],
   parking:[[16.473,70.164,17.989,4.874,31,.974],[13.545,86.027,27.383,4.673,38,-1.082]],
   springs:[[2.14,8.448,.252,'#c55836'],[4.688,7.339,-.366,'#e9b33f']],
   swing:[3.615,4.423,3.803,2.411,1.197],seats:[[15.225,5.282,1.576],[33.033,4.227,1.831]],
   solids:[[1.619,5.608,3.188,5.658],[1.658,2.622,8.194,8.702],[4.219,5.157,7.085,7.593],[8.788,10.513,1.102,2.181],[14.437,16.013,5.026,5.537],
     [32.122,33.953,3.916,4.527],[89.684,89.788,0,1.655]],
   beds:[[grass,[.042,.143],[99.653,.144],[99.351,9.638],[.203,9.867]],
     ['#55535a',[.363,.294],[6.597,.294],[6.654,12.912],[.494,12.918]],
     [sidewalk,[6.892,6.878],[69.985,6.888],[69.166,9.868],[6.898,9.919]],
     [path,[35.047,.204],[36.553,.204],[38.441,7.259],[36.697,7.246]],
     [path,[62.194,.126],[63.828,.125],[64.153,7.23],[62.264,7.23]],
     [path,[87.623,.122],[89.831,.121],[93.937,9.777],[87.787,9.714]],
     ['#b2aca3',[8.391,17.641],[102.231,17.61],[103.917,32.218],[7.358,32.242]]]},
 {...fence,id:'capri-chaflan',source:'6az',a:end,b:cut,louvres:leaves},
 {...fence,id:'capri-corte',source:'6be',a:cut,b:east,louvres:[.608,.849,7,slate,shadow,2.591],
   entries:[gate(16.391,1.319),{u:24.184,w:4.513,leaf:'calada',iron:'diamantes',sections:2,handle:false,
    h:1.469,c:'#292a2a',recess:.11,pad:[2.354,'#b9b4ae']}],
   numbers:[[17.324,1.106,60,.109,chalk,'#506b54',-.049]],
   piers:[.215,4.216,7.982,11.747,15.522,17.326,21.639,26.727,30.635].map(x=>pillar(x,x===21.639||x===26.727?.556:.403)),
   boxes:[[26.732,1.165,.276,.262,'#c7ab64',-.04,'chapa']],
   beds:[[path,[15.371,.17],[17.582,.17],[17.732,9.401],[15.098,9.358]]]},
 {...property,id:'capri-juegos',source:'6bh',a:[-283.37,-85.91],b:[-285.1,-73.3],
   wall:[.777,.158,chalk],louvres:[.783,.826,7,slate,shadow,2.175],
   piers:[.158,3.269,6.599,9.638,12.573].map(x=>pillar(x,.296,1.693))},
 {...property,id:'capri-juegos-giro',source:'6bh',a:[-285.1,-73.3],b:west,
   wall:[.525,.167,chalk],louvres:leaves},
 {...property,id:'capri-separacion',source:'6bi',a:[-278.015,-70.021],b:[-277.502,-78.787],
   wall:[.392,.127,chalk],top:[.318,'balaustre',chalk,.767],piers:[[6.797,.152,.932,chalk]]},
 {...wire,id:'capri-malla',a:[-212.757,-66.891],b:[-197.17,-66.152]},
 {...wire,id:'capri-malla-fondo',a:[-196.91,-72.293],b:[-212.494,-73.087]},
 {...wire,id:'capri-malla-oeste',a:[-212.494,-73.087],b:[-212.757,-66.891],entries:[{u:4.715,w:1.381}]},
 {...wire,id:'capri-malla-este',a:[-197.17,-66.152],b:[-196.91,-72.293]},
 {...divider,id:'capri-piscina-menor',a:[-189.538,-66.773],b:[-188.869,-76.475]},
 {...divider,id:'capri-puerta-menor',a:[-188.869,-76.475],b:[-183.782,-76.239],entries:[{u:3.652,w:1.333}]},
 {...property,id:'capri-tabique-gil',source:'6bg',a:east,b:[-206.16,-98.3],wall:[0,.145],
   overDivider:[1.29,.659,'#f1e4ce','ovalos']}
]
