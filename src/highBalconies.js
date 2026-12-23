import {parkWing,parkFacade,twinWing,twinFacade,foldedShade} from './parkFacade.js'
import {gardenGallery,gardenTrim} from './parcelasA/galeriasParque.js'
import {dist} from './geo.js'
import {checkedTower,parapetRails,archedOpening} from './coastalEnds.js'
import {stripedCanopy} from './rowHomes.js'
import {planSignature} from './roofPlan.js'
import {terracePalette,terraceShutter,apartmentBand,towerTone} from './promenadeFlats.js'
import {courses} from './housing.js'

export function towerStamp(buildings,ids,panels){
 const group=ids.concat(panels.map(t=>t[5])).map(id=>buildings[id])
 if(group.some(b=>!(b?.levels>=6)))return
 return planSignature(group)+'-'+group.reduce((n,b)=>Math.imul(n,31)+b.levels>>>0,33).toString(16)
}

const paint=band=>band===0?'#fbefda':band===3?'#e7d2ab':towerTone(band)

// Work from the survey for the whole town, not just the blocks in
// memory. A stairwell in the next sector belongs to the same tower.
export function highBalconies(map,buildings,fronts,data){
 const result=fronts.high=new Map()
 for(const [band,ids,panels,signature]of data.rows){
   if(towerStamp(buildings,ids,panels)!==signature||ids.some(i=>buildings[i]!==map.buildings[i]))continue
   const local=checkedTower(signature)
   const parts=new Map(),finish={band,tint:local?.tint??paint(band)}
   if(local)finish.site=local.site
   for(const [id,index,l,r,d,source,j,bays]of panels){
     const ref=buildings[source]
     const b=buildings[id]
     if(!ref||!b||fronts.has(b)||fronts.finishes.has(b)||!ref.p[j]||!b.p[index])continue
     const style=parkWing(ref)?0:twinWing(ref)?3:apartmentBand(...ref.p[0])
     if(style!==0&&style!==3&&style!==12&&style!==15)continue
     parts.set(id,{index,left:l*.01,right:r*.01,depth:d*.01,bays,style:band,sample:style,salt:id*13+index*373})
   }
   if(!parts.size)continue
   for(const id of ids){
     const b=buildings[id]
     if(!b||fronts.has(b)||fronts.finishes.has(b))continue
     const wall=local?.ends[id]
     result.set(b,{finish,balcony:parts.get(id),datum:local?.datum,
       endWall:wall?{...wall,salt:id}:null})
   }
 }
 return result
}

export function returns(block,index){
 if(!block.endWall?.returns?.includes(index))return
 return {...block,balcony:{index,left:.225,right:.225,depth:1.142,bays:2,style:15,sample:15,salt:block.endWall.salt+index*33,arched:true}}
}

export function bayFrame({p,base,h,levels,balcony,family}){
 const {index,left,right,depth,bays,style,sample,salt}=balcony
 const a=p[index],b=p[(index+1)%p.length],w=dist(a,b)
 const x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
 const pt=(u,y,v=0)=>[a[0]+u*x-v*z,base+y,a[1]+u*z+v*x]
 const end=w-right,bay=(end-left+.16)/bays,step=h/levels
 const rock=style===12,parts=terracePalette(rock)
 // The number of panes follows the donor. Paint, railing and fabric
 // stay with the residential complex even on a shorter return.
 parts.cells=terracePalette(sample===12).cells
 if(style===3)Object.assign(parts,{frame:twinFacade.slab,rail:twinFacade.rail,trim:twinFacade.wall,stripe:'#857663',fabric:twinFacade.cloth,hem:twinFacade.cloth})
 if(style===0)Object.assign(parts,{frame:'#f6f7ee',rail:parkFacade.rail,trim:parkFacade.wall,stripe:'#857663',fabric:parkFacade.cloth,hem:parkFacade.cloth})
 const site=family?.site
 if(site)Object.assign(parts,site==='roc'?{frame:'#fffdf4',rail:'#305145',trim:'#f9f9ee',stripe:'#e5ded2'}:{frame:'#e6dcc8',rail:'#817d73',trim:'#e6dcc8',stripe:'#e5ded2'})
 return {pt,w,yaw:-Math.atan2(z,x),left,end,step,rock,parts,style,bay,bays,salt,depth,site}
}

// All slabs, returns and panes sit behind the original street edge.
// Keep the recess and the rail even when the shutters and blinds unload.
export function balconySkin(tops,skin,block,far,outside){
 const {h,levels}=block
 const {pt,w,left,end,step,parts,style,bays,depth,site,bay}=bayFrame(block)
 const {frame,rail,trim,glazing}=parts
 const quad=(c,p,q,r,s)=>tops.quad(p,q,r,s,c,0,0)
 const front=(c,l,r,y,t,v=0)=>quad(c,pt(l,y,v),pt(l,t,v),pt(r,t,v),pt(r,y,v))
 const panel=(l,r,b,t,v,rows)=>{
   const count=rows===1?Math.round(w/2.98):bays*2
   outside(skin,pt(l,b,v),pt(r,b,v),pt(r,t,v),pt(l,t,v),block.family?.tint??paint(style),far?count:count*.5,rows,far?0:style*courses)
 }
 if(block.windowWall)return gardenGallery(tops,bayFrame(block),panel,block,far)
 const shade='#b6a48e',sill='#ebddc8'
 panel(0,w,0,step-.164,0,1)
 panel(left,end,step-.164,h,depth,levels-1)
 front(frame,0,left,step-.164,h)
 front(frame,end,w,step-.164,h)
 for(const x of [left,end])quad(trim,pt(x,step-.164,0),pt(x,step-.164,depth),pt(x,h,depth),pt(x,h,0))
 for(let i=1;i<=levels;i++){
   const y=i*step
   const lid=(y,c)=>quad(c,pt(left,y,0),pt(end,y,0),pt(end,y,depth),pt(left,y,depth))
   front(frame,left,end,y-.164,y)
   if(i>1)lid(y-.164,shade)
   if(i===levels)break
   lid(y,sill)
   if(site){
     parapetRails(front,site,left,end,y,far)
     if(site==='barraques'){
       const x=(left+end)*.5
       if(block.balcony.arched){
         front(frame,x-.084,x+.084,y,y+step-.164)
         if(i===levels-1)for(let k=0;k<2;k++){
           const l=left+bay*k
           archedOpening(tops,pt,l,l+bay-.16,y+1.769,y+step-.319,y+step-.164,far)
         }
       }else{
         front('#cbc7b7',x-.812,x+.812,y,y+step-.164,-.006)
         if(!far)for(let k=0;k<12;k++)front('#e6e1d6',x-.782+k*.132,x-.726+k*.132,y,y+step-.164,-.019)
       }
     }
   }else if(style===0||style===3){
     front(rail,left,end,y+.158,y+.208,.062)
     front(rail,left,end,y+1.025,y+1.093,.062)
     if(!far){
       if(style===0)for(const y0 of [.452,.739])front(rail,left,end,y+y0,y+y0+.045,.062)
       const count=Math.ceil((end-left)/(style===0?2.16:.265))
       for(let j=1;j<count;j++){
         const u=left+(end-left)*j/count,r=j%5?.011:.022
         front(rail,u-r,u+r,y+.149,y+1.045,.066)
       }
     }
   }else{
     front(glazing,left,end,y,y+.914,.062)
     if(!far)front(rail,left,end,y+.914,y+1.009,.062)
   }
 }
}

export function balconyTrim(writer,block){
 if(block.windowWall)return gardenTrim(writer,bayFrame(block),block.windowWall)
 const {pt,left,end,step,rock,parts,bay,bays,depth,yaw,salt,style,site}=bayFrame(block)
 const {frame,rail,trim,stripe,fabric,hem,cells}=parts
 const box=(c,u,y,v,w,h,d,pitch=0)=>writer.block(c,...pt(u,y,v),w,h,d,yaw,pitch)
 const w=bay-.16
 for(let j=1;j<bays;j++){
   const x=left+j*bay-.08
   box(trim,x,(block.h+step)*.5,depth*.5,.16,block.h-step,depth)
 }
 for(let k=1;k<block.levels;k++){
   const y=step*k
   box(stripe,(left+end)*.5,y-.083,.009,end-left,.066,.029)
   if(!site&&style!==0&&style!==3)box(rail,(left+end)*.5,y+1.019,.063,end-left,.077,.089)
   for(let j=0;j<bays;j++){
     const x=left+bay*(j+.5)-.08
     if(site){
       if(block.balcony.arched&&k===block.levels-1)continue
       const {q}=foldedShade(j,k-1,salt%13)
       if(q===1||q===5||q===10){
         box('#76939c',x,y+step*.5,.221,w,step-.16,.045)
         for(let l=0;l<=5;l++)box(frame,x+w*(l/5-.5),y+step*.5,.162,.055,step-.155,.067)
         box(frame,x,y+1.128,.162,w,.084,.085)
       }else if(site==='roc'&&(q===7||q===12||q===3)){
         // This frame measures from the street towards the glass, in the
         // opposite direction from the fabric. Lower the valance outwards.
         const shade=(c,u,y,z,w,h,d,pitch=0)=>box(c,u,y,depth-.08-z,w,h,d,-pitch)
         const reach=depth-.09
         stripedCanopy(shade,x,w-.1,y+step-.214-reach*.162,'#906f42',reach)
       }else if(q%2){
         const drop=q%5===0?2.447:.452
         box('#f3ecd9',x,y+step-.243-drop*.5,depth-.108,w-.13,drop,.113)
       }
       continue
     }
     if(style===0||style===3){
       const {q,length}=foldedShade(j,k-1,salt%13)
       if(style===0&&(q===2||q===9)){
         // White aluminium bays on the two long elevations by the park.
         box('#94a6aa',x,y+step*.5,.204,w,step-.16,.045)
         for(let l=0;l<=5;l++)box('#fdf7ef',x+w*(l/5-.5),y+step*.5,.148,.055,step-.155,.067)
         for(const height of [.09,1.116,step-.216])box('#fdf7ef',x,y+height,.142,w,.079,.04)
         continue
       }
       if(q===3||q===5||q===8){
         const drop=q===8?1.352:2.312
         box('#ced3cb',x,y+2.373-drop*.5,depth-.12,w*.68,drop,.074)
         box('#afb5ab',x,y+2.373-drop,depth-.16,w*.68,.066,.045)
       }
       if(q===7||q===12){
         box('#e5cbaa',x,y+.322,.42,.914,.366,.377)
         box('#4f732f',x,y+.548,.43,.964,.257,.392)
       }
       const span=depth-.249
       if(length){
         const a=Math.atan2(length,span)
         box(style===0&&q%3===0?'#ce655d':fabric,x,y+step-.226-length*.5,.1+span*.5,w-.069,.065,Math.hypot(length,span),-a)
         box(hem,x,y+step-.325-length,.106,w-.053,.239,.04)
       }else box(fabric,x,y+step-.222,depth-.26,w-.094,.134,.173)
       continue
     }
     const {key,enclosure,drop,shade}=terraceShutter(k,salt,j*2+1,rock)
     const pane=enclosure?.21:depth-.086
     for(let g=1;g<cells;g++)box(rail,x+(g/cells-.5)*w,y+.539,.052,.044,1.005,.047)
     if(enclosure){
       box(parts.glass,x,y+step*.5,pane,w,step-.17,.057)
       for(let g=1;g<cells;g++)box(frame,x+(g/cells-.5)*w,y+step*.5,pane-.043,.063,step-.17,.043)
     }
     if(drop){
       box(shade,x,y+step-.234-drop*.5,pane-.068,w-.061,drop,.055)
       box(rail,x,y+step-.256-drop,pane-.108,w-.055,.06,.044)
     }
     if(!enclosure&&key%3===0){
       const length=Math.min(depth-.064,.788+(key%5)*.177)
       const a=.386,down=length*Math.cos(a),out=length*Math.sin(a)
       box(fabric,x,y+step-.216-down*.5,out*.5+.132,w-.025,length,.064,a)
       box(hem,x,y+step-.245-down,.125,w-.025,.115,.076)
     }
   }
 }
}
