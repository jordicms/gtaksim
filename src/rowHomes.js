import {skinStyle} from './housing.js'
import {sideTile,sideTrim} from './sideWalls.js'

// Reject stale indices when new cadastral footprints have been imported.
export function edgeMark({p,levels},i){
 const a=p[i],b=p[(i+1)%p.length]
 if(!a)return -1
 let hash=levels*257+p.length
 for(const n of [a[0],a[1],b[0],b[1]])hash=Math.imul(hash,257)+Math.round(n*10)
 return hash>>>0
}

const pairedFinish=['#fff2dc','#fff4eb','#f0c196','#f6ded2','#fffcef','#f6e5c4','#e3e1ce']
const district={
 colom:['#f8f6f0'],comin:['#fff9ee'],serrano:['#fffae9','#ffefc8','#f4e3ba','#fffef4'],
 albocasser:['#faf4e9','#f6daca','#f2dbc5'],millars:['#fef9eb'],benlliure:['#f4d0a6','#f5d6bd'],
 quevedo:['#fff5df','#f7dcbd'],querol:['#fff1ea','#f6cd88','#f2bc9f'],ochre:['#edc78d']
}
const repeat=(arr,n)=>arr[n%arr.length]
const protectedFace=f=>f.house||f.stores||f.plate!=null||f.style==='school'||f.upper!=null||f.tint

// Only dimensions and unlettered architectural parts travel between
// addresses. No store, awning with a name, street plaque or actor is
// inherited. Pose and colours do not depend on the order sectors load.
export function residentialFronts(buildings,known,plans){
 const result=new Map(known)
 // Blocks behind another row keep their entire original layout. A shared
 // finish travels to the worker in the recipe, independently of openings.
 result.finishes=new Map()
 for(const series of plans.pairs){
   const b=buildings[series[0][0]]
   if(!b||series.some(([i,mark])=>!buildings[i]||known.has(buildings[i])||edgeMark(buildings[i],0)!==mark))continue
   const seed=series[0][1]
   const finish={seed,band:skinStyle(b.p[0],b.h,b.p[0][0]>-240),tint:repeat(pairedFinish,seed)}
   for(const [i] of series)result.finishes.set(buildings[i],finish)
 }
 for(const [bi,edge,sourceMark,bays,run,site] of plans.rows){
   const source=buildings[bi],sample=known.get(source)?.[edge]
   if(!sample?.house||!sample.stores?.length||edgeMark(source,edge)!==sourceMark)continue
   const shared=run[0][2],paired=run.length>1
   const terracotta=['classic','rose','ruby'].includes(sample.house)
   const light=['white','balear','dune','sand','mint'].includes(sample.house)
   const garage=!site&&!terracotta&&source.levels<=3&&bays>1&&shared%4===0
   for(const [order,[index,i,mark,gap,blocked=0]] of run.entries()){
     const b=buildings[index],existing=known.get(b)
     if(!b||b.levels!==source.levels||edgeMark(b,i)!==mark||existing&&Object.values(existing).some(protectedFace))continue
     const side=Math.sign(gap),previous=existing?.[i]
     if(existing&&(!previous||side!==previous.side))continue
     const seed=(mark^shared>>>7)>>>0
     let entry=(paired?order:seed)%2?0:bays-1
     if(blocked)entry=blocked===3?-1:blocked===1?bays-1:0
     if(site==='ochre')entry=-1
     const gate=garage&&!blocked?(entry===0?1:entry-1):-1
     // A second pass uses the garden-house bays on matching two-storey
     // sets. Keep these separate from the hand-checked gardens.
     const type=site??(!previous&&b.levels===2&&bays===2&&!garage&&entry>=0?
       repeat(['shutters','summer',null,null],shared>>>5):null)
     const module={bays,entry,gate,light,terracotta,paired,trim:shared%4,type}
     const tint=site?repeat(district[site],order):sample.tint
     const face={...previous,kind:previous?.kind||'dwelling',style:'portal',side,seed,module,
       reach:Math.abs(gap)*.01,house:sample.house,tint}
     result.set(b,{...existing,[i]:face})
   }
 }
 sideWalls(result,buildings,known,plans.sides||[])
 joinWings(result,buildings,known,plans.wings||[])
 return result
}

// A corner has one set of fittings, regardless of which face is read
// first. Resolve the common sample only if its source and target both
// survive the cadastral stamp check. Never transfer shop metadata.
function commonFinishes(buildings,known,sides){
 const result=new Map()
 for(const [bi,edge,stamp,,run]of sides){
   for(const [i,j,mark,,,,anchor]of run){
     if(anchor!==mark)continue
     const source=buildings[bi],sample=known.get(source)?.[edge],b=buildings[i]
     if(sample?.house&&sample.stores?.length&&edgeMark(source,edge)===stamp&&b&&!known.has(b)&&
       b.levels===source.levels&&edgeMark(b,j)===mark)result.set(anchor,sample)
   }
 }
 return result
}

// The same survey can supply residential windows and the rhythm of
// each storey without transferring a business or an entrance.
export function sideWalls(result,buildings,known,sides,grouped=false){
 const common=grouped?commonFinishes(buildings,known,sides):null
 for(const [bi,edge,stamp,bays,run] of sides){
   const source=buildings[bi],sample=known.get(source)?.[edge]
   if(!sample?.house||!sample.stores?.length||edgeMark(source,edge)!==stamp)continue
   for(const [i,j,mark,reach,blocked=0,,anchor] of run){
     const b=buildings[i]
     if(!b||b.levels!==source.levels||known.has(b)||edgeMark(b,j)!==mark)continue
     const existing=result.get(b)
     if(existing?.[j])continue
     const front=existing&&Object.values(existing)[0],finish=result.finishes.get(b)
     const family=common?.get(anchor)
     const house=family?.house??front?.house??sample.house
     const tint=finish?.tint??(family?family.tint:front?front.tint:sample.tint)
     const trim=(family?anchor:front?.module.trim??finish?.seed??mark)%4
     const timber=trim===0||(!!family||!finish)&&(house==='classic'||house==='rose')
     const balcony=Math.abs(reach)>60&&bays>1&&trim!==3
     const module={bays,entry:-1,gate:-1,trim,timber,balcony,blocked}
     if(Array.isArray(blocked)){
       if(blocked.length!==bays||balcony||blocked.some(k=>!Number.isInteger(k)||k<0||k>b.levels))continue
       module.starts=blocked;module.blocked=0
     }
     const face={style:'side',kind:'dwelling',side:Math.sign(reach),reach:Math.abs(reach)*.01,
        seed:mark,tint,house,module}
     result.set(b,{...existing,[j]:face})
   }
 }
}

export function homeBand({module:m,house}){
 return m.band??(m.type==='salines'?11:m.type?4:m.terracotta?8:house==='brick'?11:m.light?4:9)
}

// A small extension sharing an edge can inherit the finish.
// Donors have already passed the checks above. A porch can follow
// an upper projection but contributes no address or private detail.
function joinWings(result,buildings,known,wings){
 for(const [owner,stamp,index,walls,through,viaStamp] of wings){
   if(through!=null&&(!buildings[through]||edgeMark(buildings[through],0)!==viaStamp))continue
   const b=buildings[index],source=buildings[owner]
   if(!source||edgeMark(source,0)!==stamp||known.has(source)||!b||b.levels>2||result.has(b)||
      result.finishes.has(b)||walls.some(([j,mark])=>edgeMark(b,j)!==mark))continue
   const finish=result.finishes.get(source)
   const list=Object.values(result.get(source)||{})
   const donor=list.find(f=>f.style==='portal')??list[0]
   if(!donor&&!finish)continue
   const trim=(donor?.module.trim??finish.seed)%4
   const timber=donor?.module.timber??(trim===0||!!donor?.module.terracotta)
   const tint=donor?.tint??finish?.tint,house=donor?.house??'white'
   const band=finish?.band??homeBand(donor)
   const faces={}
   for(const [i,seed,depth,bays,blocked] of walls){
     const module={bays,entry:-1,gate:-1,trim,timber,balcony:false,blocked,wing:b.levels,band}
     faces[i]={style:'side',kind:'dwelling',side:Math.sign(depth),reach:Math.abs(depth)*.01,
        seed,tint,house,module}
   }
   result.set(b,faces)
 }
}

// The atlas already has plaster and stone surrounds, balcony doors,
// timber shutters, iron screens, a garage shutter and a ceramic frieze.
// Alternate only the fittings, never the number of openings in a run.
export function homeTile(front,j,floor=0){
 if(front.style==='side')return sideTile(front,j,floor)
 const {seed,module:{entry,gate,terracotta,trim,type}}=front
 const door=j===entry,open=(seed+floor*3+j)%5
 if(type==='frares')return !floor&&door?39:34+open%2
 if(type==='colom')return floor?30+open%2:door?38:35
 if(type==='ochre')return 34+open%2
 if(!floor){
   if(type==='querol')return door?38+seed%2:9
   if(type&&type!=='shutters')return door?38+seed%2:type==='benlliure'?9:type==='millars'?42:32+open%2
   if(door)return terracotta?24+seed%2:4+seed%3
   if(j===gate)return 7
   return terracotta?26+(j+seed)%2:8+(trim+j+seed)%3
 }
 switch(type){
   case 'comin':case 'summer':return door?36+open%2:32+open%2
   case 'albocasser':case 'shutters':return open<2?32+open:34+open%2
   case 'benlliure':return 35
   case 'quevedo':return door?29:34+open%2
   case 'millars':return open?42:43
   case 'serrano':return door?40+open%2:32+open%2
   case 'salines':return door?42:34+open%2
   case 'querol':return door?43:28
 }
 return null
}

// Keep asymmetric shutters and blind stretches on the flight mesh.
// All UVs are zero so the distant window shader leaves the paint alone.
export function distantShutters(surface,face,a,b,foot,top){
 const {levels,bottom,side,module:{bays,entry,leaves}}=face
 const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
 const point=(u,y,v)=>{
   const t=side>0?u:1-u
   return [a[0]+dx*t-dz*side*v/length,y,a[1]+dz*t+dx*side*v/length]
 }
 const quad=(u,v,y,h,d,c)=>surface.quad(point(u,y,d),point(v,y,d),point(v,h,d),point(u,h,d),c,0,0)
 quad(0,1,foot,top,0,face.own??face.tint)
 const level=(top-bottom)/levels
 for(let k=0;k<levels;k++){
   const y=bottom+level*k
   quad(0,1,y+level-.148,y+level,.116,'#fff7e9')
   for(let j=0;j<bays;j++){
     if(!leaves[j])continue
     const door=k===0&&j===entry,w=door?.24:leaves[j]===1?.151:.277
     const u=(j+.5-w)/bays,v=(j+.5+w)/bays
     quad(u,v,y+(door?0:level*.27),y+level*.805,.093,door?'#865139':'#aba599')
     if(!door)quad(u,v,y+level*.301,y+level*.803,.163,'#e5e3d8')
   }
 }
}

const cream='#f7ecdb',green='#4e723c'
const screens=['#328079','#7a5443','#396050','#7a5a55']
const fabric=['#ead7ad','#93b8b2','#ebc5a5','#f0ead4']
// Reuse the normal facade batch and its distance cut-off. Wide balustrades
// have a flat panel with a top rail. Narrow ones use individual posts.
export function homeTrim(slab,front,length,base,h,upper){
 if(front.style==='side')return sideTrim(slab,front,length,h)
 const {levels,seed,module,reach}=front
 const {light,terracotta,entry,gate,bays,trim}=module
 const iron=light?'#e7e5d6':terracotta?'#3b3b37':screens[trim]
 const bay=length/bays,level=h/levels
 if(module.type)return gardenTrim(slab,front,length,level,h)
 const axis=j=>(j+.5)*bay-length/2
 const pose=(j,t)=>t*level+((front.sills?.[j]??base)-base)*(1-t)
 const accent=light?'#c5b7a5':'#e7ccb0'
 const cap=Math.min(reach,.293)
 slab(accent,0,h-.151,cap*.451,length,.136,cap*.85)
 slab(cream,0,h-.047,cap*.5,length,.089,cap)
 for(let j=0;j<bays;j++){
   const x=axis(j),main=j===entry,garage=j===gate
   const y=pose(j,main||garage ? .856 : .339)
   const w=bay*(garage?.863:main?.553:terracotta?.539:.683)
   slab(cream,x,y,.084,w,.091,.168)
   if(garage)for(const k of [-1,1]){
     const low=pose(j,0)
     slab('#908d87',x+k*w*.479,(y+low)/2,.067,.078,y-low,.134)
   }
   if(main){
     const shade=front.house==='stone'||light?'#a69989':'#856349'
     slab(shade,x,y-.061,.084,w-.034,.036,.161)
     if(seed%4===0){
       slab('#a65d44',x+.27*bay,pose(j,.12),.084,.264,.316,.145)
       slab(green,x+.27*bay,pose(j,.206),.085,.211,.287,.151)
     }
   }
 }
 if(levels===1)return
 const deep=Math.min(terracotta?.473:.721,reach-.162)
 for(let floor=1;floor<levels;floor++){
   const y=level*floor
   if(upper>1||deep<.164||floor>5){
     slab(cream,0,y+.045,.074,length,.112,.148)
     if(levels<4)for(let j=0;j<bays;j++){
       slab(accent,axis(j),y+level*.243,.078,bay*.684,.087,.154)
     }
     continue
   }
   const count=terracotta&&bays<=4?bays:1
   const w=count===1?length-.368:bay*.671
   for(let j=0;j<count;j++){
     const x=length*((j+.5)/count-.5)
     slab(accent,x,y+.04,deep*.5,w+.128,.156,deep+.086)
     slab(cream,x,y+.127,deep*.52,w+.144,.051,deep+.086)
     slab(iron,x,y+1.049,deep,w+.056,.058,.051)
     if(w<3.41){
       const n=Math.max(4,Math.ceil(w/.317))
       slab(iron,x,y+.224,deep,w,.041,.039)
       for(let k=0;k<=n;k++)slab(iron,x+w*(k/n-.5),y+.611,deep,.029,.884,.031)
     }else{
       slab(light?'#839c9d':'#5e716b',x,y+.56,deep,w,.76,.045)
       const n=Math.max(2,Math.ceil(w/2.39))
       for(let k=0;k<=n;k++)slab(iron,x+w*(k/n-.5),y+.608,deep+.022,.057,.899,.058)
     }
     for(const k of [-1,1])slab(iron,x+k*w*.497,y+1.049,deep*.5,.047,.048,deep)
     if((seed+floor+j)%4===0&&w>1.18){
       slab('#ad5b3e',x,y+.934,deep+.034,.739,.156,.198)
       slab(green,x,y+1.083,deep+.041,.779,.153,.211)
       slab(seed%3?'#d56858':'#e0c3d6',x-.116,y+1.172,deep+.056,.343,.066,.108)
     }
   }
   if(terracotta||deep<.49||(seed+floor)%3!==0)continue
   const x=axis((seed+floor)%bays),cloth=fabric[trim]
   slab(cloth,x,y+.794*level,deep*.49,bay*.77,.076,deep,.367)
   slab(cloth,x,y+.794*level-deep*.189,deep*.962,bay*.774,.176,.039)
 }
}

export function stripedCanopy(slab,x,w,y,cloth,deep){
 const d=deep*.91
 slab(cloth,x,y,d*.52,w,.065,d,.36)
 slab(cloth,x,y-d*.21,d,w,.148,.046)
 const n=Math.max(2,Math.round(w/.485))
 for(let j=0;j<n;j++){
   const v=x+w*((j+.5)/n-.5)
   slab('#fff9d8',v,y+.024,d*.52,w*.48/n,.031,d,.36)
   slab('#fff9d8',v,y-d*.21,d+.014,w*.48/n,.15,.035)
 }
}

// Cottage eaves sit below the roof surface so they do not obscure
// imagery or change the pitch and height recorded on the original parcel.
function gardenTrim(slab,front,length,level,h){
 const {seed,module:{entry,type},reach}=front
 const pale='#fffbec',clay='#b1603d',oak='#7e4c33',iron='#575354'
 const x=(entry===0?-1:1)*length*.25
 const deep=Math.min(reach-.095,.87),wb=length*.5
 const eaves=(top,depth,tile)=>{
   slab(pale,0,top-.109,depth*.5,length,.141,depth)
   if(tile)slab(clay,0,top-.028,depth*.5,length,.079,depth+.025,.085)
 }
 const shade=(x,w,y,cloth)=>stripedCanopy(slab,x,w,y,cloth,deep)
 if(type==='frares'){
   // Reuse a single louvred leaf. The wide windows have a centre rail.
   eaves(h,.46,false)
   eaves(level+.018,.161,false)
   slab('#dfceb3',0,level-.136,.068,length,.046,.138)
   const {bays,leaves}=front.module,w=length/bays
   const drain=(entry===0?1:-1)*length*.077
   slab('#e4d7bf',drain,h*.5,.056,.069,h-.233,.107)
   for(let j=0;j<bays;j++){
     const x=(j+.5)*w-length*.5
     for(let k=0;k<2;k++){
       if(!leaves[j]||!k&&j===entry)continue
       const y=level*(k+.555),width=w*(leaves[j]===2?.554:.302)
       slab('#af9983',x,y-.053,.039,width+.084,level*.526,.069)
       slab(pale,x,y,.078,width,level*.518,.099)
       const open=(seed+3*k+j)%5===1
       slab(open?'#4b5964':'#c6c7c1',x,y,.129,width-.099,level*.463,.027)
       const panel=(width-.038)/leaves[j]
       for(let s=0;s<leaves[j];s++){
         const u=x+panel*(s-(leaves[j]-1)/2)
         for(const edge of [-1,1])slab(pale,u+edge*(panel/2-.022),y,.161,.044,level*.488,.051)
         for(let l=-6;l<=6;l++)slab(open?'#d3d4d0':'#e6e5df',u,y+l*level*.036,.163,panel-.076,open?.055:.102,.038,open?.61:.25)
       }
       slab(pale,x,y-.255*level,.153,width+.089,.083,.237)
     }
   }
   return
 }
 const chimney=type==='comin'||type==='colom'||type==='serrano'||type==='benlliure'
 if(chimney||type==='salines'){
   const w=type==='colom'?.64:.43,u=length*.37
   slab(pale,u,h+.261,-.92,w,.84,.529)
   slab(type==='colom'?'#3e4246':iron,u,h+.724,-.92,w+.081,.165,.586)
 }
 if(type==='salines'){
   const sand='#f6d693',w=length-.033
   eaves(h,.398,true)
   // Exposed brick, square white windows behind the balustrade and
   // alternate blind heights. The short awning is shared by the two bays.
   for(let i=0;i<2;i++){
     const x=length*(i?-.25:.25),width=wb*.672
     const drop=[.16,.47,1.04,1.39][(seed+i*3)%4]
     slab(pale,x,level*1.521,.072,width+.114,1.698,.095)
     slab('#48616a',x,level*1.531,.12,width,1.52,.04)
     slab(pale,x,level*1.531,.144,.069,1.52,.043)
     slab('#e9e9df',x,level*1.531+.76-drop/2,.175,width+.035,drop,.048)
     for(let j=0;j<drop-.09;j+=.165)slab('#bebfb3',x,level*1.531+.72-j,.201,width,.016,.018)
     slab(pale,x,level*1.282,.162,width+.221,.084,.257)
   }
   for(let y of [.931,1.059])slab(pale,0,level+y,deep,w,.046,.048)
   for(let j=0;j<=4;j++)slab(pale,w*(j/4-.5),level+.911,deep,.028,.328,.04)
   slab(clay,0,level-.241,.523,w,.122,1.14,.24)
   slab(sand,0,level-.018,deep/2,w,.29,deep)
   slab(sand,0,level+.377,deep,w,.754,.125)
   slab(pale,0,level+.768,deep,w,.081,.177)
   for(let k of [-1,1])slab(sand,k*(w/2-.078),level+.389,deep/2,.143,.778,deep)
   if(seed%4)shade(0,w-.239,h-.349,seed%2?'#e1b580':'#a5ada6')
   return
 }
 if(type==='colom'){
   slab('#dddcd8',0,level-.143,.062,length,.286,.123)
   slab('#c5c6c4',x,.809*level,.477,wb*.92,.096,.953)
   for(let j=1;j<=2;j++){
     for(const u of [-length*.25,length*.25])slab('#bcb7ae',u,level*(j+.333),.048,wb*.763,.062,.109)
   }
   return
 }
 const balcony=!['ochre','benlliure','albocasser','shutters'].includes(type)
 eaves(h,type==='querol'?.236:.39,type!=='querol')
 if(!balcony){
   for(const y of [0,level])for(const u of [-length*.25,length*.25]){
     if(type==='benlliure'&&y){
       for(let i=-3;i<=3;i++)slab('#686665',u+wb*i*.075,y+level*.584,.076,.026,level*.513,.037)
       for(const t of [.38,.67])slab('#686665',u,y+level*t,.081,wb*.494,.024,.041)
     }
     if(!y&&Math.abs(u-x)<.01&&type!=='ochre')continue
     slab(pale,u,y+level*(type==='benlliure'&&!y?.34:.266),.061,wb*.687,.069,.119)
   }
   if(type==='ochre')return
   if(type==='benlliure'){
     eaves(level,deep,true)
     for(const s of [-1,1])slab(pale,s*(length/2-.133),level*.499,deep-.12,.207,level,.211)
   }else{
     slab(pale,x,level*.846,.292,wb*.827,.139,.582)
     slab(clay,x,level*.89,.294,wb*.882,.076,.609,.147)
   }
   return
 }
 const broad=type==='millars'||type==='querol'
 const stone=type==='quevedo',white=broad||stone
 const rail=white?pale:type==='serrano'?iron:oak
 const millars=type==='millars',gap=millars?1.31:0
 const center=broad?-Math.sign(x)*gap*.5:x,w=broad?length-.16-gap:wb-.116
 const depth=type==='querol'?Math.min(.539,deep):deep
 slab('#c1ab8b',millars?0:center,level-.128,depth/2,w+gap+.056,.18,depth)
 slab(pale,millars?0:center,level-.012,depth/2,w+gap+.069,.114,depth+.055)
 slab(rail,center,level+.976,depth,w,stone?.102:.053,.081)
 slab(rail,center,level+.156,depth,w,.071,.065)
 const n=Math.ceil(w/(stone?.287:.236))
 for(let i=0;i<=n;i++){
   const u=center+w*(i/n-.5)
   slab(rail,u,level+.557,depth,stone?.097:i%4?.029:.059,.861,.059)
 }
 for(const s of [-1,1]){
   const u=center+s*w*.493
   slab(rail,u,level+.971,depth*.5,.062,.072,depth)
   if(type==='comin'||stone||type==='millars')slab(pale,u,level*.46,depth-.104,.184,level,.183)
 }
 if(type==='comin'||stone){
   slab(clay,-center,level-.014,.273,wb,.086,.588,.21)
   slab('#b5a992',-center,level*1.27,.064,wb*.69,.059,.128)
   if(seed%3===0)shade(center,w*.94,h-.667,'#d7ad60')
 }
 if(type==='serrano'&&seed%3!==0)shade(center,w,level-.319,'#b3a486')
 if(type==='millars'&&seed%4!==0)shade(0,w+gap,h-.403,seed%2?'#80a579':'#d6b68b')
 if(type==='querol'){
   slab('#51504a',0,level-.317,.054,length,.063,.099)
   for(const u of [length*.48,-length*.48])slab('#ba784b',u,level*1.5,.099,.149,level,.21)
 }
 if(seed%3===1&&type!=='querol'){
   slab('#a65d44',center,level+.817,depth+.041,.75,.202,.176)
   slab(green,center,level+.982,depth+.051,.793,.186,.205)
   slab('#d95e72',center-.08,level+1.092,depth+.075,.42,.091,.119)
 }
}
