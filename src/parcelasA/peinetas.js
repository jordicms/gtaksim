// Open ceramic panels in a straight parapet, with shallow segmental heads.
// Keep the openings when viewed from above or from the other pavement.
export function piercedParapet({quad,slab},{point,height,length},tiles,[bays,rise,shoulder,band,trim,clay]){
 const w=(length-.22)/bays,n=tiles?16:6
 slab(trim,0,height-.15,length,.215,.143,-.236)
 slab(trim,0,height+rise,length,.109,.114,-.216)
 for(let i=0;i<=bays;i++)slab(trim,(i-bays/2)*w,height+.035,.216,rise,.068,-.156)
 for(let i=0;i<bays;i++){
   const l=(i-bays/2)*w+.108,span=w-.216
   const h=t=>height+shoulder+4*t*(1-t)*band
   const p=(t,y,z)=>point(l+span*t,y,z)
   const top=height+rise
   for(let j=0;j<n;j++){
     const a=j/n,b=(j+1)/n,y=h(a),v=h(b)
     quad(trim,p(a,y,.063),p(b,v,.063),p(b,top,.063),p(a,top,.063))
     quad(trim,p(b,v,-.157),p(a,y,-.157),p(a,top,-.157),p(b,top,-.157))
     quad(clay,p(a,y,-.157),p(b,v,-.157),p(b,v,.063),p(a,y,.063))
     if(!tiles)continue
     const middle=height+.213
     const rib=(c,d,u,v)=>quad(clay,p(c,u,0),p(d,v,0),p(d,v+.037,0),p(c,u+.037,0))
     rib(a,b,middle,middle)
     rib(a,b,j%2?middle:height+.05,j%2?height+.05:middle)
     rib(a,b,j%2?y:middle,j%2?middle:v)
     if(j%2===0)slab(clay,l+span*a,height+.034,.039,y-height,.021,-.054)
   }
 }
}

import {tile} from './piezas.js'

// The roof terrace has two genuine openings. The canvas behind them
// runs inwards, so there is no solid second floor even at a distance.
export function screenTerrace({quad,slab,repeat},{point,height,length},tiles,spec){
 const {w,depth,top,plaster,clay,awning,iron,open,spring,rise}=spec
 const half=length/2,n=tiles?12:5,y=height-.033
 const left=t=>length*(t-.5)-w/2
 let u=-half
 for(const t of open){
   const x=left(t)
   slab(plaster,(u+x)/2,y,x-u,top,.048,-.236)
   const arc=(j,d,h=spring+rise*(1-(2*j/n-1)**2))=>point(x+w*j/n,y+h,d)
   for(let j=0;j<n;j++){
     quad(plaster,arc(j,.048),arc(j+1,.048),arc(j+1,.048,top),arc(j,.048,top))
     quad(plaster,arc(j+1,-.236),arc(j,-.236),arc(j,-.236,top),arc(j+1,-.236,top))
     quad('#d5c9b4',arc(j,-.236),arc(j+1,-.236),arc(j+1,.048),arc(j,.048))
   }
   slab(plaster,x+w/2,y,w,.16,.048,-.236)
   slab(iron,x+w/2,y+1.068,w,.053,.131,.042)
   if(tiles)repeat(iron,x+w/2,y+.178,.083,w,.91,'barras')
   u=x+w
 }
 slab(plaster,(u+half)/2,y,half-u,top,.048,-.236)
 for(const s of [-1,1])slab(plaster,s*(half-.084),y,.156,top,-.233,-depth)
 slab(plaster,0,y+top-.04,length+.153,.129,.234,-.351)
 const pieces=tiles?6:1
 for(let j=0;j<pieces;j++){
   const p=(j,d,h)=>point((j/pieces-.5)*(length+.15),y+top+h,d)
   const pts=[p(j,.327,.113),p(j+1,.327,.113),p(j+1,-.382,.327),p(j,-.382,.327)]
   if(tiles)tile(tiles,'tejas',...pts,'#e3aa7a')
   else quad(clay,...pts)
 }
 // A lightly sagging blue sail, visible against the sky through the
 // heads. Only the close mesh needs the white ribs and rolled hem.
 for(let j=0;j<n;j++){
   const p=(i,d,k=0)=>point((i/n-.5)*(length-.153),y+spring-.08-.177*Math.sin(Math.PI*i/n)+k,d)
   quad(awning,p(j,-.944),p(j+1,-.944),p(j+1,-depth,.143),p(j,-depth,.143))
   if(tiles)quad(plaster,p(j,-.944),p(j+1,-.944),p(j+1,-.944,-.056),p(j,-.944,-.056))
 }
}
export function timberGable({quad,slab,panel},{point,height,length},tiles,[rise,depth,plaster,red,beam]){
 const y=height-.195,half=length/2
 for(const s of [-1,1]){
   const p=(f,z,d)=>point(half*f*s,y+rise*(1-f)+z,d)
   quad(plaster,p(0,0,.048),p(1,0,.048),point(half*s,y-.083,.048),point(0,y-.083,.048))
   quad(plaster,p(0,0,-depth),p(1,0,-depth),point(half*s,y-.083,-depth),point(0,y-.083,-depth))
   quad(beam,p(0,0,.429),p(1.069,0,.429),p(1.069,.131,.429),p(0,.131,.429))
   quad(beam,p(0,0,.429),p(1.069,0,.429),p(1.069,0,-depth),p(0,0,-depth))
   for(let i=0;i<4;i++){
     const f=.246+i*.231,h=rise*(1-f)
     slab(red,s*half*f,y-.08,.149,h+.086,.092,.047)
     if(tiles&&!(i%2))slab(beam,s*half*f,y+h-.249,.107,.232,.428,.079)
   }
   const n=tiles?Math.ceil(depth/1.696):1
   for(let j=0;j<n;j++){
     const at=(u,j)=>p(u,.131,.429-(depth+.429)*j/n)
     const face=[at(1.069,j),at(1.069,j+1),at(0,j+1),at(0,j)]
     if(tiles)tile(tiles,'tejas',...face,'#c38c64')
     else quad('#9b5b3b',...face)
   }
 }
 slab(plaster,0,y-.173,length,.16,.189)
 panel('#bab5ac',0,y+.444,.087,.468,.363,'rejilla')
}

// Crossed bars and a painted roundel on mesh. A short version without
// a solid kick plate is used at the top of the adjoining cornice.
export function crossGuards({slab,quad,panel},{point,at},tiles,guards){
 for(const [t,w,b,h,c,d=.106,medal] of guards){
   const x=at(t)
   for(const s of [-1,1]){
     slab(c,x+s*w*.495,b,.04,h,d,d-.046)
     quad(c,point(x-w*.5,b+h*(.5-s*.5),d),point(x+w*.5,b+h*(.5+s*.5),d),
       point(x+w*.5,b+h*(.5+s*.5)+.043,d),point(x-w*.5,b+h*(.5-s*.5)+.043,d))
   }
   for(const v of [0,h])slab(c,x,b+v,w,.047,d,d-.046)
   if(!medal)continue
   slab(c,x,b,.052,h,d+.009,d-.041)
   slab(c,x,b-.796,w,.774,d,d-.063)
   if(!tiles)continue
   for(let k=0;k<2;k++)panel(c,x,b-.043-h*(k+.5),d-.033,w,h,'trama')
   const r=.181
   const pt=i=>point(x+r*Math.sin(i*Math.PI/8),b+h/2+r*Math.cos(i*Math.PI/8),d+.023)
   for(let i=0;i<16;i+=2)quad(medal,pt(i),pt(i+1),pt(i+2),point(x,b+h/2,d+.023))
 }
}
