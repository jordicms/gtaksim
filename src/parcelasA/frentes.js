import {casasVistas} from '../acabado/sur.js'

// PNOA and the street views agree on the front two roofs and, separately,
// on a small tiled outbuilding. Only the front section up to the
// visible roof break is represented. Never edit BU or infer an address.
// Keep these reversible when imagery or the survey is refreshed.
import {casasB} from '../acabado/zonaB.js'
import {nichosVistos} from '../singulares/cementerio.js'
import {casasCampo} from '../singulares/campo/vistas.js'

const candidates=[
 {plot:5595,source:'2cb',p:[[-1070.7,-61.3],[-1072.1,-53.9],[-1079.95,-54.977],[-1079.95,-62.66]],levels:2,h:6.23},
 {plot:5820,source:'2ci',p:[[-1043.4,-165.5],[-1046.6,-162.1],[-1056.3,-171.1],[-1053.3,-174.4]],levels:2,h:6.12},
 {plot:6189,source:'3cu',p:[[-764.49,-125.37],[-765.77,-132.35],[-760.68,-133.301],[-759.40,-126.31]],levels:1,h:2.735},
 ...casasVistas,
 ...nichosVistos,
 ...casasCampo
]
export function observedFronts(map){
 const raw=map.buildings
 if(raw?.length!==22760||raw[19952].p[3]?.join()!=='-1070.7,-61.3'||
    raw[20791].p[1]?.join()!=='-1046.6,-162.1')return []
 return [...candidates,...casasB]
}

// A side row of openings was deduced when the gap next to it was empty.
// Once an observed volume fills that gap the windows and balcony would be
// buried in it. Withdraw the row unless the face already has its own
// observed elevation, which replaces the deduced openings.
export function clearBuried(fronts,added,elevations){
 const cleared=[]
 const inside=(p,x,z)=>{
   let hit=false
   for(let i=0,j=p.length-1;i<p.length;j=i++){
     const [a,b]=p[i],[c,d]=p[j]
     if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)hit=!hit
   }
   return hit
 }
 for(const t of added){
   const xs=t.p.map(v=>v[0]),zs=t.p.map(v=>v[1])
   const box=[Math.min(...xs)-1,Math.max(...xs)+1,Math.min(...zs)-1,Math.max(...zs)+1]
   for(const [b,faces] of fronts){
     if(!b.p?.some(([x,z])=>x>box[0]-30&&x<box[1]+30&&z>box[2]-30&&z<box[3]+30))continue
     for(const [j,f] of Object.entries(faces)){
       if(f.style!=='side'||!f.module||elevations?.get(b)?.[j])continue
       const a=b.p[j],end=b.p[(+j+1)%b.p.length],len=Math.hypot(end[0]-a[0],end[1]-a[1])
       const dx=f.side*(end[0]-a[0])/len,dz=f.side*(end[1]-a[1])/len,bays=f.module.bays
       let buried=false
       for(let k=0;k<bays&&!buried;k++)for(const shift of [-.32,0,.32]){
         const u=len*((k+.5+shift)/bays-.5)
         for(const v of [.03,.117,.2])if(inside(t.p,(a[0]+end[0])*.5+dx*u-dz*v,(a[1]+end[1])*.5+dz*u+dx*v))buried=true
       }
       if(buried){delete faces[j];cleared.push([b,+j])}
     }
   }
 }
 return cleared
}

