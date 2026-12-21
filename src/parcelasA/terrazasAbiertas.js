import {dist} from '../geo.js'
import {tile} from './piezas.js'

const mix=(p,q,t)=>p.map((x,j)=>x+(q[j]-x)*t)

// BU records the perimeter of the upper terraces. Interpolate the depth
// on each party line, including the small taper towards the stair. The
// three round piers and the walkable portion use this exact same plan.
export function galleryPlan(p,i,{foot,posts}){
 const at=k=>p[(+i+k+p.length)%p.length]
 const end=(k,delta)=>d=>mix(at(k),at(k+delta),d/dist(at(k),at(k+delta)))
 const left=end(1,1),right=end(0,-1),point=(t,d)=>mix(left(d),right(d),t)
 const ring=p.slice()
 ring[+i]=right(foot)
 ring[(+i+1)%p.length]=left(foot)
 const piers=posts.map(([t,d,diameter])=>{
   const [x,z]=point(t,d)
   return Array.from({length:8},(_,k)=>{
     const turn=k*Math.PI/4
     return [x+diameter*.5*Math.cos(turn),z+diameter*.5*Math.sin(turn)]
   })
 })
 return {point,left,right,ring,piers}
}

const cream='#f7f2e6',concrete='#e1dace',soffit='#ede3d2',dark='#504f42'
export function openGallery({quad},block,i,spec,tiles){
 const {p,levels,base,h}=block,step=h/levels
 const {depth,foot,lip=.227,rail=dark,glass={},shade={},screen=[],doors}=spec
 const {left,right,point,piers}=galleryPlan(p,i,spec)
 const v=([x,z],y)=>[x,base+y,z]
 function face(c,l,r,b,t,name,n=1){
   const emit=(a,q)=>[v(a,b),v(q,b),v(q,t),v(a,t)]
   if(tiles&&name){
     for(let j=0;j<n;j++)tile(tiles,name,...emit(mix(l,r,j/n),mix(l,r,(j+1)/n)),c)
   }else if(name!=='barras')quad(name==null?c:name==='ladrillo'?c:'#618087',...emit(l,r))
 }
 const solid=Math.min(-.46,(block.foot??base-1)-base)
 for(const q of piers)for(let k=0;k<8;k++)face(cream,q[k],q[(k+1)%8],solid,h-lip)
 // Rear skin is broken only where the recessed frontage meets the two
 // flanks. There is no invisible wall across either side of the porch.
 const flank=(edge,j,reverse)=>{
   const end=dist(edge(0),j)
   const part=(x1,x2,y,t,c,name)=>{
     const a=edge(x1),b=edge(x2)
     face(c,reverse?b:a,reverse?a:b,y,t,name)
   }
   part(foot,end,solid,step,concrete)
   const strip=end-(reverse?1.387:1.04)
   part(depth,strip,step,h,'#e5dbc9')
   part(strip,end,step,h,'#b67c56','ladrillo')
 }
 flank(left,p[(+i+2)%p.length],true)
 flank(right,p[(+i+p.length-1)%p.length],false)
 face('#d8caba',left(foot),right(foot),solid,step)
 // Keep the full-width shadow line underneath the cantilever. Its upper
 // surface is the stock roof in the final storey.
 for(let k=1;k<=levels;k++){
   const y=k*step,d=k===1?foot:depth,top=k===levels
   const plate=(at,c)=>{
     const pts=[left(0),right(0),right(d),left(d)].map(q=>v(q,at))
     quad(c,...(at===y?pts:pts.reverse()))
   }
   plate(y-lip,soffit)
   if(!top)plate(y,concrete)
   const perimeter=[[left(depth),left(0)],[left(0),right(0)],[right(0),right(depth)]]
   for(const [j,[l,r]] of perimeter.entries()){
     face(cream,l,r,y-lip,y)
     if(!top){
       const metal=spec.white?.includes(k)?cream:rail
       face(metal,l,r,y+.036,y+.967,'barras',Math.ceil(dist(l,r)/2.116))
       face(metal,l,r,y+.936,y+1.008)
     }
   }
   if(k===1){
     face(cream,left(foot),left(depth),y-lip,y)
     face(cream,right(depth),right(foot),y-lip,y)
   }
   if(top)continue
   face('#e3daca',left(depth),right(depth),y,y+step)
   for(const [t,w]of doors){
     face('#f4f3ee',point(t-w/2,depth-.037),point(t+w/2,depth-.037),y+.061,y+2.431,'galeria')
   }
   const fill=(row,c,b,t,texture)=>{
     for(const [j,a,u] of row||[]){
       const [p,q]=perimeter[j]
       const inwards=z=>mix(mix(p,q,z),point(.5,depth*.53),.029)
       face(c,inwards(a),inwards(u),y+b,y+t,texture)
     }
   }
   fill(glass[k],cream,.042,step-lip,'galeria')
   fill(shade[k],'#53524a',.038,step-lip,'lamas')
   if(screen.includes(k))face('#d8cfb5',left(depth),left(.03),y+.014,y+.862)
 }
}
