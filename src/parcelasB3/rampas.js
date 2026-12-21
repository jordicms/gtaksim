import {gate} from '../parcelasA/lindes.js'
import {wire} from './perimetros.js'

// Four houses along the park, four along Martí. Dimensions run along
// each CP segment, so the two rows have opposite handedness. The white
// slats on 32ap replace the much older view at the end of the plot.
const light='#fbf8ed',apricot='#e4b490',pearl='#cbc4b1',pink='#e4ac8d'
const slats=(h,c=apricot,base=1.829)=>({wall:[h,.206,c],top:[base-h,'lamasBlancas',light,1.774],
  noRim:true,stiles:[2.784,light,.048]})
const pedestrian=(u,depth=.224)=>gate(u,1.075,1.84,light,'lamasBlancas',depth,
 {handle:true,pad:[6.029,'#cbab90',.109,'ceramica'],back:'#bbb6ab'})
const drive=(u,depth,shift,c=light,w=3.485)=>gate(u,w,1.804,c,'lamasBlancas',.12,
 {basement:[depth,1.954,shift,light],shutter:light,mid:[.819,.137,c],scribed:true,handle:false})
const pier=(x,c,h=1.85,w=.418,decor)=>[x,w,h,c,light,decor]
const border={plainHedge:true,reserve:9.77}
const r1=[-623.6,-254.7],r2=[-604.8,-253.5],r3=[-586,-252.3],r4=[-567.1,-251.2]
// Martí runs 0.45–0.52 m into the parcel lines. Keep the four ramps
// against the garages while moving the surface leaves behind the tiles.
const s1=[-625.8,-212.5],s2=[-607,-211.543],s3=[-588.2,-210.587],s4=[-569.2,-209.619]
export const field={...wire,wall:[.144,.125,'#9b9883'],stiles:[2.167,'#72503c',.042]}
const ochre='#b48866',iron='#343334'
export const rampas=[
 {id:'asin-13',plot:6258,source:'32ap',a:r1,b:[-642.3,-255.9],...slats(.831),...border,
   piers:[pier(11.418,apricot),pier(13.104,apricot,1.849,.529,'tiesto'),pier(17.212,apricot,1.839,.55,'tiesto')],
   entries:[pedestrian(12.185),{...drive(15.15,7.041,-.131),roofed:[.648,1.885,-.652,'#ded8c4']}],
   trees:[[9.959,4.274,5.637,'copa',1.081]],clipped:[[.138,6.848,.242,1.441,.527]]},
 {id:'asin-11',plot:6259,source:'32l',a:r2,b:r1,...slats(1.158,pink,1.978),...border,
   piers:[pier(11.486,pink,1.994),pier(13.167,pink,2.035),pier(17.486,pink,1.964)],
   entries:[pedestrian(12.344),drive(15.324,7.281,-.042,light,3.713)],
   trees:[[9.373,4.734,4.967,'copa',1.069]],climbers:[[6.632,9.341,2.427]]},
 {id:'asin-9',plot:6260,source:'32m',a:r3,b:r2,...slats(1.073,pink,1.82),...border,
   piers:[pier(10.488,pink),pier(12.031,pink),pier(16.388,pink)],
   entries:[pedestrian(11.257,.371),drive(14.178,6.792,-.012)],
   trees:[[9.184,5.203,2.726,'copa',.849]],fronds:[[8.011,6.496,2.168,.824]]},
 {id:'asin-7',plot:6261,source:'32n',a:r4,b:r3,...border,yard:22571,keepKerb:true,
   wall:[.839,.247,ochre,'ladrillo',light],top:[1.143,'puntas',iron,1.513],mesh:['brezo',iron,.014,.966],
   piers:[pier(.301,ochre,1.916,.51),pier(11.71,ochre,1.931,.619),pier(13.513,ochre,1.95,.622),pier(17.869,ochre,1.941,.58)],
   pierFinish:'ladrillo',entries:[gate(12.608,1.112,1.908,iron,'puntas',.266,{back:'#4b4542',pad:[6.871,'#b3a68e']}),
     {...drive(15.681,6.503,-.27,iron,3.674),leaf:'puntas',back:'#4b4542'}],
   trees:[[4.365,5.659,4.341,'copa',1.466]],climbers:[[7.31,9.583,2.232]]},
 {id:'marti-14',plot:6266,source:'32r',a:[-644.5,-213.452],b:s1,...slats(.609,pearl,2.189),...border,
   entries:[drive(4.244,6.608,-.158),pedestrian(7.379)],
   piers:[pier(2.025,pearl,1.489),pier(6.387,pearl,1.616),pier(8.359,pearl,1.729)],
   trees:[[13.116,5.561,3.897,'copa',1.126]]},
 {id:'marti-12',plot:6265,source:'32s',a:s1,b:s2,...slats(.931,pink,1.655),...border,
   entries:[drive(3.736,6.805,.034),pedestrian(6.732)],
   piers:[pier(1.682,pink,1.748),pier(5.894,pink,1.743),pier(7.534,pink,1.739)],
   clipped:[[16.967,17.832,4.871,1.276,.612]],fronds:[[8.769,5.976,1.826,.803]],
   beds:[['#7c9056',[7.684,.489],[10.938,.489],[10.735,5.323],[15.65,5.355],[15.61,8.145],[7.812,8.145]]]},
 {id:'marti-10',plot:6264,source:'32t',a:s2,b:s3,...slats(.859,pink,1.644),...border,
   entries:[drive(4.373,6.414,-.026),pedestrian(7.39)],piers:[pier(2.311,pink,1.714),pier(6.474,pink,1.748),pier(8.207,pink,1.675)],
   fronds:[[12.179,6.343,1.993,.745]]},
 {id:'marti-8',plot:6263,source:'32u',a:s3,b:s4,...slats(.914,apricot,2.181),...border,
   entries:[drive(4.03,6.438,.182),pedestrian(7.157)],piers:[pier(2.012,apricot,1.975),pier(6.276,apricot),pier(8.081,apricot)]},
 // The vacant plot continues to Oceania. Stop on the sector line.
 {id:'marti-campo',plot:6262,source:'32o',a:s4,b:[-540,-208.133],...field,reserve:10.831},
 {id:'asin-campo',plot:6262,source:'32o',a:[-540,-249.613],b:r4,...field,reserve:12.053,
   entries:[gate(24.382,3.973,1.595,'#766851','tenis',.172,{strut:'#67534a',sections:2})],
   trees:[[7.794,4.945,3.432,'copa',1.193]]},
 {id:'asin-marti',plot:6261,source:'32o',a:s4,b:r4,wall:[1.87,.174,'#d7c6b0','sillar'],plinth:[.933,'#cabeb1']}
]
