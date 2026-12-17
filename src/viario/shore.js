import {move,yaw,lineX} from '../geo.js'
import {centre,islandRadius} from '../corte.js'
import {ribbon} from '../ribbon.js'

// The mapped circle and passing space remain one way. The sign and its
// yellow posts all fit inside the same collision polygon as the island.
export function shoreSites({sites},torreon,corte,add){
 if(!torreon||!corte)return
 const dir=yaw([-75.3,161.5],centre)
 sites.push({kind:'sign',detail:'round',a:dir,p:centre,gap:islandRadius})
 for(let i=0;i<8;i++)sites.push({kind:'peg',p:move(centre,i*Math.PI/4,.96),a:dir,gap:.06})
 add('recycle',corte.pos(162.25,5.04),dir)
 add('container',corte.pos(163.59,5.65),dir)
 add('sign',corte.pos(161.82,7.36),dir+Math.PI,'parking')
 // The grove reaches the sandy side of the wooden walk before the
 // channel. Preserve the longitudinal walk, all transverse links and
 // the open sightline from the steps towards the sea.
 for(const p of [[-12.31,23.75],[-5.8,21.8],[-1.21,29.3],[1.73,23.21],
   [16.7,44.08],[11.68,49.12],[19.79,49.51],[7.56,55.55],
   [16.4,57.4],[22.08,60.9],[11.25,64.51],[18.1,68.12],[6.78,72.59],
   [14.02,73.19],[20.33,77.06],[8.46,81.29],[14.32,84.2],[19.8,84.45]]){
   if(!torreon.nearPath(p,1.02))add('pine',p,p[1]*.83,6.83+.8*Math.sin(p[0]))
 }
}

// Ferrandis ends in a turning circle. Do not extend the motor lane under
// the pedestrian bridge. Mark the ends of the parking rows before the fork.
export function shoreSurface({map,asphalt,paving,paint,gravel,height,strip}){
 const {torreon,corte}=map.street||map.inland
 if(!torreon||!corte)return
 const pt=([x,z],h)=>[x,height(x,z)+h,z]
 const line=(p,q,w=.129,color='#fffceb',h=.052)=>strip(paint,p,q,w,0,h,color)
 const sample=(i,r,h)=>pt(move(centre,i*Math.PI/20,r),h)
 for(let i=0;i<40;i++){
   const band=(layer,a,b,y,h,c)=>layer.quad(sample(i,a,y),sample(i+1,a,y),sample(i+1,b,h),sample(i,b,h),c)
   band(asphalt,islandRadius,6.46,.022,.021,'#f3f5f1')
   band(paint,1.48,1.653,.049,.049,'#fffbea')
   band(paving,islandRadius,islandRadius,.022,.159,'#999a97')
   band(paving,islandRadius-.17,islandRadius,.159,.159,'#edece2')
   gravel.tri(pt(centre,.156),sample(i,islandRadius-.17,.159),sample(i+1,islandRadius-.17,.159),'#a2a19a')
 }
 const dir=yaw([-75.3,161.5],centre)
 const local=(u,d)=>move(centre,dir,u,d)
 // Meet the existing two different kerb lines at the fork. The taper
 // on the sea side ends before the containers and the yellow reserve.
 const lerp=(p,q,t)=>p.map((x,i)=>x+t*(q[i]-x))
 for(const k of [-1,1]){
   const z=k<0?166.9:161.55
   const start=local(-5.71,k*3.42),a=corte.pos(z,k*3.35),b=corte.pos(z,k*4.99)
   const lip=local(-4.4,k*4.85)
   asphalt.quad(...[local(-4.4,0),lip,corte.pos(161.54,k*5.24),corte.pos(161.54,0)].map(p=>pt(p,.014)),'#f3f5f1')
   line(start,b);line(b,a);line(start,a)
   const count=k<0?9:5
   for(let j=1;j<count;j++)line(lerp(start,a,j/count),lerp(start,b,(j+.53)/count),.243)
 }
 line(local(-6.48,.01),local(-21.09,.01),.126)
 for(let i=0;i<4;i++)line(local(-6.79,.58+i*.777),local(-6.79,.97+i*.777),.285)
 const yellow='#fad24b'
 line(corte.pos(162.12,3.54),corte.pos(168.88,3.54),.143,yellow)
 for(const z of [164.07,165.59,167.11])
   line(corte.pos(z,3.61),corte.pos(z+.96,6.93),.123,yellow)
 for(const z of [170.3,173.4,176.5,179.6])line(corte.pos(z,3.32),corte.pos(z-2.95,7.51),.111)
 for(let j=0;j<7;j++)line(corte.pos(165+j*.117,7.29),corte.pos(165+j*.117,7.83),.065,'#343c39')
 // A light stone lip borders the boards. The sand comes up to the
 // timber beside the mouth of the channel. Leave the waterline alone.
 const path=torreon.paths.find(t=>t.id==='tarima')
 ribbon(path.p,path.w,1.8,q=>{
   for(const k of [-1,1])paving.quad(...[q(0,k),q(1,k),q(1,k*1.126),q(0,k*1.126)].map(p=>pt(p,.014)),'#f1ecdb')
 })
 // Shade south of the monument, between the old beds and the boardwalk.
 // Leave the two seat approaches and the transverse walk clear. The
 // monument parcel and its surrounding enclosure are a separate survey.
 const edgeOfLawn=[[-10.6,19.92],[-15.72,22],[-16.1,27.7],[-13.55,32]]
 const outer=[[6.61,19.92],[8.49,22],[6.79,27.7],[3.58,32]]
 for(let i=1;i<outer.length;i++){
   const a=edgeOfLawn[i-1],b=edgeOfLawn[i],c=outer[i-1],d=outer[i]
   gravel.quad(pt(a,.002),pt(b,.002),pt(d,.002),pt(c,.002),'#91a466')
   strip(paving,c,d,.28,0,.012,'#eae3d2',.07)
 }
 for(const [x,z] of [[-5,28],[4.8,27]])
   strip(paving,[x,z-.81],[x,z+1.12],2.65,0,.014,'#dcd5c1')
 const groves=[[6,39],[15.4,41],[22.7,46],[23.6,70],[25.4,78],[21.52,86],[15.2,89],[5.3,90]]
 for(let z=39;z<90;z++){
   const x=t=>Math.min(lineX(groves,t),lineX(map.shore,t)-14.49)
   const start=t=>Math.max(3,9-(t-39)*.55)
   gravel.quad(pt([start(z),z],-.026),pt([x(z),z],-.026),pt([x(z+1),z+1],-.026),pt([start(z+1),z+1],-.026),'#849654')
 }
 for(let z=112;z<145;z+=1){
   const inland=t=>lineX(path.p.slice().reverse(),t)+2.58
   gravel.quad(pt([inland(z),z],-.032),pt([9,z],-.032),pt([9,z+1],-.032),pt([inland(z+1),z+1],-.032),'#e2cb9e')
 }
 // Flared tile apron in front of the bridge; retain the open way to the
 // park on the inland side. Bands at the plaza run only part way across.
 for(let z=-68;z<120;z+=4){
   const end=z>93?4.7:Math.round((z+68)/4)%3===0?2.45:.61
   const walk=torreon.at
   paving.quad(pt(walk(z,-3.96),.051),pt(walk(z,end),.051),
     pt(walk(z+.29,end),.051),pt(walk(z+.29,-3.96),.051),'#9ba2a3')
 }
 for(let z=92;z<121;z+=1){
   const k=t=>5.16+Math.min(1,(t-92)/11,(121-t)/4)*3.65
   const side=(t,d)=>pt(torreon.at(t,d),-.014)
   paving.quad(side(z,4.77),side(z,k(z)),side(z+1,k(z+1)),side(z+1,4.77),z%2?'#eeeee8':'#abafa9')
 }
}
