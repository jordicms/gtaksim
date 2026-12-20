// The white house between the channel and the community car park.
// The chimney projects right down the elevation, between axes 2 and 3.
const green='#274734',shutter='#274338',white='#fffcf2',shadow='#d7cfb6'
const wall={tone:white,plain:true,trim:white,ground:[],align:[-99.7,163.8]}
const sash=(t,w=1.073,c=green)=>[t,w,'cerrada',.797,2.291,c]
const relief=(xs,storeys=2)=>xs.flatMap(x=>Array.from({length:storeys},(_,n)=>[
 [x,1.173,n*3.25+2.457,.216,.045,shadow],
 [x,1.215,n*3.25+.735,.074,.16,'#a78d65']]).flat())
const facing={...wall,upper:[sash(.173),sash(.361,.968),sash(.833,1.036,shutter)],
 ground:[sash(.173),sash(.361,.968),sash(.833)],
 ledges:[...relief([.173,.361,.833]),[.5,10.447,6.314,.204,.188,white],
   [.491,.579,-.342,6.96,.233,white]],
 flues:[[.491,-.059,1.067,.526,white,'huecos']],
 hip:[7.883,1.256,.336,.016,0,null,4.157,'#e2a479']}
const entry={...wall,ground:[[.214,1.312,'cerrada',.814,2.297,green],[.717,1.343,'nogal',.062,2.312]],
 upper:[sash(.213,1.254),[.717,1.638,'cerrada',.156,2.374,green]],
 ledges:[...relief([.213]),[.496,7.953,6.313,.205,.211,white],[.822,2.742,3.126,.153,1.235,white]],
 rails:[[.819,2.742,1.176,'forja','#5a4737',1,1]]}
const annexe={...wall,whole:[12,5,-109.7,157.4,8,-107.3,157.4],rest:wall,
 lean:[2.553,.438]}
export const chimenea=[
 [21518,0,'-122.9,166.8/-122.9,164.2/1','8cu',{...wall,whole:[4,3,-117.4,167.1],rest:wall}],
 [21519,0,'-110,163.4/-111.6,163.3/1','8cu',annexe],
 [21520,0,'-110,163.4/-109.9,160.4/2','F6009',{...wall,whole:[9,3,-109,157.4,7,-99.3,155.9],rest:wall}],
 [21520,7,'-99.3,155.9/-99.7,163.8/2','8cv',entry],[21520,8,'-99.7,163.8/-110,163.4/2','F6009',facing],
 [21521,0,'-102.9,155.8/-102.8,153.8/1','8cv',{...wall,whole:[4,2,-99.2,153.8],rest:wall}]]
