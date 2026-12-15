import {lineX,bearing,buildingIndex,collides} from '../src/geo.js'

// Approximate canopy positions in existing residential parcels. Varying
// brightness distinguishes texture-rich clumps from courts and flat lawns.
// The game checks again against all roads, entries, furniture and pools.
export function gardens(map,rgb){
 const c=Math.cos(bearing),s=Math.sin(bearing)
 const occupied=buildingIndex([...map.buildings,...map.pools.map(p=>({p}))])
 const sites=new Map()
 const source=(x,z)=>rgb(x*c-z*s,-x*s-z*c)
 const excess=p=>((p>>8)&255)-Math.max(p>>16,(p&255)-3)
 for(const [kind,p] of map.yards){
   if(kind!=='lawn'&&kind!=='patio')continue
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
   const left=3*Math.floor(Math.min(...xs)/3),right=Math.max(...xs)
   const top=3*Math.floor(Math.min(...zs)/3),bottom=Math.max(...zs)
   for(let z=top;z<=bottom;z+=3)for(let x=left;x<=right;x+=3){
     const key=x+'_'+z
     if(sites.has(key)||x>lineX(map.shore,z)-42||!collides(p,x,z,0))continue
     const ctr=source(x,z)
     if(excess(ctr)<1)continue
     let points=0,dark=255,bright=0,tone=0
     for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
       const q=source(x+i*.9,z+j*.9),g=(q>>8)&255
       dark=Math.min(dark,g);bright=Math.max(bright,g)
       if(excess(q)>=1&&g>34&&g<141){tone+=Math.min(excess(q),26);points++}
     }
     if(points<16||tone<84||bright-dark<34||occupied(x,z,2))continue
     const h=Math.min(8,Math.round(3+points*.12+tone*.007))
     sites.set(key,{x,z,h,rank:tone+.62*Math.min(140,bright-dark)})
   }
 }
 const placed=new Set(),result=[]
 const mark=(x,z)=>x+z*16384
 for(const {x,z,h} of [...sites.values()].sort((a,b)=>b.rank-a.rank)){
   if(placed.has(mark(x,z)))continue
   for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
     if(Math.hypot(i,j)*3<Math.max(7.4,h*1.2))placed.add(mark(x+3*i,z+3*j))
   }
   result.push([x,z,h])
 }
 return result
}
