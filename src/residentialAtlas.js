import {texture} from './art.js'
import {skins} from './housing.js'
import {random} from './geo.js'

// Each row is two bays wide, one storey high. Keep the boundaries
// tileable vertically. The alpha mask is used for glazing in finishes.
export function residentialAtlas(small=false){
 const scale=small?.5:1
 return texture(c=>{
   const rng=random(1249)
   c.scale(scale,scale)
   function r(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
   function grad(top,base,y=0,z=256){
     const g=c.createLinearGradient(0,y,0,z)
     g.addColorStop(0,top);g.addColorStop(1,base);return g
   }
   function stone(tile,wall,grout){
     r(grout,0,0,256,256)
     for(let i=0;i<256/tile;i++){
       let x=i%2?-1.28*tile:0
       while(x<256){
         const w=tile*(2.15+(rng()-.5)*(tile>9?2.16:.09))
         r(wall,x+1,i*tile+.8,w-.9,tile-.84)
         r(rng()<.53?'#3921140e':'#ffedd60d',x+2,i*tile+1,w-2,tile-2)
         x+=w
       }
     }
   }
   const ivory='#fffcf5',iron='#31383a',teal='#2a6b63'
   for(let j=0;j<skins.length;j++)for(let i=0;i<2;i++){
     c.save();c.translate(i*256,j*256);c.beginPath();c.rect(0,0,256,256);c.clip()
     if(j>=12){
       // The four south-coast ensembles remain distinguishable when
       // the close-up railings leave the frustum or vanish in flight.
       const [wall,frame,slab,highlight,shade]=[
         ['#e39872','#774733','#f2dbc0','#eccfc1','#a56144'],
         ['#faf1d8','#9e4034','#fbf7f1','#fbdfbd','#a64333'],
         ['#ebc8a9','#59372e','#edd0ae','#d6ae88','#815644'],
         ['#ffecc7','#624132','#f6e5c4','#e9d9c1','#775947']
       ][j-12]
       const wide=j===13||j===14,m=wide?5:21,n=j===12?3:4
       r(wall,0,0,256,256)
       r(frame,m-4,9,264-2*m,225)
       for(let v=0;v<n;v++){
         const w=(256-m*2)/n,l=m+v*w
         r(grad(j===14?'#362f31':'#2e3942',j===14?'#b18d7e':'#74919c',15,223),l+2,15,w-5,210)
         c.globalCompositeOperation='destination-out'
         r('#000000a6',l+3,17,w-7,207)
         c.globalCompositeOperation='source-over'
         r('#f1ece333',l+w*.23,18,w*.13,201)
         r('#0c1a2966',l+1,19,w-1,15)
       }
       if(j!==14||i){
         const drop=j===13?16:i?39:73
         r(highlight,m,8,256-2*m,drop)
         for(let t=12;t<8+drop;t+=6)r('#67533e99',m,t,256-2*m,1.3)
         r(frame,m,drop+8,256-2*m,3)
       }
       r('#443d3951',0,166,256,63)
       if(j===13){
         for(let v=0;v<=256;v+=16)r(frame,v,149,3,84)
       }else for(let t=0;t<=256;t+=64)r(frame,t,163,4,70)
       r(frame,0,153,256,6)
       r(shade,0,227,256,8);r(slab,0,235,256,21)
       r('#2d130e4a',0,0,256,7)
       c.restore()
       continue
     }
     const glazed=j===3,porch=j===4,stonework=j===6,shed=j===7
     const rail=j<4||j===10,urban=j===8||j===9||j===11
     const wooden=j===5||stonework||j===8
     const trim=wooden?(j===5?'#775038':teal):j===9?'#7c594d':ivory
     const white=j===1?'#e7ebea':ivory
     r(white,0,0,256,256)
     if(j===2||j===11)stone(5,j===2?'#e7956f':'#ebc09c',j===2?'#e8936d':'#e7bb98')
     if(stonework)stone(14,'#dcba96','#d7b794')
     if(j===5)r('#efdebb',0,0,256,256)
     if(j===10)r('#e4e6d6',0,0,256,256)
     if(j===1||j===10){
       r(j===1?'#2d637b':'#d18a67',0,23,256,174)
       r(white,0,204,256,12)
     }
     if(shed){
       for(let q=0;q<32;q++)r(q%2?'#b9bfc2':'#e2e2e2',q*8,0,8,256)
       r('#bcb7aa',0,146,256,111)
       for(let q=0;q<8;q++)r('#817968',0,148+q*14,256,1)
     }
     r(grad('#1d120965','#64473300',0,72),0,0,256,72)
     const w=glazed?238:shed?192:wooden?101:porch?163:rail?187:j===9?130:159
     const x=128-w/2,y=shed?59:wooden?50:glazed?22:47
     const h=shed?68:wooden?141:rail||porch?168:137
     r('#5e422c75',x-11,y-13,w+28,h+28)
     r(white,x-11,y-11,w+22,h+22)
     c.save()
     if(porch||j===8){
       c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+40);c.bezierCurveTo(x,y-11,x+w,y-11,x+w,y+40);c.lineTo(x+w,y+h);c.closePath();c.clip()
     }
     r(trim,x-1,y-2,w+2,h+4)
     const a=x+6,b=y+5,W=w-12,H=h-10
     r(grad('#1c303c',glazed?'#a1c8cc':'#7498a2',b,b+H),a,b,W,H)
     c.globalCompositeOperation='destination-out'
     r('#000000a6',a,b,W,H)
     c.globalCompositeOperation='source-over'
     for(let k=0;k<8;k++)r('#ebf0ec15',a+W*rng(),b,2+rng()*6,H)
     r('#11263233',a,b,W,13)
     r('#21282e44',a,b,9,H)
     const n=glazed?5:shed?6:wooden?2:rail?3:2
     for(let l=1;l<n;l++)r(trim,a+W*l/n-2,b,4,H)
     if(porch||urban||wooden)r(trim,x,y+36,w,4)
     if(!wooden&&!porch&&!shed&&!glazed){
       const end=y+(i?.34:.084)*h
       for(let v=y+1;v<end;v+=5){
         r('#ecebea',x,v,w,4)
         r('#96938b',x,v+4,w,1.3)
       }
     }
     c.restore()
     if(wooden){
       const shutter=stonework?'#5c412c':j===5?'#527269':'#763d32'
       for(const q of [-1,1]){
         const u=128+q*(w/2+27)-20
         r('#33251c88',u+4,y-5,42,h+19);r(shutter,u,y-8,40,h+15)
         for(let l=y;l<y+h;l+=6){r('#29252173',u+2,l,36,2);r('#f1ece320',u+3,l+2,35,1.5)}
         for(const l of [y+8,y+h-14])r(iron,u+3,l,34,4)
       }
     }
     if(rail){
       const c=j===2?'#d9dcd4':j===1?'#f7f4df':j===3?'#849ca2':white
       if(j===0||j===10)r(j===0?'#abccce8b':'#cdcbb4',2,155,252,66)
       if(!glazed)for(let k=0;k<256;k+=j===10?64:16)r(c,k,149,j===10?5:3.2,68)
       if(!glazed)r('#43555a',0,146,256,5)
       if(j===2){r('#dedbd1',23,178,51,26);r('#557738',17,165,63,18)}
       r(white,0,213,256,18);r('#9b8a80',0,231,256,6);r('#d6c6b3',0,237,256,20)
       if(j===1&&i){
         r(white,233,0,23,256)
         for(let v=5;v<252;v+=12)for(let t=0;t<2;t++)r('#7c8782',237+t*9,v,7,8)
       }
     }else{
       r('#725f4e',x-13,y+h+9,w+29,9)
       r(ivory,x-16,y+h+5,w+32,9)
       if(urban||porch){r('#bbab98',0,239,256,5);r('#e5d7c6',0,244,256,13)}
       if(j===9&&i)for(let g=x+7;g<x+w;g+=14)r(iron,g,y,3,h)
     }
     c.restore()
   }
 },512*scale,256*skins.length*scale)
}
