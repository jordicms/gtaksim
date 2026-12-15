// The glass and illuminated-letter masks are written by the same
// painter as the colour layer. All dimensions use a 512 × 256 front.
const paper='#fffdf2',iron='#45484d',ink='#302c28'
export function frontTools({c,paint:r,window:glass,text,shade,oval,leaves}){
 const write=(s,x,y,w,h,color,face='Arial',weight='bold')=>text(s,x,y,w,weight+' '+h+'px '+face,color)
 const beam=(x,y,w,h,color)=>{r('#0e191d63',x+2,y+5,w,h);r(color,x,y,w,h)}
 const wall=color=>r(color,0,0,512,256)
 const bright=(s,x,y,w,h,color,face='Arial',weight='bold')=>{
   c.globalCompositeOperation='destination-out'
   write(s,x,y,w,h,'#000000ed',face,weight)
   c.globalCompositeOperation='destination-over'
   write(s,x,y,w,h,color,face,weight)
   c.globalCompositeOperation='source-over'
 }
 const pane=(x,y,w,h,frame=paper,n=1,blind=false)=>{
   r(frame,x,y,w,h)
   glass(x+4,y+4,w-8,h-8)
   for(let j=1;j<n;j++)r(frame,x+j*(w-4)/n,y,4,h)
   if(blind){
     for(let i=0;i<8;i++)r('#f3e7d4bb',x+5,y+5+i*(h-12)/8,w-10,(h-18)/8)
   }
 }
 const doors=(x,y,w,h,c)=>{
   pane(x,y,w,h,c,2)
   for(const a of [-1,1]){
     const u=x+w/2+a*w*.072
     r('#92928a',u-1,y+h*.404,3,h*.307)
     r('#e5deca',u-1,y+h*.404,1,h*.307)
     oval('#ddd2b6',x+w*.5+a*w*.262,y+h*.555,3,3)
   }
 }
 const lamp=(x,y)=>{
   r(iron,x-4,y-8,8,17);r('#fff0bc',x-3,y-5,6,9)
   r(ink,x-6,y-9,12,4);oval('#eec16a',x,y+6,3)
 }
 const stock=(x,y,w,h,colors)=>{
   for(let k=0;k<4;k++){
     const v=y+h*(k+1)/4
     r('#b79869',x,v-4,w,4)
     for(let j=0;j<7;j++){
       const t=h*(.137+.014*((j+k)%6)),u=x+w*j/7
       r(colors[(j*5+k*3)%colors.length],u+1,v-t-5,w/7-2,t)
       r('#fffaee',u+2,v-t/2-5,w/7-4,2.4)
     }
   }
 }
 return {c,r,write,beam,wall,bright,pane,doors,lamp,stock,glass,shade,oval,leaves}
}
