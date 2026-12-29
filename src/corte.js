import {clamp,dist,lineX,move,segment} from './geo.js'
import {footprint,localPoint} from './ratlla.js'
import {jardinesSur,surveyedReturn} from './parcelasA/retornos.js'
import {avenidaMedida} from './parcelasB5/sur/avenida.js'
import {trafficModel} from './vehicles.js'

// Z decreases towards the Torreón. Positive normal offsets face the sea.
// Share the joins with the residential strip and the small turning circle.
export const split=384.8,crossBike=341.5,join=396.6,turn=161.5
export const centre=[-69.17,151.67]
export const islandRadius=1.09
const roads=[664892729,441628273,24842276]
const boardwalk=[24842379,145788274,1149637076,145788275,1585525373,1585525374]
export const onCorte=(id,a,b)=>roads.includes(id)&&Math.max(a[1],b[1])<=join
export const cortePath=(id,a,b)=>boardwalk.includes(id)||id===24035040||
 id===34437785&&Math.min(a[1],b[1])>=177.6&&Math.max(a[1],b[1])<=405||
 id===95948733&&Math.max(a[1],b[1])<=396
export const inCorte=(x,z)=>z>=148&&z<=398&&x< -54&&x> -218&&(
 z<167&&Math.hypot(x-centre[0],z-centre[1])<20||
 z>330&&Math.abs(x+185.1+.309*(z-crossBike))<16||
 z<355&&Math.abs(x+75.3+.61*(z-turn))<16)
export const atCorteZebra=(x,z)=>z===279.8&&x===-147.4
export const entrance=(z,r=0)=>Math.abs(z-177.2)<3.54+r||Math.abs(z-213.2)<3.42+r
const lerp=(a,b,t)=>a+(b-a)*clamp(t,0,1)
export const cycle=z=>lerp(3.28,4.45,(z-370)/14)+1.62*clamp((355-z)/13.5,0,1)
export const curb=z=>z>crossBike?cycle(z)+1.15:lerp(7.99,6.05,(z-331)/10.5)
// Al salir del cruce el carril bici es verde; después, rojo (noviembre de 2024).
export const verdeHasta=359.5
export const inlandCurb=z=>lerp(-5.4,-5.55,(z-322)/14)
export const zebra=z=>Math.abs(z-279.8)<2.06
const lightSites=[184,209,234,258,283,308,333,387]
export function cortePlan(map,obstacles=[],parked=[]){
 const line=map.roads.filter(r=>roads.includes(r.id)).flatMap(r=>r.p)
   .sort((a,b)=>a[1]-b[1]).filter((p,i,l)=>!i||p[1]!==l[i-1][1])
 if(!line.length)return
 const x=z=>lineX(line,z)
 const at=(z,d=0)=>{
   const a=Math.atan2(x(z+4)-x(z-4),8)*clamp((join-z)/8,0,1)
   return [x(z)+d*Math.cos(a),z-d*Math.sin(a),a]
 }
 const pos=(z,d)=>at(z,d).slice(0,2)
 const marks=map.crossings.filter(p=>atCorteZebra(...p)).map(([x,z])=>({
   p:[x,z],z,a:-at(z)[2],dual:true,coast:true,from:6.19,far:8.77,enter:-5.28,leave:7.86
 }))
 const cuts=[turn,join,crossBike,split,336,332,328,173,170,277.74,281.86,368,372]
 for(let z=turn;z<join;z+=1.51)cuts.push(z)
 for(const s of [-1,1])cuts.push(177.2+s*3.54,213.2+s*3.42)
 cuts.sort((a,b)=>a-b)
 const paths=map.roads.filter(r=>boardwalk.includes(r.id)||r.id===34437785)
  .map(({id,p,surface,w})=>({id,w:id===34437785?4.6:w,wood:surface==='wood',
    p:id===34437785?p.filter(([,z])=>z>=177.6&&z<=405):id===1149637076?[pos(279.8,8.05),...p]:p}))
 const nearPath=([x,z],r)=>paths.some(path=>path.p.some((p,i,l)=>
   i&&segment(x,z,l[i-1],p).d<path.w/2+r))
 const bays=[],fences=[],fixtures=[]
 // The paint, car and collider all use the same local frame. Reserve the
 // full width of the pedestrian path, both driveways and the tour arrival.
 function bay(z,d,rot,occupied,index,last=false){
   const [x,t,a]=at(z,d),p=[x,t],angle=-a+rot
   const slot={z,d,p,a:angle,occupied,last}
   bays.push(slot)
   if(!occupied)return
   const seed=((index*37+7)%97)/97
   const [l,w]=trafficModel(seed).size
   parked.push({p,a:angle,v:0,parked:true,seed})
   obstacles.push({parked:true,p:footprint([x,t,-angle],2*w,2*l)})
 }
 // A half-bay break leaves room to see approaching pedestrians. Extra
 // yellow markings flank the ramp on the south side of the crossing.
 let i=0
 for(const [start,count] of [[182,30],[287,14]])for(let j=0;j<count;j++){
   const z=start+3.1*j
   const occupied=j%5!==1&&j%5!==4
   bay(z,5.63,.8,occupied,i++,j===count-1)
 }
 for(let z=184,j=0;z<329;z+=5.61,j++){
   if(entrance(z,2.4)||Math.abs(z-279.8)<5.51)continue
   bay(z,-4.31,Math.PI,j%5!==1&&j%5!==3,i++)
 }
 function add(kind,z,d,w,l=w){
   const p=at(z,d)
   fixtures.push({kind,z,d,p})
   obstacles.push({p:footprint(p,w,l)})
 }
 for(const z of lightSites)add('lamp',z,inlandCurb(z)-.17,.142)
 for(const z of [333,334.62,336.24,337.86])add('bin',z,-4.36,1.53,1.32)
 add('sign',282.28,8.17,.098)
 add('back',277.32,-5.59,.098)
 add('end',377.5,curb(377.5)+.22,.11)
 // Keep return walls out of both public passages and the service lanes.
 // A surveyed fence replaces the inferred one, not the trees behind it.
 const gardens=[]
 for(const side of [-1,1])for(let a=side<0?168:170.5;a<join;a+=2.35){
   const b=Math.min(join,a+2.35),z=(a+b)/2
   if(side<0&&(entrance(z,2)||z>338&&z<388))continue
   const edge=t=>pos(t,side>0?curb(t)+1.86:inlandCurb(t)-1.81)
   const start=edge(a),end=edge(b),l=dist(start,end)
   const p=[(start[0]+end[0])/2,(start[1]+end[1])/2,Math.atan2(end[0]-start[0],end[1]-start[1])]
   if(nearPath(p,1.52)||surveyedReturn(map,side,p))continue
   const style=side<0?z<240?'rail':'green':z<209?'slats':z<279?'white':z<342?'stone':'rail'
   const measured=jardinesSur(map,side,p)||avenidaMedida(map,side,p)
   gardens.push({p,side,l,style,z,measured})
   if(measured)continue
   fences.push(gardens.at(-1))
   obstacles.push({p:footprint(p,.26,l)})
 }
 const island=[-197.25,365.5,-.136]
 obstacles.push({p:footprint(island,1.99,.105)},{p:Array.from({length:40},(_,i)=>move(centre,i*Math.PI/20,islandRadius))})
 function pavement(x,z){
   if(!inCorte(x,z))return 0
   const [t,d]=localPoint(at,x,z)
   if(t<turn-1e-5||t>join)return 0
   const left=inlandCurb(t),right=curb(t)
   if(d<left&&d>left-1.76&&(t<336||t>387)&&!entrance(t)||
     d>right&&d<right+1.68)return zebra(t)||Math.abs(t-370)<2?.033:.115
   return 0
 }
 return {at,pos,cuts,marks,bays,paths,nearPath,fixtures,fences,gardens,pavement,island}
}
