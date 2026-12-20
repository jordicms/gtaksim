// The satellite roof and the plan resolve the turns between the three
// dining rooms. The very thin one-storey returns are glazing frames,
// not individual one-room houses. Use the same datum on all the seams.
const blue='#2964a2',dark='#40312e',rim='#29272a',white='#faf5e8'
const base={align:[-62.7,169.7],tone:blue,plain:true,trim:dark,ground:[],roofTone:rim}
const tile={...base,finish:'alicatado'}
const frames=(length,n,b=.196,h=2.631)=>Array.from({length:n},(_,i)=>
 [(i+.5)/n,(length-.22)/n-.056,'luna',b,h])
const fascia=(length,second=true,d=.401)=>[
 [.5,length+.147,2.526,.738,d,dark],[.5,length+.166,2.511,.079,d+.064,rim],
 ...(second?[[.5,length+.124,5.984,.544,d*.596,dark],[.5,length+.144,5.967,.051,d*.61,rim]]:[])]
function windowWall(length,n,floors=2,extra){
 return {...tile,upper:floors>1?frames(length,n,.117,2.781):[],
   ground:frames(length,n),ledges:fascia(length,floors>1),...extra}
}
const balustrade=(n,w)=>Array.from({length:n},(_,i)=>[(i+.5)/n,(w-.102)/n,3.349,1.008,'#d7e8e8','mate'])
const top=(length,n,extra)=>({...tile,patches:balustrade(n,length),ledges:[...fascia(length,false),
 [.5,length+.045,4.323,.058,.103,'#262427']],...extra})
const corner={...tile,whole:[19,5,-66,175.7,12,-35.5,171.8,17,-48.1,186.5],rest:tile}
// The previous west entrance, trim, dark outer box and lettering are
// still owned by the surveyed shop. Do not duplicate its sign or door.
export const habanero=[
 [22057,0,'-64.1,177.7/-66.4,176.4/1','8cg',{...tile,whole:[4],rest:tile}],
 [22058,0,'-61.1,179.8/-62.3,179.1/2','8cj',corner],
 [22058,5,'-66,175.7/-62.7,169.7/2','8cd',{...base,ground:undefined,tone:dark}],
 [22058,6,'-62.7,169.7/-56.1,173.4/2','8cj',top(7.561,4,{ground:[],solar:[[.574,.492,5,4,1.046,1.673]]})],
 [22058,7,'-56.1,173.4/-53.1,167.8/2','8cj',top(6.357,4)],
 [22058,8,'-53.1,167.8/-46.1,171.7/2','8cj',windowWall(8.012,5,2,{solar:[[.525,.538,6,3]]})],
 [22058,9,'-46.1,171.7/-43.7,167.3/2','8cj',windowWall(5.003,3)],
 [22058,10,'-43.7,167.3/-42,168.2/2','8cj',tile],[22058,11,'-42,168.2/-35.5,171.8/2','8cl',base],
 [22058,12,'-35.5,171.8/-39.5,179.2/2','8cl',top(8.403,5)],
 [22058,13,'-39.5,179.2/-44.9,176.2/2','8ck',top(6.177,4)],
 [22058,14,'-44.9,176.2/-46.3,178.6/2','8ck',tile],[22058,15,'-46.3,178.6/-44.4,179.7/2','8ck',tile],
 [22058,16,'-44.4,179.7/-48.1,186.5/2','8ck',windowWall(7.741,4,2,{solar:[[.524,.694,6,2]]})],
 [22058,17,'-48.1,186.5/-60.9,179.5/2','8cm',windowWall(14.582,8,2,{ground:[],solar:[[.398,1.129,9,3]]})],
 [22059,0,'-48.1,186.5/-48.3,186.8/1','8cm',{...base,whole:[4],rest:base}],
 [22059,1,'-48.3,186.8/-61.1,179.8/1','8cm',windowWall(14.585,8,1)],
 [22060,0,'-53.1,167.8/-56.1,173.4/1','8cj',{...base,whole:[6,2,-62.7,169.7,4,-56.3,173.1],rest:base}],
 [22060,3,'-62.6,169.6/-56.3,173.1/1','8cj',windowWall(7.297,4,1)],
 [22060,4,'-56.3,173.1/-53.3,167.7/1','8cj',windowWall(6.251,3,1)],
 [22061,0,'-44.4,179.7/-46.3,178.6/1','8ck',{...base,whole:[10,5,-35.2,172],rest:base}],
 [22061,5,'-35.2,172/-39.5,179.8/1','8cl',windowWall(8.911,5,1)],
 [22061,6,'-39.5,179.8/-44.5,177/1','8ck',windowWall(5.732,3,1)],
 [22061,7,'-44.5,177/-45.4,178.8/1','8ck',tile],[22061,8,'-45.4,178.8/-44.2,179.4/1','8ck',tile],
 [22062,0,'-35.5,171.8/-42,168.2/2','8cl',{...base,whole:[5],rest:tile}],
 [22062,1,'-42,168.2/-41.3,167.1/2','8cj',windowWall(1.304,1)],
 [22062,2,'-41.3,167.1/-34.5,170.8/2','8cl',windowWall(7.742,4)],
 [22062,3,'-34.5,170.8/-35.2,172/2','8cl',windowWall(1.412,1)]
]
