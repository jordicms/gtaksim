import {random} from './geo.js'
import {texture} from './art.js'
import {atlasHeight,atlasWidth,plateTile,wallTile} from './streets.js'

// Portals, shutters and enamel street signs share the same texture.
// Alpha holds the glazing mask for reflections, including the small panes.
export function townMap(labels=[]){
 return texture((c,w,h)=>{
   const rng=random(1159)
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
   for(let id=0;id<30;id++){
     const n=id<12?id%4:(id-12)%8
     const [u,v,width,height]=wallTile(id)
     c.save();c.translate(u,v);c.scale(width/384,height/384)
     c.beginPath();c.rect(0,0,384,384);c.clip()
     fill('#fffdf7',0,0,384,384)
     if(id===2)bricks('#dbb99c',['#fae3c2','#f9d8b8','#ffe5c8'])
     if(id===11)bricks('#bb8e6e',['#bd7548','#b86e40','#ce8754','#c77c4a'],7)
     if(id===28||id===29){
       // White rendered houses in Els Dolors. A full-height balcony door
       // alternates with smaller two-leaf windows and a roller blind.
       const door=id===29,x=door?93:108,w=384-2*x,y=door?53:76,h=door?310:182
       fill('#dad5c9',0,20,384,13)
       fill('#f1ece2',0,18,384,8)
       jamb(x,y,w,h,'#d7c8b3')
       glass(x+5,y+5,w-10,h-10,'#192d36','#638087')
       for(let j=0;j<20;j++){
         if(j>4&&j<15)continue
         fill(j%3?'#f7f0dd68':'#faf2d898',x+6+j*(w-12)/20,y+4,w/20,h-8)
       }
       fill('#615753',190,y,7,h)
       fill('#e9e2d1',186,y,5,h)
       if(door){
         fill('#dedad0',x,y+54,w,7)
         fill('#b4aca0',188,y+167,24,5)
       }
       slats(x,y,w,door?18:66,'#eee8dc',6)
       fill('#a1947c',x-11,y+h+9,w+24,7)
       fill('#f4ebdc',x-18,y+h+8,w+36,6)
     }else if(id<4||id>=8&&id<11){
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
       const family=Math.floor((id-12)/2),open=id%2===1
       const brick=family===0,bow=family===1||family===3||family===6||family===7
       const glazed=family===2,tall=family===4,service=family===5
       const door=family===6,bars=family===7,long=bow&&!bars||glazed
       if(brick)bricks('#ccaf99',['#e8c1a8','#edb794','#f0c4ae','#ecc1ab'],8)
       else if(service)bricks('#d1cbc3',['#e3dfd8','#dfd8c8','#f5ede6'],9)
       else if(tall)fill('#f5edda',0,0,384,384)
       if(door||bars){
         fill('#b4a493',0,283,384,106)
         for(let j=286;j<384;j+=25){
           fill('#8e7c68',0,j,384,1.3)
           for(let x=j%2?40:0;x<384;x+=80)fill('#927763',x,j,1.5,26)
         }
       }
       if(family===3||door||bars){
         // A narrow ceramic border runs past the joint between two bays.
         fill('#c9c4aa',0,8,384,21)
         for(let k=0;k<16;k++){
           const x=12+k*24
           fill('#476155',x-11,9,22,18)
           fill('#e5d7a8',x-9,11,18,14)
           c.save();c.translate(x,18);c.rotate(Math.PI/4);fill('#576552',-4,-4,8,8);c.restore()
         }
       }
       const w=tall?88:glazed?340:brick||service?223:door?173:bars?152:126
       const h=tall?220:door?351:long?286:179
       const x=192-w/2,y=tall?74:door?46:long?56:93
       const timber=family===3||door
       const frame=timber?(open?'#6c4830':'#433329'):glazed?'#e7e8e2':tall?'#6c5143':'#e6e1d6'
       function arch(pad){
         const u=x-pad,v=y-pad,s=w+2*pad
         c.beginPath();c.moveTo(u,v+h+2*pad);c.lineTo(u,v+29)
         c.bezierCurveTo(u+s*.13,v-9,u+s*.87,v-9,u+s,v+29)
         c.lineTo(u+s,v+h+2*pad);c.closePath()
       }
       if(bow){
         for(const [color,pad] of [['#8f715b',16],['#fffae8',13],['#6d5645',4]]){
           arch(pad);c.fillStyle=color;c.fill()
         }
       }else jamb(x,y,w,h,tall?'#ffffea':'#e7e2d5')
       c.save()
       if(bow){arch(0);c.clip()}
       fill(frame,x,y,w,h)
       if(door){
         glass(x+6,y+7,w-12,54)
         for(let i=0;i<7;i++)fill(frame,x+i*w/7,y,5,62)
         for(const k of [-1,1]){
           const t=192+k*42-35
           for(let j=0;j<3;j++){
             const v=y+73+j*85
             fill('#251f1b',t-3,v-3,76,80)
             fill(frame,t,v,70,74);fill('#edb57b2f',t+5,v+6,56,4)
             if(j===0&&open){
               glass(t+7,v+5,57,63)
               for(let i=0;i<3;i++)fill(frame,t+17+i*17,v+5,3,68)
             }
           }
           fill('#cea763',192+k*7-2,187,6,36)
           fill('#eed6a1',192+k*7-2,185,6,6)
         }
       }else{
         glass(x+4,y+4,w-8,h-8,open?'#17232d':'#2e4556',glazed?'#9bcad7':'#6d9199')
         for(let j=0;j<27;j++){
           const sx=x+6+j*(w-12)/27
           if((j>5&&j<21)&&open)continue
           fill(j%3?'#fbf2df38':'#f6edd876',sx,y+7,w/27,h-14)
         }
         const panes=tall?1:glazed?5:brick?3:2
         for(let j=1;j<panes;j++)fill(frame,x+w*j/panes-3,y,6,h)
         if(bow||glazed||tall)fill(frame,x,y+(glazed?156:59),w,7)
         if(brick||service||bars||glazed){
           const down=open?27:brick?111:glazed?85:64
           slats(x,y,w,down,service?'#dedcd7':'#ece9e1',6)
         }
       }
       c.restore()
       if(family===1||family===3){
         const col=family===1?'#476f67':open?'#8f5140':'#5d3830'
         for(const k of [-1,1]){
           const u=192+k*(w/2+57)-28
           slats(u,y+15,56,h-14,col,8)
           for(const j of [y+20,y+h-14])fill('#2e2f2c',u+4,j,47,5)
           fill('#36261a66',u+53,y+15,5,h-13)
         }
       }
       if(!door){
         fill('#71543d',x-23,y+h+13,w+46,5)
         fill('#e9deca',x-23,y+h+6,w+46,9)
       }
       if(bars||tall){
         for(let j=x+6;j<x+w-5;j+=15)fill('#2e302e',j,y+18,3.8,h-14)
         for(const v of [y+23,y+h-33])fill('#464441',x-2,v,w+5,5)
       }
       if(door){
         fill('#392b24',x+w+32,209,21,41);fill('#cec6b6',x+w+34,211,17,26)
         fill('#433b2e',x+w+37,223,11,4)
       }
       if(service){
         fill('#d0cfc8',0,309,384,47)
         fill('#fefcf7',0,314,384,30)
       }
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
   // A narrow strip under the plates. Cropped horizontal glazing, paired
   // shutters and shaded porches use the same reflection mask as the town.
   for(let id=30;id<46;id++){
     const [u,v,width,height]=wallTile(id)
     c.save();c.translate(u,v);c.scale(width/384,height/384)
     c.beginPath();c.rect(0,0,384,384);c.clip()
     fill('#fffdfa',0,0,384,384)
     const pair=Math.floor((id-30)/2),open=id%2
     const white='#fcf8ec',frame=pair===0?'#54585a':pair===1||pair===3?'#74452f':white
     const wood=open?'#8f5438':'#724532'
     const wide=pair===0,entry=pair===4,arched=pair===5,terrace=pair===6,full=pair>=3
     const x=wide?49:entry?104:terrace?47:pair===3?95:97
     const w=384-2*x,y=wide?107:full?66:76,h=wide?141:full?318:190
     if(id>=44){
       // The two halves of the Il·lustració hall share the same base.
       // The upper row of frosted glass starts clear of the street corner.
       fill('#faf7ed',0,0,384,384)
       for(let j=1;j<11;j++)fill('#dedcd6',0,19+j*32,384,2)
       fill('#dedad0',0,332,384,52)
       if(id===45){
         fill('#847f78',0,41,384,101)
         glass(10,48,364,82,'#67767a','#ccd5d6')
         for(let j=0;j<=4;j++)fill('#fbf9ed',j*92+4,44,7,92)
         fill('#e5dfcd',0,92,384,6)
         fill('#b8aa9d',0,142,384,6)
       }
     }else if(entry){
       fill('#dad5c7',0,326,384,58)
       fill('#bdb4a6',x-24,y-25,w+48,h+28)
       fill('#decfb7',x-20,y-20,w+40,h+22)
       jamb(x,y,w,h,open?'#775241':'#e9dfce')
       const paint=open?'#744431':'#364b50'
       fill(paint,x+3,y+3,w-6,h-3)
       for(let j=0;j<7;j++)fill('#190c035e',x+5,y+19+j*43,w-10,3)
       glass(x+37,y+28,w-74,112)
       for(const t of [0,1,2])fill(paint,x+50+36*t,y+28,7,112)
       fill('#cea565',x+15,y+161,7,55)
       fill('#766553',x+w+22,y+96,16,32)
       fill('#dadbd6',x+w+24,y+100,12,16)
       fill('#e0d9c8',x-22,372,w+44,12)
     }else{
       if(terrace||arched){
         if(arched){
           c.beginPath();c.moveTo(20,384);c.lineTo(20,150)
           c.bezierCurveTo(20,-19,364,-19,364,150)
           c.lineTo(364,384);c.closePath();c.clip()
         }
         fill(grad(0,348,'#57453c','#dac3a1'),0,0,384,384)
         fill('#2d24251e',0,0,384,63)
       }
       jamb(x,y,w,h,frame)
       glass(x+6,y+5,w-12,h-5,'#18212b',wide?'#627683':'#8ba6a2')
       for(const sign of [-1,1]){
         const u=192+sign*(w*.39)-w*.063
         fill('#fff5df4f',u,y+6,w*.126,h-12)
         fill('#fff9ec30',u+w*.033,y+7,w*.04,h-14)
       }
       fill(frame,188,y,8,h)
       if(wide){
         fill('#cfcbc4',163,y,58,h)
         fill('#ada89e',160,y,5,h)
         slats(x+4,y+2,112,open?25:94,'#e1e3e1',6)
         slats(222,y+2,110,open?67:26,'#d7d9de',6)
       }else if(pair===1||pair===3||arched){
         const closed=!open&&pair!==3
         for(const s of [-1,1]){
           const p=closed?192+s*w/4-w*.245:192+s*(w/2+50)-35
           const span=closed?w*.49:69
           fill(wood,p,y-8,span,h+16)
           slats(p+6,y,span-12,h,wood,7)
           fill(wood,p,y+h*.54,span,9)
           fill('#332621',p+4,y+24,6,9)
           fill('#332621',p+4,y+h-22,6,9)
         }
       }else{
         slats(x+4,y,w-8,open?28:167,white,7)
       }
       if(!full){
         fill('#90887d',x-18,y+h+10,w+36,7)
         fill('#f1ece2',x-18,y+h+8,w+36,4)
       }
     }
     fill(grad(0,67,'#30242147','#30242100'),0,0,384,67)
     c.restore()
   }
   const img=c.getImageData(0,0,w,h),a=img.data
   for(let i=0;i<a.length;i+=4){
     const n=(rng()+rng()-1)*18
     for(let j=0;j<3;j++)a[i+j]+=n
   }
   c.putImageData(img,0,0)
 },atlasWidth,atlasHeight)
}
