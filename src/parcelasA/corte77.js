// The long façades are both on the same pair of cadastral plots.
// CP 1073 has its parking behind the two tile lintels. CP 1074 faces
// La Corte, with the shuttered garages on the other side, along El Pouet.
const white='#fbfaf3',salmon='#da937a',brick='#c57858'
const cream='#f7e4c8',ink='#454047',wine='#89443d',peach='#edba8d'
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const H=19/6
const slab=(depth,options)=>({shape:[[0,depth],[1,depth]],edge:salmon,rail:white,...options})
const slider=(t,w,name='vidrio')=>[t,w,name,.117,2.54]
const short=(t,w)=>[t,w,'carbon',1.479,2.358]
const alignment=[-152.5,20.5]
const paint={align:alignment,tone:cream,plain:true,ground:[],roofTone:'#b59d89',trim:cream}
const fired={...paint,tone:brick,finish:'ladrillo',courses:[cream,0,.567,0]}
const cantilever=(n,i)=>({align:alignment,whole:[n],cantilever:[H,i],continuation:true,enclosed:true,ground:[]})
// Along the car park, full-height curtains, the glazed lobby under the
// stairs and the two garden windows replace the assumed blind plinth.
const rooms=(n,d,count=5)=>({...fired,dado:[cream,2.918],
 ground:seq(n,i=>[(i+.5)/n,3.126,'vidrio',.339,2.611,'#fff0c8']),
 upper:seq(n,i=>slider((i+.511)/n,1.803,'nogal')),
 terraces:[slab(d,{count:n,edge:cream,lip:.295,height:1.034,parapet:[.684,peach,2],
  walls:[d+.064,peach,null,[1.544,1.1,.207,.142]],last:count})]})
const machines=(n,offset=0)=>seq(5,j=>seq(n,i=>[(i+.16)/n,H*(j+1)+1.85+offset,.385])
 .filter((_,i)=>(i+j*3)%4!==2)).flat()
const end={...fired,whole:[11,2,-171.1,18.4,6,-120.5,29.8],rest:paint,
 strips:[[.18,1.093,cream],[.535,1.215,cream],[.947,.786,ink,'liston',0]],
 upper:[[.535,1.051,'persiana',1.34,2.517]],ground:[],
 dado:['#7c7c75',2.172,'liston'],patches:[[.502,7.986,2.226,1.044,cream]],
 ledges:[[.453,7.436,18.855,1.375,.155,cream,-.296],
   ...seq(5,i=>[.535,1.076,H*(i+1)+1.189,.169,.306,'#785047']),
   ...seq(5,i=>[.535,1.211,H*(i+1)+2.447,.134,.206,cream])],
 flowers:seq(5,i=>[.535,H*(i+1)+1.42,.253,.835,'#5b7936']),
 numbers:[[.453,19.293,'HOTEL',.611,ink,null,-.219]]}
const north=n=>({...paint,upper:seq(n,i=>short((i+.5)/n,i===n-1?1.653:2.983)),
 piers:seq(n,i=>(i+.04)/n),ledges:seq(5,i=>[.5,n===5?18.57:32.427,H*(i+1)+2.543,.165,.286,cream])})
const hotel=[
 [11,0,'-146.3,29.6/-146.3,28.8/5','8aa',cantilever(7,3)],
 [12,0,'-119,29.9/-120.5,29.8/5','8ax',cantilever(4,1)],
 [13,0,'-149.5,27.9/-149.6,29.4/5','8aa',cantilever(4,3)],
 [14,0,'-172.8,26.5/-172.3,18.3/6','8ab',end],
 [14,1,'-172.3,18.3/-171.1,18.4/6','8t',{...paint,numbers:[...'HOTEL'].map((k,i)=>[.573,17.716-1.153*i,k,.915,wine,null,-.081])}],
 [14,2,'-171.1,18.4/-171.1,19.3/6','8o',paint],
 [14,3,'-171.1,19.3/-152.5,20.5/6','8o',{...north(5),ground:[[.872,1.147,'nogal',.075,2.316]],pipes:[.051]}],
 [14,4,'-152.5,20.5/-120,22.7/6','8o',{...north(8),pipes:[.035,.788]}],
 [14,5,'-120,22.7/-120.5,29.8/6','8ax',{...rooms(2,1.502),machines:seq(5,j=>[.927,H*(j+1)+1.85,.405]),
  ground:[[.267,2.397,'galeria',.279,2.537],[.75,2.582,'media',.279,2.537,'#ffecbd']],
  valance:[.511,6.835,2.452,2.125,.406,16,'#4a8874','#589b8a'],
  ledges:[[.5,7.091,18.971,1.158,1.443,cream,-.137]],
  numbers:[[.171,19.316,'HOTEL',.469,ink,null,-1.472],[.664,19.302,'TRAMONTANA',.486,white,null,-1.478]]}],
 [14,6,'-120.5,29.8/-127,29.4/6','8aa',{...fired,dado:[cream,2.851],ground:[[.294,2.586,'media',.377,2.566,'#f9d79c'],[.753,2.354,'galeria',.422,2.631]]}],
 [14,7,'-127,29.4/-142.9,28.4/6','8aa',{...rooms(4,1.486),machines:machines(4)}],
 [14,8,'-142.9,28.4/-146.1,28.2/6','8aa',{...rooms(1,1.411),machines:machines(1)}],
 [14,9,'-146.1,28.2/-149.5,27.9/6','8aa',{...fired,ground:undefined,ledges:[[.485,3.133,18.984,2.491,.155,cream,-2.913]]}],
 [14,10,'-149.5,27.9/-172.8,26.5/6','8ac',{...rooms(6,1.453),machines:machines(6),
   ledges:[[.5,23.364,18.999,.986,.097,cream,-.395]],
   numbers:[[.074,19.307,'HOTEL',.429,ink,null,-.12],[.222,19.31,'TRAMONTANA',.454,white,null,-.124]]}]
]

const block={...paint,align:[-167.5,-1.4],tone:'#f6e8d1',dado:['#da9783',1.08],trim:white,roofTone:'#bd6f56'}
const band={...block,tone:'#efd1a1',finish:'ladrillo',frame:'#eee5d9',belt:salmon}
const grate=(t,w)=>[t,w,'mate',1.006,2.051,'#97816c','#855941']
const porch=(a,b,u,v,fold={})=>({size:[a,b],depth:[u,v],lip:.297,
 rail:white,post:white,colour:salmon,...fold})
const staircase={...block,whole:[6,2,-170,-9.9],rest:block,roofTone:'#c0b9a2'}
const endGallery={...block,cornerSlab:porch(2.893,3.799,1.494,1.353,{
 covers:{1:['galeria','galeria'],2:['galeria',[0,.773,'galeria']]},
 mullions:[[2,.818],[1,.033]]}),upper:[slider(.47,2.583,'media')]}
const ribbon={...block,whole:[14,3,-167.1,-6.7,10,-147.6,3.9],rest:block,
  upper:[slider(.498,2.078,'galeria')]}
const corridor={...band,
 // Windows beside the brown doors are short and barred. A concrete
 // spandrel sits above each bank of pale roller doors.
 ground:seq(14,j=>[(j+.5)/14,2.406,'cerrada',.065,2.407,'#fff0dc']),
 patches:[[.5,42.921,.992,1.953,'#edddc5']],
 upper:seq(5,j=>[grate((j+.129)/5,1.482),grate((j+.386)/5,1.595),
   [(j+.623)/5,.95,'nogal',.084,2.327],grate((j+.864)/5,1.587)]).flat(),
 ledges:seq(5,i=>[.5,42.975,H*(i+1)-.331,.371,.211,white]),
 pipes:[.009,.524,.992]}
const east={...band,tone:'#efe1c7',finish:null,
  cornerSlab:porch(43.006,9.133,1.096,1.146,{mullions:[
    ...seq(14,i=>[1,.021+i*.07]),[2,.328],[2,.667],[2,.98]
  ],awning:[[2,2,.61,.985,.539,'#b33c30']]}),
  upper:[grate(.346,1.144),slider(.742,1.918,'media')],
  ground:[[.29,1.683,'mate',1.091,2.142,'#836454','#6f4a36'],[.713,1.737,'mate',1.091,2.142,'#836454','#6f4a36']]}
const glass=(n,fold)=>({...block,upper:[slider(.503,n*.621)],
  terraces:[slab(1.485,{lip:.303,cover:[fold]})]})
const folded=(w,name,levels)=>({...block,upper:[slider(.494,w*.73,name)],
  terraces:[{...slab(1.595),shape:[[0,1.186],[.168,1.587],[.775,1.587],[1,1.171]],
   cover:[levels],lip:.275}]})
const saratoga=[
 [15,0,'-164.8,2.6/-167.7,2.4/6','8s',ribbon],[15,1,'-167.7,2.4/-167.5,-1.4/6','8t',endGallery],
 [15,3,'-167.1,-6.7/-124.2,-3.6/6','8w',corridor],[15,4,'-124.2,-3.6/-124.9,5.5/6','8y',east],
 [15,5,'-124.9,5.5/-130.5,5.1/6','8z',glass(5.604,{3:'galeria',4:'galeria'})],
 [15,6,'-130.5,5.1/-133.5,4.9/6','8s',folded(2.991,'media',{2:'galeria',4:'galeria'})],
 [15,7,'-133.5,4.9/-139,4.5/6','8s',glass(5.518,{1:'galeria',3:'media'})],
 [15,8,'-139,4.5/-142,4.3/6','8s',folded(3.018,'galeria',{1:'galeria',2:'media',3:'galeria',5:'galeria'})],
 [15,9,'-142,4.3/-147.6,3.9/6','8s',glass(5.602,{2:'galeria',3:'galeria',5:'media'})],
 [15,10,'-147.6,3.9/-150.6,3.6/6','8s',folded(3.009,'vidrio',{1:'media',2:'galeria',4:'galeria',5:'galeria'})],
 [15,11,'-150.6,3.6/-156.2,3.2/6','8s',glass(5.579,{1:'media',2:'galeria',3:'media'})],
 [15,12,'-156.2,3.2/-159.2,3/6','8s',folded(3.031,'media',{1:'media',2:'galeria',3:'galeria',4:'media',5:'galeria'})],
 [15,13,'-159.2,3/-164.8,2.6/6','8s',glass(5.591,{1:'galeria',2:'galeria',4:'media'})],
 [16,0,'-167.5,-1.4/-170.6,-1.7/7','8s',staircase],
 [16,1,'-170.6,-1.7/-170,-9.9/7','8t',{...block,ground:[[.429,1.453,'galeria',.105,2.574]],
   squareGrids:[[.438,1.575,3.669,6,3.12,'#fff9e4',4]],
   ledges:[[.427,2.46,2.839,.192,.741,white]]}]
]
export const corte77=[...hotel,...saratoga]
