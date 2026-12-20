import {paseo52,origin} from './plataforma.js'

// Descending drives to the garage doors. The well starts
// inside the lot. It never removes the sidewalk or the external threshold.
// Use the same convex terrain cutter as the basements of Ramón y Cajal.
export function garagePlan(row,gate){
 const {u,w,basement:[depth,drop,sweep=0],recess=0}=gate
 const start=gate.open?.067:recess+.282
 const at=(x,d)=>row.point(u+x+sweep*d/depth,d)
 // lineFrame has negative determinant. The clipping polygon winds CCW.
 const half=w*.5-.043
 const p=[at(-half,start),at(-half,depth),at(half,depth),at(half,start)]
 const solids=gate.open?[
   ...[-1,1].map(s=>[at(s*half,0),at(s*half,depth),at(s*(half+.173),depth),at(s*(half+.173),0)]),
   [at(-half,depth-.118),at(half,depth-.118),at(half,depth+.196),at(-half,depth+.196)]
 ]:[p]
 return {lot:row.id,u,depth,start,drop,sweep,plans:[p],solids}
}
export function driveway(row,gate,{at,grade,face,block,plane}){
 const {depth,start,sweep,drop}=garagePlan(row,gate)
 const {u,w,basement:[,,,tint,canopy]}=gate
 if(gate.open)return openDrive(row,gate,{at,grade,face,block,plane})
 const half=w*.5,z0=grade(u,0)+.036
 const z1=grade(u+sweep,depth)-drop,run=depth-start
 const x=(t,d)=>u+sweep*d/depth+t
 const level=d=>z0+Math.max(0,d-start)*(z1-z0)/run
 const p=(a,d,y=0)=>at(x(a,d),level(d)+y,d)
 const shade='#b4a694'
 face('#c2a883',null,p(-half,0),p(half,0),p(half,0,-.441),p(-half,0,-.441))
 const count=Math.ceil(depth/.78)
 for(let j=0;j<count;j++){
   const a=j?start+(j-1)*run/(count-1):0,b=start+j*run/(count-1)
   face(j?'#c3aca4':'#e3cda9','ceramica',p(-half,a),p(half,a),p(half,b),p(-half,b))
   if(j===1||j===count-2){
     face('#4e4f4d',null,p(-half,a,.012),p(half,a,.012),p(half,a+.129,.012),p(-half,a+.129,.012))
     for(let k=0;k<19;k++){
       const left=half*(k/9.5-1)
       face('#99968d',null,p(left,a,.021),p(left+.042,a,.021),p(left+.042,a+.129,.021),p(left,a+.129,.021))
     }
   }
   for(const s of [-1,1]){
     const v=s*(half-.029),outer=s*(half+.094)
     const edge=(t,d,h=0)=>at(x(t,d),grade(x(t,d),d)+.564+h,d)
     face(tint,'tosca',p(v,a,-.08),p(v,b,-.08),edge(v,b),edge(v,a))
     face(shade,null,edge(outer,b,-1.178),edge(outer,a,-1.178),edge(outer,a),edge(outer,b))
     face('#f4e3d3',null,edge(v,a),edge(v,b),edge(outer,b),edge(outer,a))
   }
 }
 const l=u+sweep-half,r=l+w,top=z1+2.307
 block('#654531',u+sweep,z1+1.191,depth,w+.331,2.489,.211)
 plane(gate.shutter??'#64554b','persiana',l,r,z1-.065,top,depth-.115)
 for(const x of [l-.075,r+.075])block(tint,x,z1+1.076,depth-.112,.19,2.54,.236)
 block(tint,u+sweep,top+.051,depth-.048,w+.361,.226,.41)
 if(gate.roofed){
   // The long sheet roof is independent of the slope of the descent.
   const [first,high,fall,shade]=gate.roofed
   const c='#4a4b4d',span=half+.089
   const bar=(side,z,h=0)=>at(x(side*span,z),z0+high+fall*(z-first)/(depth-first)+h,z)
   for(const dir of [-1,1]){
     const p=(z,h)=>bar(dir,z,h)
     face(c,null,p(first,0),p(depth,0),p(depth,-.137),p(first,-.137))
     for(let i=0;i<5;i++){
       const z=first+i*(depth-first)/4,a=x(dir*span,z),lo=grade(a,z)-.203,hi=p(z,-.019)[1]
       block(c,a,(lo+hi)/2,z,.088,hi-lo,.102)
     }
   }
   for(const [z,d]of [[first,1],[depth,-1]]){
     face(c,null,bar(-1,z),bar(1,z),bar(1,z,-.139),bar(-1,z,-.139))
     for(let j=0;j<21;j++){
       const s=j/10.5-1
       face('#b8b2a1',null,bar(s,z,.031),bar(s+.054,z,.031),bar(s+.054,z+d*.611,.031),bar(s,z+d*.611,.031))
     }
   }
   for(const v of [0,-.116])face(shade,null,bar(-1,first,v),bar(1,first,v),bar(1,depth,v),bar(-1,depth,v))
 }
 if(canopy){
   const h=top-.068
   block('#c8b49b',u+sweep,h,depth-1.026,w+.199,.111,2.084)
   for(let j=0;j<20;j++){
     const a=l+j*w/20,b=a+w/20
     const v=(x,h1)=>at(x,h+h1,depth-2.084)
     face('#e4d7b6',null,v(a,-.048),v(b,-.048),v(b,-.126),v(a,-.126))
     face('#e4d7b6',null,v(a,-.121),v(b,-.121),v(b-.041,-.174),v(a+.041,-.174))
   }
 }
}

// Short flights behind the wicket. Both the risers and the height under
// the player's feet use the same integer step and garden datum.
function flight(row,gate,height){
 const [x,w,start,tread,n,rise,end]=gate.steps
 const y=height(x,start)+.024
 return {x,w,start,tread,n,rise,end,y}
}
export function approachSteps(map,height){
 const flights=map.rows.flatMap(row=>[...(row.entries||[]),row].filter(g=>g.steps).map(g=>{
   const f=flight(row,g,(u,z)=>height(...row.point(u,z)))
   const [x,z]=row.point(f.x,f.start),[u,v]=row.point(f.x+1,f.start)
   return {...f,x,z,dx:u-x,dz:v-z}
 }))
 const down=driveLevels(map,height)
 const decks=map.landings.map(s=>({...s,level:height(...s.origin)}))
 if(map.rows.some(t=>t.deck52))decks.push({...paseo52(height),level:height(...origin)})
 if(!flights.length&&!down&&!decks.length)return
 return (x,z)=>{
   const level=down?.(x,z)
   if(level!=null)return level-height(x,z)
   for(const s of decks){
     if(Math.abs(x-s.origin[0])+Math.abs(z-s.origin[1])>2*(s.run+s.length))continue
     const y=s.elevation(x,z)
     if(y!=null)return s.level+y-height(x,z)
   }
   for(const f of flights){
     const u=x-f.x,v=z-f.z
     if(Math.abs(u*f.dx+v*f.dz)>f.w/2)continue
     const d=u*f.dz-v*f.dx
     if(d<0||d>f.end-f.start)continue
     const j=Math.min(f.n,1+Math.floor(d/f.tread))
     return Math.max(.001,f.y+j*f.rise-height(x,z))
   }
 }
}
export function risers(row,gate,{grade,block}){
 const {x,w,start,tread,n,rise,end,y}=flight(row,gate,grade)
 for(let j=0;j<n;j++){
   const a=start+tread*j,b=j===n-1?end:a+tread
   const h=(j+1)*rise
   block('#c9997a',x,y+(h-.473)*.5,(a+b)*.5,w,h+.473,b-a+.005)
   block('#ead7c5',x,y+h-.026,(a+b)*.5-.011,w+.029,.052,b-a+.023)
 }
}

// In Gran Avinguda the door is BELOW the shared crosswalk. Continue
// both the pedestrian and the vehicle surface to the gate at the bottom.
// The sill follows the street camber, which fades to zero by the door.
function descent(row,gate,grade){
 const {u,depth,drop,sweep,start}=garagePlan(row,gate)
 const half=gate.w*.5,lo=grade(u-half,0)+.034,hi=grade(u+half,0)+.034
 const base=grade(u+sweep,depth)-drop,run=depth-start
 const at=(d,x=0)=>u+x+sweep*d/depth
 const level=(d,x=0)=>{
   const top=lo+(hi-lo)*(x/half+1)*.5
   return top+(base-top)*Math.max(0,d-start)/run
 }
 return {at,level,start,depth,half,base}
}
function driveLevels(lots,height){
 const profiles=[]
 for(const row of lots.rows)for(const g of row.entries||[]){
   if(!g.open||!g.basement)continue
   const [x,z]=row.point(g.u),[a,b]=row.point(g.u+1)
   const {depth,level,half,at}=descent(row,g,(u,d)=>height(...row.point(u,d)))
   profiles.push({x,z,dx:a-x,dz:b-z,u:g.u,depth,level,half,at})
 }
 if(!profiles.length)return
 const x0=Math.min(...profiles.map(p=>p.x-p.depth-p.half)),x1=Math.max(...profiles.map(p=>p.x+p.depth+p.half))
 // Keep the original road function between distant properties as well
 // as beyond them. Widen only the approach to each individual ramp.
 const near=(x,z,r=12)=>x>x0-r&&x<x1+r&&profiles.some(p=>{
   const u=x-p.x,v=z-p.z,d=u*p.dz-v*p.dx
   return d> -r&&d<p.depth+r&&Math.abs(u*p.dx+v*p.dz+p.u-p.at(Math.max(0,Math.min(p.depth,d))))<p.half+r
 })
 return Object.assign((x,z)=>{
   if(x<x0||x>x1)return
   for(const p of profiles){
     const u=x-p.x,v=z-p.z,d=u*p.dz-v*p.dx
     if(d< -1e-8||d>p.depth+1e-8)continue
     const width=u*p.dx+v*p.dz+p.u-p.at(d)
     if(Math.abs(width)<=p.half)return p.level(d,width)
   }
 },{near})
}
// The car and driver can be on different surfaces after getting out.
// Feet already use pavement(). Keep the road solver and the terrain
// unchanged outside the cuts through the private garden.
export function withDrives(s,bridge,lots,road){
 if(!bridge||!road)return bridge
 const down=driveLevels(lots,road)
 if(!down)return bridge
 const deck=(x,z)=>down(x,z)??road(x,z)
 return {...bridge,heightFor(v){
   const h=bridge.heightFor(v)
   if(h!==road||!(v===s||v===s.car||v?.parked))return h
   // Lejos de las rampas se devuelve la misma función de calzada.
   const p=v===s?s.car:v.p||v
   return p&&down.near(p[0],p[1])?deck:h
 }}
}

function openDrive(row,gate,{at,grade,face,block,plane}){
 const {at:along,level,start,depth,half,base}=descent(row,gate,grade)
 const c='#f8f6ee',gray='#7d7e80',kind=gate.open
 const floor=(x,d,h=0)=>at(along(d,x),level(d,x)+h,d)
 const modern=kind==='corte'
 const colour=modern?'#a4a2a3':kind==='lamas'?'#aca49c':'#b0a698'
 const count=Math.ceil(depth/1.125)
 for(let j=0;j<count;j++){
   const a=j?start+(j-1)*(depth-start)/(count-1):0,b=start+j*(depth-start)/(count-1)
   face(colour,modern?null:'ceramica',floor(-half,a),floor(half,a),floor(half,b),floor(-half,b))
   if(j===0)face('#aaa297',null,floor(-half,a,-.53),floor(half,a,-.53),floor(half,a),floor(-half,a))
   if(j===1||j===count-1){
     const z=a+.043
     face('#444341',null,floor(-half,z,.011),floor(half,z,.011),floor(half,z+.144,.011),floor(-half,z+.144,.011))
     for(let k=0;k<26;k++){
       const x=half*(k/13-1)
       face('#92908a',null,floor(x,z,.021),floor(x+.051,z,.021),floor(x+.051,z+.144,.021),floor(x,z+.144,.021))
     }
   }
   for(const s of [-1,1]){
     const v=s*(half-.04),outer=s*(half+.13)
     const high=modern?(s<0?.757:1.923):kind==='lamas'?1.31:kind==='norte'&&s<0?1.688:.847
     const edge=(x,d,y=0)=>at(along(d,x),grade(along(d,x),d)+high+y,d)
     face(c,!modern&&j%3===0?'viejo':null,floor(v,a,-.102),floor(v,b,-.102),edge(v,b),edge(v,a))
     face('#f4f1e7',null,edge(outer,b,-high-.39),edge(outer,a,-high-.39),edge(outer,a),edge(outer,b))
     face(c,null,edge(v,a),edge(v,b),edge(outer,b),edge(outer,a))
     if(!j)face(c,'viejo',edge(outer,0,-high-.44),edge(v,0,-high-.44),edge(v,0),edge(outer,0))
     if(modern&&s>0){
       face('#858585',null,edge(v-.008,a,-.764),edge(v-.008,b,-.764),edge(v-.008,b),edge(v-.008,a))
       face('#f4eddd',null,edge(v-.031,a,-1.082),edge(v-.031,b,-1.082),edge(v-.031,b,-1.041),edge(v-.031,a,-1.041))
     }
     if(kind==='sur'){
       const x=v-s*.011
       face('#af7052',null,floor(x,a,-.034),floor(x,b,-.034),floor(x,b,.143),floor(x,a,.143))
     }
     if(kind==='lamas'||kind==='norte'&&s<0){
       const x=(v+outer)*.5,h=kind==='lamas'?.533:.376
       face(c,kind==='lamas'?'lamasBlancas':'aros',edge(x,a),edge(x,b),edge(x,b,h),edge(x,a,h))
       face(c,null,edge(x,a,h),edge(x,b,h),edge(x,b,h+.05),edge(x,a,h+.05))
       if(!(j%3)){
         const u=along(a,x)
         block(c,u,grade(u,a)+high+h/2,a+.074,.107,h+.129,.116)
       }
     }
   }
 }
 const x=along(depth),l=x-half,r=x+half,lintel=base+2.17
 const side=kind==='sur'?r-.852:l+.81
 block('#2d2b2d',x,base+1.018,depth+.034,2*half,2.411,.226)
 plane(gray,'nervios',l,r,base-.071,lintel-.259,depth-.117,0,2)
 plane('#b3b0a4','simple',l,r,lintel-.26,lintel,depth-.133,0,2)
 for(const x of [l+.024,side,r-.024])block(gray,x,base+1.07,depth-.113,.072,2.229,.09)
 if(modern){
   block('#d5d3cd',x,lintel+.648,depth,half*2+.154,1.323,.384)
   block(c,x,lintel+1.301,depth,half*2+.399,.159,.767)
   return
 }
 if(kind!=='sur')plane('#a19e92','simple',l,side,base+.051,lintel-.24,depth-.153)
 block('#807f7b',kind==='sur'?r-.416:l+.418,base+1.1,depth-.179,.807,.041,.045)
 block('#eeeadd',x,lintel+.287,depth-.23,half*2+.292,.655,1.442)
 plane('#cfcab7','viejo',l,r,lintel-.043,lintel+.281,depth-.958)
 for(let j=0;j<2;j++)plane(c,'calado',l,r,lintel+.607+.32*j,lintel+.926+.32*j,depth-.842,0,4)
 for(const a of [l,r])block(c,a,lintel+.927,depth-.842,.14,.763,.156)
 block(c,x,lintel+1.256,depth-.842,half*2+.232,.069,.168)
}
