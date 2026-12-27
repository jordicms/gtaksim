import {lineX,dist,segment,rect,random} from './geo.js'
import {visits} from './visits.js'
import {cierres,enPlaza} from './torre.js'

export function walkLine(map){
 const points=map.roads.filter(r=>r.kind==='pedestrian'&&/Ferrandis|Bernat Artola|Pilar Coloma/.test(r.name)&&r.p[0][0]>-90&&r.p[0][1]<151&&r.p[0][1]>-1670&&!(r.p[0][1]===-816.3||r.p[0][1]===-771.6)).flatMap(r=>r.p)
 return [[-23.9,-1668.6],...points,[-55.5,-716.4],[-60,-730.2],[-67.6,148]].sort((a,b)=>a[1]-b[1]).filter((p,i,l)=>!i||p[1]!==l[i-1][1])
}

// This plan is independent of the two scenery variants. Positions along
// Ferrandis use the pedestrian way, with positive offsets towards the water.
export const towerBeds=[[-14,6],[-8,28],[14.65,28.5],[11,-8],[-12.75,-7.6]]
export const plazaEnd=-72
export const arrivalPath=[[-65.59,161.84],[-63.7,157.7],[-63.8,151.6],[-65.77,147.45]]
export const inTorreon=(x,z)=>z>=plazaEnd&&z<=158&&x>=-78&&x<=41
export const walkwayIds=[
 106837213,169409392,169409393,1033556421,1033556422,1033556423,169409397,169409399,234998806,378023312,378023814,
 378023815,378023816,586081085,871703522,1185849411
]
export function torreonPlan(map,obstacles=[]){
 if(!map.roads?.some(r=>r.id===169409377))return
 const axis=walkLine(map),road=z=>lineX(axis,z)
 const angle=z=>Math.atan2(road(Math.min(z+2,148))-road(z-2),Math.min(4,150-z))
 const at=(z,d=0)=>{
   const a=angle(z)
   return [road(z)+d*Math.cos(a),z-d*Math.sin(a)]
 }
 const walk=axis.filter(([x,z])=>z>plazaEnd)
 walk.unshift(at(plazaEnd))
 const paths=[{id:'paseo',p:walk,w:9.2}]
 for(const r of map.roads){
   if(!walkwayIds.includes(r.id))continue
   const p=r.p.filter(([x,z])=>x>-81&&x<50&&z>plazaEnd)
   if(p.length>1)paths.push({id:r.id,p,w:r.kind==='steps'?2.4:3})
 }
 // The central boardwalk follows the mapped footway. The side links,
 // widths and garden footprints are estimates.
 const pier=map.roads.find(r=>r.id===34437785).p.filter(([,z])=>z<=178)
 for(const [id,p,w] of [
  ['tarima',pier,4.6],
  ['enlace',[[-77.5,179.6],[-71.15,169.9],...arrivalPath,at(145.5)],3.7],
  ['torre',[at(34),[-15.5,35],[-5,34],[6,33]],3.5],
  ['sombra',[at(61),[-25,60],[-19.5,62],[-10,60],[-4,58]],3.2],
  ['cala',[[-4,91],[9,93],[22,94],[35,93],[45,91]],2.16],
  ['arena',[[16,5],[33,7],[49,8],[60,8]],2.32],
  ['jardin',[at(-35),[-6,-35],[5,-32],[8,-23],[5,-15],[-3,-11],[-12,-11],at(-12)],3.3]
 ])paths.push({id,p,w})
 function nearPath([x,z],r=.5){
   return paths.some(({p,w})=>p.some((b,i)=>i>0&&segment(x,z,p[i-1],b).d<w/2+r))
 }
 // Lo mismo sin contar el propio paseo.
 const cruza=([x,z],r)=>paths.some(({p,w},k)=>k>0&&p.some((b,i)=>i>0&&segment(x,z,p[i-1],b).d<w/2+r))
 const raised=paths.filter(v=>['tarima','cala','arena','enlace'].includes(v.id))
 function pavement(x,z){
   if(z<plazaEnd||z>182||x< -82||x>63)return 0
   if(z<=148&&Math.abs(x-road(z))*Math.cos(angle(z))<=5.22)return .035
   for(const {p,w,id} of raised){
     if(p.some((b,i)=>i>0&&z>=Math.min(p[i-1][1],b[1])-w/2&&z<=Math.max(p[i-1][1],b[1])+w/2&&
       segment(x,z,p[i-1],b).d<w/2))return id==='enlace'?.018:.006
   }
   return 0
 }
 const props=[],barriers=[]
 for(const p of towerBeds)obstacles.push({p:rect(...p,2.24,2.24)})
 // La pasarela, las letras y la valla al pie de la torre.
 for(const p of cierres)obstacles.push({p:p.map(q=>enPlaza(q,visits[0][1],visits[0][2]))})
 function prop(kind,p,a=0,w=.25,size=1){
   props.push({kind,p,a,size})
   if(w>0)obstacles.push({p:rect(...p,w,w)})
 }
 function wall(kind,a,b,width,h){
   const l=dist(a,b),x=(b[1]-a[1])*width/(2*l),z=(a[0]-b[0])*width/(2*l)
   const shift=([u,v],s)=>[u+s*x,v+s*z]
   barriers.push({kind,a,b,width,h})
   obstacles.push({p:[shift(a,1),shift(b,1),shift(b,-1),shift(a,-1)]})
 }
 const between=(kind,d,start,end,w,h)=>{
   let a=at(start,d)
   for(let z=start;z<end;z+=3){
     const b=at(Math.min(end,z+3),d)
     wall(kind,a,b,w,h)
     a=b
   }
 }
 for(const s of [-1,1])between('rail',s*4.68,120.8,148,.134,1.08)
 for(const [from,to] of [[106,120.8],[66,94],[46,57],[18,27],[-5,2]]){
   between('seat',4.67,from,to,.62,.49)
 }
 for(const z of [116.6,112.3,96,81,75,69,60,26,21,5,-2,-23,-29,-57]){
   wall('seat',at(z-1,-4.42),at(z+1,-4.42),.59,.48)
 }
 for(const z of [145,126,108,87,68,41,26,4,-21,-44,-63])prop('lamp',at(z,-4.15),angle(z))
 prop('sign',at(146,-3.45),angle(146))
 prop('mosaic',at(114,-7.63),0,.76)
 for(const z of [121,92,63,31,12,-14,-47,-66])prop('bollard',at(z,3.8))
 const rng=random(914)
 function tree(kind,p,size){
   if(nearPath(p,.63)||props.some(q=>dist(q.p,p)<2.9)||barriers.some(({a,b})=>segment(...p,a,b).d<1.6))return
   if(dist(p,[.2,9])<15||p[0]>=lineX(map.shore,p[1])-17)return
   prop(kind,p,rng()*Math.PI*2,.55,size)
 }
 for(let z=40;z<122;z+=6.4){
   tree('pine',at(z,8+rng()*1.8),6.2+rng()*3.2)
   tree('pine',at(z+2,14+rng()*1.6),7.3+rng()*2.9)
 }
 for(let z=42;z<124;z+=8.7){
   tree('pine',[-10+rng()*4,z],6.1+rng()*2.8)
   tree('palm',[1.9+rng()*5,z],6.9+rng()*3.2)
 }
 for(const p of [[-25,33],[-21,48],[-35,73],[-20,110],[-32,119],[-12,124],[11,35],[2,37],
   [21,21],[25,15],[24,2],[21,-7],[23,-21],[24,-30],[3,-22],[-7,-18],[-5,-40],[-1,-59],[7,-62]]){
    tree('palm',p,6.85+rng()*3.72)
 }
 for(const [x,z,a] of [[3,49,.38],[.4,64,-.17],[.4,87,.09],[12,39,.33],[24.4,11,.11],[22.8,-2,-.08],[21.7,-13,.03],[-7,-15,.6],[-8,-29,1.6]]){
   const step=s=>[x+s*Math.sin(a),z+s*Math.cos(a)]
   wall('bench',step(-1.1),step(1.1),.59,.68)
 }
 // Bancos de piedra en cubo y macetas donde acaba la losa, entre los tramos de
 // banco corrido y sin tapar ningún sendero.
 for(let z=-68,i=0;z<119;z+=4.3,i++){
   const p=at(z,4.32),lejos=q=>dist(q,p)>1.6
   if(cruza(p,.75)||!props.every(q=>lejos(q.p))||barriers.some(({a,b})=>segment(...p,a,b).d<.95)||towerBeds.some(q=>dist(q,p)<2.2))continue
   prop(i%5===2?'maceta':'cubo',p,angle(z),.5)
 }
 const bank=map.surfaces?.find(([k,p])=>k==='water'&&p.some(([x,z])=>x===-69.6&&z===124.1))?.[1]
 return {at,road,angle,paths,props,barriers,nearPath,cruza,bank,pavement}
}
