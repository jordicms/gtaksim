// The CP contains three long galleries. A wall runs from the spectator's
// right to the left in bayFrame. The reference strips are read the other
// way, in pairs, from the garden looking up. A dot leaves the bay open.
const canvas={
 R:['#cc3c32',1.484],r:['#bf3431',.79],a:['#e18a72',.971],
 s:['#d9736c',1.324],p:['#cf7187',1.178],g:['#9f283d',1.133],
 k:['#dc4b37',.488]
}
const cream='#f0daae',rail='#39363a',frame='#f9f8ef'

export function gardenGallery(tops,{pt,step,left,end,depth},panel,block,far){
 const {rows,ends,back}=block.windowWall
 const levels=rows.length,pitch=(end-left)/rows[0].length
 const quad=(c,p,q,r,s)=>tops.quad(p,q,r,s,c,0,0)
 const front=(c,l,r,y,h,d)=>quad(c,pt(l,y,d),pt(l,h,d),pt(r,h,d),pt(r,y,d))
 const glass='#91a5a9'
 // At this height the rear windows are already on a separate BU.
 // Keep the original depth of the reveals and the surveyed top join.
 const top=(levels+1)*step
 panel(left,end,step,Math.min(block.h,top),depth,levels)
 if(block.h<top)panel(left,end,block.h,top,depth,1)
 for(let i=1;i<=levels+1;i++){
   const y=i*step,z=y-.164
   const lid=(y,c)=>quad(c,pt(left,y,0),pt(end,y,0),pt(end,y,back),pt(left,y,back))
   lid(z,'#eee8d8')
   lid(y,cream)
   front(cream,left,end,z,y,0)
   for(const u of [left,end])quad(cream,pt(u,z,0),pt(u,z,back),pt(u,y,back),pt(u,y,0))
   if(i>levels)break
   const head=y+step-.164
   for(const h of far?[.139,.996]:[.139,.421,.699,.996]){
     const t=y+h,l=t+(h===.996?.066:.035)
     front(rail,left,end,t,l,.063)
     for(const u of ends){
       const x=u?left:end
       quad(rail,pt(x,t,.063),pt(x,t,back),pt(x,l,back),pt(x,l,.063))
     }
   }
   for(let j=0;j<rows[i-1].length;j++){
     const x=end-j*pitch,u=x-pitch,m=(u+x)*.5
     if(!far){
       for(const v of [u,m])front(rail,v-.018,v+.018,y+.106,y+1.018,.066)
       // Flats share a pair of awnings and a single party wall.
       if(j&&j%2===0)quad(frame,pt(x,y,.129),pt(x,head,.129),pt(x,head,depth),pt(x,y,depth))
     }
     const code=rows[i-1][j]
     if(code==='C'||code==='M'){
       const d=.161
       front(code==='C'?glass:'#dbdace',u,x,y+.027,head,d)
       if(!far){
         for(let t=0;t<3;t++){
           const v=u+t*pitch/3
           front(frame,v-.036,v+.036,y+.027,head,d-.029)
         }
         front(frame,u,x,y+1.104,y+1.18,d-.027)
       }
     }
     const cloth=canvas[code]
     if(cloth){
       const [c,drop]=cloth,l=u+.043,r=x-.043,b=head-.051,h=b-drop
       quad(c,pt(l,b,.687),pt(r,b,.687),pt(r,h,.029),pt(l,h,.029))
       front(c,l,r,h-.155,h,.027)
       if(!far)front('#ecb097',l,r,h-.148,h-.124,.022)
     }else if(!far&&code==='.')front('#904445',u+.075,x-.075,head-.117,head,.447)
   }
 }
}

// The feet of the projecting terraces are modelled by the same plan as
// the collision piers. Keep the caps and return posts inside the ring.
export function gardenTrim(writer,{pt,step,left,end,yaw},wall){
 for(let floor=1;floor<=wall.rows.length;floor++){
   const y=floor*step
   writer.block('#cbb995',...pt((left+end)*.5,y-.162,.036),end-left,.047,.061,yaw)
   for(const side of wall.ends){
     const x=side?left+.052:end-.052
     for(const d of [.116,wall.back*.48,wall.back-.316]){
       writer.block(rail,...pt(x,y+.519,d),.041,1.04,.046,yaw)
     }
   }
 }
}
