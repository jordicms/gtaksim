import * as T from 'three'
import {Batch,Surface,ball,tube,PI,texture,grain} from './art.js'
import {random,nearRoad} from './geo.js'
import {planar} from './materials.js'
import {cross,towers,desertSigns} from './visits.js'
import {sidePoint} from './desert.js'

// The five cadastral solids are retained for collision. Their visual counterparts
// are the chapel, utility sheds and the platform under the summit cross.
export function highlands({scene,map,buildings,height,props,plants,solid}){
 const {profiles}=height.corridor
 const desert=profiles[0],bartolo=profiles.find(p=>p.kind==='bartolo')
 if(!bartolo)return
 const batch=new Batch(scene,132),rng=random(1737)
 const stone='#cfb28f',milk='#fcf1d8',slate='#414541',timber='#644532'
 const site=(x,z)=>[x,height(x,z),z]
 function plate(text,x,z,dy,angle,w,h,bg,fg){
   const map=texture((c,a,b)=>{
     c.fillStyle=bg;c.fillRect(0,0,a,b)
     c.lineWidth=5;c.strokeStyle=fg;c.strokeRect(7,7,a-14,b-14)
     c.font='700 75px Arial';c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
     c.fillText(text,a/2,b*.53,a*.9)
   },512,128)
   const g=new T.PlaneGeometry(w,h).rotateY(angle).translate(x,height(x,z)+dy,z)
   const m=new T.Mesh(g,new T.MeshLambertMaterial({map}))
   g.computeBoundingSphere();buildings.push(m);scene.add(m)
 }
 function tower(x,z,levels,w){
   const y=height(x,z)-.58,h=3.12
   for(let j=0;j<levels;j++){
     const tint=Math.floor(j/2)%2?'#eeeeea':'#ae3b33'
     const v=y+j*h
     for(let k=0;k<4;k++){
       const a=k*PI*.5
       const beam=(u,dy,d,b,l,t,rz=0)=>batch.block(tint,x+Math.cos(a)*u+Math.sin(a)*d,v+dy,z-Math.sin(a)*u+Math.cos(a)*d,b,l,t,a,0,rz)
       beam(w*.5,h*.5,w*.5,.135,h+.08,.135)
       beam(0,h,w*.5,w,.116,.116)
       for(const s of [-1,1])beam(0,h*.5,w*.5,Math.hypot(w,h),.097,.097,s*Math.atan2(h,w))
       if((k+j)%5===0&&j>0){
         const size=.49+rng()*.49
         const disk=(d,c,len,r)=>batch.add(tube,c,x+Math.sin(a)*d,v+h*.6,z+Math.cos(a)*d,r,len,r,a,PI/2)
         disk(w*.5+.32,'#9b9c9b',.58,size)
         disk(w*.5+.64,'#e1e4de',.12,size*.958)
       }
     }
   }
   batch.add(tube,milk,x,y+h*levels+2,z,.06,4.14,.06)
   batch.add(ball,'#c73d2b',x,y+h*levels+4.1,z,.13,.17,.13)
 }
 for(const args of towers)tower(...args)
 // Roof ridges, service doors and ventilation instead of residential windows.
 for(const [x,z,h,w,d,a] of [[-5344.8,-314,6.51,6,14.1,-.36],[-5327.8,-326.4,3.52,10,5.63,-.52],[-5314.6,-331.8,3.51,6,13,-.37],[-5487,-11,3.3,7.39,20.44,-.21]]){
   const y=height(x,z)
   const box=(c,u,v,s,b,l,t)=>batch.block(c,x+u*Math.cos(a)+s*Math.sin(a),y+v,z-u*Math.sin(a)+s*Math.cos(a),b,l,t,a)
   box(x< -5400?'#687955':stone,0,h*.5-1,0,w,h+2,d)
   box('#a48a6f',0,h,0,w+.39,.26,d+.42)
   box('#695e54',0,h-.23,0,w+.12,.18,d+.14)
   box('#917f66',0,-.61,0,w+.11,2.21,d+.12)
   for(const k of [-1,1]){
     for(let j=1;j<=3;j++){
       const t=d*(j*.25-.5)
       box('#72685c',k*(w/2+.03),h-1.6,t,.11,1.28,1.52)
       for(let i=0;i<8;i++)box('#a39b85',k*(w/2+.116),h-2.14+i*.154,t,.084,.085,1.52)
     }
     box('#a8a398',k*(w/2+.129),h*.5,-d*.445,.12,h,.13)
     box(slate,0,1.25,k*(d*.5+.04),1.7,2.62,.12)
     for(let j=0;j<7;j++)box('#8d928e',0,1.76+.08*j,k*(d*.5+.128),1.41,.039,.096)
   }
 }
 // The cross stands in the clearing by the small service building.
 const [cx,cz]=cross,cy=height(cx,cz)
 for(let i=0;i<3;i++)batch.block(stone,cx,cy+.16*i-.22,cz,5.3-i*.75,.58,5.3-i*.75,.2)
 batch.block('#cbc2a8',cx,cy+1.6,cz,2.5,2.84,2.5,.2)
 batch.block('#e5dfce',cx,cy+10.5,cz,1.33,15,1.25,1.33)
 batch.block('#e4dfd0',cx,cy+13.34,cz,9.86,1.35,1.25,1.33)
 for(let j=1;j<10;j++)batch.block('#b9b19e',cx,cy+3+j*1.41,cz,1.35,.032,1.29,1.33)
 // Sant Miquel. Local +Z faces the short summit road.
 const yaw=1.258,x=-5345.4,z=-297.75,y=height(x,z)-.115
 const chapel=(c,u,v,d,w,h,b,rz=0)=>batch.block(c,x+u*Math.cos(yaw)+d*Math.sin(yaw),y+v,z-u*Math.sin(yaw)+d*Math.cos(yaw),w,h,b,yaw,0,rz)
 chapel('#f4e3bf',0,1.47,-4.13,8.35,5.18,8.26)
 chapel('#b3a081',0,-.16,-4.1,8.47,1.46,8.41)
 chapel('#795034',0,1.44,.05,1.66,2.98,.16)
 for(const k of [-1,1]){
   chapel(stone,k*.97,1.49,.109,.29,3.2,.26)
   chapel('#554237',k*2.7,2.07,.05,.79,1.22,.13)
   for(let i=-1;i<=1;i++)chapel(slate,k*2.7+i*.24,2.07,.14,.037,1.24,.033)
   chapel('#a45237',k*2.23,4.92,-4.11,4.83,.21,9.01,-k*.357)
   for(let i=0;i<16;i++)chapel(milk,k*(i+.5)*.263,4.8-i*.049,-4.14,.273,1.65-i*.098,8.31)
 }
 chapel(milk,0,3.18,.134,2.39,.24,.31)
 for(let i=-4;i<=4;i++)chapel('#4d3323',i*.171,1.52,.144,.012,2.96,.042)
 for(const k of [-1,1]){
   chapel('#574330',k*.39,1.44,.172,.72,.098,.053)
   chapel('#e1b06b',k*.097,1.44,.211,.075,.075,.053)
   chapel('#b79771',k*3.86,1.78,.036,.46,4.35,.17)
   for(let j=0;j<7;j++)chapel('#e1cba5',k*3.87,j*.565+.16,.13,.5,.5,.06)
 }
 chapel('#a69076',0,.055,.434,2.87,.18,1.05)
 chapel('#c9b99b',0,-.109,.779,3.24,.15,1.54)
 chapel('#534c3e',0,3.83,.146,1.81,.44,.097)
 plate('SANT MIQUEL',x+.21*Math.sin(yaw),z+.21*Math.cos(yaw),3.72,yaw,1.76,.39,'#54635a',milk)
 chapel('#625347',0,6.31,-.27,.094,1.36,.097)
 chapel('#625347',0,6.57,-.27,.71,.097,.097)
 // Slatted timber information panel at the fork to the Bartolo.
 const sign=(text,x,z,v,w,angle,color)=>{
   const y=height(x,z)
   batch.block(timber,x,y+v*.5,z,.12,v+.53,.12,angle)
   batch.block(color,x,y+v,z,w,.53,.105,angle)
   plate(text,x+.065*Math.sin(angle),z+.065*Math.cos(angle),v,angle,w-.013,.49,color,'#fffbea')
 }
 sign('←  EL BARTOLO',-4728,742.9,1.66,2.83,1.025,'#315a44')
 sign('CV-147  →',-4727.83,743.01,2.22,2.5,1.025,'#395e72')
 sign('DESERT DE LES PALMES',-4668.84,777.94,1.55,4.32,.96,'#664d36')
 for(const [x,z] of [[-4736,744.6],[-4660,800]]){
   const y=height(x,z),yaw=1.08
   for(const i of [-1,1]){
     batch.block(timber,x+i*.42,y+1.22,z-i*.82,.14,2.74,.14,yaw)
     batch.block('#704731',x+i*.26,y+2.55,z+i*.14,2.43,.112,.7,yaw,i*.38)
   }
   batch.block('#e8d6a8',x,y+1.59,z,1.8,1.29,.17,yaw)
   plate('DESERT',x+.093,z+.05,1.85,yaw,1.65,.43,'#426750',milk)
 }
 const gravel=new Surface()
 const parking=map.roads.find(r=>r.id===25913241)
 if(parking){
   const [a,b,c,d]=parking.p
   const mix=(p,q,t)=>p.map((v,k)=>v+(q[k]-v)*t)
   const point=(i,j)=>{
     const [x,z]=mix(mix(a,d,i/12),mix(b,c,i/12),j/8)
     return [x,height(x,z)-(desert.distance(x,z)<4?.094:.033),z]
   }
   for(let i=0;i<12;i++)for(let j=0;j<8;j++)gravel.quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),'#d0bfa2')
 }
 const sand=grain('#e6dfce',128)
 function patch(ground){
   const lot=ground.flush(scene,sand)
   if(!lot)return
   planar(lot,3.06)
   lot.geometry.computeBoundingSphere();buildings.push(lot)
 }
 patch(gravel)
 // The chapel forecourt and cross stand on worn, irregular gravel pads.
 for(const [x,z,rx,rz] of [[-5347,-294,20,20],[-5483,-1,18,14]]){
   const bed=new Surface(),rings=9,n=37
   const point=(i,j)=>{
     const a=2*PI*i/n,t=j/rings*(1+.07*Math.sin(a*7)+.09*Math.cos(a*4))
     const u=x+rx*t*Math.sin(a),v=z+rz*t*Math.cos(a)
     return [u,height(u,v)-(j===rings?.389:.081),v]
   }
   for(let i=0;i<n;i++)for(let j=0;j<rings;j++){
     const a=point(i,j),b=point(i,j+1),c=point(i+1,j+1),d=point(i+1,j)
     if(j===0)bed.tri(a,b,c,'#ceb796')
     else bed.quad(a,b,c,d,'#ceb796')
   }
   patch(bed)
 }
 // Delineators are facing the approaching driver. A narrow, curved bank
 // of outcrops and scrub follows the outside of the photographed bend.
 for(const [i,direction] of [[2595,1],[2592,-1]]){
   const a=desert.points[i]
   const [x,,z]=sidePoint(a,-4.12)
   const yaw=-Math.atan2(a.nz,a.nx)+Math.atan2(.45*direction,1)+(direction<0?PI:0)
   sign(direction>0?'❯  ❯':'❮  ❮',x,z,1.24,1.26,yaw,'#2f65a4')
 }
 const roads=map.roads.filter(r=>r.p.some(([u])=>u< -2300))
 const clear=(x,z,margin)=>!solid(x,z,margin)&&roads.every(r=>{
   if(!r.p.some(([u,v])=>Math.abs(u-x)<120&&Math.abs(v-z)<120))return true
   return nearRoad([r],x,z).d>r.w*.5+margin
 })
 const outcrop=new T.IcosahedronGeometry(1,1)
 const pos=outcrop.attributes.position
 const facets=[]
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   const size=1+.088*Math.cos(8*x+7*y+5*z)+.073*Math.sin(11*x-8*z)
   pos.setXYZ(i,x*size+y*.21,(y>.35?.37+(y-.35)*.52:y)*size,z*size)
   const t=.74+.13*y+.105*Math.cos(y*14+x*7+z*2)
   facets.push(t,.91*t,.82*t)
 }
 outcrop.setAttribute('color',new T.Float32BufferAttribute(facets,3))
 outcrop.computeVertexNormals()
 const rock=(x,z,size)=>{
   const y=height(x,z)
   batch.add(outcrop,rng()<.5?'#d1b195':'#b09f89',x,y-.23,z,size,1.37*size,.9*size,rng()*6,rng()*.63,.32)
 }
 for(const i of [2583,2586,2589,2592,2595,2598,2601,2604,2607]){
   const a=desert.points[i]
   for(let j=0;j<8;j++){
     const d=-6.1-rng()*8,x=a.x+a.nx*d+rng()-.5,z=a.z+a.nz*d+rng()-.5
     if(desert.distance(x,z)<6.31)continue
     if(j%2)rock(x,z,.85+rng()*1.53)
     else batch.add(plants.Seto,'#b3b07b',...site(x,z),2,1.74,2,j)
   }
 }
 for(const [ox,oz,rx,rz] of [[-5348,-291,19,17],[-5484,-1,16,13],[-5187,958,15,27]]){
   for(let i=0;i<41;i++){
     const a=i*2.39,t=1+rng()*.46,x=ox+rx*Math.cos(a)*t,z=oz+rz*Math.sin(a)*t
     const size=.47+rng()*1.27
     if(!clear(x,z,1.52*size))continue
     if(i%3)rock(x,z,size)
     else batch.add(plants.Seto,'#ada66e',x,height(x,z)-.06,z,size,1.4*size,size,a)
   }
 }
 // Benches on the verge of Carrer Ample. The low posts flank the gravel
 // access to the parking area, with the marked entrances left open.
 const ample=profiles.find(p=>p.kind==='montornes')
 if(ample)for(const [s,k] of [[77,-1],[122,1],[165,-1],[182,1],[238,-1]]){
   const a=ample.points[Math.round(s/ample.step)],d=ample.half+1.12
   const x=a.x+k*a.nx*d,z=a.z+k*a.nz*d
   if(!clear(x,z,.56))continue
   batch.add(props.Banco,0xffffff,x,height(x,z)+.081,z,1,1,1,Math.atan2(-k*a.nx,-k*a.nz))
 }
 for(const s of [5985,5987,5989,5991,5993,5995]){
   const a=desert.points[Math.round(s/desert.step)],d=-4.42
   const x=a.x+a.nx*d,z=a.z+a.nz*d
   if(clear(x,z,.27))batch.add(tube,timber,x,height(x,z)+.17,z,.105,1.08,.105)
 }
 for(const [name,from,to,spacing] of [['montornes',35,300,9],['tajo',57,177,7],['refugi',35,230,9],['desert',5940,6120,10],['desert',7730,7840,8]]){
   const profile=profiles.find(p=>p.kind===name)
   if(!profile)continue
   for(let at=from;at<to;at+=spacing)for(const k of [-1,1]){
     const a=profile.points[Math.round(at/profile.step)]
     if(!a)continue
     const d=k*(profile.half+3.1+rng()*5)
     const x=a.x+a.nx*d,z=a.z+a.nz*d
     if(!clear(x,z,2.99)||desertSigns(x,z)||x> -4668&&x< -4632&&z>778&&z<800)continue
     const size=6.9+rng()*4.6
     batch.add(props.Pino,0xffffff,x,height(x,z)-.48,z,.92*size,size,.92*size,rng()*6)
   }
 }
 batch.flush()
}
