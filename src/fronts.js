import {buildingIndex,dist,segment} from './geo.js'
import {screenPane,screenTrim} from './gualHomes.js'
import {homeTrim,homeTile} from './rowHomes.js'
import {seatingDepth,steppedSeats} from './shopStands.js'
import {centreBalcony} from './centreShops.js'
import {southBalcony} from './avenueSouth.js'
import {marketBalcony} from './avenueMarket.js'
import {crossingBalcony} from './crossingShops.js'
import {dolorsBalcony} from './dolorsShops.js'
import {upperTrim} from './musicShops.js'
import {shopTrim,storefront,upperPanel} from './shopPanes.js'
import {special} from './visits.js'
import {civicBlock,suspended,openCourt} from './civic.js'
import {byTorres,atlasHeight,atlasWidth,plateTile,wallTile,inTown,streetIndex,streetPlates} from './streets.js'

// Use the actual facing edges. A centre point alone would also decorate
// party walls, courtyards and the next building behind a narrow townhouse.
export function frontages(map,solid=buildingIndex(map.buildings),labels=[]){
 const nearby=streetIndex(map.roads)
 const result=new Map(),sites=[]
 for(const b of map.buildings){
   const {p}=b,[x,z]=p[0]
   // Include the end of Frares between the chalets and the seafront.
   const frares=x> -410&&x< -109&&z>1000&&z<1090
   const kart=x> -1244&&x< -1212&&z>805&&z<828
   if(!kart&&!frares&&(x< -1620||x> -600||z< -1160||z>452)||special(b)||civicBlock(b)||suspended(b)||openCourt(b))continue
   const edges={}
   for(let i=0;i<p.length;i++){
     const a=p[i],end=p[(i+1)%p.length],length=dist(a,end)
     if(length<2.55||length>74)continue
     const mx=(a[0]+end[0])*.5,mz=(a[1]+end[1])*.5
     const dx=(end[0]-a[0])/length,dz=(end[1]-a[1])/length
     let best=14.5,match,blockedSide=0
     for(const q of nearby(mx,mz)){
       if(kart?q.id!==23972583:frares?q.id!==24018662:!q.main&&!inTown(mx,mz))continue
       const [u,v]=q.a,[w,t]=q.b
       if(mx<Math.min(u,w)-best||mx>Math.max(u,w)+best||mz<Math.min(v,t)-best||mz>Math.max(v,t)+best)continue
       if(Math.abs((w-u)*dx+(t-v)*dz)<.8*q.l)continue
       const hit=segment(mx,mz,q.a,q.b)
       if(hit.d>=best||hit.d<q.width*.5-.55)continue
       const d=(hit.x-mx)*(-dz)+(hit.z-mz)*dx
       if(Math.abs(d)<.91*hit.d)continue
       const side=Math.sign(d)
       if(side===blockedSide)continue
       // A nearer street behind the parcel is not a candidate. Reject it
       // before reducing the search radius on the exposed side.
       if(solid(mx-dz*side*.32,mz+dx*side*.32,.09)){blockedSide=side;continue}
       best=hit.d;match={q,side,d:Math.abs(d)}
     }
     if(!match)continue
     const {q,side,d}=match
     const nx=-dz*side,nz=dx*side
     let clear=true
     for(let v=.28;v<d-q.width*.4;v+=.87){
       if(solid(mx+nx*v,mz+nz*v,.095)){clear=false;break}
     }
     if(!clear)continue
     const seed=Math.abs(Math.round(mx*39.4+mz*82.7))
     const school=q.kind==='comba'&&mx> -1499&&mx< -1372&&mz> -257&&mz< -242&&nz<0
     const historic=q.kind==='tomas'||q.kind==='bayer'
     const commercial=q.kind==='tomas'?mz> -415&&seed%6!==0:
       q.kind==='bayer'?mz> -355&&(mz> -260||seed%3===0):
       q.id===23957476?nz>0:q.id===43941624?false:
       q.id===23957721?nz>0&&seed%3!==0:q.kind==='cross'?seed%3!==0:
       q.kind==='avenue'||q.kind==='promenade'?seed%3===0:false
     // The low wall opposite the language school has clerestory glazing
     // only. The corner remains blind up to the coping (sv456).
     const hall=i===10&&p.length===11&&p[0][0]===-1098.8&&p[0][1]===296.7
     const style=hall?'hall':school?'school':!historic&&length>5.6&&seed%3===0?'garage':'portal'
     // Avoid projecting awnings into the traffic lane, even on one-way streets.
     const reach=Math.min(1.37,Math.max(0,d-q.width*.5-.24))
     const front={kind:q.kind,way:q.id,style,seed,side,reach}
     // Distance from the façade to the near edge of the road. Unlike
     // reach, this includes the public pavement and the parking bay.
     if(inTown(mx,mz)||byTorres(q))front.curb=d-q.width*.5
     edges[i]=front
     // Keep street plaques off the wider shop bands where awnings project.
     // The carved wooden panels of the mirador at Metge Segarra 13
     // project across the full width of this return. Use the next wall.
     const mirador=i===1&&x===-1046.5&&z===-261
     if(!school&&!mirador&&!(length>3.5&&commercial)){
       const p=[mx,mz],score=Math.min(dist(p,q.a),dist(p,q.b))+(length<5?5:0)
       sites.push({q,p,score,front})
     }
   }
   if(Object.keys(edges).length)result.set(b,edges)
 }
 streetPlates(sites,labels)
 return result
}

// The structural facade is shared by houses and shops. Glass, lettering
// and awnings are separate so multiple businesses can share one wall.
const plaster=['#fff2d6','#f5e6ca','#ffe0ac','#ebb89e','#f2d293','#fffcf0','#c87458','#e8f0eb']
function layout(front,length,h){
 const {seed,style,kind}=front
 const levels=front.levels??Math.max(1,Math.round(h/3.1))
 const width=kind==='bayer'||kind==='cross'?3.09:kind==='avenue'?3.88:3.47
 const bays=front.module?.bays??(front.balusters?Math.max(1,Math.round(length/5.38)):front.house==='mint'?6:Math.max(1,Math.round(length/width)))
 const home=style==='portal'||style==='garage'
 const entrance=front.module?.entry??(seed%2?0:bays-1)
 const detail={mint:[1,'#faf9ef'],ruby:[1,'#ffe9d0'],terra:[1,'#f1bd9b'],clay:[1,'#ce735a'],balear:[1,'#fffaef'],dune:[1,'#f8deb4'],brise:[3,'#d7c1aa'],brick:[2,'#f3d9b2'],rose:[0,'#e99872'],stone:[3,'#e4d7bf'],white:[1,'#faf9ed'],slate:[3,'#eeeeed'],classic:[0,'#f3e7d4'],convent:[3,'#ebd9b2'],sand:[1,'#f1cb8d']}[front.house]
 const upper=detail?.[0]??(['agueda','comba','promenade'].includes(kind)?2+seed%2:kind==='cross'?seed%3:seed%4)
 const tint=front.tint??detail?.[1]??plaster[seed%(kind==='agueda'?5:plaster.length)]
 return {levels,bays,home,entrance,upper,tint}
}
// Sample each ground-floor bay separately on a slope. The shop windows
// can step with the pavement while the balconies above stay level.
export function measureFront(face,a,b,levels,height){
 const at=t=>height(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)-.08
 const bottom=at(.5),result={...face,bottom,levels}
 const len=dist(a,b),{bays,tint}=layout(result,len)
 // A distant wall uses the same bay count even after the atlas vanishes.
 result.bays=bays
 result.tint=tint
 if(face.stores)result.stores=face.stores.map(s=>{
   const t=(s.left+s.right)*.5/len
   const ground=at(face.side>0?t:1-t)+(s.id==='2000'?.725:s.id==='orange-costa-sl'?.3:0)
   if(!s.tables||!steppedSeats(s.id))return {...s,ground}
   const dx=b[0]-a[0],dz=b[1]-a[1],d=face.side*seatingDepth(s.id)/len
   const steps=s.tables.map(u=>{
     const at=(face.side>0?t:1-t)+face.side*u/len
     return height(a[0]+dx*at-dz*d,a[1]+dz*at+dx*d)-.08-ground
   })
   return {...s,ground,steps}
 })
 if(bays>1&&face.style!=='school'){
   const sills=Array.from({length:bays},(_,j)=>at(face.side>0?(j+.5)/bays:1-(j+.5)/bays))
   if(face.module?.type==='serrano')result.sills=sills.map(y=>y+.813)
   else if(sills.some(y=>Math.abs(y-bottom)>.04))result.sills=sills
 }
 return result
}
const endPlaque=front=>front.stores?.some(t=>t.id==='silvia-guirado'||t.id==='ochentaynueve')
export function platePosition(front,length){
 const {bays,entrance}=layout(front,length)
 if(endPlaque(front))return {bay:bays-1,t:1-.754/length}
 const bay=front.house==='mint'?1:bays===2?1-entrance:Math.floor(bays/2)
 return {bay,t:(bay+.5)/bays}
}
// A street plaque on a single-storey premises needs a visible mounting.
// Above a projecting balcony it attaches to the railing, not behind it.
export function plateMount(front,length){
 const id=front.stores?.[0]?.id
 if(id==='farmacia-estatut'||id==='akrasia')return {gap:id==='akrasia'?.64:.812,top:.865}
 if(endPlaque(front))return {gap:.154,top:-.54}
 const {levels,upper}=layout(front,length)
 const balcony=levels>1&&upper<2&&front.reach>=.25
 const depth=balcony?Math.min(front.reach,upper?.77:.52):.055
 const gap=depth+.082
 return {gap,top:balcony?.86:.54}
}
export function cladding(surface,front,a,b,bottom,top,plinth,retail){
 const length=dist(a,b),{side,style,seed}=front
 const {levels,bays,entrance,upper,tint:plain}=layout(front,length,top-bottom),tint=front.own??plain
 const old=front.kind==='bayer'||front.kind==='cross'||front.kind==='tomas'
 const shade=front.house
 const variant=shade==='mint'?28:shade==='ruby'||shade==='brick'||shade==='terra'?12:shade==='classic'?18:shade==='convent'?20:shade==='slate'?22:
   shade==='rose'?14:shade==='white'?16:shade==='stone'?22:
   old&&upper===0?seed%5===0?14:18:old&&upper===1?16:upper===2?12:upper===3&&seed%3===0?22:-1
 // Local X increases towards the viewer's right for lettering on both sides.
 const point=(t,y,offset=0)=>{
   if(side<0)t=1-t
   const dx=b[0]-a[0],dz=b[1]-a[1]
   return [a[0]+dx*t-dz*side*offset/length,y,a[1]+dz*t+dx*side*offset/length]
 }
 const uv=(start,x,y,w,h,margin)=>{
   for(let k=start;k<surface.uv.length;k+=2){
     surface.uv[k]=(x+margin+(w-margin*2)*surface.uv[k])/atlasWidth
     surface.uv[k+1]=1-(y+h-margin-(h-margin*2)*surface.uv[k+1])/atlasHeight
   }
 }
 for(let floor=0;floor<levels;floor++){
   if(front.elevation&&(floor||front.elevation.ground))continue
   const y=bottom+floor*(top-bottom)/levels,h=bottom+(floor+1)*(top-bottom)/levels
   // A projecting oriel and the repeating window strips use the same
   // artwork at street level and in the distant representation.
   // A central entrance and two wings share one surveyed edge. Keep
   // the windows above each door tied to its exact bounds on the wall.
   if(floor&&front.stores?.[0]?.gallery!=null){
     for(const store of front.stores){
       const local=(u,y,z)=>point((store.left+u*(store.right-store.left))/length,y,z)
       upperPanel(retail,local,store.gallery,y,h,store.count,.068)
     }
     continue
   }
   if(floor&&front.gallery){
     const n=front.gallery.length===1?1:Math.max(1,Math.round(length/5.48))
     const offset=front.galleryDepth??(front.gallery.length===1?.434:.065)
     for(let i=0;i<n;i++){
       const local=(u,y,z)=>point((u+i)/n,y,z)
       upperPanel(retail,local,front.gallery[Math.min(floor,front.gallery.length)-1],y,h,front.galleryCount??front.stores[0].count,offset)
     }
     continue
   }
   if(floor===1&&front.upper!=null){
     upperPanel(retail,point,front.upper,y,h,front.stores[0].count)
     continue
   }
   for(let j=0;j<bays;j++){
     let id=shade==='mint'?(j%3===1?29:28):variant>=0?variant+(floor*11+j+seed+Math.floor(j/3))%2:upper
     // The low stone rails on Les Oliveres belong to broad double
     // windows. Smaller pairs and roller blinds follow the same rhythm.
     if(floor&&front.balusters)id=j%4===2?3:j%4===1?16+(floor%2):j%2?28:29
     if(floor&&front.stores?.[0]?.panel==='eco-room')id=floor%2?29:1
     if(floor&&front.stores?.[0]?.id==='nou-cafe')id=3
     if(floor&&front.stores?.[0]?.id==='kilkenny-centro-de-ingles'){
       // Only the top storey has the pair of round-headed side windows.
       id=floor===3&&(j<2||j>=bays-2)?18:16+(floor+j)%2
     }
     if(!floor){
       if(front.module)id=homeTile(front,j)
       else if(style==='hall')id=j<2?44:45
       else if(style==='school')id=11
       else if(front.stores)id=8+seed%3
       else if(front.shutters)id=7
       else if(j===entrance)id=style==='garage'?7:old&&seed%3?24+seed%2:4+seed%3
       else if(old&&seed%3)id=26+(j+seed)%2
       else id=8+seed%3
     }
     if(floor&&front.module)id=homeTile(front,j,floor)??id
     if(front.veranda)id=-1
     const start=surface.uv.length
     const startY=floor?y:front.sills?.[j]??y
     if(id===-1){
       // A low garage meets this bay. Sample just the plaster, with
       // the same derivative and tint as the unblocked windows.
       const [x,z,,d]=wallTile(34)
       surface.quad(point(j/bays,startY),point((j+1)/bays,startY),point((j+1)/bays,h),point(j/bays,h),tint)
       uv(start,x,z,16,d,3.2)
       continue
     }
     if(!floor&&plinth&&front.sills){
       const low=bottom-3
       plinth.quad(point(j/bays,low),point((j+1)/bays,low),point((j+1)/bays,startY),point(j/bays,startY),'#d0bfa3')
     }
     if(front.module?.type==='screens'&&plinth){
       screenPane(plinth,point,front,floor,j,startY,h)
       continue
     }
     if(front.module?.leaves){
       // A blank section samples just the plaster down one side of the
       // existing tile. Compress only the opening for a single shutter.
       const [x,y,w,d]=wallTile(id)
       const section=(lo,hi,blank=false)=>{
         const a=(j+lo)/bays,b=(j+hi)/bays,index=surface.uv.length
         surface.quad(point(a,startY),point(b,startY),point(b,h),point(a,h),tint)
         uv(index,x,y,blank?16:w,d,3.2)
       }
       const leaves=!floor&&j===entrance?2:front.module.leaves[j]
       if(leaves===1){
         section(0,.224,true)
         section(.224,.776)
         section(.776,1,true)
       }else section(0,1,!leaves)
       continue
     }
     surface.quad(point(j/bays,startY),point((j+1)/bays,startY),point((j+1)/bays,h),point(j/bays,h),
       id<4||id>=8&&id<11||id>=12?tint:'#ffffff')
     // Inset the sample to avoid leaking type from neighbouring cells.
     uv(start,...wallTile(id),id<12?4.6:3.2)
   }
 }
 if(front.stores)storefront(retail,front,length,point,bottom,(top-bottom)/levels)
 // Prefer a central window, avoiding the door on two-bay fronts.
 // Single portals omit the projecting lintel where the plaque sits.
 if(front.plate!=null){
   const start=surface.uv.length,{bay:j,t}=platePosition(front,length)
   const w=.647/length
   const first=bottom+(top-bottom)/levels,level=first-(front.sills?.[j]??bottom)
   const mount=plateMount(front,length)
   const hi=front.stores?first+mount.top:first-.041*level,lo=hi-(front.stores?.425:.133*level)
   const gap=front.stores?mount.gap:.042
   surface.quad(point(t-w,lo,gap),point(t+w,lo,gap),point(t+w,hi,gap),point(t-w,hi,gap),'#ffffff')
   uv(start,...plateTile(front.plate),3)
 }
}

// Flush garage fronts are set back a metre from the loggias. Their
// lintels follow the pavement, not the top of the projecting bays.
function garageTrim(slab,front,length,base,level,bays){
 const bay=length/bays
 for(let j=0;j<bays;j++){
   const x=(j+.5)*bay-length/2,y=(front.sills?.[j]??base)-base
   const high=Math.min(y+2.55,level-.24),width=bay*.837
   const tint=(front.seed+j)%3?'#e4e1d7':'#9a9fa1'
   slab('#6b6d6c',x,high-.018,.059,width+.081,.097,.097)
   slab('#ece8df',x,high+.022,.087,width+.131,.081,.205)
   for(const k of [-1,1])slab(tint,x+k*width*.5,(y+high)/2,.049,.075,high-y,.081)
   if(tint==='#9a9fa1'){
     slab(tint,x,(y+high)/2,.041,width,high-y,.045)
     for(let i=1;i<12;i++){
       const u=x+(i/12-.5)*width
       slab('#838b8d',u,(y+high)/2,.074,.022,high-y,.023)
       slab('#504e4c',u,high-.183,.076,width/12-.045,.201,.026)
     }
   }
 }
 slab('#82776a',0,level-.203,.101,length,.039,.037)
}

export function joinery(writer,front,a,b,base,h){
 const length=dist(a,b),{side,seed,style,reach,kind}=front
 const {levels,bays,upper,home,entrance}=layout(front,length,h)
 const dx=(b[0]-a[0])/length*side,dz=(b[1]-a[1])/length*side
 const mx=(a[0]+b[0])*.5,mz=(a[1]+b[1])*.5,rot=-Math.atan2(dz,dx)
 const slab=(c,u,y,v,w,t,d,tilt=0,roll=0,turn=0)=>writer.block(c,mx+dx*u-dz*v,base+y,mz+dz*u+dx*v,w,t,d,rot+turn,tilt,roll)
 if(front.elevation){
   if(front.stores)shopTrim(front,slab,length,base,h/levels)
   return
 }
 if(front.galleryCount)return
 if(front.shutters)return garageTrim(slab,front,length,base,h/levels,bays)
 if(front.module?.type==='screens')return screenTrim(slab,front,length,h)
 if(front.module)return homeTrim(slab,front,length,base,h,upper)
 const hotel=['clay','balear','dune'].includes(front.house)
 const mint=front.house==='mint'
 const rail=mint?'#242724':front.house==='ruby'?'#9a2c28':front.house==='terra'?'#eee4d3':front.stores?.some(t=>t.id==='estanco-1')?'#342f31':null
 const iron=rail||(hotel||front.stores?.some(t=>t.id==='belgica')?'#fcf9f0':front.house==='white'?'#dacfaf':front.house==='rose'?'#47392d':seed%4===0?'#394646':'#343338'),cap='#f8edd6'
 const bay=length/bays,level=h/levels
 const strip=front.stores?.some(t=>t.seafront)
 // A coastal fascia painted as part of a complete ground-floor elevation
 // already contains its cornice. Keep the stone slab above the text.
 if(!(strip&&levels===1))slab(cap,0,h-.06,.09,length,.14,.24)
 if(style==='school')return
 if(style==='hall'){
   const span=length-2*bay
   slab('#cdc5b8',0,.19,.04,length,.38,.096)
   slab('#e6dfcd',bay,h*.63,.056,span,.107,.158)
   for(let j=2;j<=bays;j++)slab('#b8afa0',(j-bays/2)*bay,h*.759,.055,.107,h*.264,.13)
   return
 }
 if(!(strip&&levels===1))slab('#bfaa8c',0,h-.2,.065,length,.12,.17)
 if(front.stores){
   shopTrim(front,slab,length,base,level)
   if(front.stores.some(t=>t.id==='club-montornes'||t.id==='masia-rodriguez'))return
   if(front.stores.some(t=>t.id==='supermercado-kon-tiki'||t.seafront&&[
     'hotel-tramontana','farmacia-saura','centro-veterinario-maria-pardo','viceversa',
     'heladeria-lolin','la-garnatxa-del-mar','audire','b-v','pizzeria-l-etrusquino','mares-benicassim'
   ].includes(t.id)))return
   if(front.stores.some(t=>t.id==='centre-de-salut')){
     slab('#f0efea',0,(level+h)*.5,.04,length,h-level,.115)
     for(const k of [-1,1])for(let n=0;n<6;n++)for(const y of [.51,.77,1.03])
       slab('#605f5d',k*(1.46+n*.287),level+y,.106,.08,.134,.02)
     return
   }
   if(front.plate!=null){
     const x=(platePosition(front,length).t-.5)*length
     const {gap,top}=plateMount(front,length)
     slab('#314452',x,level+top-.212,gap-.036,1.31,.45,.055)
     if(levels===1&&top>0)for(const u of [-.47,.47])slab(iron,x+u,level+.106,.079,.049,.35,.052)
   }
 }
 else if(home){
   const x=(entrance+.5)*bay-length/2
   const step=(front.sills?.[entrance]??base)-base
   if(bays>1||front.plate==null)slab('#dfcfb7',x,level*.84+step*.16,.126,bay*.8,.12,.29)
   if(!front.sills&&(kind==='agueda'||kind==='comba'))slab('#b5a48d',0,.19,.04,length,.38,.115)
 }
 const historic=kind==='bayer'||kind==='tomas'||kind==='cross'
 if((historic||front.stores)&&length>3.32&&levels>1){
   // The downpipe, brackets and conduit use the same local axis as the
   // brickwork. Keep them within the face, including on clipped corners.
   const x=(length*.5-.122)*(seed%2?1:-1)
   if(seed%3===0||front.house==='classic'||front.house==='white'){
     const zinc=seed%2?'#928677':'#b8b7ab'
     const start=front.stores?level:.047
     slab(zinc,x,(start+h)*.5,.068,.071,h-start,.079)
     for(let y=start+.31;y<h;y+=2.21)slab(iron,x,y,.078,.099,.037,.106)
   }
   if(historic&&(seed%3!==2||front.stores)){
     slab('#3d3228',0,level-.037,.094,length,.026,.043)
     slab('#514536',0,level+.017,.094,length,.016,.034)
   }
   if(front.upper==null&&!mint&&!['santa-rita','puente-de-hierro','salvador-anticuarios','nou-casino','cristaleria-el-canario','latelier-de-clara','servitrama-sl'].includes(front.stores?.[0]?.id)&&(seed%6===0||front.stores?.some(t=>t.id==='4-bis-bistro'))&&bay>2.9&&length>5){
     const u=(length/2-.667)*(seed%2?-1:1),v=level+1.57
     slab('#d7d4be',u,v,.142,.715,.481,.328)
     slab('#716f65',u+.075,v,.314,.394,.364,.044)
     for(let i=0;i<6;i++)slab('#bcb7aa',u+.075,v-.14+i*.058,.338,.398,.018,.018)
     for(const k of [-1,1])slab(iron,u+k*.269,v-.242,.14,.037,.043,.329)
   }
 }
 for(let floor=1;floor<levels;floor++){
   const y=floor*level
   if(floor===1&&front.upper!=null){
     // Use the same coordinates as the artwork, even on a sloped street.
     const at=(color,x,v,z,w,t,d,roll=0,tilt=0)=>slab(color,length*(x/512-.5),
       y+(1-v/256)*level,z,length*w/512,level*t/256,d,tilt,roll)
     upperTrim(front.stores[0].id,at,length,Math.min(1.48,reach))
     continue
   }
   if(front.stores&&centreBalcony(front.stores[0],slab,length,bays,level,floor))continue
   if(front.stores&&southBalcony(front.stores[0],slab,length,bays,level,floor))continue
   if(front.stores&&marketBalcony(front.stores[0],slab,length,bays,level,floor))continue
   if(front.stores&&crossingBalcony(front.stores[0],slab,length,bays,level,floor))continue
   if(front.stores&&dolorsBalcony(front.stores[0],slab,length,bays,level,floor))continue
   if(front.house==='brise'){
     const n=Math.floor(length/.22)
     for(let i=0;i<n;i++)if(i%14<6){
       slab(i%3?'#aea18e':'#c6b6a1',length*((i+.5)/n-.5),y+level*.5,.135,.091,level-.06,.235,0,0,.33)
     }
   }
   if(upper>1||reach<.25||floor>(hotel?7:4)){
     slab('#eee4d0',0,y+.045,.051,length,.14,.163)
     continue
   }
   // Single wrought-iron balconies for the older houses, continuous ones
   // on wider fronts. Leave stretches of blank wall between the small bays.
   const count=mint?2:historic&&upper===0?bays:1
   const width=mint?bay*1.72:count>1?bay*.706:length-.42
   const n=Math.max(4,Math.ceil(width/(mint?.184:.31)))
   const depth=Math.min(reach,hotel?1.06:upper?.77:.52)
   for(let j=0;j<count;j++){
     const x=length*((j+.5)/count-.5)
     slab('#d3bc98',x,y+.035,depth*.5,width+.09,.142,depth+.075)
     slab(cap,x,y+.095,depth*.5,width+.14,.053,depth+.118)
     for(const dy of [.22,.92,1.04])slab(iron,x,y+dy,depth,width+.04,.04,.043)
     for(let k=0;k<=n;k++)slab(iron,x+width*(k/n-.5),y+.592,depth,.028,.906,.03)
     for(const k of [-1,1])slab(iron,x+k*width/2,y+1.04,depth/2,.04,.04,depth)
     if(historic&&upper===0&&width>1.16&&floor<=2){
       // A diamond and two cast collars between the central uprights.
       for(const k of [-1,1]){
         for(const sign of [-1,1])
           slab(iron,x+k*.117,y+.574+sign*.16,depth+.019,.026,.411,.036,0,k*sign*.617)
         for(const dy of [.31,.84])slab(iron,x+k*.39,y+dy,depth,.063,.071,.067)
       }
     }
     if(!mint&&(seed+floor+j)%4===0){
       slab('#a75b3e',x+.14,y+.86,depth+.066,.76,.19,.19)
       slab('#4e7338',x+.14,y+1.001,depth+.06,.84,.16,.22)
       for(let k=-1;k<=1;k++)slab('#ce4d56',x+.14+k*.26,y+1.096,depth+.096,.127,.106,.123)
     }
   }
 }
}
