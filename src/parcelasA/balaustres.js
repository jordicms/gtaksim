// The white balustrade steps down at the front of number 14. The
// wicket belongs to the lower section, not to the hedge around the bend.
const white='#fbfbf4',stone='#decdb0',cap='#f7eedc',pale='#fff9eb'
const section=(h=1.008)=>({wall:[h,.206,stone,'tosca',cap],top:[.749,'balaustre',pale,1.108],bond:1.393})
const post=(u,h=1.943)=>[u,.222,h,pale,cap]
const ball=(u,h=2.074)=>[u,.293,h,white,white,'bola']
const panel={wall:[.519,.161,white],top:[1.425,'lamasBlancas',white,1.607],stiles:[1.662,white,.049]}
const a=[-325.8,-73.3],breakAt=[-315.469,-72.682],b=[-307.4,-72.2],corner=[-288.5,-71.1]
const main={plot:1143,reserve:10.47}
const lee={plot:1164,reserve:11.981}
export const balaustres=[
 {...main,id:'balaustre-vuelta',source:'6e',a:[-322.7,-98.6],b:a,
    wall:[1.148,.201,stone,'tosca',cap],top:[.646,'balaustre',pale,1.121],reserve:3.159,
    piers:[post(.164),post(4.48),post(8.592),post(12.668),post(16.889),post(21.291)],
    clipped:[[.119,8.883,.153,2.284,.761],[8.777,18.384,.181,2.231,.826],[18.321,25.342,.15,2.083,.707]],
    trees:[[5.748,1.438,7.161,'pine',1.148],[9.629,2.573,4.946,'orchard',1.225]]},
 {...main,id:'balaustre-piedra',source:'6r',a,b:breakAt,...section(),
    piers:[post(.119),post(3.564),post(6.983),post(10.301)],
    clipped:[[.219,10.218,.195,2.213,.689]],
    trees:[[5.815,5.104,9.247,'orchard',1.588],[3.154,9.021,5.066,'orchard',1.124]],
    specimens:[[1.683,3.664,6.218,'suelta',3.607],[5.534,3.822,6.92,'copa',3.092],[9.31,5.128,8.616,'suelta',3.468],
      [7.771,6.56,2.065,'pala',.754],[8.159,9.318,4.55,'ramas',1.446],[6.523,11.774,1.725,'yuca',1.021]],
    araucarias:[[10.234,24.017,11.175,3.202]],palms:[[4.271,15.791,8.241,.623]],
    beds:[['#c4b8a4',[12.924,.117],[13.894,.117],[13.578,3.482],[12.31,6.027],[11.226,9.173],[10.978,11.61],
       [10.513,13.855],[9.527,13.789],[10.054,11.502],[10.271,9.002],[11.308,5.846],[12.551,3.156]]]},
 {...main,id:'balaustre-14',source:'6x',a:breakAt,b,...section(.883),
    piers:[post(2.694,1.812),post(3.974,1.836),post(7.938,1.846)],
    entries:[{u:3.334,w:1.059,leaf:'calada',iron:'lancetas',h:1.364,c:white,recess:.149,
      apron:[.359,pale],shield:[.324,1.34,white],pad:[2.744,'#dcd0bc',.017]}],
    clipped:[[.014,2.79,.187,2.229,.921],[3.91,8.023,.211,2.234,.958]],
    numbers:[[3.976,1.058,14,.109,'#15366a',white]],boxes:[[2.701,1.034,.149,.073,'#cbc7bd',-.036,'correo']],
    specimens:[[4.914,3.726,3.434,'yuca',1.365],[5.781,7.237,4.478,'copa',2.129],
      [1.052,7.175,1.149,'huevo',.63],[5.281,4.91,2.093,'pala',1.266],[7.09,12.129,4.802,'bandejas',1.514]],
    palms:[[2.194,9.826,7.429,.865]]},
 {...lee,id:'lamas-12',source:'6w',a:b,b:corner,...panel,barePiers:true,reserve:14.42,
    entries:[{u:1.996,w:1.058,leaf:'lamasBlancas',h:1.622,c:white,back:white,recess:.112,pad:[6.718,'#bd9885',.018,'ceramica']},
      {u:4.492,w:3.696,leaf:'lamasBlancas',h:1.624,c:white,back:white,recess:.121,
       sections:1,repeat:3,handle:false,pad:[9.276,'#c89e8c',.015,'ceramica']}],
    piers:[ball(.146),ball(1.314),[2.585,.12,1.657,white],ball(6.49),ball(11.57),ball(16.499),ball(18.756)],
    boxes:[[.774,.397,.296,.078,'#989994',-.032,'correo'],[.772,.086,.298,.188,'#999a98',-.027,'rejilla'],
      [17.706,1.376,.397,.469,white,-.074,'caja'],[18.337,1.627,.391,.392,white,-.084,'caja'],
      [18.345,1.172,.414,.429,white,-.063,'caja']],
    numbers:[[2.585,1.417,12,.129,'#533f34',white,-.046]],
    araucarias:[[7.673,5.472,11.678,2.323]],
    trees:[[12.633,3.516,10.414,'pine',1.326],[14.983,4.257,11.378,'pine',1.211]],
    specimens:[[14.075,8.327,2.739,'pala',1.092],[12.47,11.81,1.376,'huevo',.687]],
    beds:[['#bb8571',[1.201,.083],[6.522,.083],[6.102,11.577],[4.176,14.659],[2.473,19.732],[.039,18.461]],
      ['#dac2a0',[4.321,11.502],[12.265,13.541],[14.142,17.425],[9.277,18.197],[4.229,16.91]]]},
 {...lee,id:'lamas-frai',source:'6v',a:corner,b:[-284.5,-105],...panel,reserve:3.019,
    wall:[.689,.168,white],top:[1.327,'lamasBlancas','#f5f4ed',1.406],
    piers:[ball(5.641),ball(10.451),ball(14.55),ball(19.153),ball(23.945),ball(29.139),ball(33.948)],
    palms:[[17.241,2.009,11.658,.463],[20.331,2.078,12.427,.427]],
    specimens:[[4.614,3.01,2.496,'yuca',1.057],[11.916,4.802,3.439,'suelta',1.663]]}
]
