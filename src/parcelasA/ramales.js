// Two little courts along Mossén Escoin. The edges around each bend
// follow the CP inflections. The short sections at the back turn into
// PARTY walls. The passage and the asphalt between plots stay outside.
const white='#fffcf6',cream='#f8f6e8',grey='#b1aea6',dark='#343334',tile='#d4c8b3'
const post=(u,h=1.928,w=.311,end)=>[u,w,h,white,cream,end]
const radial={wall:[.984,.168,cream,'viejo'],top:[.781,'aspas',white,.525]}
const knot={wall:[.911,.174,cream,'viejo'],top:[.949,'entrelazo',white,.602]}
const cross={wall:[.897,.165,white,'viejo'],top:[.836,'cruces',white,.558]}
const low=[1.77,.16,white,'viejo']
const fence={wall:[.637,.177,white,null,cream]}
const wicket=u=>({u,w:1.027,leaf:'nervios',h:1.847,c:white,back:white,recess:.092})
const rails=u=>({u,w:1.039,h:1.921,c:white,leaf:'calada',iron:'listones',recess:.13})
const a={plot:1144,source:'F1144'},b={plot:1145,source:'F1145'},c={plot:1146,source:'F1146'}
const d={plot:1147,source:'F1147'},e={plot:1148,source:'F1148'},f={plot:1149,source:'F1149'}
const g={plot:1150,source:'F1150'},h={plot:1151,source:'F1151'}
const corner=(s,id,profile,...pts)=>pts.slice(1).map((b,j)=>({...s,id:id+'-'+j,a:pts[j],b,...profile}))
const m=[-320.5,-116],n=[-320,-119.2],p=[-309.6,-123],q=[-306.4,-115.1]
const r=[-295.5,-119.5],s=[-299.6,-129.4],t=[-314.3,-124.1],v=[-318.7,-126.3]
const w=[-317.2,-138.9],x=[-314.8,-159.4],y=[-303.9,-163.6],z=[-300.6,-156.1]
const k=[-299.2,-156.6],u=[-295.3,-171.9],turn=[-313.7,-169.4],last=[-308.6,-166.7]
export const ramales=[
 {...a,id:'escoin-24',a:m,b:[-322.7,-98.6],...knot,reserve:7.731,
   entries:[{...wicket(8.754),leaf:'lisa',pad:[4.359,tile,.023]}],piers:[post(8.037,1.906,.383),post(9.484,1.914,.419),post(17.42)],
   numbers:[[9.475,1.599,24,.135,white,dark]],boxes:[[8.057,1.345,.228,.292,dark,-.079,'oval'],[9.462,1.168,.288,.062,dark,-.034,'correo']],
   clipped:[[.023,7.835,.219,2.139,.731],[9.827,17.332,.188,2.067,.75]],
   palms:[[12.98,3.951,8.981,.621]],araucarias:[[15.63,6.311,9.118,2.17]],specimens:[[11.483,2.716,3.847,'pala']]},
 ...corner(a,'escoin-24-giro',knot,n,[-320.5,-118.3],[-320.6,-117.4],[-320.4,-116.6],m),
 {...a,id:'escoin-24-paso',a:p,b:n,...knot,clipped:[[.143,10.691,.223,2.038,.56]],
   piers:[post(.156),post(5.962),post(10.937)],reserve:2.39},
 {...a,id:'escoin-24-lado',a:[-307.1,-116.9],b:p,...knot,piers:[post(.144,1.881)]},
 // The near roof ends at the plot. A second canopy in F1145 projects
 // into the parking area beyond the CP, which is not extended here.
 {...b,id:'escoin-faroles',a:r,b:q,wall:[1.692,.189,white,'viejo'],
   louvres:[1.672,.591,7,grey,'#777a76',3.31],
   piers:[post(.082,2.234,.163),post(3.045,2.232,.244),post(4.541,2.234,.271),post(7.23,2.238,.167)],
   entries:[{u:3.794,w:1.244,leaf:'lamasBlancas',c:'#dbdcd7',back:'#dddcd6',h:1.936,lanterns:1.036,
     handle:false,pull:[-.349,dark,.811,.407],canopy:[white,2.371,2.334,.524],recess:.186,pad:[1.969,'#d0c6b8',.027]}],
   boxes:[[2.517,1.046,.23,.302,dark,-.09,'correo']],reserve:3.084,bands:[[2.858,4.741,2.184,.116,white,.016,.143]]},
 {...b,id:'escoin-lamas-trasera',source:'6y',a:[-284.5,-105],b:[-282,-125.2],wall:[1.844,.195,white],
   palms:[[4.849,2.012,8.192,.463]],specimens:[[13.017,2.336,3.536,'yuca']],reserve:1.702},
 {...c,id:'escoin-seto-20',a:s,b:[-298.116,-125.814],wall:[.173,.157,white],
   clipped:[[.026,3.966,.024,2.253,.846,.141]],reserve:3.375},
 {...c,id:'escoin-20',a:[-298.116,-125.814],b:r,wall:[1.864,.191,white],reserve:3.427,
   clipped:[[1.534,2.036,.167,2.347,.498]],
   entries:[{...wicket(.888),pad:[3.07,'#b1a295',.031]},{u:4.306,w:4.563}],
   piers:[post(.197,1.81,.36),post(1.586,1.803,.36)],
   numbers:[[1.373,1.749,20,.103,white,grey,-.109]],boxes:[[.206,1.203,.251,.264,cream,-.069,'correo']],
   specimens:[[1.831,.314,1.472,'yuca']],
   beds:[['#a3a29d',[1.941,.07],[6.71,.07],[6.828,5.471],[2.122,5.471]]]},
 {...c,id:'escoin-fondo-20',a:[-292.2,-126.1],b:[-290.4,-121.7],wall:[2.239,.148,cream,'viejo']},
 {...c,id:'escoin-fondo-20-lado',a:[-290.4,-121.7],b:[-294.9,-119.8],wall:[2.246,.143,cream,'viejo']},
 {...c,id:'escoin-trasera-20',source:'6y',a:[-282,-125.2],b:[-280.6,-136.2],wall:[1.842,.184,white],
   trees:[[5.385,3.764,6.377,'orchard',1.148]],clipped:[[.256,10.741,.081,2.083,.69]]},
 // Only one divider on this shared boundary, including the first 2.6 m
 // which face the side of the wicket in F1146.
 {...d,id:'escoin-separacion',source:'F1146',a:s,b:[-302.4,-136.7],...radial,
   mesh:['tenis',white,.006,.914,.813],boxes:[[.617,.256,.52,.279,dark,-.017,'rejilla']]},
 {...d,id:'escoin-aspas',a:t,b:s,...radial,reserve:2.634,
   piers:[post(3.315,1.821,.286,'farolClaro'),post(4.751),post(10.093),post(15.447)],
   entries:[{...wicket(4.047),w:1.142,leaf:'lamasBlancas',iron:'ventilada',h:1.662,pad:[2.434,tile,.018]}],
   mesh:['tenis',white,0,.948,1.094],boxes:[[1.225,.285,.539,.251,dark,-.021,'rejilla']]},
 ...corner(d,'escoin-aspas-giro',radial,v,[-318.5,-125.2],[-318,-124.5],[-317.3,-124.2],[-316.3,-124],t),
 {...d,id:'escoin-aspas-largo',a:w,b:v,...radial,piers:[post(4.019),post(8.791),post(12.582)],
   mesh:['tenis',white,.007,.923,.949],specimens:[[8.264,1.375,2.916,'yuca'],[1.23,1.793,3.129,'bandejas',1.327]],reserve:3.848},
 // The second court. The porch and brick path are visible in F1148,
 // the exact height of the screen and width of its opening are inferred.
 {...e,id:'escoin-jardin',a:x,b:w,...cross,reserve:7.047,
   piers:[post(5.947),post(7.463),post(16.658)],entries:[{...wicket(6.711),w:1.181,pad:[4.331,'#c7bfad',.013,'tosca']}],
   clipped:[[.084,5.737,.17,2.061,.692],[7.661,20.513,.121,2.266,.748]],
   trees:[[12.251,2.977,10.493,'pine',1.081]],palms:[[15.743,6.546,8.511,.811]],
   specimens:[[14.461,1.516,4.093,'suelta',1.898],[18.226,4.819,3.938,'olivo',1.396],[8.494,3.721,1.331,'pala']],
   beds:[['#b97f65',[5.366,4.007],[7.918,5.394],[6.278,8.581],[3.731,7.168]]]},
 {...e,id:'escoin-porche-lateral',a:y,b:x,...cross,piers:[post(.177),post(6.01)],reserve:2.218,
   clipped:[[.334,11.488,.183,2.249,.724]]},
 {...e,id:'escoin-porche-fondo',a:z,b:y,...cross,clipped:[[2.419,8.046,.176,2.187,.67]]},
 {...e,id:'escoin-porche-empalme',a:k,b:z,...cross},
 {...e,id:'escoin-separacion-piscina',a:[-295.4,-146.7],b:k,wall:[1.352,.166,cream],clipped:[[.187,10.493,.142,1.87,.69]]},
 {...f,id:'escoin-cruces',a:[-293.8,-158.4],b:k,...cross,reserve:2.989,
   piers:[post(1.217,1.791,.291),post(2.559,1.794,.303)],entries:[{...rails(1.89),pad:[2.194,'#ddb9a0',.064]}],
   boxes:[[1.171,1.483,.136,.174,'#a34137',-.075,'caja'],[3.274,.189,.741,.329,dark,-.05,'rejilla']],
   specimens:[[5.136,1.702,4.072,'copa',1.497]]},
 {...f,id:'escoin-cruces-izquierda',a:[-285.5,-162.6],b:[-289.8,-160],...cross,reserve:1.536,
   entries:[{...rails(3.147),pad:[1.687,'#b7b1a4',.021]}],
   piers:[post(2.474),post(3.821,1.873,.329,'bola')],boxes:[[3.856,1.245,.203,.279,white,-.056,'correo'],[2.114,1.136,.247,.251,dark,-.024,'oval']]},
 ...corner(f,'escoin-cruces-retorno',{wall:low},[-287.6,-167.1],[-286.5,-164.8],[-285.5,-162.6]),
 {...f,id:'escoin-cubierto',a:[-292.6,-165.5],b:[-290.6,-160.8],wall:[0,.16],
   beds:[['#999791',[.071,.021],[5.054,.021],[5.157,4.768],[.078,4.824]]]},
 {...g,id:'escoin-fondo-izquierdo',a:[-292.6,-165.5],b:[-287.6,-167.1],wall:[2.212,.16,cream],
   steps:[4.579,1.343,3.588,.298,3,.134,5.183]},
 {...g,id:'escoin-escalones',a:u,b:[-292.6,-165.5],...cross,piers:[post(4.727),post(6.081)],
   entries:[{...rails(5.414),pad:[2.628,'#d3b798',.034]}],clipped:[[.052,4.354,.192,2.084,.72]],reserve:2.862,
   beds:[['#cabaa0',[5.791,.157],[6.53,7.735],[5.381,7.704],[4.613,.373]]]},
 {...g,id:'escoin-separacion-norte',a:[-297.9,-178.8],b:u,wall:[1.477,.173,cream],clipped:[[.126,6.871,.179,1.844,.611]]},
 {...h,id:'escoin-palilleria',a:last,b:u,...fence,piers:[post(2.737,1.831,.281,'farolClaro'),post(7.583),post(11.48),post(12.946)],
   bands:[[.006,11.38,1.757,.07,white,.012,.097],[13.07,14.267,1.757,.07,white,.012,.097]],
   entries:[{...wicket(12.226),w:1.136}],reserve:2.899,
   boxes:[[6.775,.227,.477,.183,dark,-.018,'rejilla']],
   slats:[[.026,2.684,.712,1.058,17,white,.096,.092],[2.811,11.408,.712,1.058,55,white,.096,.092],
     [13.026,14.24,.712,1.058,8,white,.096,.092]],
   canvas:[[.117,2.781,2,white,1.766,.019,'tenis',white]],
   specimens:[[9.827,.963,2.097,'pala']]},
 ...corner(h,'escoin-palilleria-giro',radial,turn,[-313.5,-168],[-312.5,-166.7],[-311.4,-166.2],[-310.1,-166.3],last),
 {...h,id:'escoin-palilleria-larga',a:[-312.117,-180],b:turn,...fence,piers:[post(3.817),post(7.647),post(10.506)],
   slats:[[.022,10.571,.713,1.09,67,white,.104,.096]],bands:[[.01,10.582,1.741,.074,white,.012,.096]],reserve:2.237,clipped:[[.07,8.564,.223,1.92,.767]]}
]
