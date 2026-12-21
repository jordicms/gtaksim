import {gate,hedge} from '../parcelasA/lindes.js'
import {piers,screen} from './perimetros.js'

const bronze='#615947',clay='#b8724c',white='#fffdf7',stone='#d0baa2',dark='#363934'
const paving='#d5c7ae',earth='#a48271',line='#e3c9b0',cement='#9c9081'
const rect=(l,r,s,v,c)=>[c,[l,s],[r,s],[r,v],[l,v]]
// The surface and lines share the existing ground. The mesh belongs
// to the same physical spans, including the door on Oceania.
const field=[
 rect(.074,14.206,.134,29.872,cement),
 rect(1.373,12.667,3.019,27.243,earth),
 ...[1.547,2.896,11.132,12.489].map(u=>rect(u-.057,u+.057,3.141,27.101,line)),
 ...[3.209,27.031].map(d=>rect(1.49,12.543,d-.068,d+.068,line)),
 ...[8.734,21.525].map(d=>rect(2.893,11.112,d-.057,d+.057,line)),
 rect(6.953,7.069,8.736,21.529,line)]
const mesh={wall:[.146,.093,'#948274'],top:[3.436,'tenis',bronze,2.571],
  stiles:[3.091,bronze,.064],noRim:true}
const north=[-511.7,-317.1],south=[-516.2,-252.3],a=[-513.42,-291.43],b=[-514.4,-277.17]
const c=[-484.37,-275.105],d=[-483.39,-289.365]
const grey='#888374'
const leaf=(u,col=white,mat='lisa',depth=8,h=1.592,w=1.044)=>gate(u,w,h,col,mat,.152,{pad:[depth,paving],pull:[.801,bronze]})
const car=(u,w,depth,col=white,mat='lamasBlancas',h=1.685)=>gate(u,w,h,col,mat,.136,{pad:[depth,paving],scribed:true,handle:false})
const ring={wall:[.865,.223,stone,'tosca',paving],top:[.619,'puntas',dark,1.779],pierFinish:'tosca'}
const keep=yard=>({yard,keepKerb:true,reserve:8.245})
const split=[-512.62,-303.67],other=[-515.28,-264.552]
const brick={wall:[1.547,.231,clay,'ladrillo',earth],pierFinish:'ladrillo'}
const side={wall:[1.65,.208,white],noRim:true}

export const pistaOceania=[
 // Two detached pairs, oriented towards Oceania. The court separates
 // the end walls. The two common boundaries are inside cadastral 6253.
 {id:'oceania-roja',plot:6253,source:'33ax',a:north,b:split,...keep(22534),...brick,
   piers:piers([.219,3.43,8.034,9.614,13.114],grey,1.773,.369),
   entries:[car(1.823,2.793,10.155,dark,'liston',1.759),leaf(8.832,dark,'liston',7.834,1.732)],
   trees:[[5.635,2.79,4.355,'copa',1.197],[11.523,2.378,4.473,'copa',.904]],
   ...screen([[3.612,7.861],[9.788,13.222]],2.017,.732,.252,1.261)},
 {id:'oceania-clara',plot:6253,source:'33f',a:split,b:a,...keep(22537),...side,
   piers:piers([.22,1.773,5.972,9.111,12.04],white,1.757,.356),
   entries:[leaf(.985,white,'liston'),car(3.873,3.753,7.748,white,'lisa')],
   ...screen([[6.421,12.231]],2.621,.827,.208,1.317),trees:[[8.975,4.571,4.793,'copa',1.074]]},
 {id:'pista-entrada',plot:6253,source:'33g',a,b,...mesh,reserve:30.201,beds:field,
   entries:[gate(7.382,1.268,2.017,bronze,'tenis',.049,{strut:bronze,mid:[1.014,.042,bronze]})],
   panels:[[7.382,1.267,1.511,2.04,'tenis',bronze,.017]],beams:[[6.746,.078,2.795,1.546,.035,.078,bronze],
     [7.382,1.396,2.054,.064,.046,.069,bronze],[7.382,1.34,3.546,.067,.042,.071,bronze]]},
 {id:'pista-red',plot:6253,source:'33g',a:[-498.398,-289.479],b:[-499.235,-277.305],
   wall:[0,.058,bronze],top:[.961,'tenis',dark,1.017],noRim:true,
   piers:piers([.046,12.146],bronze,1.097,.082),
   bands:[[.047,12.147,.915,.057,white,-.007,.065]]},
 {id:'pista-verde',plot:6253,source:'33g',a:b,b:c,...mesh,...screen([[.059,29.954]],2.39,.718,-.822,-.111)},
 {id:'pista-fondo',plot:6253,source:'33g',a:c,b:d,...mesh,...screen([[.212,13.667]],2.163,.561,-.583,-.048)},
 {id:'pista-blanca',plot:6253,source:'33g',a:d,b:a,...mesh,...screen([[.224,29.118]],2.006,.487,-.566,.071)},
 {id:'oceania-balaustre',plot:6253,source:'33h',a:b,b:other,...keep(22541),...ring,
   top:[.683,'balaustre',white,1.399],piers:piers([.243,4.254,7.111,8.812,10.838,12.398],stone,1.718,.411,paving),
   entries:[car(2.244,3.516,7.731,white,'lisa'),leaf(7.971,white,'lisa')],
   ...screen([[4.56,6.901]],1.677,.637,.385,.348),trees:[[5.65,3.371,4.161,'copa',1.072]]},
 {id:'oceania-hierro',plot:6253,source:'33j',a:other,b:south,...keep(22543),...ring,
   piers:piers([.234,1.938,5.335,9.171,12.073],stone,1.684,.445,paving),
   entries:[leaf(1.073,dark,'puntas',7.346,1.465),car(7.243,3.337,9.122,dark,'puntas',1.512)],
   trees:[[3.346,2.391,4.482,'copa',1.059],[10.688,4.492,4.167,'copa',.995]]},
 // Between gardens the survey has two short end lines facing one
 // another. Join divider 2835 at the end of its first hedge.
 {id:'pista-paso',plot:6253,source:'33j',a:south,b:[-507.02,-251.67],wall:[1.62,.178,white,'sillar']},
 hedge('pista-jaume-uno',6253,'33ao',[-461.75,-248.67],[-456,-248.3],1.865,.446),
 hedge('pista-jaume-dos',6253,'33x',[-466.99,-314.07],[-461.3,-313.7],1.807,.461)
]
