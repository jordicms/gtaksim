import {Surface} from '../art.js'
import {random} from '../geo.js'

// Extra profiles appearing on Torre Sant Vicent. These helpers get the
// same horizontal / vertical frame and the same heights as the collider.
// Traditional iron crest with a separate leaf on each side of the ridge.
export function pointed(gate,{at,grade,face,block}){
 const {u,w,h,peak,c,recess:d=0}=gate
 const y=grade(u,d)+h,m=Math.ceil(w/.134)*2
 const k=t=>y+peak*(1-2*Math.abs(t-.5))
 const x=t=>u+w*(t-.5)
 for(let j=0;j<m;j++){
   const l=j/m,r=(j+1)/m
   const p=(t,h)=>at(x(t),h,d+.026)
   face(j%2?'#484753':'#555462',null,p(l,y-.01),p(r,y-.01),p(r,k(r)),p(l,k(l)))
   const q=(t,v)=>at(x(t),k(t)+v,d-.014)
   face(c,null,q(l,0),q(r,0),q(r,.033),q(l,.033))
   if(j%2===0)block('#2f2c30',x(l),y+(k(l)-y)*.5,d-.01,.024,k(l)-y+.023,.037,true)
 }
 block(c,u,y+peak*.474,d-.012,.067,peak*1.081,.04)
 block(c,u,y-.173,d-.028,w,.038,.046)
 for(let j=0;j<=16;j++)block(c,x(j/16),y-.621,d-.028,.026,1.161,.049,true)
 // Cast ornaments in the top register. A stem with a small diamond
 // is readable as a forging, even when the solid backing is in shade.
 for(let j=1;j<16;j+=2){
   const a=x(j/16)
   for(const s of [-1,1])block(c,a+s*.04,y-.087,d-.043,.104,.021,.029,true,-s*.745)
   block(c,a,y-.861,d-.047,.079,.079,.045,true,Math.PI/4)
 }
}

// One profile shared by the pots on the gateposts. Only the outside
// of the clay, the rolled rim and the soil are visible. A folded leaf
// has a raised midrib and a tip curving towards the rim.
let pot
function planter(){
 if(pot)return pot
 const g=new Surface(),n=14,step=Math.PI*2/n
 const profile=[
   [0,.187,'#eee2d5'],[.084,.188,'#a08e80'],[.101,.132,'#cdb8a6'],
   [.147,.126,'#b39d8b'],[.168,.232,'#eee6df'],[.292,.298,'#c4b5aa'],
   [.298,.331,'#fdfaf7'],[.356,.331,'#fffdf9'],[.356,.299,'#a19582'],
   [.34,.283,'#756151']
 ]
 const p=(j,h,r)=>[Math.sin(j*step)*r,h,Math.cos(j*step)*r]
 for(let j=0;j<n;j++){
   const k=(j+1)%n
   for(let i=1;i<profile.length;i++){
     const [a,r,c]=profile[i-1],[b,s]=profile[i]
     g.quad(p(j,a,r),p(k,a,r),p(k,b,s),p(j,b,s),c)
   }
   g.tri([0,.34,0],p(j,.34,.283),p(k,.34,.283),'#6b5442')
   for(const layer of [0,1]){
     const u=j+.5*layer,y=.422+.046*Math.cos(j*11)+layer*.056
     const root=p(u,.338,.138-layer*.09),ridge=p(u,y+.056,.274-layer*.11)
     const tip=p(u+.13,y-.051+layer*.038,.362-layer*.111)
     const c=['#659b3b','#82ae4a','#5ead47'][(j+layer)%3]
     for(const side of [-.751,.751]){
       const edge=p(u+side,y,.261-layer*.085)
       g.tri(root,ridge,edge,c)
       g.tri(tip,edge,ridge,c)
     }
   }
 }
 pot=g.geometry()
 pot.deleteAttribute('uv')
 pot.name='Maceta de pilar'
 return pot
}
export function pierPot({b},at,u,y,w,light=false){
 b.add(planter(),light?'#fdf9ea':'#d18a63',...at(u,y,w*.51),1,1,1,u)
}

// Uneven crowns, a visible chain-link fence and occasional gaps. The
// crowns use a few sloping quads and a shared cutout for the outer tips.
// High and Eco keep their silhouette without a separate draw per tree.
function conifers(row,{at,grade,face}){
 for(const [l,r,z,h,radius=.64,gaps=[]]of row.conifers||[]){
   const rng=random(Math.abs(Math.floor(row.a[0]*137+row.a[1]*59+l*177)))
   const count=Math.ceil((r-l)/(radius*1.195))
   for(let j=0;j<count;j++){
     const x=l+(r-l)*(j+.5)/count
     if(gaps.some(([a,b])=>x>=a&&x<b))continue
     const d=z+.143+(rng()-.5)*.178,root=grade(x)+row.wall[0]-.029+rng()*.118
     const total=h+grade(x)-root+.437*(rng()-.51)
     const w=radius*(.85+rng()*.152)
     const tint=['#c9d8bb','#fff3df','#dfe9cc','#fff8e9'][Math.floor(rng()*4)]
     const n=7
     const lobes=Array.from({length:n},()=>.124*rng())
     function p(k,i){
       const a=Math.PI*2*k/n
       const rad=w*[.514,1,.873,.431][i]
       const u=x+rad*Math.sin(a),v=d+rad*Math.cos(a)
       return at(u,root+total*([0,.195,.586,.795][i]+(i>1?lobes[k%n]*(i===3?1:.42):0)),v)
     }
     for(let k=0;k<n;k++){
       for(let i=0;i<3;i++)face(tint,'cipres',p(k,i),p(k+1,i),p(k+1,i+1),p(k,i+1))
       const tip=at(x,root+total*.894,d)
       face(tint,'cipres',p(k,3),p(k+1,3),tip,tip)
     }
     for(let k=0;k<23;k++){
       const tier=k<8?0:k<16?1:2
       const theta=(k+rng()*.53)*Math.PI*2/[8,8,7][tier]
       const rad=w*[.762,.873,.553][tier]
       const a=Math.sin(theta),b=Math.cos(theta)
       const u=x+rad*a,v=d+rad*b
       const beta=theta+.921*(rng()-.5)
       const dx=Math.cos(beta),dz=-Math.sin(beta)
       const y=root+total*([.052,.216,.511][tier]+(rng()-.5)*.11)
       const h=total*([.482,.55,.473][tier]+.237*rng())
       const width=w*(rng()*.23+.457)
       const tilt=[.167,.102,-.113][tier],side=rng()*.193
       const q=(s,m)=>at(u+s*dx*width+m*(tilt*a+side*dx),y+m*h,v+s*dz*width+m*(tilt*b+side*dz))
       if(!tier)face(tint,'brotes',q(1,1),q(-1,1),q(-1,0),q(1,0))
       else face(tint,'brotes',q(-1,0),q(1,0),q(1,1),q(-1,1))
     }
   }
 }
}
// Cast blocks with two offset rows of shallow arches on Bernat Artola.
// Follow the two fence grades. Keep a soffit beneath each curved lintel,
// so the openings are visible even when looking along the wall.
function breeze(row,{at,grade,face}){
 const [rows,span,rise,tint,curve=true]=row.breeze
 const [high,depth]=row.wall,edge=depth*.63
 for(const [l,r]of row.spans){
   const count=Math.max(1,Math.round((r-l)/span)),dx=(r-l)/count
   const y0=grade(l)+high,slope=(grade(r)-grade(l))/(r-l)
   const p=(u,y,v=0)=>at(u,y0+y+(u-l)*slope,depth*.14+v)
   function panel(a,b,h,k,top){
     face(tint,null,p(a,h),p(b,k),p(b,top),p(a,top))
     face(tint,null,p(b,k,edge),p(a,h,edge),p(a,top,edge),p(b,top,edge))
     face('#c0b9ab',null,p(a,h,edge),p(b,k,edge),p(b,k),p(a,h))
   }
   for(let j=0;j<rows;j++){
     const y=j*rise,top=y+rise,off=curve&&j%2?.5:0
     for(let i=0;i<count+off;i++){
       const x=l+(i-off)*dx
       const a=Math.max(x,l),b=Math.min(x+dx,r),margin=dx*(curve?.092:.077)
       panel(a,a+margin,y,y,top)
       panel(b-margin,b,y,y,top)
       for(const u of [a+margin,b-margin]){
         face('#ddd6ca',null,p(u,y),p(u,top),p(u,top,edge),p(u,y,edge))
       }
       const n=curve?6:1
       const arc=k=>curve?y+rise*(.397+.397*Math.sqrt(Math.max(0,1-(2*k/n-1)**2))):top-.029
       const along=k=>a+margin+(b-a-2*margin)*k/n
       for(let k=0;k<n;k++)panel(along(k),along(k+1),arc(k),arc(k+1),top)
     }
     face(tint,null,p(l,top),p(r,top),p(r,top,edge),p(l,top,edge))
   }
 }
}
export function localEdge(row,painter){
 if(row.breeze)breeze(row,painter)
 const {at,grade,face,solid,block,plane}=painter
 const {wall:[high,depth]}=row
 if(row.conifers)conifers(row,painter)
 // The soldier course caps the limestone. It follows the private
 // plinth past the change of grade on either side of the door.
 for(const [l,r,y]of row.soldier||[]){
   const n=Math.max(1,Math.round((r-l)/.069))
   for(let i=0;i<n;i++){
     const a=l+(r-l)*(i+.5)/n
     block(['#ba6644','#a55837','#bd714c','#b36a4c'][i%4],a,grade(a)+y+.058,depth*.498,(r-l)/n-.006,.135,depth+.045)
   }
 }
 // Thin slats clipped to a low pair of cross members. Leave the pattern
 // visible from both sides of the mesh when looking back at the pavement.
 for(const [l,r] of row.rails||[]){
   const base=grade(l)+high+.08,rise=grade(r)-grade(l),c=row.railColour||'#86473e'
   const n=Math.max(2,Math.round((r-l)/.499))
   for(let i=0;i<n;i++){
     const a=i/n,b=(i+1)/n,y=base+rise*a
     plane('#fffef3','cana',l+(r-l)*a,l+(r-l)*b,y-.014,y+.683-.035*((i*3+l)%2),depth*.44,rise/n)
   }
   for(const y of [.117,.457])solid(c,null,l,r,base+y,base+y+.116,depth*.268,.044,rise)
   for(const u of [l,(r+l)/2,r])block('#494447',u,grade(u)+high+.399,depth*.436,.038,.66,.041,true)
 }
 // Fabric tied between posts has a different profile from a solid wall.
 for(const [l,r,count,c,height=1.091,sag=.081,screen='brezo',poles='#534d47']of row.canvas||[]){
   for(let j=0;j<=count;j++){
     const u=l+(r-l)*j/count,y=grade(u)+high,z=depth*.51
     block(poles,u,y+height*.516,z,.044,height*1.11,.044)
     if(j===count)continue
     const delta=(r-l)/count
     const p=(k,up)=>{
       const t=k/5,x=u+delta*t,a=4*t*(1-t)
       return at(x,grade(x)+high+(up?height+Math.sin(j*2.35)*.027-sag*a:.031),z-a*.053+.021*Math.sin(k*7+j))
     }
     for(let k=0;k<5;k++)face(c,screen,p(k,0),p(k+1,0),p(k+1,1),p(k,1))
   }
 }
 // A cutout in a pilaster has a metal frame, a recess and a catch.
 for(const [u,y,w,h,c='#87847c',d=-.029,pattern='chapa']of row.boxes||[]){
   const k=y+grade(u)
   if(pattern!=='oval')block('#a6a199',u,k+h*.5,d+.014,w+.055,h+.049,.085,true)
   if(pattern==='oval'){
     for(const [r,t,fill]of [[.5,.04,c],[.39,.049,'#fff6dd']])for(let i=0;i<16;i++){
       const p=i=>at(u+r*w*Math.sin(i*Math.PI/8),k+h*(.5+r*Math.cos(i*Math.PI/8)),d-t)
       const mid=at(u,k+h*.5,d-t)
       face(fill,null,p(i),p(i+1),mid,mid)
     }
   }else if(pattern==='caja'||pattern==='correo'){
     const mail=pattern==='correo'
     plane(c,null,u-w/2,u+w/2,k,k+h,d-.032)
     const slot=(x,y,w,h,paint)=>block(paint,x,y,d-.044,w,h,.027,true)
     slot(u,k+h*.858,w*.821,mail?.029:.011,'#63544a')
     slot(u+(mail?0:-w*.311),k+h*.444,.029,.052,'#55493f')
     if(mail){
       slot(u,k+h*.683,w*.571,.047,'#efe0c8')
       block(c,u,k+h*.91,d-.021,w+.036,.055,.103)
     }else{
       slot(u,k+h*.181,w*.94,.008,'#776e68')
       for(let i=0;i<2;i++)slot(u+w*(.103+i*.222),k+h*.654,.089,.129,'#969281')
     }
   }else plane(c,pattern,u-w/2,u+w/2,k,k+h,d-.031)
 }
 for(const [l,r,y,h,n,c,p=.075,d=depth] of row.slats||[]){
   const tread=(r-l)/n
   for(let i=0;i<n;i++)block(c,l+(i+.5)*tread,grade(l+(i+.5)*tread)+y+h/2,d*.49,p,h,d)
 }
}
