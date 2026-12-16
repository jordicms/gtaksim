import {frontTools} from './frontTools.js'

const ivory='#faf4e5',metal='#5c5b57',steel='#b5b4ab',wood='#82573c',coal='#2c2d31'
const food=['#c2433b','#ca9539','#f8c56d','#6d7534','#b97148','#865432']
const linen=['#efe4d4','#6f929e','#a26960','#ddb47d','#936381','#52654e']

// Repeat the contents of the windows, not the lettering or arrangement of
// the units. Keep the high-contrast shapes readable on the distant atlas.
export function displayTools(tools){
 const pack=frontTools(tools)
 const {c,r,oval,write,pane,beam}=pack
 const line=(color,x1,y1,x2,y2,weight=2)=>{
   c.strokeStyle=color;c.lineWidth=weight;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
 }
 const frame=(color,x,y,w,h,t=3)=>{
   r(color,x,y,t,h);r(color,x+w-t,y,t,h);r(color,x,y,w,t);r(color,x,y+h-t,w,t)
 }
 const blind=(x,y,w,h,col,slats=20)=>{
   r(col,x,y,w,h)
   for(let j=0;j<slats;j++){
     r('#302b293d',x,y+j*h/slats,w,1.4);r('#fffde72f',x,y+j*h/slats+1.5,w,2)
   }
   frame(metal,x,y,w,h)
 }
 const table=(x,y,w,h,top=wood)=>{
   r('#282126',x+2,y+w*.06,w-4,h-w*.06)
   for(let u of [.11,.89])r('#897362',x+w*u,y+1,2,h-1)
   beam(x,y,w,6,top)
 }
 const menu=(x,y,w,h,title='Menú')=>{
   r(wood,x-3,y-3,w+6,h+6);r('#30383a',x,y,w,h)
   write(title,x+w*.5,y+h*.191,w*.8,14,ivory,'Georgia','italic')
   for(let i=0;i<5;i++){
     r('#b7c3bd',x+5,y+h*(.37+.11*i),w*(.36+i%3*.081),1.2)
     r('#d4c082',x+w*.74,y+h*(.37+.11*i),w*.129,1.2)
   }
 }
 const rack=(x,y,w,h,n=6)=>{
   r(steel,x,y,w,3)
   for(let j=0;j<n;j++){
     const a=x+(j+.5)*w/n,t=w/n*.55,b=linen[j%linen.length]
     line(steel,a,y,a,y+10);line(ivory,a-t,y+17,a,y+10);line(ivory,a,y+10,a+t,y+17)
     r(b,a-t,y+17,t*2,h*(.64+(j%3)*.07))
     r('#21131652',a-t,y+18,t*.2,h*.64);r('#fffbdf3b',a+t*.4,y+20,t*.19,h*.6)
   }
 }
 const listings=(x,y,w,h,cols=4,rows=3,edge=metal)=>{
   for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     const u=x+i*w/cols,v=y+j*h/rows,a=w/cols-4,t=h/rows-3
     r(ivory,u,v,a,t);r('#6fa6c3',u+2,v+2,a-4,t*.54)
     r(wood,u+3,v+t*.4,a-6,t*.14)
     r(linen[(i+2*j)%6],u+a*.168,v+t*.213,a*.59,t*.28)
     r('#eee0c7',u+a*.23,v+t*.24,a*.12,t*.27)
     r('#665953',u+3,v+t*.64,a*.53,1.6);r(edge,u+3,v+t*.771,a-6,t*.132)
   }
 }
 const cashier=(x,y,w,h,paint)=>{
   beam(x,y,w,h,paint)
   r('#414952',x+w*.17,y+h*.23,w*.66,h*.72);r('#afd5cd',x+w*.26,y+h*.28,w*.48,h*.24)
   r(steel,x+w*.27,y+h*.56,w*.4,h*.09)
   r(coal,x+w*.27,y+h*.72,w*.46,h*.057)
   write('24 h',x+w*.5,y+h*.114,w*.77,15,ivory)
 }
 const pastries=(x,y,w,h,n=5)=>{
   pane(x,y,w,h,steel)
   for(let k=0;k<3;k++){
     const a=y+h*(.29+k*.304)
     r(wood,x+5,a,w-10,3);r('#dabb94',x+6,a,w-11,1)
     for(let j=0;j<n;j++){
       const u=x+w*(j+.5)/n,l=w*.43/n,t=h*.072
       oval(food[(k*2+j)%6],u,a-t,l,t)
       oval('#ffe1a0',u-l*.15,a-t*1.5,l*.66,t*.44)
     }
   }
   r('#e5f4ec2a',x+4,y+4,w-8,h-8)
 }
 const tile=(x,y,w,h,dx,dy,color,offset=true)=>{
   for(let j=0;j*dy<h;j++){
     r(color,x,y+dy*j,w,1.3)
     for(let a=offset&&j%2?dx/2:0;a<w;a+=dx)r(color,x+a,y+j*dy,1,Math.min(dy,h-j*dy))
   }
 }
 const diamond=(x,y,w,h,tint='#f2eedd91',cols=12)=>{
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
   const dx=w/cols
   for(let i=-Math.ceil(h/dx);i<cols+Math.ceil(h/dx);i++){
     const u=x+dx*i
     for(let sign of [1,-1])line(tint,u,y,u+sign*h*.54,y+h,1.8)
   }
   c.restore()
 }
 const sign=(s,x,y,w,h,color,ink,face='Arial',weight='bold',size=.64)=>{
   beam(x,y,w,h,color)
   write(s,x+w/2,y+h*.525,w*.93,Math.round(h*size),ink,face,weight)
 }
 return {...pack,framed:tools.framed,line,frame,blind,menu,rack,table,listings,cashier,pastries,tile,diamond,sign}
}

// Modules shared by the houses and shops on the side streets. They
// leave the street number, signage and stock to the individual panel.
export function lobby({wall,r,tile,doors,frame,write,pane,line},number,brick='#cfa888',dark='#4d3830'){
 wall(brick)
 tile(0,0,512,256,61,9,'#8b604739')
 r('#805c43',92,38,328,218)
 r('#4c3730',113,43,286,211)
 pane(140,46,232,40,dark,3)
 doors(140,85,232,165,dark)
 for(const x of [140,256,368])r('#dbbd9f65',x,48,3,200)
 for(const y of [145,188])r(dark,140,y,232,7)
 r('#827669',94,117,43,42)
 for(let j=0;j<4;j++)for(let k=0;k<2;k++)r('#2e2722',99+19*k,122+j*9,13,5)
 line('#fbdfad',220,51,290,51,3)
 frame(dark,136,44,240,207,5)
 write(number,256,69,64,23,'#fff3d3','Georgia')
 r('#b5aba1',89,249,331,7)
}

export function grille({r,frame},x,y,w,h,body='#a59c8b',bars='#504942'){
 r(bars,x,y,w,h)
 for(let i=2;i<h;i+=4)r(body,x,y+i,w,1.8)
 frame(body,x,y,w,h,3)
}

// Full-height screens can wrap the corner from one panel to another.
export function railing(slab,length,y,depth,bar,lip,step=.246){
 slab(lip,0,y+.031,depth*.5,length,.183,depth)
 slab(bar,0,y+1.024,depth,length,.051,.056)
 slab(bar,0,y+.16,depth,length,.04,.05)
 const n=Math.ceil((length-.09)/step)
 for(let j=0;j<=n;j++)
   slab(bar,(length-.09)*(j/n-.5),y+.595,depth,.028,.865,.029)
 for(const k of [-1,1])slab(bar,k*(length/2-.034),y+1.02,depth*.5,.049,.043,depth)
}

// Coordinates in the painted panel, depth in metres. The roof can be
// foreshortened if a lane or a canopy abuts the front of the shop.
export function displayTrim(b,depth){
 const posts=(color,columns,y=55,foot=255,size=5)=>{
   for(const u of columns)b(color,u,(foot+y)/2,.087,size,foot-y,.087)
 }
 const header=(color,y=52,x=256,width=509,d=.192)=>b(color,x,y,d*.5+.055,width,4,d)
 const light=(xs,y=9,color=metal)=>{
   for(const x of xs){
     b(color,x,y,.197,3.8,3.2,.29)
     b(color,x,y+2,.349,12,5,.127)
     b('#fff4bb',x,y+5,.349,10,2,.119)
   }
 }
 const shade=(col,y,d=1.28,x=256,w=495,trim=col,pitch=.19)=>{
   const len=Math.min(d,depth)
   if(len<.28)return
   b(col,x,y,len*.5+.058,w,5.5,len,0,pitch)
   const edge=y+Math.sin(pitch)*len*38
   b(trim,x,edge+4,len,w,10,.054)
   for(let u of [-.47,.47])b(metal,x+w*u,y+6,len*.49+.055,4,3.4,len*.9,0,pitch)
 }
 const knob=(x,y=165,col=steel)=>b(col,x,y,.152,3,29,.074)
 return {posts,header,light,shade,knob}
}
