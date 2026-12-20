// Ferrandis Salvador, 16. The survey is split down the middle of
// the floor plate. Three sides of 21525 are the OUTER gallery line.
// A step on the fourth side marks the access corridor, not a second
// row of dwellings. The stairheads are the only ochre parts above it.
const white='#fbfaf3',cream='#eee7d4',sand='#e2d6c3',iron='#575759'
const brick='#cd754e',salmon='#da7154',ochre='#d19769',grey='#b2b6b1'
const paint={align:[-140.2,179.4],tone:white,plain:true,trim:white,ground:[],roofTone:brick}
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const service=(t,w=1.139)=>[t,w,'media',1.125,2.351]
const grate=(t,w=1.124)=>[t,w,'carbon',1.063,2.289,white,iron]
const sheet=(t,w=1.024)=>[t,w,'lamas',.073,2.39,grey]
const door=(t,w=.978)=>[t,w,'portal',.082,2.276,'#cbab9a']
const base={d:1.415,inside:sand,lining:cream,rail:white,wall:.059,soffit:.251,guard:1.069}
const bay=(l,i,n,glass,extra)=>({...base,t:(i+.5)/n,w:l/n-.249,
 glass:glass?.[i],fabric:[1,2,3,4,5,6,7,8],...extra})
const seaward={...paint,ground:undefined,
 loggias:seq(3,i=>bay(13.6,i,3,[null,[5],[4,5]],{bay:2,beams:[.46]})),
 ledges:[[.5,13.787,28.209,.181,.244,cream]],roofTone:brick}
const end={...paint,ground:[sheet(.124,2.147),grate(.467),grate(.612)],
 loggias:seq(2,i=>bay(10.5,i,2,[[2,5,6],[2]],{bay:2,beams:[.493]})),
 ledges:[[.5,10.641,28.209,.181,.244,cream]]}
// Eight floors on the long side, half-width pairs of salmon shades
// between the concrete beams. Leave the passage to the pool clear.
const glass={0:[5],1:[5],3:[2,6],4:[2],7:[1,5],8:[1,5],13:[4],14:[4],17:[7]}
const deck={...paint,ground:[sheet(.039,2.17),sheet(.082,1.67),grate(.119),grate(.148),door(.202,1.48),
  grate(.313),grate(.369),grate(.425),grate(.49),grate(.573),door(.652,1.49),
  grate(.701),grate(.794),grate(.863),grate(.921)],
 loggias:seq(20,i=>bay(74.7,i,20,glass,{beams:[.106]})),
 shades:[[1,4],[2,4],[3,3],[4,3],[6,1],[9,2],[10,2],[11,7],[12,7],[15,3],[16,3],[18,1],[19,1],[18,5],[19,5]]
  .map(([i,n])=>[(i+.5)/20,3.454,1.067,salmon,n,n]),
 ledges:[[.5,74.767,28.209,.181,.237,cream],[.202,3.592,2.616,.183,1.316],
  [.652,3.536,2.616,.183,1.282]]}
// The walkway is recessed by the thickness of the narrow BU strip.
// The brown door and the little barred window stand behind the guard.
function landing(t,w,flip){
 return {...base,t,w,d:1.768,inside:cream,relative:true,slots:[
   [flip?.831:.169,.899,.079,2.24,'lacado','#aa7f69'],
   [flip?.32:.68,1.047,1.173,1.163,'media',white,iron]]}
}
const west={...paint,ground:[grate(.313),grate(.652),sheet(.872,1.729)],
 loggias:[landing(.238,6.704,false)],upper:[service(.704),service(.872)]}
const east={...paint,whole:[4,3,-127.4,181.4],rest:paint,storeys:[9,28.3]}
const pair=(n,step)=>seq(n,i=>[service(.234+i*step,.94),service(.294+i*step,.968)]).flat()
const middle={...paint,ground:[grate(.13),grate(.292),grate(.386),grate(.625),grate(.72),grate(.893)],
 upper:pair(4,.156),loggias:[landing(.094,4.883,true),landing(.906,4.883,false)]}
const stairs={...paint,tone:ochre}
const spine={...stairs,whole:[6],rest:stairs}
const lift={...stairs,ground:[sheet(.49,1.478)],rows:seq(9,i=>i===8?[]:[[.528,1.054,'vidrio',.448,2.278]]),
 hoods:[[.5,2.548,2.726,.816,.192,brick,false]],
 ledges:[[.5,5.31,34.311,.204,.128,cream]]}
export const galerias16=[
 [21522,0,'-140.2,181.4/-140.2,179.4/8','8cy',east],
 [21522,1,'-140.2,179.4/-127.4,179.4/8','8da',{...paint,upper:[.133,.239,.458,.567].map(t=>service(t,.886)),
  ground:[grate(.182),grate(.476),grate(.85)],loggias:[landing(.805,4.607,false)]}],
 [21523,0,'-177.6,181.3/-177.6,179.2/11','8cy',spine],[21523,2,'-177.6,177.8/-172.5,177.8/11','8da',lift],
 [21524,0,'-145.4,181.4/-145.4,179.4/11','8cy',spine],[21524,2,'-145.4,177.9/-140.2,177.9/11','8da',lift],
 [21525,0,'-119.3,176.4/-117.8,176.4/9','8cq',{...paint,whole:[11,3,-192.5,189.7,10,-119.3,188.5]}],
 [21525,1,'-117.8,176.4/-117.8,190/9','8cs',seaward],[21525,2,'-117.8,190/-192.5,189.7/9','8de',deck],[21525,3,'-192.5,189.7/-192.5,179.2/9','8cz',end],[21525,4,'-192.5,179.2/-177.6,179.2/9','8cy',west],
 [21526,0,'-119.3,176.4/-119.3,188.5/9','8cs',{...paint,whole:[12,2,-191,188.2,10,-127.4,179.4],continuation:true}],
 [21526,10,'-127.4,179.4/-127.4,176.3/9','8cx',paint],
 [21526,11,'-127.4,176.3/-119.3,176.4/9','8cx',{...paint,upper:[service(.26),service(.567)],ground:[grate(.259),grate(.57)]}],
 [21527,0,'-145.4,181.4/-172.5,181.3/9','8da',{...paint,whole:[4,2,-172.5,179.3]}],[21527,2,'-172.5,179.3/-145.4,179.4/9','8da',middle]
]
