const ivory='#fbf6e8',cream='#f2e7c9',basalt='#796d63',rails='#343539'
const house={ground:[],tone:cream,plain:true,trim:ivory,roofTone:'#cbb498'}
const side=(align,n,i,x,z)=>({...house,align,rest:house,whole:[n,i,x,z]})
const near=[-49.7,53.5],mid=[-110.6,64.7],far=[-153.5,114.1]
// In the summer panorama the 42 m front has six *pairs*. Each strip
// runs from the west end to the beach. The lower vanes of the centre
// tower and the lateral returns are partly screened by trees.
// C sliding glass, M light blind, . rolled up, - obscured, red R/r/k
// (long to short), salmon s/a, burgundy g and pink p.
const sea=[
 '----.CpMRRaa','-r.rRr..RRsa','ssaaC.rr.rr.','ss..CCRRRRps','RRCCggpp..R.',
 'rrRRppRR..Rr','..aaasaaM...','ppsarrRRrr..','aaMMraaarrss','pp....rrrrCC'
]
const centre=[
 '--......--r.','rr..rraarR..','rrC.rraaMMpp','rraarrrrsssa','aarrggggaaps',
 'RRrrrrrrRRrr','..rrpp..aaRR','..CCss.C.r..','rrrrraCCaagC','M...rrpspp..'
]
const channel=[
 '..RR..ss.r..','..CCssCC....','..pp..RRs.MM','CCaaCC..pp..','MM..ppRRrrCC',
 'r...CCssrr..','..rr..CC..aa','rrCC..aapp..','--....CCrs..','--aa..CC..CC'
]
const slice=(l,r)=>channel.map(s=>s.slice(l,r))
const patio=(index,n,rows,ends,back)=>({
 plain:true,ground:[],enclosed:true,windowWall:{rows,ends,back,
  front:{index,left:.15,right:.15,depth:1.75,style:0,sample:0,salt:0,bays:rows[0].length}},
 shelter:{points:index?[1,0,3,2]:[0,3,2,1],n,stem:.439,metal:'#e8dab7',top:3.024,posts:true}})
const stop=(p,index,x,z)=>({align:p,whole:[4,index,x,z],continuation:true,enclosed:true,ground:[]})
const wings=[
 [38,0,'-49.2,55.8/-90.5,63.6/10','8bp',stop(near,3,-49.7,53.5)],[38,3,'-49.7,53.5/-49.2,55.8/10','8cb',patio(0,6,sea,[0,1],2.362)],
 [47,0,'-110.6,64.7/-110.2,67.3/10','8bz',stop(mid,3,-151.7,72.4)],[47,3,'-151.7,72.4/-110.6,64.7/10','8bu',patio(1,6,centre,[0,1],2.571)],
 [28,0,'-177.7,128.2/-184.1,131.2/6','8bj',{...stop(far,2,-185.1,129),storeys:[11,34.5]}],[28,3,'-178.7,126/-177.7,128.2/6','8bl',patio(0,1,slice(0,2),[0],2.334)],
 [55,0,'-152.4,116.3/-177.7,128.2/11','8bl',stop(far,2,-178.7,126)],[55,3,'-153.5,114.1/-152.4,116.3/11','8bl',patio(0,4,slice(2,10),[],2.336)],
 [50,0,'-147.1,111.2/-146.1,113.3/11','8bl',stop(far,3,-153.5,114.1)],[50,3,'-153.5,114.1/-147.1,111.2/11','8bz',patio(1,1,slice(10,12),[1],2.337)]
]
// The landings project above the top terrace. Leave the service slot on
// the stair side of each end wall, well clear of the straight balcony.
const front=(...args)=>({...side(...args),storeys:[11,34.5],
 dado:[basalt,.729,'laja'],ledges:[[.5,1.235,2.638,.284,.347,cream]]})
const end=(t,s)=>({...house,
 upper:[[t,.777,'mate',1.084,2.416]],dado:[basalt,.981,'laja'],
 patches:[[s,2.092,32.671,.483,'#9b9686','roseton']]})
const porch={...end(.119,.651),ground:[[.177,1.073,'carbon',.021,2.185],
 [.757,1.624,'mate',.923,2.131]],ledges:[[.213,2.883,2.435,.207,.975,ivory]],
 patches:[...end(.119,.651).patches,[.352,.111,2.121,.264,rails]]}
const bodies=[
 [37,0,'-49.7,53.5/-91,61.2/12','8bp',front(near,37,11,-82.5,49.2)],[37,1,'-91,61.2/-92.5,53.2/12','8bk',end(.128,.638)],
 [37,36,'-51.2,45.4/-49.7,53.5/12','8bs',end(.878,.349)],
 [46,0,'-110.6,64.7/-151.7,72.4/12','8bz',front(mid,34,11,-145.3,64.4)],[46,1,'-151.7,72.4/-153.2,64.6/12','8bf',end(.125,.692)],
 [46,33,'-112.1,56.9/-110.6,64.7/12','8bk',end(.891,.378)],
 [49,0,'-147.1,111.2/-153.5,114.1/12','8bl',front(far,13,6,-160,108.4)],[49,12,'-150.5,103.9/-147.1,111.2/12','8bz',end(.876,.344)],
 [54,0,'-153.5,114.1/-178.7,126/12','8bl',front(far,23,11,-170.7,113.4)],
 [57,0,'-178.7,126/-185.1,129/12','8bl',front(far,13,10,-180.6,119.9)],[57,1,'-185.1,129/-188.5,121.8/12','8bf',porch]
]
// From La Corte: dark plinth, full-height aluminium frames between
// the stairs, and a narrow opening crossed by each flight.
const low={...house,dado:[basalt,.824,'laja']}
const bay=(w,screens)=>({...low,belt:ivory,frame:'#e9e7d9',
 upper:[[.5,w,'galeria',.26,2.967]],
 rows:[...screens].map(c=>c==='.'?null:[[.5,w,c==='M'?'cerrada':'media',.196,2.92]]),
 ground:[[.5,w,'mate',.892,2.513,'#574d40']]})
const stairs=(t=.5)=>({...low,
 loggias:[{from:1,to:10,w:1.021,t,d:.993,inside:'#7f7768',lining:'#e7d7b8',
   wall:.311,guard:0,soffit:.176,flight:'#f7f1dc',slots:[]}],
 ground:[[t,1.176,'carbon',.047,2.213]],ledges:[[t,2.122,2.452,.164,.718,cream]],
 patches:[[t,.971,35.04,.668,'#8e8874','roseton']]})
const rear=[
 [29,0,'-51.2,45.4/-54.6,46.1/10','8bd',side(near,4,3,-51.5,44)],[29,2,'-54.9,44.7/-51.5,44/10','8bd',bay(3.094,'M...m...m')],
 [30,0,'-57.2,44.4/-56.8,46.5/12','8bd',side(near,10,6,-59.4,46.9)],[30,9,'-61.9,45.3/-57.2,44.4/12','8bd',stairs()],
 [32,0,'-61.5,47.3/-68.4,48.6/10','8bd',side(near,4,3,-61.8,46)],[32,2,'-68.7,47.3/-61.8,46/10','8bd',bay(6.378,'m.M...m..')],
 [33,0,'-70.9,47/-70.6,49/12','8bd',side(near,10,3,-70.4,52.3)],[33,9,'-75.7,47.9/-70.9,47/12','8bd',stairs()],
 [34,0,'-75.3,49.9/-82.1,51.2/10','8bd',side(near,4,2,-82.4,49.8)],[34,2,'-82.4,49.8/-75.5,48.6/10','8bd',bay(6.302,'.m.mM..m.')],
 [35,0,'-84.7,49.6/-84.3,51.6/12','8bd',side(near,10,3,-84.1,54.8)],[35,9,'-89.4,50.5/-84.7,49.6/12','8bd',stairs()],
 [36,0,'-89,52.5/-92.5,53.2/10','8bd',side(near,4,3,-89.3,51.1)],[36,2,'-92.7,51.8/-89.3,51.1/10','8bd',bay(3.135,'..M.mm...')],
 [39,0,'-112.1,56.9/-115.6,57.5/10','8bw',side(mid,4,3,-112.4,55.5)],[39,2,'-115.8,56.1/-112.4,55.5/10','8bw',bay(3.066,'mmm......')],
 [40,0,'-115.6,57.5/-117.7,57.9/12','8bw',side(mid,10,4,-119.4,61.4)],[40,7,'-120.8,56.4/-115.9,55.4/12','8bw',stairs()],
 [41,0,'-122.6,58.8/-129.3,60.1/11','8bw',side(mid,4,3,-122.9,57.4)],[41,2,'-129.6,58.7/-122.9,57.4/11','8bw',bay(6.405,'M...m..M.')],
 [42,0,'-122.6,58.8/-122.1,61.9/12','8bw',side(mid,9,4,-134.2,61)],[42,5,'-134.6,58.9/-129.7,58/12','8bw',stairs()],
 [43,0,'-136.6,60/-136.4,61.4/10','8bw',side(mid,4,3,-143.1,61.2)],[43,3,'-143.1,61.2/-136.6,60/10','8bw',bay(6.284,'...Mm..m.')],
 [44,0,'-142.9,62.6/-145,63/12','8bw',side(mid,10,4,-146.7,66.5)],[44,7,'-148.2,61.5/-143.3,60.6/12','8bw',stairs()],
 [45,0,'-150.2,62.6/-149.9,63.9/10','8bw',side(mid,4,3,-153.4,63.2)],[45,3,'-153.4,63.2/-150.2,62.6/10','8bw',bay(3.003,'MM..m..mm')],
 [48,0,'-150.5,103.9/-153.7,105.4/11','8bg',side(far,4,3,-151.2,102.5)],[48,2,'-154.4,104/-151.2,102.5/11','8bg',bay(3.034,'M..m..mm..')],
 [49,8,'-161,106.3/-154.7,103.3/12','8bg',stairs(.557)],
 [51,0,'-160,108.4/-166.4,111.4/10','8bg',side(far,4,3,-160.7,106.9)],[51,2,'-167,109.9/-160.7,106.9/10','8bg',bay(6.505,'m....m...')],
 [52,0,'-166.4,111.4/-168.3,112.3/12','8bg',side(far,10,6,-170.7,113.4)],[52,7,'-171.7,111.3/-167.3,109.3/12','8bg',stairs()],
 [53,0,'-173.4,112.9/-172.7,114.3/10','8bg',side(far,4,3,-179.7,115.9)],[53,3,'-179.7,115.9/-173.4,112.9/10','8bg',bay(6.24,'.mm.m..mM')],
 [56,0,'-186,118.9/-185.4,120.3/11','8bg',side(far,4,3,-189.2,120.3)],[56,3,'-189.2,120.3/-186,118.9/11','8bg',bay(3.094,'.....mm...')],
 [57,5,'-186.3,118.2/-180,115.2/12','8bg',stairs(.439)]
]
const lounge={...house,tone:ivory,ground:[[.165,2.712,'vidrio',.205,2.791],
   [.502,2.756,'vidrio',.201,2.793],[.835,2.685,'vidrio',.201,2.794]],
 ledges:[[.5,9.038,2.914,.767,.278,ivory]],
 numbers:[[.524,3.226,'SAONA',.419,'#325075',null,-.325]],
 dado:['#d6b896',.351,'laja'],whole:[6,3,-49.7,53.5],rest:{...house,tone:ivory}}
export const parque=[...wings,...bodies,...rear,
 [31,0,'-40,56.3/-48.8,58.1/1','8br',lounge],[31,5,'-36.5,42.3/-40,56.3/1','8bt',{tone:ivory,trim:ivory,plain:true}]]
