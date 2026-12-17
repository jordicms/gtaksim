import {innLocal,club,clubGround,ebre} from './bancales.js'
import {patioPlan,innPoint} from './patioPlan.js'
import {clamp} from './geo.js'
import {terrerola} from './playingFields.js'

export const landingHeight=.948
export const stair={x:.09,w:2.61,front:-5.05,run:.381,n:6}
export const lip=stair.front-stair.run*stair.n
export const ramp={x:-5.21,w:2.13,start:-4.3,end:-12.85}
export const veranda=innPoint(club,5.424,-9.86,-.12441)
export const basin=innPoint(club,31.676,-22.16,-.156)
export const loggia=innPoint(club,-37.824,-12.289,1.495)
export const twins=[[-20.34,-11.142,3],[-35.93,-11.314,1]]

export function clubDeck(x,z){
 const [u,v]=innLocal(club,x,z)
 if(u>=-10.14&&u<=8.91&&v<=lip&&v>=-16.35)return true
 const [a,b]=innLocal(veranda,x,z)
 return a>=-.29&&a<=3.596&&b>=-20.15&&b<=.4
}
function walking(height){
 return (x,z)=>{
   if(x< -3264||x> -3223||z<3179||z>3216)return 0
   const [u,v]=innLocal(club,x,z)
   const top=clubGround+landingHeight-height(x,z)
   if(Math.abs(u-ramp.x)<=ramp.w/2&&v<=ramp.start&&v>=ramp.end){
     return top*clamp((ramp.start-v)/(ramp.start-ramp.end),0,1)
   }
   if(Math.abs(u-stair.x)<=stair.w/2&&v<=stair.front&&v>lip)
     return top*Math.ceil((stair.front-v)/stair.run)/stair.n
   return clubDeck(x,z)?top:0
 }
}

function social({add,line,car,chairs,trees,patch},height){
 // The two entrances stay open. The central steps and the longer ramp
 // converge on a landing above the pool and the lower parking court.
 line('mesh',-17.26,-4.06,-6.61,-4.06,.169)
 line('mesh',-3.78,-4.06,-1.47,-4.06,.169)
 line('mesh',1.64,-4.06,50.2,-4.06,.169)
 for(const x of [-6.51,-3.86,-1.4,1.55,50.21])add('post',x,-4.06,.225,.264)
 for(const k of [-1,1]){
   const x=ramp.x+k*ramp.w/2
   line('ramp',x,ramp.start,x,ramp.end,.089)
   const side=stair.x+k*stair.w/2
   line('steps',side,stair.front,side,lip,.152)
 }
 for(const [a,b] of [[-10.14,-6.28],[-4.145,-1.219],[1.395,8.91]])line('teak',a,lip,b,lip,.116)
 line('teak',-10.14,lip,-10.14,-16.35,.122)
 line('teak',-10.14,-16.35,-9.42,-16.35,.115)
 line('teak',8.91,lip,8.93,-9.405,.123)
 const rail=(x,z,u,v)=>{
   const a=innLocal(club,...innPoint(veranda,x,z)),b=innLocal(club,...innPoint(veranda,u,v))
   line('teak',...a,...b,.118)
 }
 rail(3.591,.403,3.591,-20.148)
 rail(.579,-20.148,3.591,-20.148)
 // Keep a full-width aisle outside the six pairs of chairs.
 const seats=[-1.55,-4.32,-7.25,-10.03,-13.6,-17.39].map((v,i)=>{
   const p=innPoint(veranda,i<4?1.121:1.602,v)
   return [...innLocal(club,...p),Math.PI/2-.12441]
 })
 chairs(seats,1,p=>clubGround+landingHeight-height(p[0],p[1]))
 for(const [x,z] of [[-9.16,-12.96],[-8.32,-12.74],[4.07,-8.12]])
   add('pot',x,z,.56,.58,0,1,landingHeight)
 for(const [x,z] of [[-2.59,-5.7],[3.611,-5.658]])add('yucca',x,z,.27,.25)
 for(const [x,z] of [[2.793,-6.06],[-8.82,-5.34],[9.36,-5.65],[27.74,-5.75],[-13.49,-19.35]])
   add('oleander',x,z,1.23,.83,0,.84)
 // Ample, opposite the five arches. Break the wall at the vehicle
 // gate, where the clear width is greater than the service road.
 line('masonry',-17.26,-4.06,-17.899,-9.36,.271)
 line('masonry',-17.899,-9.36,-15.73,-34.86,.271)
 line('mesh',-15.112,-42.25,-12.41,-69.15,.161)
 line('mesh',-12.41,-69.15,-7.42,-119.81,.158)
 for(const [x,z] of [[-15.73,-34.86],[-15.112,-42.25]])add('post',x,z,.308,.32)
 line('mesh',-7.42,-119.81,53,-98.88,.16)
 // The oleanders stand between Terrerola and the low perimeter wall.
 // Ball stops inside the plot follow the axes of the courts instead.
 const rake=Math.atan2(-20.93,60.42)
 for(let i=0;i<16;i++){
   const x=-5.66+i*3.721
   add('oleander',x,-120.735+(x+7.42)*20.93/60.42,2.69,.86,rake,.82+.093*Math.sin(i*2.35))
 }
 for(const x of [4.63,25.24,49.19])add('lamp',x,-121.974+(x+7.42)*20.93/60.42,.156,.155)
 const net=(x,z,u,v)=>{
   const at=(a,b)=>innLocal(club,...innPoint(terrerola,a,b))
   line('stop',...at(x,z),...at(u,v),.091)
 }
 net(-11.98,-34.94,25.73,-34.94)
 net(25.73,-34.836,25.73,-18.04)
 net(-11.98,-34.836,-11.98,-18.04)
 net(-9.45,-16.471,6.214,-16.471)
 net(8.908,-16.471,25.731,-16.471)
 net(25.456,-16.368,25.456,19.885)
 net(9.46,20.717,25.404,20.717)
 net(1.864,15.466,8.941,15.466)
 net(-9.294,15.466,-1.301,15.466)
 for(const [x,z] of [[-16.83,-5.17],[-16.1,-13.29],[-14.71,-51.83],[-12.68,-79.82],[-10.43,-101.25],
   [9.86,-4.83],[39.43,-4.87],[11.52,-112.304],[34.5,-107.12]])add('lamp',x,z,.157,.157)
 for(const z of [-35.61,-38.92,-42.27,-45.58])car(3.1,z,-Math.PI/2)
 for(const x of [18.5,35.8,46.6])car(x,3.68,-Math.PI/2)
 // White balustrade on the pool paving. The opening faces the
 // sheltered walk from the veranda. Corners follow the garden fence.
 for(const [x,z,u,v] of [[17.52,-15.17,19.282,-24.42],[19.741,-26.823,20.89,-32.86],[20.89,-32.86,48.42,-29.53],
   [48.42,-29.53,45.07,-10.13],[45.07,-10.13,17.52,-15.17]])line('basin',x,z,u,v,.089)
 for(const k of [-1,1])for(let i=0;i<3;i++){
   const p=innPoint(basin,k*(3.92+i*2.96),k*7.287)
   add('poolBed',...innLocal(club,...p),.812,1.782,-.156)
 }
 for(const [x,z] of [[17.2,-31.79],[42.91,-8.12],[48.97,-31.76],[15.2,-16.59]])
   add('lamp',x,z,.199,.199)
 for(const [x,z] of [[-3.4,-59.7],[-2.5,-70.48],[47.4,-45.22],[53.48,-52.41],[-6.43,-107.38]])
   add('flood',x,z,.347,.372)
 for(const [x,z,r] of [[7.35,-6.608,1.33],[12.82,-38.67,1.14],[-9.81,-49.87,1.05],[46.9,-41,1.19]])
   add('palm',x,z,.594,.584,0,r)
 trees([[-12.9,-6.11,1.42],[-14.6,-9.8,1.58],[-11.39,-14.5,1.356],[-12.19,-17.34,1.44],
   [-16.739,-10.88,1.27],[-16.8,-19.04,1.65],[-10.34,-21.76,1.39],[-14.48,-46.52,1.45],
   [11.77,-7.18,1.45],[15.53,-10.01,1.21],[13.17,-22.6,1.18],[13.101,-29.5,1.26],
   [15.32,-35.12,1.41],[25.27,-7.94,1.45],[37.22,-6.826,1.58],[49.399,-18.119,1.23],
   [49.24,-25.03,1.34],[51.67,-32.46,1.34],[45.21,-33.66,1.25],[42,-40.72,1.21],
   [-9.04,-53,1.25],[-5.66,-48.926,1.19],[3.77,-49.658,1.54],[11.9,-40.97,1.49],
   [28.58,-36.92,1.4],[32.6,-43.17,1.27],[18.79,-42.6,1.21],[30.4,-38.22,1.48]])
 for(let j=0;j<2;j++)for(let i=0;i<9;i++){
   const x=-8.82+7.61*i+j*1.83
   trees([[x,-58.56-3.7*j+Math.sin(2.03*i)*2+x*.288,1.163+.34*Math.cos(i*3.1+j)]])
 }
 trees([[-9.8,-74.7,1.46],[-8.14,-90.62,1.33],[-6.37,-101.76,1.51],[-2.87,-109.5,1.38],
   [2.61,-115.3,1.41],[12.19,-111.926,1.64],[16.27,-48.41,1.47],[12.83,-53.83,1.41],
   [4.88,-65.08,1.52],[2.25,-71.12,1.38],[37.93,-47.48,1.55],[52.57,-47.58,1.52]])
 patch('garden',[-17.18,-4.36],[50,-4.36],[50,-35],[-13,-34])
 patch('grassland',[-13,-46],[50,-46],[53,-112],[-7,-116])
 // The diagonal yard on Carrer Ample faces the service entrance.
 line('arcwall',-28.78,-9.28,-26.44,-33.88,.27)
 line('arcwall',-26.44,-33.88,-26.32,-36.12,.27)
 line('arcwall',-29.18,-5.67,-29.13,-6.86,.27)
 line('arcwall',-29.18,-5.67,-54.78,-4.56,.27)
 line('arcwall',-26.32,-36.12,-24.39,-62.25,.25)
 trees([[-28.13,-10.11,1.38],[-29.84,-5.024,1.56],[-38.11,-9.65,1.14],
   [-42.75,-6.16,1.26],[-47.23,-8.67,1.35],[-32.61,-37.53,1.25],[-30.5,-43.92,1.56],
   [-32.37,-50.01,1.41],[-26.92,-46.31,1.35],[-37.36,-40.32,1.7],[-42.5,-47.63,1.3]])
 line('arcade',-36.19,-12.17,-35.22,-25.318,2.88)
 line('arcade',-33.42,-25.19,-32.61,-35.84,2.59)
 for(const [x,z] of [[-30.427,-30.88],[-28.82,-35.66],[-39.47,-5.69]])add('oleander',x,z,1.73,.86,1.52,1.04)
 patch('garden',[-55,-4.6],[-29,-5.59],[-25,-53],[-56,-49])
}

function homes({add,line,car,trees,patch}){
 const front=-4.89
 for(const [x,z,n] of twins){
   const u=n===1?-35.23:-20.34
   add('gate',u,front,4.35,.218,0,n)
   add('palm',x+5.357,z+3.09,.427,.43,0,.796)
   add('pot',u+2.94,-5.86,.74,.72,0,n===1?0:1)
   add('tree',x-4.9,z+3.28,.315,.33,0,.94)
   add('low',x,z+1.09,2.2,.266,0,n)
 }
 for(const [a,b] of [[-44.85,-37.405],[-33.055,-22.515],[-18.165,-12.96],
   [-5.108,-2.36],[2.36,9.87],[9.87,17.1],[21.4,28.46],[28.46,35.71],[40.87,47.78]])
   line('wall',a,front,b,front,.207,a>27?1:a>9?2:0)
 for(const x of [-44.85,-29.16,-14.09,9.87,28.46,47.78])
   line('hedge',x,front,x+.52,x<-14?-28.95:x===9.87?-50.1:-52.53,.357)
 line('wall',-44.33,-28.95,-13.57,-28.95,.23)
 line('wall',-13.57,-28.95,-12.76,-52.53,.199)
 line('wall',-12.76,-52.53,8.48,-52.53,.217)
 line('wall',15.37,-52.53,48.3,-52.53,.217)
 add('gate',0,front,4.72,.218,0,5)
 add('gate',19.25,front,4.3,.226,0,7)
 add('brickGate',38.29,front,5.16,.272,0,9)
 for(const x of [-39.71,-15.56,6.45,30.77,44.88])add('oleander',x,-6.412,1.44,.89,0,.78)
 for(const x of [-42.15,-25.893,-13.662,9.117,30.639,45.7])add('lamp',x,-3.62,.152,.151)
 for(const [x,z] of [[7.996,-17.44],[24.3,-10.38],[-11.29,-28.56],[2.695,-42.87],[24.7,-37.36]])
   add('palm',x,z,.432,.454,0,1.22)
 trees([[-43.37,-18.04,1.19],[-31.52,-17.23,1.02],[-27.03,-12.71,1.25],[-14.9,-21.35,1.04],
   [-9.63,-43.41,1.34],[.51,-48.32,1.16],[12.37,-24.16,1.19],[14.68,-6.88,1.12],
   [25.84,-33.82,.98],[30.573,-12.09,1.06],[46.55,-15.16,1.258],[44.54,-36.6,1.343],
   [49.61,-6.34,1.29],[53.831,-9.602,1.36],[55.288,-6.722,1.09],[51.74,-15.83,1.52],
   [57.29,-19.16,1.079],[51.4,-25.78,1.22],[53.8,-30.47,1.492],[49.89,-37.22,1.19]])
 for(const x of [-9.846,6.369,27.113,44.833])car(x,3.924,-Math.PI/2)
 patch('garden',[-44.7,front],[47.79,front],[48,-28.95],[-44.7,-28.95])
 patch('grass',[-12.5,-28.98],[47.52,-28.98],[47.96,-52.46],[-12.52,-52.43])
}

export function montornesPlan(map,obstacles,parked,height){
 const {plot,complete}=patioPlan(obstacles,parked,'montornes')
 const hasClub=map.roads?.some(r=>r.id===24271365)
 if(hasClub)social(plot(club,'club-montornes',[-55,55,-122,4.55]),height)
 if(map.roads?.some(r=>r.id===24270833))
   homes(plot(ebre,'masia-rodriguez',[-45.41,58.4,-53.18,4.67]))
 return complete(hasClub?walking(height):()=>0)
}
