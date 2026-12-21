import {ShapeUtils,Vector2} from 'three'
import {dist} from '../geo.js'
import {tile} from '../parcelasA/piezas.js'

const stone='#f1d7b6',beam='#815f59',shadow='#cead8d',white='#fbf8ef',glass='#83919b'

// Las Vegas 1. The survey splits the slab into thirteen rings. In the
// street view below the windows the eye continues to the car shelters.
// Leave only the two stair cores, lobby and surveyed lines of columns.
// The lobby and the piers use the same corners here and in the sim.
export function vegasGround({piers,lobby}){
 const columns=piers.map(([x,z,r=.216])=>
   [[-r,-r],[r,-r],[r,r],[-r,r]].map(([u,v])=>[x+u-.045*v,z+v+.045*u]))
 if(lobby)columns.push(lobby)
 return columns
}

export function porticoVegas({quad},tiles,block,profile){
 const {base,p,h,levels}=block,step=h/levels,soffit=step-.267
 const {piers,lobby,faces,terrace}=profile
 const at=([x,z],y)=>[x,base+y,z]
 function face(a,b){
   const w=dist(a,b),dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w
   const pt=(u,y,v)=>[a[0]+u*dx-dz*v,y+base,a[1]+u*dz+dx*v]
   const panel=(l,r,y,t,v,c,name)=>{
     const q=[pt(l,y,v),pt(l,t,v),pt(r,t,v),pt(r,y,v)]
     if(tiles&&name)tile(tiles,name,q[3],q[0],q[1],q[2],c)
     else quad(name==='vidrio'||name==='galeria'?glass:c,...q)
   }
   return {w,panel,pt}
 }
 // No underside spanning a notch in a non-convex BU.
 const triangles=ShapeUtils.triangulateShape(p.map(v=>new Vector2(...v)),[])
 function deck(y,c){
   for(const [a,b,d]of triangles)quad(c,at(p[a],y),at(p[b],y),at(p[d],y),at(p[d],y))
 }
 deck(soffit,'#e1d4c3')
 for(const [j,col]of vegasGround(profile).entries()){
   const court=j===piers.length,full=!court&&piers[j][3]
   for(let i=0;i<col.length;i++){
     const {panel,w,pt}=face(col[i],col[(i+1)%col.length])
     panel(0,w,-1.62,full?h:step,0,full?beam:stone)
     if(!court||i)continue
     const m=w*.482,l=m-1.11,r=m+1.11
     panel(l-.121,r+.121,.32,2.795,-.037,white)
     panel(l,r,.39,2.694,-.067,'#95aab4','vidrio')
     panel(m-.034,m+.034,.39,2.694,-.082,white)
     // Three shallow risers wholly inside the garden.
     for(let k=0;k<3;k++){
       const z=-1.482+.329*k,y=.13*(k+1)
       panel(l-.281,r+.284,k?y-.135:-.695,y,z,'#c7c7bf')
       const back=k===2?0:z+.33
       quad('#ebe7dd',pt(l-.281,y,z),pt(r+.284,y,z),pt(r+.284,y,back),pt(l-.281,y,back))
     }
   }
 }
 // Fins on the east wing, unequal pairs around the centre and narrow
 // slots in the end wall. Widths are metres, positions follow the BU.
 for(const [i,bays=[],back=0]of faces){
   const {w,panel}=face(p[i],p[(i+1)%p.length])
   const l=back&&i!==0?1.309:0,r=back&&i!==2?w-1.312:w
   panel(l,r,step,h,back,back?shadow:stone)
   if(!back)panel(0,w,soffit,step,back,beam)
   for(const [t,width,kind,opened=[]]of bays){
     const x=t*w,l=x-width/2,r=x+width/2
     if(kind==='slot')panel(l,r,step,h,back-.032,beam)
     for(let n=1;n<levels;n++){
       const y=step*n
       if(kind==='door'){
         panel(l,r,y+.083,y+2.598,back-.042,'#d9d9d4','galeria')
         continue
       }
       if(kind==='slot'){
         panel(l,r,y+.58,y+1.038,back-.054,white,'vidrio')
         continue
       }
       const open=opened.includes(n)
       panel(l,r,y,y+.942,back-.038,beam)
       panel(l,r,y+2.294,y+step,back-.038,beam)
       panel(l,r,y+.942,y+2.294,back-.045,open?'#dce4ec':white,open?'vidrio':'persiana')
     }
   }
 }
 if(!terrace)return
 const {edges,closed,shades=[]}=terrace
 for(let n=1;n<=levels;n++){
   const y=n*step,z=y+step-.268
   if(n>1)deck(y-.267,'#e3d3bd')
   if(n!==levels&&tiles)deck(y,'#b29a7a')
   for(const i of edges){
     const {w,panel}=face(p[i],p[(i+1)%p.length])
     panel(0,w,y-.267,y,-.011,beam)
     if(n===levels)continue
     if(w<.55){
       panel(0,w,y,z,0,stone)
       continue
     }
     const glazed=closed.includes(n)
     const count=Math.ceil(w/1.94)
     if(glazed)for(let k=0;k<count;k++){
       panel(k*w/count,(k+1)*w/count,y+.012,z,.085,'#e3e3da',n===1||n===4?'media':'vidrio')
       if(tiles)panel(k*w/count,k*w/count+.041,y,z,.064,white)
     }
     if(tiles)for(let k=0;k<count;k++)panel(k*w/count,(k+1)*w/count,y+.068,y+.985,.026,white,'barras')
     panel(0,w,y+.948,y+1.01,0,white)
     if(shades.includes(n)){
       panel(0,w,y+2.39,z,-.022,'#f3d9b7','toldo')
       panel(0,w,y+2.341,y+2.409,-.035,'#c28a55')
     }
   }
 }
}
