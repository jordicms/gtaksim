const clay='#e7b89e',white='#fffcf6',blue='#446589'
const border={plot:1088,wall:[.777,.218,clay,'ladrillo'],top:[.986,'tenis',white,1.671],
 stepped:4.173,noRim:true,stiles:[2.234,white,.028],pierFinish:'ladrillo',rooted:true}
const wicket=(u,w)=>({u,w,leaf:'lisa',c:'#dddcd9',strut:white,back:white,iron:'bastidor',h:1.946,
 recess:.157,pad:[2.611,'#e3dbcf']})
const drive=(u,w,depth,sweep)=>({u,w,h:1.587,leaf:'calada',c:white,iron:'dosTramos',sections:1,handle:false,
 recess:.183,basement:[depth,2.786,sweep,'#cf9b83'],roofed:[4.344,2.553,-.435,'#aaa79e'],shutter:'#574d46'})
const jambs=(u,w)=>[-1,1].flatMap(s=>[[u+s*(w/2+.152),.304,2.337,clay],[u+s*(w/2+.526),.444,1.461,clay,clay]])
const carPiers=(u,w,lamp)=>[-1,1].map(s=>[u+s*(w/2+.188),.376,1.548,clay,clay,lamp?'farolMarfil':null])
const bell=u=>[u,1.143,.192,.295,'#ebdfcc',-.043,'caja']
const gateA=wicket(29.934,1.434),gateB=wicket(27.251,1.411)
const north=drive(55.773,3.985,21.816,.138),south=drive(4.312,3.822,20.938,.015)
export const jardinesMagna=[
 {...border,id:'magna-15',a:[-304.7,-60.4],b:[-364.3,-63.9],source:'6bt',entries:[gateA,north],
  reserve:[[-304.7,-60.4],[-364.3,-63.9],[-363,-19.2],[-307.3,-18.9]],
  piers:[[.803,1.594,1.489,clay,clay],...jambs(gateA.u,gateA.w),...carPiers(north.u,north.w),
    [58.964,1.439,1.135,clay]],
  boxes:[[.795,.246,1.294,1.046,'#a5a6a2',-.043,'pintada'],bell(28.699),bell(31.167),[58.97,.421,.746,.346,'#aca89e',-.023,'rejilla']],
  numbers:[[30.784,1.787,15,.119,white,blue,-.047]],
  tileCaps:[[28.746,31.122,2.339,.714,'#ce7f54',white]],
  clipped:[[1.641,28.988,.154,1.789,.523,.602],[30.917,50.063,.133,1.828,.542,.624]],
  palms:[[9.203,4.935,10.343,.965],[10.61,4.989,9.117,.829],[45.782,3.6,9.628,.87],[47.425,3.629,7.648,.798]],
  specimens:[[13.693,4.113,2.037,'copa',1.123],[16.486,4.934,1.746,'pala'],[24.913,3.499,1.984,'yuca'],[39.483,2.957,2.193,'yuca']],
  beds:[['#84a546',[.071,.201],[52.649,.203],[52.161,10.888],[.095,10.275]],
    ['#d6c9b9',[28.923,.201],[30.914,.201],[31.045,11.739],[28.816,11.739]],
    ['#d7cdbf',[6.672,8.398],[53.037,8.413],[53.568,32.347],[6.615,32.318]]]},
 {...border,id:'magna-remolins',a:[-356.8,29.3],b:[-305.2,32.4],source:'6cn',entries:[south,gateB],
  reserve:[[-356.8,29.3],[-305.2,32.4],[-300.7,-18.6],[-353.6,-18.7]],
  piers:[...carPiers(south.u,south.w,true),...jambs(gateB.u,gateB.w),[50.817,1.736,1.643,clay,clay]],
  boxes:[bell(26.046),bell(28.456),[50.834,.275,1.423,1.112,'#c7c9bd',-.046,'pintada']],
  tileCaps:[[26.088,28.414,2.337,.726,'#ce8052',white]],
  clipped:[[10.723,26.243,.179,1.868,.656,.719],[28.253,49.97,.198,1.947,.65,.68]],
  palms:[[8.197,4.511,10.114,.852],[10.374,4.614,9.791,.91],[11.637,4.858,10.069,.86],
    [40.561,4.134,10.884,.832],[41.986,4.042,10.033,.842],[43.763,4.195,9.152,.77]],
  araucarias:[[22.126,4.154,9.427,2.044]],
  specimens:[[46.535,5.439,2.317,'yuca'],[12.651,3.516,1.476,'copa',.89]],
  beds:[['#8d9f57',[6.841,.363],[51.302,.406],[51.449,11.672],[6.829,11.775]],
    ['#e1cfc3',[26.395,.288],[28.341,.288],[28.241,11.566],[26.274,11.566]],
    ['#d5ccbe',[6.491,8.683],[44.68,8.715],[44.663,31.828],[6.37,30.117]]]}
]
