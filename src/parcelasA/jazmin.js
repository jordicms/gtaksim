// South side of Rafael Gil, west to east. Every row goes from left
// to right facing the house. The green break behind the last two villas
// is already in partyWalls and the long southern edge belongs to Capri.
const milk='#fffcf5',gold='#cfae7b',red='#934945',black='#302d31',sand='#e0b588'
const ends={wall:[.576,.202,gold,'viejo',milk],top:[.693,'balaustre',milk,1.103]}
const globe=(u,h=1.648)=>[u,.327,h,gold,milk,'bola']
const pair=[.883,'cuatrifolio',milk,.449]
const blue='#24486e'
const gate=(u,w,h,c=black,bow=0)=>({u,w,h,c,bow,recess:.092,leaf:'calada',iron:'varillas'})
const iron=(u,w=.319)=>[u,w,1.826,sand,milk,'tiesto']
const lawn={wall:[.829,.183,'#ded4bf','viejo'],top:[.591,'ondas','#fff8e4',.854]}
const path='#cea783'
const hedge=(u,v,h=1.941)=>[u,v,.199,h,.589,.113]
const wall=(plot,a,b,extra={})=>({id:'gil-junta-'+plot,source:'F'+plot,plot,a,b,wall:[1.472,.142,'#ebe6d9'],...extra})
const a=[-279,-117.1],b=[-260.9,-116.2],c=[-251.4,-115.7],d=[-241.2,-115.2],
 e=[-222.5,-114.3],f=[-206.1,-113.4],g=[-177.2,-112],h=[-179.1,-96.8]
export const jazmin=[
 {id:'gil-balaustre',source:'F1089',plot:1089,a:b,b:a,...ends,reserve:9.362,
   entries:[{...gate(8.421,1.198,1.526,milk,.139),pad:[1.264,'#d7c8b3',.014]},
     {...gate(16.091,3.126,1.412,milk,.226),pad:[2.732,'#d8cbbc',.019]}],
   piers:[globe(.174),globe(7.637),globe(9.204),globe(14.364,1.544),globe(17.823,1.575)],
   boxes:[[6.834,.184,.593,.206,'#958679',-.021,'rejilla']],
   vines:[[1.713,6.771,.782,'#df4d7b',.281]],
   trees:[[2.882,8.739,5.388,'orchard',1.117]],specimens:[[3.783,2.525,2.683,'olivo',1.142]],
   clipped:[hedge(.059,1.121,1.822)],beds:[['#7c9348',[.115,.296],[6.033,.239],[6.241,13.486],[.152,13.493]]]},
 {id:'gil-balaustre-lado',source:'F1089',plot:1089,a,b:[-281.1,-102.3],...ends,
   piers:[globe(7.247,1.368),globe(14.735,1.412)],reserve:.806,
   clipped:[hedge(9.413,14.669,1.747)]},
 wall(1089,[-262.1,-101.3],b,{clipped:[hedge(4.874,14.746,2.168)]}),
 {id:'gil-9',source:'F1090',plot:1090,a:c,b,wall:[.711,.17,red,'viejo'],top:pair,
   entries:[{...gate(7.548,3.017,1.414,milk),sections:1,pad:[8.773,'#d1ba98',.027,'ceramica']}],
   piers:[[5.853,.36,1.694,red,milk,'tiesto'],[9.24,.348,1.687,red,milk,'tiesto']],
   numbers:[[5.799,1.447,9,.122,black,milk]],reserve:7.457,
   specimens:[[4.573,.881,2.019,'suelta',.763],[2.136,.772,1.853,'pala'],[5.626,.842,2.022,'huevo',.533]],
   beds:[['#c4b498',[.047,.082],[8.65,.113],[8.709,8.867],[.063,8.843]]]},
 {id:'gil-7',source:'F1091',plot:1091,a:d,b:c,wall:[.694,.19,milk,'viejo'],top:pair,
   entries:[{...gate(1.742,2.729,1.407),sections:2,pad:[8.876,'#daa279',.043,'ceramica']}],
   piers:[[.218,.321,1.698,milk,milk,'tiesto'],[3.295,.376,1.671,milk,milk,'tiesto']],
   boxes:[[3.228,1.063,.239,.278,black,-.07,'correo']],numbers:[[3.393,1.372,7,.124,blue,milk]],reserve:7.622,
   carports:[[1.637,5.328,2.859,3.061,2.246,.209,'canvas','#f8e6ab']],
   umbrellas:[[1.326,2.322,2.543,1.312,'#f0e2c6']],
   specimens:[[2.79,4.809,2.061,'huevo',.48],[.963,8.751,3.472,'bandejas',1.177],[4.122,.927,1.434,'pala']],
   beds:[['#c78959',[.075,.102],[7.81,.105],[7.79,6.886],[.061,9.021]]]},
 wall(1091,[-241.7,-105.7],d,{wall:[1.617,.153,'#f2dfbe']}),
 {id:'gil-5',source:'F1092',plot:1092,a:e,b:d,wall:[.414,.183,sand,'viejo'],top:[1.223,'barras',black,1.827],
   stiles:[2.194,black,.058],entries:[{...gate(8.614,1.083,1.719,black,.153),apron:[.535,black],pad:[1.711,'#c7af94',.023]},
     {...gate(16.735,2.946,1.613),sections:2,apron:[.593,black],pad:[2.288,'#b99f8b',.016]}],
   piers:[iron(7.885,.35),iron(9.332),iron(15.083),iron(18.41,.349)],
   bands:[[.016,7.939,.408,.297,black,.098,.051],[9.196,15.11,.409,.296,black,.098,.051]],
   boxes:[[7.864,1.008,.158,.437,'#cdc7c2',-.031,'caja'],[9.85,.878,.309,.324,black,-.048,'correo'],
     [9.363,1.061,.12,.537,'#dcd0ba',-.018,'chapa']],
   numbers:[[9.362,1.222,5,.127,black,milk,-.052]],reserve:8.153,
   clipped:[hedge(.075,7.659,1.816),hedge(9.531,14.947,1.82)],
   specimens:[[6.641,.693,1.933,'pala'],[12.113,1.117,2.037,'suelta',.86]],
   beds:[['#cbb195',[.173,.21],[7.411,.199],[6.91,12.836],[.192,12.181]]]},
 wall(1092,[-222.7,-99.2],e,{wall:[1.596,.162,milk],top:[.413,'ondas',milk,.282]}),
 {id:'gil-tablones',plot:1093,source:'F1093',a:f,b:e,...lawn,reserve:11.876,
   entries:[{...gate(5.193,1.142,1.674),pad:[1.416,path,.034]}],
   piers:[[4.472,.292,1.733,milk,milk],[5.918,.306,1.746,milk,milk]],
   clipped:[hedge(.034,4.282,2.063),hedge(6.205,16.391,1.886)],
   specimens:[[1.663,2.316,4.883,'suelta',1.623],[2.168,10.05,3.899,'olivo',1.852]],
   beds:[['#79904b',[.109,.116],[4.38,.202],[4.317,11.548],[.098,11.049]],
    [path,[2.666,1.244],[5.758,1.254],[5.798,10.813],[2.69,10.771]]]},
 // The hedge between the two gardens is already present except for
 // this last short stretch at the street end.
 wall(1093,f,[-206.12,-110.7],{...lawn,clipped:[hedge(.121,2.609,1.901)]}),
 {id:'gil-camino',plot:1094,source:'6am',a:g,b:f,...lawn,reserve:13.193,
   entries:[{...gate(12.991,1.239,1.72),pad:[1.463,path,.031]}],
   piers:[[12.199,.314,1.741,milk,milk],[13.783,.319,1.734,milk,milk]],
   clipped:[hedge(.086,1.047,2.234),hedge(14.049,16.857,1.916),hedge(23.302,28.733,1.959)],
   specimens:[[6.459,2.817,3.058,'olivo',1.479],[4.753,11.923,4.683,'suelta',2.073],[26.707,7.768,4.766,'suelta',1.831]],
   beds:[['#779446',[.279,.123],[28.791,.151],[28.556,14.826],[1.931,14.847]],
    [path,[10.257,1.196],[13.683,1.197],[13.431,10.71],[10.322,10.69]]]},
 {id:'gil-lacorte',plot:1094,source:'6ap',a:h,b:g,wall:[.681,.214,'#e2cbab','tosca'],bond:1.074,
   entries:[{...gate(7.924,1.233,1.727,milk),recess:.251,iron:'filigrana',shield:[.018,1.699,'#41352a'],returns:['viejo',milk,.188,2.12],pad:[11.204,'#cf9a73',.043,'ceramica']}],
   piers:[[7.117,.381,2.089,milk,milk],[8.736,.386,2.087,milk,milk],[15.173,.239,2.164,'#dfd0be']],
   numbers:[[8.741,1.114,56,.106,milk,'#63707b']],
   soldier:[[.015,6.963,.655],[8.917,15.124,.655]],
   clipped:[[.051,7.305,.066,2.291,.769,.731],[8.576,15.183,.041,2.226,.832,.736]],reserve:11.138,
   beds:[['#eed5b1',[7.226,.587],[8.602,.587],[8.603,11.172],[7.224,11.172]]]}
]
