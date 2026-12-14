import {random} from './geo.js'
import {texture} from './art.js'
import {atlasHeight,atlasWidth,plateTile,wallTile} from './streets.js'

// All storefronts, shutters and signs use one texture in streamed blocks.
// Alpha holds the glazing mask for reflections, including the small panes.
export function townMap(labels=[]){
 const rng=random(1159)
 return texture((c,w,h)=>{
   const fill=(color,...rect)=>{c.fillStyle=color;c.fillRect(...rect)}
   const grad=(y,b,a,d)=>{
     const g=c.createLinearGradient(0,y,0,b)
     g.addColorStop(0,a);g.addColorStop(1,d)
     return g
   }
   function glass(x,y,w,h,top='#182d36',bottom='#76a0a9'){
     fill(grad(y,y+h,top,bottom),x,y,w,h)
     for(let i=0;i<5;i++)fill('#fff6de0d',x+rng()*w*.94,y,w*.045,h)
     // Keep a colour even on platforms with premultiplied canvas pixels.
     c.globalCompositeOperation='destination-out'
     fill('#000000a6',x,y,w,h)
     c.globalCompositeOperation='source-over'
   }
   function bricks(base,colors,step=9){
     fill(base,0,0,384,384)
     for(let j=0;j<384/step;j++)for(let i=-1;i<384/(step*3);i++){
       fill(colors[Math.floor(rng()*colors.length)],i*step*3+(j%2)*step*1.5,j*step,step*3-1,step-1)
     }
   }
   function slats(x,y,w,h,color,step){
     fill(color,x,y,w,h)
     for(let j=0;j<h-1;j+=step){
       fill('#27151166',x,y+j,w,2)
       fill('#fff5cc66',x,y+j+2,w,1.3)
     }
   }
   function jamb(x,y,w,h,color){
     fill('#48393183',x-11,y-13,w+28,h+31)
     fill(color,x-12,y-11,w+24,h+22)
     fill('#152431',x,y,w,h)
   }
   for(let id=0;id<28;id++){
     const n=id<12?id%4:(id-12)%8
     const [u,v,width,height]=wallTile(id)
     c.save();c.translate(u,v);c.scale(width/384,height/384)
     c.beginPath();c.rect(0,0,384,384);c.clip()
     fill('#fffdf7',0,0,384,384)
     if(id===2)bricks('#dbb99c',['#fae3c2','#f9d8b8','#ffe5c8'])
     if(id===11)bricks('#bb8e6e',['#bd7548','#b86e40','#ce8754','#c77c4a'],7)
     if(id<4||id>=8&&id<11){
       const house=id>=8,dark=n===0||n===2
       const width=[145,224,234,184][n],x=192-width/2,y=house?92:59
       const height=house?151:n<2?286:187
       const trim=dark?'#454747':'#e5e5db'
       if(house){fill('#d1b798',0,297,384,87);fill('#c1a78c',0,296,384,5)}
       jamb(x,y,width,height,trim)
       glass(x+4,y+4,width-8,height-8)
       for(let j=0;j<12;j++){
         const sx=x+6+j*(width-10)/12
         if(n===0&&j>2&&j<9||n===2&&j>1&&j<8)continue
         fill(j%2?'#daece554':'#f8f6df82',sx,y+7,width/12,height-13)
       }
       fill(trim,189,y,6,height)
       if(n===0){
         fill(trim,x,y+44,width,5)
         for(const side of [-1,1])slats(192+side*(width/2+49)-29,y-8,58,height+16,'#406053',9)
       }else slats(x,y,width,[0,66,119,38][n],n===2?'#ead9b9':'#efefed',7)
       fill('#eadecd',x-18,y+height+6,width+36,9)
       fill('#78654a',x-18,y+height+14,width+36,3)
       if(house)for(let k=x+5;k<x+width;k+=16)fill('#293038',k,y+2,3.8,height)
     }else if(id>=4&&id<=7){
       fill(['#efdbb5','#faebda','#e4dac6','#ece1cc'][n],0,0,384,384)
       fill('#a38f74',0,284,384,100)
       const width=n===3?306:159,x=192-width/2
       const trim=['#34443f','#664231','#445467','#bfc4bc'][n]
       jamb(x,68,width,310,'#f8f0d7')
       if(n===3)slats(x+2,70,width-4,308,'#aaa9a1',13)
       else{
         fill(trim,x,68,width,318)
         for(const k of [-1,1]){
           const u=192+k*35-29
           glass(u,88,58,150)
           for(let j=0;j<3;j++)fill(trim,u+j*20+7,88,3,150)
           fill('#16181389',u,264,58,96);fill(trim,u+4,268,50,88)
           fill('#ceaf73',192+k*5,220,4,43)
         }
         fill('#9a8b73',x+width+28,210,19,32)
         fill('#d7cebe',x+width+31,213,13,16)
       }
     }else if(id>=12){
       const trim=['#893828','#216260','#2b4959','#455b34','#4f6436','#a6474e','#253645','#356485'][n]
       fill(trim,0,0,384,384)
       glass(18,97,348,246,'#172a32','#415954')
       if(n===6){
         for(const x of [71,169]){
           c.beginPath();c.arc(x,273,39,0,Math.PI*2);c.strokeStyle='#b9cec9';c.lineWidth=7;c.stroke()
           for(let j=0;j<12;j++){
             c.beginPath();c.moveTo(x,273);c.lineTo(x+36*Math.cos(j*.524),273+36*Math.sin(j*.524))
             c.lineWidth=1.5;c.stroke()
           }
         }
         c.beginPath();c.moveTo(71,273)
         for(const [x,y] of [[121,272],[92,204],[105,231],[155,223],[121,272],[71,273],[105,231],[155,223],[169,273],[149,205],[166,199]])c.lineTo(x,y)
         c.strokeStyle='#f9b53c';c.lineWidth=6;c.stroke();fill('#e9dcc2',78,199,31,9)
       }else for(let i=0;i<3;i++){
         const y=188+55*i
         fill('#463728',24,y,201,7)
         for(let j=0;j<11;j++){
           const x=27+j*17
           if(n===0){
             c.fillStyle=j%2?'#e1a151':'#f6c074'
             c.beginPath();c.ellipse(x+7,y-14,6,14,-.38,0,Math.PI*2);c.fill()
           }else if(n===1){
             fill('#f4dec6',x,y-11,13,10);fill('#f8dfcf',x-1,y-2,16,2)
           }else if(n===2){
             const l=20+rng()*23
             fill(['#c36545','#9a7958','#d6bd71','#8f9c96'][j%4],x,y-l,14,l)
             fill('#e1dbc7',x,y-l+6,14,4)
           }else if(n===4){
             fill('#b68449',x,y-8,17,8)
             c.fillStyle=['#eca42d','#b0c85e','#e56036'][(i+Math.floor(j/5))%3]
             for(const k of [-1,1]){
               c.beginPath();c.arc(x+8+k*3,y-18+k*6,7,0,Math.PI*2);c.fill()
             }
           }else if(n===5){
             const red=(i+j)%3===0
             c.fillStyle='#e7ae65'
             c.beginPath();c.moveTo(x,y-26);c.lineTo(x+14,y-26);c.lineTo(x+7,y-2);c.fill()
             c.fillStyle=red?'#f18c9e':i%2?'#b4d69f':'#fcdeab'
             c.beginPath();c.arc(x+7,y-27,8,0,Math.PI*2);c.fill()
           }else if(n===7){
             if(j%2)continue
             c.fillStyle=i%2?'#bbcbd3':'#d18b66';c.beginPath()
             c.ellipse(x+7,y-13,12,14,0,0,Math.PI*2);c.fill()
             fill('#eee3ce',x+1,y-32,12,10);fill('#23495f',x-4,y-15,22,4)
           }else{
             fill('#bf8962',x,y-12,13,12);fill('#57784c',x+3,y-30,7,18)
             fill(j%2?'#cf5451':'#edc856',x+1,y-35,12,10)
           }
         }
       }
       for(const x of [18,218,350])fill(trim,x,89,13,295)
       fill(trim,18,142,344,9);fill('#eee3bd',238,218,5,39)
       fill('#e1c996',9,11,366,3);fill('#e1c996',9,79,366,3)
       c.font=n===1?'italic bold 50px Georgia':'bold 39px Georgia'
       c.textAlign='center';c.fillStyle='#ffedcd'
       if(id<20)c.fillText(['F O R N','Cafè','LLIBRERIA','F L O R S','FRUITA','Gelats','B I C I S','CERÀMICA'][n],192,60,302)
       else fill('#e4c997',82,43,220,3)
       for(const x of [47,192,331])fill('#f6dc9c',x-11,105,22,6)
     }
     fill(grad(0,72,'#30242150','#30242100'),0,0,384,72)
     c.restore()
   }
   fill('#1b4162',1536,0,w-1536,h)
   labels.forEach((name,i)=>{
     const [x,y,w,h]=plateTile(i),mid=x+w/2
     fill('#f5eedb',x+5,y+5,w-10,h-10)
     fill('#17416b',x+7,y+7,w-14,h-14)
     for(const u of [x+12,x+w-12])fill('#ffedac',u-1,y+h/2-2,3,3)
     const [type,...parts]=name.toUpperCase().split(' ')
     let top=type,main=parts.join(' ')
     // Keep the larger line for the street name. For long names choose
     // the break that lets the two lines fit at their intended font sizes.
     if(main.length>16){
       let best=main.length*21
       for(let j=1;j<parts.length;j++){
         const first=type+' '+parts.slice(0,j).join(' '),second=parts.slice(j).join(' ')
         const size=Math.max(first.length*14,second.length*21)
         if(size<best){best=size;top=first;main=second}
       }
     }
     c.textAlign='center';c.fillStyle='#fffbec'
     c.font='bold 14px Georgia';c.fillText(top,mid,y+23,w-33)
     c.font='bold 21px Georgia';c.fillText(main,mid,y+44,w-30)
   })
   const img=c.getImageData(0,0,w,h),a=img.data
   for(let i=0;i<a.length;i+=4){
     const n=(rng()+rng()-1)*18
     for(let j=0;j<3;j++)a[i+j]+=n
   }
   c.putImageData(img,0,0)
 },atlasWidth,atlasHeight)
}
