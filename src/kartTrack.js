import {offset} from './ratlla.js'
import {dist} from './geo.js'

// Local X follows the long wall of the café, Z points to the road.
// The raceway in the map is only a walking line. Preserve its two
// interlocking loops, but round the bends before offsetting either edge.
export const kartBase=[-1242.8,821.2,Math.atan2(.3,20.7)]
const c=Math.cos(kartBase[2]),s=Math.sin(kartBase[2])
export const kartPoint=(u,v,a=0)=>{
 const p=offset(kartBase,u,v)
 p[2]+=a
 return p
}
export function kartLocal(x,z){
 const u=x-kartBase[0],v=z-kartBase[1]
 return [u*c-v*s,u*s+v*c]
}

// Control polygon in metres, starting at the chequered line. The short
// joining strips on the infield are separate from the driving line.
const outline=[
 [44,-47.98],[76,-48.62],[94,-49.02],[100.7,-47.41],[104.42,-42.25],[108.86,-34.96],
 [115.6,-31.64],[123.9,-28.86],[128.05,-23.32],[126.92,-16.46],[121.93,-12.04],
 [114.06,-11.92],[104.63,-17.16],[92.38,-23.9],[83.66,-25.72],[75.44,-24.12],
 [69.84,-18.96],[68.19,-12.49],[70.61,-6.07],[76.92,-1.85],[85.16,-2.16],
 [94.74,-2.46],[103.2,.64],[110.3,6.17],[114.53,13.66],[113.8,20.64],
 [108.11,25.09],[101.89,25.38],[70.61,18.55],[60.1,16.08],[54.1,11.86],
 [51.83,6.16],[50.91,-8.26],[50.5,-18.12],[48.28,-24.81],[43.41,-28.76],
 [36.28,-29.52],[13.2,-28.68],[-2.2,-28.09],[-9.11,-25.19],[-13.55,-18.76],
 [-17.32,-8.27],[-23.69,1.28],[-32.16,6.2],[-42.72,7.99],[-68.59,8.48],
 [-77.71,7.61],[-84.4,2.81],[-87.75,-4.95],[-88.26,-29.18],[-86.59,-37.37],
 [-81.07,-43.05],[-73.37,-45.88],[-45.03,-46.41],[-38.29,-44.12],[-34.34,-38.31],
 [-35.11,-31.98],[-40.39,-27.1],[-46.21,-26.91],[-54.52,-29.58],[-62.6,-29.43],
 [-69.04,-25.61],[-72.06,-19.05],[-70.44,-11.96],[-64.47,-6.02],[-56.22,-3.3],
 [-45.35,-4.16],[-36.59,-9.41],[-29.65,-18.26],[-23.97,-28.23],[-18.71,-39.09],
 [-13.37,-44.52],[-5.39,-46.91],[16.87,-47.43]
]
const spurs=[
 [[-33.8,6.74],[-24.2,7.1],[-14.28,7.65],[-9.01,6.14],[-7.09,2.57],[-7.28,-3.29],[-10.31,-8.76],[-15,-14.92]],
 [[-22.31,-29.2],[-14.15,-18.03]],
 [[3.5,-47.22],[4.12,-28.36]],
 [[51.89,4.76],[68.38,-7.03]],
 [[63.19,-48.39],[65.1,-40.76]]
]
export const kartWidth=8.04
function ribbon(knots,loop,width){
 const count=knots.length,n=loop?count:count-1
 const get=i=>knots[loop?(i+count)%count:Math.max(0,Math.min(count-1,i))]
 function tangent(i){
   const a=get(i-1),b=get(i),c=get(i+1)
   const left=dist(a,b)||1,right=dist(b,c)||1
   const x=(b[0]-a[0])/left+(c[0]-b[0])/right,z=(b[1]-a[1])/left+(c[1]-b[1])/right
   const size=Math.hypot(x,z)||1
   return [x/size,z/size]
 }
 const pts=[]
 let length=0
 function emit(x,z){
   const last=pts.at(-1)
   if(last)length+=Math.hypot(x-last.x,z-last.z)
   pts.push({x,z,d:length})
 }
 for(let i=0;i<n;i++){
   const a=get(i),b=get(i+1),len=dist(a,b),u=tangent(i),v=tangent(i+1)
   const steps=Math.ceil(len/1.26)
   for(let j=0;j<steps;j++){
     const t=j/steps,m=1-t
     const f=k=>a[k]+(b[k]-a[k])*t*t*(3-2*t)+len*t*m*(m*u[k]-t*v[k])
     emit(f(0),f(1))
   }
 }
 emit(...get(n))
 for(const [j,p] of pts.entries()){
   const a=pts[j-1]??(loop?pts.at(-2):p),b=pts[j+1]??(loop?pts[1]:p)
   const len=Math.hypot(b.x-a.x,b.z-a.z)
   p.tx=(b.x-a.x)/len
   p.tz=(b.z-a.z)/len
 }
 return {pts,length,width}
}
export const circuit=ribbon(outline,true,kartWidth)
export const pitLinks=spurs.map((path,i)=>ribbon(path,false,[4.34,4.89,4.74,2.22,1.71][i]))
export function circuitAt(d,side=0){
 const {length,pts}=circuit
 d=((d%length)+length)%length
 let lo=0,hi=pts.length-1
 while(hi-lo>1){
   const mid=(hi+lo)>>1
   if(pts[mid].d>d)hi=mid
   else lo=mid
 }
 const a=pts[lo],b=pts[hi],t=(d-a.d)/(b.d-a.d)
 const v=k=>a[k]+(b[k]-a[k])*t
 const angle=Math.atan2(v('tx'),-v('tz'))
 const p=kartPoint(v('x')+Math.cos(angle)*side,v('z')+Math.sin(angle)*side,-angle)
 return {p:p.slice(0,2),a:-p[2]}
}

// A tyre is about 62 cm across. Use short runs where the two loops
// approach each other. Leave the marshalling lanes open at either end.
const runs=[
 [14,18,1],[43,67,1],[84,112,1],[94,109,-1],[157,185,-1],[170,178,1],
 [207,216,1],[230,252,1],[263,277,1],[296,311,1],[340.4,350,-1],[350,369,1],
 [380,387,-1],[394,405,-1],[427,442,1],[457,471,1],[489,505,1],[514,528,-1],
 [535,553,1],[580,610,1],[594,603,-1],[631,667,-1],[685,698,-1],[731,742,1],[754,770,1]
]
export function tyreRuns(){
 return runs.map(([start,end,side],j)=>{
   const sample=d=>circuitAt(d,side*5.05).p
   const pts=[sample(start)]
   let p=pts[0]
   // Measure along the tyre wall, since it is much shorter than the
   // centre line on the inside of a corner.
   for(let d=start+.047;d<=end;d+=.047){
     const q=sample(d)
     if(dist(p,q)<.621)continue
     pts.push(q)
     p=q
   }
   return {pts,j}
 })
}
