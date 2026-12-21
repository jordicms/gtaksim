import {tile} from '../parcelasA/piezas.js'

// Mesón, views 41cu, 41fq and 41ft. The short slope, offset ridge
// and two *recessed* openings read even without the stone texture.
// All distances along the wall are measured from BU vertex 7.
const stucco='#d5b78f',stone='#c3a888',old='#eadfc8',wood='#694a3a',red='#bc754f',brick='#c7936b'
export function stoneGable({quad,panel},{point,length:L,bottom,level,height},block,tiles){
 const H=height-level,start=2.49,peak=6.38,rise=1.106
 const {p}=block
 const lift=([x,z],h)=>[x,bottom+level+h,z]
 const face=(u,y,v=0)=>point(u-L/2,level+y,v)
 const lerp=(a,b,t)=>a.map((x,i)=>x+t*(b[i]-x))
 const rear=lerp(p[2],p[3],.737)
 const far=(u,h)=>lift(lerp(rear,p[5],(u-start)/(L-start)),h)
 const finish=(name,colour,shade,...v)=>tiles?tile(tiles,name,...v,shade):quad(colour,...v)
 const holes=[[4.171,5.235,.202,2.733],[7.521,8.286,1.158,2.571]]
 // Do not overlay masonry on either void. Register the pattern across
 // each jamb with the same origin, including the small lintel strips.
 function span(l,r,y,h){
   if(!tiles)return quad(stone,face(l,y),face(r,y),face(r,h),face(l,h))
   const step=(L-start)/4
   for(let j=0;j<4;j++)for(let k=0;k<2;k++){
     const x=start+j*step,z=k*H/2
     const a=Math.max(l,x),b=Math.min(r,x+step),c=Math.max(y,z),d=Math.min(h,z+H/2)
     if(b-a<.001||d-c<.001)continue
     tile(tiles,'mamposteria',face(a,c),face(b,c),face(b,d),face(a,d),'#ecdcc7',
       [(a-x)/step,(c-z)*2/H,(b-x)/step,(d-z)*2/H])
   }
 }
 let left=start
 for(const [l,r,y,h]of holes){
   span(left,l,0,H);span(l,r,0,y);span(l,r,h,H)
   left=r
   const x=(l+r-L)/2,d=-.314
   for(const u of [l,r])quad('#a38a6a',face(u,y),face(u,y,d),face(u,h,d),face(u,h))
   quad(old,face(l,y),face(r,y),face(r,y,d),face(l,y,d))
   quad(wood,face(r,h),face(l,h),face(l,h,d),face(r,h,d))
   panel(y<1?'#b7a593':wood,x,level+y,d,r-l,h-y,y<1?'pelado':'mallorquina')
   if(!tiles)continue
   panel(old,x,level+y-.08,.067,r-l+.188,.082)
   panel('#a88969',x,level+h,.029,r-l+.361,.166)
   for(const u of [l-.042,r+.042])panel('#decbaa',u-L/2,level+y,.017,.084,h-y)
   if(y>1){
     const wing=(u,k)=>face(r+u,k,.043+u*.44)
     tile(tiles,'mallorquina',wing(0,y),wing(.547,y),wing(.547,h),wing(0,h),'#b68a61')
   }
 }
 span(left,L,0,H)
 if(!tiles)panel('#525253',0,-2.36,0,L,level+2.36)
 // A lower flat roof reaches behind the first panel. Its long exposed
 // edge meets the flank of brick at the actual setback, not the corner.
 const flat='#aba399',base=block.base-bottom-level-2
 quad(flat,lift(p[7],0),face(start,0),lift(rear,0),lift(p[2],0))
 quad(flat,...[p[9],p[8],p[1],p[0]].map(q=>lift(q,0)))
 quad('#857468',lift(p[0],base),lift(p[1],base),lift(p[1],0),lift(p[0],0))
 quad('#857468',lift(p[1],base),lift(p[2],base),lift(p[2],0),lift(p[1],0))
 quad('#857468',lift(p[2],base),lift(rear,base),lift(rear,0),lift(p[2],0))
 quad(stucco,lift(rear,base),lift(p[5],base),lift(p[5],H),lift(rear,H))
 // The side window sits in the brick return. Only seen approaching
 // from Querol. The long eave on the right turns the corner onto Peris.
 const flank=(t,y,v=0)=>{
   const q=lerp(face(start,y),lift(rear,y),t)
   q[0]-=v
   return q
 }
 finish('ladrillo',brick,'#dc9c80',flank(1,0),flank(0,0),flank(0,H),flank(1,H))
 if(tiles)tile(tiles,'persiana',flank(.51,1.1,.035),flank(.284,1.1,.035),flank(.284,2.53,.035),flank(.51,2.53,.035),old)
 for(const [l,r,y,z]of [[start,peak,H,H+rise],[peak,L,H+rise,H]]){
   const a=face(l,y),b=face(r,z),c=far(r,z),d=far(l,y)
   const tip=face(peak,H+rise)
   const v=[face(l,H),face(r,H),tip]
   if(tiles)tile(tiles,'mamposteria',...v,null,'#ecdcc7')
   else quad(stone,...v,tip)
   quad(stucco,far(l,H),far(r,H),far(peak,H+rise),far(peak,H+rise))
   finish('tejas',red,'#f8e0ca',a,b,c,d)
   quad(wood,a,b,face(r,z,.229),face(l,y,.229))
   quad(wood,face(l,y-.04,.229),face(r,z-.04,.229),face(r,z+.128,.229),face(l,y+.128,.229))
   if(tiles)tile(tiles,'tejas',face(l,y+.128,.229),face(r,z+.128,.229),face(r,z+.014,-.15),face(l,y+.014,-.15))
 }
 for(const u of [start,L]){
   const j=u===start?-.207:.242
   quad(wood,face(u,H,.23),face(u+j,H,.23),far(u+j,H),far(u,H))
   quad(red,face(u+j,H-.113,.23),face(u+j,H+.106,.23),far(u+j,H+.106),far(u+j,H-.113))
   if(tiles)tile(tiles,'tejas',face(u+j,H+.106,.23),far(u+j,H+.106),far(u,H+.012),face(u,H+.012))
 }
}
