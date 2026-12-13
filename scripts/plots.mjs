import {dist,collides,segment,buildingIndex} from '../src/geo.js'
// Identify likely front edges. Keep this layer independent of observed and OSM walls.
export function frontages(map,plots){
 const grid=new Map()
 const key=([x,z])=>Math.floor(x/32)+10000*Math.floor(z/32)
 function add(p,k,width=0){
  for(let i=1;i<p.length;i++){
    const a=p[i-1],b=p[i],n=Math.ceil(dist(a,b)/22)
    if(!n)continue
    for(let j=0;j<=n;j++){
     const id=key(a.map((x,r)=>x+(b[r]-x)*j/n))
     if(!grid.has(id))grid.set(id,[])
     grid.get(id).push({a,b,k,width})
    }
  }
 }
 for(const r of map.roads)add(r.p,r.walk?'walk':'road',r.w/2)
 for(const [,p]of map.walls)add(p,'wall')
 const poolPoints=map.pools.map(p=>p.reduce((a,b)=>a.map((v,i)=>v+b[i]/p.length),[0,0]))
 const sample=map.buildings.map(b=>b.p[0])
 const points=new Map()
 for(const [list,kind]of [[poolPoints,2],[sample,1]])for(const p of list){
  const k=key(p)
  if(!points.has(k))points.set(k,[])
  points.get(k).push([p,kind])
 }
 const solid=buildingIndex(map.buildings)
 map.yards=[];map.borders=[];map.parcelCount=plots.length
 for(const p of plots){
   const area=Math.abs(p.reduce((a,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return a+x*v-z*u},0))*.5
   if(area<170||area>27500)continue
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
   const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs)
   if(right-left>360||bottom-top>360)continue
   if(right>-223&&left<-85&&top<1050&&bottom>374||right>-108&&top<160&&bottom>-1760)continue
   let use=0
   for(let i=Math.floor(left/32);i<=Math.floor(right/32);i++)for(let j=Math.floor(top/32);j<=Math.floor(bottom/32);j++){
     for(const [[x,z],k]of points.get(i+j*10000)||[])if(k>use&&collides(p,x,z,0))use=k
   }
   if(!use)continue
   const gardens=use===2
   if(area>310)map.yards.push([gardens?'lawn':'patio',p])
   let open=false
   for(let i=0;i<p.length;i++){
     const a=p[i],b=p[(i+1)%p.length],length=dist(a,b)
     if(length<2.1)continue
     const n=Math.ceil(length/5),at=t=>a.map((x,k)=>Math.round(10*(x+(b[k]-x)*t/n))/10)
     for(let j=0;j<n;j++){
      const m=at(j+.5),[x,z]=m,id=key(m)
      if(solid(x,z,1.3)||solid(...at(j),.52)||solid(...at(j+1),.52))continue
      let close=false,bad=false
      for(let u=-1;u<=1&&!bad;u++)for(let v=-1;v<=1&&!bad;v++){
       for(const q of grid.get(id+u+10000*v)||[]){
        const d=segment(x,z,q.a,q.b).d-q.width
        if(d<(q.k==='road'?1.5:q.k==='wall'?2.9:.92)){bad=true;break}
        if(d<9&&q.k==='road'){
         const den=dist(q.a,q.b)*length
         const angle=Math.abs((a[0]-b[0])*(q.a[0]-q.b[0])+(a[1]-b[1])*(q.a[1]-q.b[1]))/den
         if(angle>.85)close=true
        }
       }
      }
      if(!close||bad)continue
      if(!open){open=true;continue}
      map.borders.push([gardens?'gardenEdge':'patioEdge',[at(j),at(j+1)]])
     }
   }
 }
 console.log('Patios y jardines',map.yards.length,'tramos sugeridos',map.borders.length)
}
