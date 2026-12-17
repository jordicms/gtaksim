// Build in the existing wall and roof buffers. Horizontal distances
// follow the actual edge, so a bay on a stepped facade is never stretched
// across a set-back neighbour. All return faces have solid-colour UVs.
const ivory='#fcf8ee',clay='#b95d3f',wood='#754636',fern='#3c544d',iron='#3c4246'
const shadow='#73645a',pale='#d1c6b8',glass='#354a51',shade='#546970'
const brick=['#bd613a','#a75236','#c56b47','#a94e31','#cc7855']
const repeat=(n,draw)=>{for(let i=0;i<n;i++)draw(i)}

function frontage(block,key,surface,writer,far){
 const {p,veranda,base,h}=block
 const a=p[key],b=p[(Number(key)+1)%p.length]
 const w=Math.hypot(a[0]-b[0],a[1]-b[1])
 const dx=(a[0]-b[0])/w,dz=(a[1]-b[1])/w,angle=-Math.atan2(dz,dx)
 const point=(u,y,v)=>[b[0]+dx*u-dz*v,base+y,b[1]+dz*u+dx*v]
 const quad=(c,p,q,r,s)=>surface?.quad(p,q,r,s,c,0,0)
 const tri=(c,p,q,r)=>surface?.tri(p,q,r,c,[[0,0],[0,0],[0,0]])
 const panel=(c,l,r,y,t,d)=>quad(c,point(l,y,d),point(r,y,d),point(r,t,d),point(l,t,d))
 function ledge(c,l,r,y,t,d,back=0){
   if(!surface)return
   panel(c,l,r,y,t,d)
   if(far)return
   const edge=(x,a,b,h,f)=>quad(c,point(x,h,f),point(x,h,a),point(x,b,a),point(x,b,f))
   edge(l,d,t,y,back);edge(r,back,t,y,d)
   for(const [u,v] of [[t,d],[y,back]]){
     const a=u===t?back:d
     quad(c,point(l,u,v),point(r,u,v),point(r,u,a),point(l,u,a))
   }
 }
 function strip(c,x,y,v,l,t,d,pitch=0){
   if(!writer)return
   const [u,q,z]=point(x,y,v)
   writer.block(c,u,q,z,l,t,d,angle,pitch)
 }
 return {...veranda,role:veranda.links[key],h,w,point,far,panel,ledge,strip,quad,tri,detail:!!writer}
}

// The shutter and the glazing below it stay visible when the thin
// blades, bars and projecting sill drop out.
function windowBay(view,x,y,w,h,mode,open,grille=false,depth=.009){
 const {far,panel,strip,ledge,detail}=view
 if(far)return
 const l=x-w/2,r=x+w/2,t=y+h,d=depth
 const oak=mode==='wood',c=oak?wood:mode==='green'?fern:ivory
 panel('#bbab96',l-.063,r+.063,y-.045,t+.067,d)
 panel(glass,l,r,y,t,d+.013)
 const top=y+.062+h*open
 if(open>.06){
   panel(shade,l+.056,r-.056,y+.09,top,d+.018)
   panel('#698189',l+.075,x-.027,y+.093,top-.041,d+.021)
   strip(c,x,(top+y)/2,d+.047,.054,top-y,.043)
 }
 const blind=oak?'#89543a':mode==='green'?'#415950':'#ede7d7'
 panel(blind,l+.022,r-.022,top,t-.015,d+.027)
 ledge(pale,l-.089,r+.089,y-.119,y-.038,d+.201)
 if(!detail)return
 const n=Math.max(2,Math.round((t-top)/.13))
 repeat(n,i=>strip(oak?'#664335':'#c3baaa',x,top+(i+.36)*(t-top)/n,d+.042,w-.058,.022,.03))
 for(const u of [l,r])strip(c,u,y+h/2,d+.07,.074,h+.03,.101)
 strip(c,x,t,d+.083,w+.14,.105,.147)
 if(oak||mode==='green'){
   const width=Math.min(.326,w*.26)
   for(const s of [-1,1]){
     const u=x+s*(w/2+.065+width/2)
     strip(c,u,y+h*.5,d+.063,width,h,.076)
     for(const v of [-1,1])strip(oak?'#8f5a3f':'#637168',u+v*width*.431,y+h*.5,d+.107,.028,h,.023)
     repeat(13,i=>strip(oak?'#553422':'#273e3a',u,y+(i+.5)*h/13,d+.102,width*.82,.023,.019))
   }
 }
 if(grille){
   const count=Math.ceil(w/.131)
   for(const u of [y+.09,y+h*.39,t-.059])strip(ivory,x,u,d+.22,w+.115,.049,.043)
   repeat(count,i=>strip(ivory,x+w*((i+.5)/count-.5),y+h/2,d+.214,.031,h,.041))
 }
}

function door(view,x,y,w,h,color,garage=false){
 const {far,panel,ledge,strip,detail}=view
 const l=x-w/2,r=x+w/2,t=y+h
 if(far)return
 panel(shadow,l-.074,r+.074,y-.055,t+.068,.011)
 panel(color,l,r,y,t,.032)
 ledge(ivory,l-.146,r+.146,t+.021,t+.121,.192)
 if(!detail)return
 if(garage){
   repeat(17,i=>strip('#a6a59f',x,y+h*(i+.5)/17,.054,w,.028,.026))
   strip(iron,x,y+.088,.062,w,.061,.041)
 }else{
   const edge=color===ivory?'#c5bdb3':'#4c3429'
   for(let j=0;j<3;j++){
     const v=y+h*(j+.5)/3
     for(const s of [-1,1]){
       strip(edge,x+s*w*.37,v,.057,.024,h*.266,.023)
       strip(edge,x,v+s*h*.131,.057,w*.741,.024,.023)
     }
   }
   strip('#ceaa71',r-.115,y+.979,.106,.064,.186,.078)
 }
}

function eave(view,y,d,paint=clay){
 const {w,far,strip,detail,panel,quad,point}=view
 const tip=y-d*.236
 const rim=far?.226:.096
 panel(paint,-.015,w+.015,tip-rim,tip,d)
 quad(paint,point(-.015,tip,d),point(w+.015,tip,d),point(w+.015,y,-.066),point(-.015,y,-.066))
 if(far)return
 const n=Math.max(3,Math.round(w/.198))
 strip(ivory,w*.5,tip-.139,d*.47,w,.122,d*.948)
 for(const x of [0,w])quad(paint,point(x,tip-.09,d),point(x,tip,d),point(x,y,0),point(x,tip-.09,0))
 if(detail)repeat(n,i=>{
   const c=brick[(i+view.order)%brick.length]
   strip(c,(i+.5)*w/n,y-.117*d+.016,d*.5,.091,.069,d*1.056,.232)
 })
}

// Each arch is a real projecting masonry ring. The dark intrados follows
// the same arc as the brick joints and the plaster spandrel.
function arches(view){
 const {w,far,order,quad,point,ledge,mirror,role}=view
 const n=role==='arches'?2:1,step=w/n,d=.524
 const spring=2.04,peak=Math.min(.721,step*.245)
 const pier=.218,rx=(step-pier)/2
 for(let j=0;j<=n;j++){
   const x=j*step
   const l=Math.max(0,x-pier/2),r=Math.min(w,x+pier/2)
   ledge(ivory,l,r,-.101,3.17,d)
   ledge('#d7bea6',l-.014,r+.014,-.094,.42,d+.037)
   ledge(ivory,l-.025,r+.025,spring-.119,spring,d+.044)
 }
 for(let j=0;j<n;j++){
   const x=(j+.5)*step
   const steps=far?6:15
   const arc=(i,inset=0,v=d)=>{
     const angle=i*Math.PI/steps
     return point(x-(rx-inset)*Math.cos(angle),spring+(peak-inset)*Math.sin(angle),v)
   }
   for(let i=0;i<steps;i++){
     const top=j=>point(x-rx*Math.cos(j*Math.PI/steps),3.17,d)
     quad(ivory,arc(i),arc(i+1),top(i+1),top(i))
     const k=far?1:.927
     quad(brick[(i+order)%5],arc(i,.127,d+.009),arc(i+k,.127,d+.009),arc(i+k,0,d+.009),arc(i,0,d+.009))
     if(!far){
       quad('#d7b399',arc(i+k,.127),arc(i+1,.127),arc(i+1),arc(i+k))
       quad('#8c583f',arc(i,.127,0),arc(i+1,.127,0),arc(i+1,.127,d+.009),arc(i,.127,d+.009))
     }
   }
   for(const a of [-1,1]){
     const u=x+a*(rx-.061)
     ledge(clay,u-.062,u+.062,-.01,spring,d+.009)
   }
   if(j===(mirror===1?0:n-1))door(view,x,.107,Math.min(1.02,step-.51),2.11,order%3?wood:ivory)
   else windowBay(view,x,.56,Math.min(1.46,step-.58),1.558,'white',.45)
 }
 ledge(ivory,0,w,3.15,3.32,d+.06)
 eave(view,3.56,d+.312)
}

// Wrap the two narrow windows around a shallow projecting bay. The
// mirrored pair swaps the leaves of the shutter and the side entry.
function rounded(view){
 const {quad,tri,point,w,h,mirror,order,far}=view
 const n=far?8:16
 const corner=(i,y,v=0)=>{
   const a=Math.PI*(i/n-.5)
   return point(w*.5+(w*.489+v)*Math.sin(a),y,.055+(.988+v)*Math.cos(a))
 }
 const skin=view.cover.body
 for(let i=0;i<n;i++){
   const band=(y,t,c,v=0)=>quad(c,corner(i,y,v),corner(i+1,y,v),corner(i+1,t,v),corner(i,t,v))
   band(-.28,h+.321,skin)
   band(h+.311,h+.452,'#904a36',.064)
   band(h-.314,h-.103,'#b56341',.05)
   band(3.21,3.36,ivory,.046)
   const center=point(w*.5,h+.443,.028)
   tri(skin,corner(i,h+.448,.044),corner(i+1,h+.448,.044),center)
   if(far){
     // The tower hides the flat window grid behind it. Keep two shaded
     // upper openings and the curved ribbon of glass downstairs.
     if(i===2||i===5){
       band(3.602,5.964,ivory,.027)
       band(3.695,5.854,order%2?shade:glass,.055)
     }
     if(i>=2&&i<6)band(1.069,2.55,order%2?shade:glass,.046)
     continue
   }
   if(i>=3&&i<=5||i>=10&&i<=12){
     const y=3.695,t=5.854
     band(y-.093,t+.11,ivory,.021)
     band(y,t,i===4||i===11?glass:shade,.04)
     band(y+.242,t-.212,order%2===0?'#364540':'#584439',.045)
     for(const a of [y+.292,y+1.406,t-.276])band(a,a+.041,ivory,.056)
     if(i===3||i===10||i===5||i===12){
       const left=i===3||i===10
       const u=i+(left?0:.853)
       quad(ivory,corner(u,y,.062),corner(u+.147,y,.062),corner(u+.147,t,.062),corner(u,t,.062))
     }
   }
   if(i>=4&&i<12){
     band(.991,2.64,'#a37149',.014)
     band(1.069,2.55,order%2?shade:glass,.028)
     band(2.17,2.584,'#ece8db',.041)
     if((i+(mirror>0?1:0))%2===0)
       quad(wood,corner(i,1.04,.061),corner(i+.146,1.04,.061),corner(i+.146,2.61,.061),corner(i,2.61,.061))
   }
 }
}

function decorate(view){
 const {role,w,h,order,site,strip,ledge,mirror,main}=view
 const center=w*.5,grain=order%4
 const machado=site==='machado'
 const shutter=machado?'wood':'white'
 if(role==='bay')return rounded(view)
 if(role==='ramp'||role==='steps'){
   const material=order%3===2?'wood':'white'
   if(role==='ramp'){
     door(view,center,-1.094,w-.19,2.075,grain===2?'#b4b1a9':ivory,true)
     windowBay(view,center,1.575,w*.687,1.66,material,.651,true)
   }else{
     door(view,center,1.088,1.076,2.217,order%4===0?ivory:wood)
     ledge(iron,.066,w-.066,3.427,3.481,.526)
   }
   windowBay(view,center,4.223,Math.min(1.59,w*.616),1.583,material,grain===2?.75:.272)
   eave(view,h+.063,.417)
   if(main){
     const side=mirror>0?w:0
     ledge(ivory,side-.165,side+.165,h-.227,h+.477,.395)
     strip(clay,side,h+.517,.131,.4,.105,.619)
   }
   return
 }
 if(role==='arches'||role==='portico')return arches(view)
 if(role==='shutter'){
   door(view,center,.1,Math.min(3.24,w-.26),2.461,ivory,true)
   eave(view,h,.392)
   return
 }
 if(role==='lattice'){
   ledge(ivory,0,.201,0,3.17,.476)
   ledge(ivory,w-.201,w,0,3.17,.476)
   const entrance=w<3.36
   if(entrance)door(view,center,.132,1.153,2.15,wood)
   else{
     const inset=w>6?1.59:0
     if(inset)door(view,mirror>0?w-.993:.993,.091,1.152,2.164,wood)
     const glazing=Math.min(3.86,w-inset-1.08)
     windowBay(view,center-mirror*inset*.5,.373,glazing,2.18,'wood',grain===1?.26:.71)
   }
   ledge(ivory,0,w,3.057,3.299,.508)
   eave(view,3.54,.911)
   return
 }
 if(role==='window'){
   windowBay(view,center,.679,Math.min(w-.62,2.34),1.75,'white',grain===1?.187:.69)
   strip(wood,center,2.49,.082,w-.338,.152,.181)
   eave(view,3.451,.755)
   return
 }
 if(role==='door'){
   door(view,center,.547,1.138,2.208,ivory)
   for(let j=0;j<3;j++)strip('#c4aa8d',center,.547-(j+.5)*.177,.252+j*.318,1.638,.185,.64)
   strip(iron,center-.692,2.261,.139,.137,.346,.182)
   eave(view,3.373,.816)
   return
 }
 // Roller shutters on the upper floor. Smaller chords at a return
 // carry one narrow light instead of duplicating a neighbour's window.
 const n=w>5.74?3:w>3.74?2:1
 for(let j=0;j<n;j++){
   const x=w*(j+.5)/n
   const opened=[.131,.28,.62,.074,.78][(j+order)%5]
   const width=Math.min(1.55,w/n*(machado?.538:.678))
   windowBay(view,x,h-2.505,width,1.722,shutter,opened)
 }
 if(site==='turina'&&w<3.2)
   windowBay(view,center,.742,Math.min(w*.67,1.52),1.596,'white',.368,true)
 eave(view,h+.094,site==='ferro'?.485:.612)
}

export function verandaSkin(surface,block,far=false){
 if(!block.veranda)return
 for(const key in block.veranda.links)decorate(frontage(block,key,surface,null,far))
}
export function verandaTrim(writer,block){
 for(const key in block.veranda.links)decorate(frontage(block,key,null,writer,false))
}
