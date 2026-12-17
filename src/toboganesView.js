import {BufferGeometry,Float32BufferAttribute,Color,Mesh,MeshStandardMaterial,DoubleSide} from 'three'
import {Surface} from './art.js'
import {kit} from './hotelGardens.js'
import {bowl} from './toboganes.js'
import {offset} from './ratlla.js'

const white='#fbfaf3',yellow='#f3c53a',iron='#415764',rail='#bcd9d6',
 green='#458673',blue='#2182bf',stone='#ccbfa6'
const tau=2*Math.PI

// Sweep a circle or open channel in the normal plane of the slope.
// Use the horizontal direction to prevent rolling as a track levels
// out after the drop. Keep the 27 flumes in a single indexed mesh.
export function flumeGeometry(slides){
 const pos=[],norm=[],colors=[],index=[],paint=new Color()
 function join(i,stride,start,end){
   for(let j=start;j<end;j++){
     const a=i+j,b=a-stride
     index.push(b,a,a+1,b,a+1,b+1)
   }
 }
 for(const {track,id,r,color,closed} of slides){
   const count=closed?14:10
   const spread=closed?Math.PI:Math.PI*.519
   const section=Array.from({length:count+1},(_,j)=>{
     const a=(2*j/count-1)*spread
     return [Math.sin(a),-Math.cos(a)]
   })
   let distance=0
   for(const [i,[x,z,h]] of track.entries()){
     const [a,b,c]=track[Math.max(0,i-1)],p=track[Math.min(track.length-1,i+1)]
     const dx=p[0]-a,dz=p[1]-b,dh=p[2]-c
     const d=Math.hypot(dx,dz),l=Math.hypot(d,dh),ux=dx/d,uz=dz/d,s=dh/l,up=d/l
     const j0=pos.length/3
     if(i)distance+=Math.hypot(x-a,z-b,h-c)
     const band=id==='wow'&&(distance%7.21<2.33)||id==='remolino'&&distance%9<.73
     function vertex(u,v,nu,nv,col){
       pos.push(x-uz*u-ux*s*v,h+up*v,z+ux*u-uz*s*v)
       norm.push(-uz*nu-ux*s*nv,up*nv,ux*nu-uz*s*nv)
       paint.set(col)
       colors.push(paint.r,paint.g,paint.b)
     }
     for(const [j,[u,v]] of section.entries()){
       const edge=!closed&&(j===0||j===count)
       vertex(u*r,v*r,u,v,edge||band?white:color)
     }
     // A shallow ribbon sits inside the half-pipe. The two lighter
     // edges indicate moving water even at reduced draw distances.
     if(!closed)for(const u of [-.54,-.414,0,.414,.54])
       vertex(u*r,-.823*r,0,1,Math.abs(u)>.5?'#d7f6fb':(distance%3.88<.91?'#76d8e6':'#50c0d8'))
     if(i){
       const stride=count+1+(closed?0:5)
       join(j0,stride,0,count)
       if(!closed)join(j0,stride,count+1,count+5)
     }
   }
 }
 const g=new BufferGeometry()
 for(const [name,values] of [['position',pos],['normal',norm],['color',colors]])
   g.setAttribute(name,new Float32BufferAttribute(values,3))
 g.setIndex(index)
 return g
}

// The striped funnel tapers to a drain over the last blue channel.
// Both parts of the bowl and the banks of Dunas share the same skin.
function banks(view,slides,base){
 const skin=new Surface()
 const [x,z,r]=bowl
 const colors=['#dd4736','#ffc536','#1f78c8','#2ebaa9']
 const v=(a,d,y)=>[x+d*Math.cos(a),base+y,z+d*Math.sin(a)]
 for(let j=0;j<48;j++){
   const a=j*tau/48,b=(j+1)*tau/48,c=colors[Math.floor(j/6)%4]
   for(const [d,y,u,h] of [[1.14,1.48,1.76,2.4],[1.76,2.4,4.23,3.04],[4.23,3.04,r,3.59],[r,3.59,r,4.83]])
     skin.quad(v(a,d,y),v(b,d,y),v(b,u,h),v(a,u,h),c)
   skin.quad(v(a,r,4.83),v(b,r,4.83),v(b,r+.169,4.83),v(a,r+.169,4.83),white)
   skin.quad(v(a,5.56,3.085),v(b,5.56,3.085),v(b,5.56,3.303),v(a,5.56,3.303),iron)
   if(!(j%4)&&j!==8){
     const u=x+Math.cos(a)*5.56,t=z+Math.sin(a)*5.56
     const {t:pole,y0}=kit(view,[u,t,0]),h=base+3.18-y0
     pole(iron,0,0,h*.5,.135,h+.09,.135)
   }
 }
 const tracks=slides.filter(q=>q.id.startsWith('dunas'))
 const low=(s,j,dy)=>{
   const [u,t,h]=tracks[s].track[j]
   const dx=s===0?-.456:.456,dz=s===0?.585:-.585
   return [u+dx,dy==null?view.height(u,t)-.21:base+h+dy,t+dz]
 }
 for(let j=1;j<tracks[0].track.length;j++){
   for(const end of [0,5]){
     skin.quad(low(end,j-1),low(end,j),low(end,j,-.12),low(end,j-1,-.12),green)
     skin.quad(low(end,j-1,-.12),low(end,j,-.12),low(end,j,.14),low(end,j-1,.14),white)
   }
   skin.quad(low(0,j-1,-.59),low(5,j-1,-.59),low(5,j,-.59),low(0,j,-.59),blue)
 }
 skin.quad(low(0,0),low(5,0),low(5,0,-.17),low(0,0,-.17),green)
 skin.flush(view.scene,null,true)
}

// A cradle holds the drain as it clears the funnel. The two
// concrete cheeks meet the tiled apron where the channel levels out.
function drain(view,slides,base){
 const {track,r}=slides.find(s=>s.id==='salida')
 const [x,z]=track.at(-1),[u,v]=track.at(-2)
 const p=[x,z,Math.atan2(x-u,z-v)]
 const {b,t,o,y0,q}=kit(view,p)
 for(let j=6;j<track.length-8;j+=6){
   const [a,c,y]=track[j],h=base+y-r-view.height(a,c)
   const {b:leg}=kit(view,[a,c,p[2]])
   for(const k of [-1,1])leg(iron,.57*k,0,h*.5+.074,.174,h+.305,.206)
   leg(rail,0,0,h-.136,1.816,.293,.277)
 }
 const lip=base+track.at(-1)[2]-y0
 b(blue,0,.393,lip-.96,1.94,.39,.83)
 for(const k of [-1,1]){
   b(white,k*.956,-4.26,lip*.5-.036,.18,lip+.239,10.05)
   b(rail,k*.956,-4.26,lip+.09,.231,.074,10.06)
   for(let j=0;j<4;j++)t(iron,k*1.333,-.24-j*2.88,.59,.056,1.34,.056)
   b(iron,k*1.333,-4.564,1.209,.083,.086,8.71)
   for(let j=0;j<3;j++)b(white,k*.791,(j+1)*.745,lip-.046-j*.197,.214,.123,.75)
 }
 b(white,0,.8,lip-.443,1.913,.851,.227)
 b('#72cee4',0,.28,lip-.743,1.53,.042,.822)
 for(let i=0;i<15;i++){
   const h=i%4
   o(i%2?white:'#c5f3f5',Math.sin(i*1.38)*.559,.348+.231*Math.cos(2.44*i),lip-.7+.03*h,.21,.076+.036*h,.176)
 }
 for(let j=0;j<3;j++){
   const ground=view.height(...q(0,1.2+.717*j).slice(0,2))-y0
   b(stone,0,1.2+.717*j,ground+(2-j)*.033,1.371,.188,.718)
 }
}

function deck(view,{id,w,d,p,top},base){
 const {b,t,y0}=kit(view,p),h=base+top-y0
 const high=top>10,steel=id==='salto'||id==='big'||id==='wow'?'#345d8c':green
 const r=w*.5-.24,n=d*.5-.27
 const levels=Math.ceil(h/4.49),span=h/levels
 for(const side of [-1,1]){
   for(const end of [-1,1]){
     const q=offset(p,side*r,end*n),floor=view.height(q[0],q[1])-y0
     t(steel,side*r,end*n,(floor+h)*.5,.161,h-floor+.48,.161)
     b(stone,side*r,end*n,floor+.116,.674,.47,.671)
   }
   for(let j=0;j<levels;j++){
     const y=(j+.5)*span
     b(steel,r*side,0,y,.102,Math.hypot(span,2*n),.107,0,(j%2?1:-1)*Math.atan2(2*n,span))
     b(steel,r*side,0,(j+1)*span-.151,.208,.18,d)
   }
   for(let j=1;j<=6;j++)b(rail,r*side,0,h+j*.19,.073,.054,d)
   for(const u of [-n,n])t(steel,r*side,u,h+1.24,.083,2.48,.083)
 }
 b('#ab9274',0,0,h-.136,w,.258,d)
 b(white,0,n+.18,h-.14,w,.246,.21)
 for(let j=1;j<=5;j++)b(rail,-w*.16,-n,h+j*.218,w*.63,.064,.071)
 if(!high)return
 // Slatted sun roof, a service ladder and alternate diagonal braces.
 const angle=.126
 b('#cec9b6',0,0,h+2.52,w+.84,.173,d+1.07,0,angle)
 for(let j=0;j<=12;j++)b('#faf1d5',(w+.63)*(j/12-.5),0,h+2.61,.045,.086,d+1.07,0,angle)
 for(const i of [-1,1])t(rail,w*.317+i*.344,-n-.12,h*.5+.604,.047,h+1.64,.047)
 for(let j=.24;j<h+.14;j+=.365)b(rail,w*.317,-n-.12,j,.704,.048,.095)
 for(let j=0;j<levels;j++){
   b(steel,0,-n,(j+1)*span-.13,w,.18,.21)
   b(steel,0,-n,(j+.5)*span,.113,Math.hypot(span,2*r),.106,0,0,(j%2?1:-1)*Math.atan2(2*r,span))
 }
}

export function slidesView(view,plan){
 const {slides,platforms,posts}=plan
 const base=view.height(-988,1205)
 const mesh=new Mesh(flumeGeometry(slides),new MeshStandardMaterial({
   side:DoubleSide,vertexColors:true,roughness:.36,metalness:.044
 }))
 mesh.name='Aquarama · toboganes'
 mesh.position.y=base;mesh.castShadow=mesh.receiveShadow=true
 view.scene.add(mesh)
 banks(view,slides,base)
 drain(view,slides,base)
 for(const platform of platforms)deck(view,platform,base)
 for(const {p,end} of posts){
   const {t,y0}=kit(view,p),h=base+end-y0
   t(iron,0,0,h/2,.132,h+.12,.132)
   t(stone,0,0,.134,.339,.426,.339)
   t(rail,0,0,h-.12,.224,.263,.224)
   t(yellow,0,0,h-.193,.227,.075,.227)
 }
}
