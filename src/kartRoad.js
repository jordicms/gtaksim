import {LatheGeometry,Vector2} from 'three'
import {random} from './geo.js'
import {sueloVisto} from './calleviva/peldanos.js'
import {circuit,pitLinks,kartPoint,kartWidth} from './kartTrack.js'

const white='#fbfaf2',red='#da3e31',black='#1e2025',yellow='#f5cb26',blue='#244d9e'

// The adjacent strips share cross-sections, including at the seam just
// under the finish line. Evaluate the ground separately for each side
// and in the middle to follow the gradient west of the paddock.
export function raceway({height,asphalt,paint,strip}){
 function point(p,side,y){
   const [x,z]=kartPoint(p.x-p.tz*side,p.z+p.tx*side)
   return [x,height(x,z)+y,z]
 }
 function band(layer,a,b,left,right,y,c){
   layer.quad(point(a,left,y),point(b,left,y),point(b,right,y),point(a,right,y),c)
 }
 for(const lane of [circuit,...pitLinks]){
   const {pts,width}=lane,w=width/2,main=lane===circuit
   for(let i=1;i<pts.length;i++){
     const a=pts[i-1],b=pts[i]
     for(const side of [-1,1])band(asphalt,a,b,side*w,0,main?.031:.012,main?'#ffffff':'#dedbd6')
     if(!main)continue
     const before=pts[i-3]??pts.at(i-4),after=pts[i+2]??pts[i+3-pts.length]
     const turn=before.tx*after.tz-before.tz*after.tx
     for(const k of [-1,1]){
       const kerb=k*turn>.163
       band(paint,a,b,k*(w-.158),k*(w-.042),.061,white)
       if(!kerb)continue
       band(paint,a,b,k*(w-.02),k*(w+.653),.075,i%2?red:white)
       band(paint,a,b,k*(w+.654),k*(w+.727),.063,'#e6d4af')
     }
     if(Math.abs(turn)>.093){
       const line=Math.sign(turn)*Math.min(2.62,Math.abs(turn)*6.13)
       for(const off of [-.47,.47])band(asphalt,a,b,line+off-.109,line+off+.109,.047,'#dad8db')
     }
   }
 }
 // The start straight lies between two knots. Follow their actual
 // heading when painting the two-colour line and the staggered grid.
 const q=(x,z)=>kartPoint(44+x+.02*z,-47.98+z-.02*x)
 const mark=(x,z,w,d,color=white)=>strip(paint,q(x-w/2,z),q(x+w/2,z),d,0,.079,color)
 const a=kartWidth-2*.19
 for(let j=0;j<20;j++)for(let i=0;i<2;i++)mark((i-.5)*a/20,((j+.5)/20-.5)*a,a/20+.001,a/20+.001,(i+j)%2?white:black)
 for(let i=0;i<14;i++){
   const x=-2.56-i*2.48,z=i%2?-1.881:1.881
   for(const k of [-1,1])mark(x-.781,z+k*.871,1.635,.082)
   mark(x,z,.083,1.814)
   mark(x-1.228,z,.114,.304,yellow)
 }
 for(const x of [-39.61,-41.38,-43.15])mark(x,0,.134,7.53)
}

// A hollow tyre profile with a sidewall and a tread. One instanced
// mesh per visible cell serves both colours and every stack height.
const tyre=new LatheGeometry([[.151,-.099],[.278,-.098],[.309,-.078],[.313,.061],
 [.291,.092],[.21,.102],[.152,.089],[.151,-.099]].map(v=>new Vector2(...v)),10)
export function barriers(view,runs){
 const suelo=sueloVisto(view.height)
 const rng=random(8862)
 for(const {pts,j} of runs)for(const [i,[x,z]] of pts.entries()){
   const c=(Math.floor(i/5)+j)%2?blue:yellow
   const high=j%4===0||j===11
   // En tierra se apoyan en el suelo dibujado; solo estas filas pisan la explanada de boxes.
   const h=(j===12||j===13&&i<6||j===24&&i<4?view.height:suelo)(x,z)
   const standing=!high&&(j===5||j===8||j===9||j===14||j===15||j===23)
   if(standing){
     const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)]
     const angle=Math.atan2(a[1]-b[1],b[0]-a[0])
     view.batch.add(tyre,c,x,h+.236,z,1,1,1,angle,Math.PI/2)
     continue
   }
   for(let k=0;k<(high?3:2);k++){
     view.batch.add(tyre,k===0&&j%3===0?black:c,x+rng()*.042-.021,h+.104+.196*k,z+rng()*.04-.02,1,1,1,rng()*Math.PI)
   }
 }
}

// Half-buried tyres stand vertically under the wire along the road,
// unlike the stacked impact barriers inside the bends.
export function vergeTyres(view,p,w){
 const [x,z,a]=p,n=Math.floor(w/.644)
 for(let j=0;j<n;j++){
   const u=(j+.5-n/2)*.644
   const tx=x+u*Math.cos(a)-.224*Math.sin(a),tz=z-u*Math.sin(a)-.224*Math.cos(a)
   const y=view.height(tx,tz)
   view.batch.add(tyre,j%2?blue:yellow,tx,y+.08,tz,1,1.31,1,a,Math.PI/2)
 }
}
