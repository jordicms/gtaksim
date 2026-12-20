// Capri. Four bays on the high wing, then a lower run ending at the
// pharmacy. Align the slab edges across the cadastral break at -252.4.
const white='#fbfaf3',mint='#a6cba8',iron='#363737',brick='#bc7353'
const chalk={tone:white,plain:true,ground:[],roofTone:'#ddd8cd'}
const wall={...chalk,align:[-252.4,-77.4]}
const tower={...wall,tone:mint}
const glass=(t,w=1.714,c='vidrio',lo=.932,hi=2.225,guard)=>[t,w,c,lo,hi,'#f9f8f2',guard]
const entry=(t,w,c='nogal')=>glass(t,w,c,.025,2.411)
const store=(t,w)=>glass(t,w,'mate',.777,2.436)
const grille=(t,w=1.666,g='barras')=>glass(t,w,'media',.993,2.28,g)
const slot=(i,n,t,w,c)=>glass((i+t)/n,w,c,.18,2.473)
const run=(count,shades,canopy)=>({
 count,shape:[[0,1.577],[.628,2.721],[1,1.577]],stagger:[[0,1.684],[1,1.684]],
 lip:.262,height:.98,edge:mint,rail:iron,walls:[1.521,brick,'ladrillo'],shades,canopy
})
const openings=pattern=>Array.from({length:pattern.length},(_,j)=>{
 const n=pattern.length
 return [slot(j,n,.321,1.799,pattern[j]),slot(j,n,.725,1.679,'media')]
}).flat()
const farSide=count=>({
 ...wall,upper:Array.from({length:count},(_,i)=>[
  glass((i+.129)/count,.817,'media',1.375,2.146,'barras'),
  [(i+.354)/count,.881,'galeria',.041,2.339,i===1||i===6?'#6995bc':'#f9f8f2'],
  glass((i+.754)/count,1.364,'media',1.101,2.159,'barras')
 ]).flat(),
 terraces:[{count:1,shape:[[0,1.208],[1,1.208]],edge:mint,rail:iron,lip:.176,cap:false}]
})
const stair=(n,width)=>({
 ...tower,
 patches:Array.from({length:n},(_,i)=>[.5,width,2.342+i*1.537,1.136,'#dddad1','cuadro']),
 ledges:Array.from({length:n},(_,i)=>[.5,width+.113,2.272+i*1.537,.089,.073,white])
})
const frontHigh={
 ...wall,upper:openings(['vidrio','media','vidrio','cerrada']),
 terraces:[run(4,[[2,2,1.98,2.435],[1,3,.872,2.968],[3,4,1.557,2.442,.047,.573]],[[.906,4,5,.587,2.693]])],
 ground:[grille(.083,1.74),entry(.155,.892,'lacado'),grille(.218,1.067),entry(.296,1.071,'tijera'),grille(.384,1.388),
  grille(.489,1.682,'tijera'),glass(.586,1.356,'vitrinas',.103,2.515),grille(.682,1.19),entry(.75,.904),grille(.844,1.922),grille(.953,1.45)]
}
const frontLow={
 ...wall,upper:openings(['vidrio','media','vidrio','cerrada','vidrio','media','vidrio','cerrada','media','vidrio']),
 terraces:[run(10,[[1,1,1.979,2.552,.044,.74],[0,2,.867,2.751],[7,1,1.82,2.73],[9,4,1.55,2.407]],
   [[0,2.41,4,.529,2.486],[2.415,6.037,6,.558,2.512]])],
 ground:[grille(.025,1.815),entry(.066,1.103),grille(.088,.877),entry(.12,1.429,'carbon'),store(.158,.97),store(.198,2.142),store(.242,.921),
  store(.284,1.177),entry(.319,1.247,'lacado'),store(.356,1.238),store(.405,1.636),store(.464,2.584),
  store(.53,2.478),store(.584,1.264),entry(.63,1.945,'persiana'),grille(.708,1.604),
  grille(.764,1.597),grille(.842,1.636),glass(.973,2.036,'vitrinas',.679,2.213)],
 machines:[[.087,5.118,.643],[.212,8.376,.567],[.352,11.602,.655],[.703,5.337,.642],[.882,8.492,.681]]
}
const east={
 ...wall,
 terraces:[{span:[.015,.549],edge:mint,rail:iron,lip:.262,shape:[[0,1.46],[1,1.46]],cover:{0:{2:'galeria',4:'galeria'}}}],
 upper:[glass(.286,2.619,'media',.158,2.418),glass(.781,1.285,'cerrada',.916,2.231)],
 ground:[glass(.839,1.658,'vitrinas',.69,2.327)],
 ledges:[[.322,4.571,2.796,.184,1.062,mint]]
}
const machine={...chalk,storeys:[1,1.663],roofTone:'#b77252'}
export const capri=[
 [114,0,'-252.4,-77.4/-276.8,-78.6/9','6at',frontHigh],
 [114,1,'-276.8,-78.6/-276.4,-85.8/9','6bn',{...wall,upper:[glass(.286,1.347,'cerrada',.981,2.316)],pipes:[.641],strips:[[.977,.241,'#e4ac8b','ladrillo']]}],
 [114,2,'-276.4,-85.8/-271.9,-85.5/9','6y',wall],
 [114,3,'-271.9,-85.5/-252,-84.5/9','6bm',farSide(4)],
 [114,4,'-252,-84.5/-252.4,-77.4/9','F1095',{...wall,upper:[glass(.495,2.035,'media',.27,2.362)],rails:[[.464,3.376,1.162,'barras',iron,5,8]]}],
 [110,0,'-191.9,-74.4/-252.4,-77.4/5','6ar',frontLow],
 [110,1,'-252.4,-77.4/-252,-84.5/5','6at',wall],
 [110,2,'-252,-84.5/-196.3,-81.7/5','6bm',{...farSide(10),dado:['#e4dfd6',.318],ground:[grille(.676,.907),grille(.771,1.083),grille(.882,1.231),grille(.942,1.291)]}],
 [110,3,'-196.3,-81.7/-191.5,-81.5/5','6bg',wall],
 [110,4,'-191.5,-81.5/-191.9,-74.4/5','6bc',east],
 [108,0,'-191.5,-81.5/-196.3,-81.7/6','6bc',tower],
 [108,1,'-196.3,-81.7/-196.2,-82.9/6','6bg',tower],
 [108,2,'-196.2,-82.9/-196.1,-84/6','6bg',tower],
 [108,3,'-196.1,-84/-191.4,-83.7/6','6bg',tower],
 [108,4,'-191.4,-83.7/-191.5,-81.5/6','6be',{...stair(9,1.755),storeys:[6,16.734],ground:[entry(.51,1.708,'galeria')],
  hoods:[[.5,2.386,2.474,1.285,.176,'#416c52']],piers:[.085,.915]}],
 [109,0,'-189.3,-64.8/-193.3,-65/1','6bd',machine],
 [109,1,'-193.3,-65/-193.2,-67/1','6bd',{...machine,patches:[[.53,.839,.999,.259,'#948c82','rejilla']]}],
 [109,2,'-193.2,-67/-189.2,-66.8/1','6bd',{...machine,ground:[glass(.729,.963,'nogal',.012,1.553)]}],
 [109,3,'-189.2,-66.8/-189.3,-64.8/1','6be',{...machine,patches:[[.332,.813,1.121,.132,'#948c82','rejilla']]}],
 [113,0,'-271.9,-85.5/-276.4,-85.8/10','6bn',tower],
 [113,1,'-276.4,-85.8/-276.3,-88.3/10','6bn',stair(17,1.797)],
 [113,2,'-276.3,-88.3/-274.3,-88.2/10','6y',tower],
 [113,3,'-274.3,-88.2/-274.2,-89.7/10','6bm',tower],
 [113,4,'-274.2,-89.7/-271.7,-89.5/10','6bm',tower],
 [113,5,'-271.7,-89.5/-271.8,-86.7/10','6bm',tower],
 [113,6,'-271.8,-86.7/-271.9,-85.5/10','6bm',tower],
 [112,0,'-271.7,-89.5/-274.2,-89.7/1','6y',chalk],
 [112,1,'-274.2,-89.7/-274.3,-88.2/1','6y',chalk],
 [112,2,'-274.3,-88.2/-276.3,-88.3/1','6y',chalk],
 [112,3,'-276.3,-88.3/-276.2,-89.8/1','6y',chalk],
 [112,4,'-276.2,-89.8/-274.4,-89.7/1','6y',chalk],
 [112,5,'-274.4,-89.7/-274.2,-94.2/1','6y',chalk],
 [112,6,'-274.2,-94.2/-271.4,-94.1/1','6y',chalk],
 [112,7,'-271.4,-94.1/-271.7,-89.5/1','6y',chalk]
]
