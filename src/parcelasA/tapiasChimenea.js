import {gate,runs} from './lindes.js'

const white='#fbfaf3',iron='#445645',beige='#efe1c7'
const plot=6009
// The nominal CP corner [-87.1,168.4] projects into the existing
// route. Meet no. 16 half a metre back, on the line of the mesh.
const joint=[-87.734,168.372],corner=[-72.9,141.1],top=[-102.1,146.2],back=[-134.1,154]
const mesh={wall:[.384,.179,white],top:[1.479,'tenis',iron,2.218],noRim:true,stiles:[2.383,iron,.045]}
const hedge=(l,r,h,d=.191,t=.817)=>[l,r,d,h,t,.126,'#9baf83']
const side=runs('postigos-14',plot,'8co',joint,corner,[
 [4.614,{wall:[1.457,.267,beige,'travertino',white],reserve:1.55}],
 [10.519,{wall:[1.139,.249,white],source:'8cv',entries:[
   gate(2.917,3.246,1.141,white,'calada',.146,{iron:'tablas',sections:2,
    laths:[.156,.037,.087,.849],apron:[.097,white],pad:[9.504,'#d7bb9c']})],
  piers:[[1.107,.351,1.207,white,beige],[4.739,.367,1.214,white,beige]],
  boxes:[[4.822,.817,.274,.357,'#d4d0c3',-.045,'correo'],[.519,.774,.584,.473,'#e1ded1',-.045,'caja']],
  vines:[[4.907,5.888,1.73,'#c66483',.49]],clipped:[hedge(4.899,5.9,1.675,.375,.652)],
  beds:[['#cabb95',[1.372,.448],[4.527,.355],[8.505,14.792],[4.954,14.299]]],reserve:13.125}],
 [null,{...mesh,source:'8cp',trees:[[2.226,4.136,10.529,'pine',.746],[7.912,3.755,11.169,'pine',.649],
   [9.539,9.151,9.938,'pine',.808],[12.723,12.668,11.139,'pine',.754],[16.826,7.371,8.802,'pine',.677]],
  palms:[[10.675,6.418,7.768,.791]],
  piers:[[14.938,.667,1.053,'#ae8b68',beige]],
  clipped:[hedge(.059,20.217,1.631)],vines:[[.226,4.145,1.479,'#c85b77',.394]],reserve:9.11}]
])
const edge=(id,a,b,extra)=>({plot,...mesh,id:'malla-14-'+id,a,b,source:'8cu',...extra})
const strong={wall:[.154,.12,'#c4b8a5'],top:[1.657,'tenis',iron,2.582],stiles:[2.489,iron,.052],noRim:true}
const low=[-150.1,165.7],angle=[-150.1,158.8]
export const tapiasChimenea=[...side,
 edge('puente',corner,top,{source:'8cp',clipped:[hedge(.064,29.612,1.974)],
   trees:[[16.337,4.162,8.425,'orchard',.695],[21.829,3.952,8.308,'pine',.69]],reserve:4.811}),
 edge('rambla',top,back,{source:'8cw',clipped:[hedge(.085,32.896,1.887)],
  trees:[[13.043,5.641,9.834,'pine',.71],[18.54,4.13,8.391,'pine',.715],[29.113,3.74,7.81,'orchard',.658]],reserve:6.14}),
 edge('quiebro',back,angle,{source:'8cx',clipped:[hedge(.039,16.593,1.932)]}),
 edge('fin',angle,low,{source:'8cx',clipped:[hedge(.007,6.894,1.921)]}),
 edge('ocultacion',low,[-122.9,166.8],{...strong,top:[1.657,'brezo','#596452',2.583],
   clipped:[hedge(.077,26.908,2.177)],trees:[[7.432,1.708,6.317,'orchard',.751]]}),
 ...runs('postigos-16',plot,'8cu',[-117.4,167.1],joint,[
   [13.811,{...strong,top:[1.593,'brezo','#4f594c',2.579],clipped:[hedge(.005,8.65,1.849)],
      trees:[[4.241,1.631,6.838,'pine',.688]]}],
   [null,{...strong,clipped:[hedge(.129,16.432,1.234)],vines:[[2.844,6.139,1.163,'#b95562',.398]],
     trees:[[9.533,4.604,9.316,'pine',.685]],reserve:4.201}]
 ])
]
