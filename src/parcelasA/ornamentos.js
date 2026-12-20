import {random} from '../geo.js'

// Drawn at 256 units inside a quarter-cell. All patterns are original.
// Keep negative space: the slats, transom and lacework let light through.
export function ornaments(c,{rect,pen,line,circle,bg}){
 const white='#ffffff',ink='#302c2c',cream='#fff4d8'
 const wear=(seed,n,dark)=>{
   const rng=random(seed)
   for(let j=0;j<n;j++)rect(rng()<.44?dark:'#fffff432',rng()*260,rng()*262,rng()*6,rng()*4)
 }
 return {
   mallorquin(){
     bg('#947255')
     for(let i=0;i<256;i+=4){
       rect(i%3?'#d7b283':'#e0c29a',0,i,256,2.77)
       rect('#9e744f',0,i+2.7,256,1)
     }
     for(const i of [35,87,169,221])rect('#583c2e8c',i,0,2.1,256)
     for(const i of [2,246])rect('#423220',i,0,7,256)
     wear(789,1700,'#2f1e101e')
   },
   gozne(){
     bg('#56372c')
     for(let s=0;s<2;s++){
       const a=s*128
       for(let i=0;i<6;i++)rect(i%2?'#977151':'#9e7b5d',a+i*21+3,0,18,256)
       for(const y of [145,188,234])rect('#83593f',a+4,y,120,14)
       for(const y of [161,201]){
         rect('#4c352a',a+17,y,93,29);rect('#ad8c68',a+20,y+3,86,26)
         rect('#8d6748',a+24,y+7,80,18)
       }
       for(const x of [6,113])rect('#876141',a+x,18,8,232)
       const x=a+(s?27:101)
       circle(x,119,5,ink);circle(x,125,7,ink,3)
     }
     wear(296,2600,'#26190536')
   },
   talla(){
     bg('#b8a78f')
     for(let i=1;i<256;i+=13)for(let y=10;y<236;y+=64){
       rect('#564b3e',i,y,8,48);rect('#877361',i+4,y+12,3,33)
       rect(cream,i+8,y,4,52);rect('#ebd6be',i,y,9,10)
     }
     for(const i of [0,247])rect('#a67250',0,i,256,9)
   },
   mamposteria(){
     bg('#76523b')
     const rng=random(847)
     for(let y=-6;y<266;y+=21+rng()*10){
       for(let x=-42*rng();x<260;){
         const w=17+44*rng(),h=14+14*rng(),d=rng()*6,col=90+rng()*133
         c.beginPath()
         for(const [i,j] of [[1,6],[w*.27,1],[w-6,1+d],[w,h*.71],[w-7,h-1],[w*.15,h],[0,h*.5]])c.lineTo(x+i,y+j)
         c.closePath();c.fillStyle='rgb('+[col+21,col,col-20].join(',')+')';c.fill()
         line('#3823156e',2.97,[x+3,y+h*.81],[x+w*.15,y+h],[x+w-7,y+h-1])
         x+=w+2
       }
     }
     wear(472,4803,'#49362c5a')
   },
   pelado(){
     const rng=random(939)
     bg('#f4f3ec')
     for(let i=0;i<112;i++){
       let x=rng()*260-2,y=rng()*259,s=(i%2?.54:1)*rng()**2
       for(let j=0;j<57;j++){
         const d=(1+rng()*6)*s
         x+=(rng()-.5)*16*s;y+=(rng()-.5)*11*s
         if(!j)circle(x,y,d+2,'#b3a68f')
         rect(['#a4917c','#998163','#84725e','#b9ac96'][j%4],x,y,d,d*.97)
       }
     }
     wear(763,4140,'#39210e30')
   },
   pintada(){
     const rng=random(511)
     for(let i=0;i<9;i++){
       const x=18+24*i,y=60+rng()*97
       c.beginPath();c.moveTo(x,y+47)
       c.bezierCurveTo(x-54,y-124,x+71,y+111,x+31,y-32)
       c.bezierCurveTo(x-22,y+6,x+7,y-92,x+23,y+83)
       pen(i%4?'#413337':'#86827a',2.3+rng()*3)
     }
     line('#52403e',2,[1,213],[211,184],[43,206],[225,219])
   },
   lavanda(){
     bg('#fffdf5')
     rect('#ac7eaf',0,37,106,212)
     for(let j=0;j<20;j++)rect('#d7b0ce',5+j,43+j*10,53-j*2,11)
     circle(209,49,32,'#b33270')
     c.textAlign='center';c.textBaseline='middle'
     c.font='bold 22px Arial';c.fillStyle='#752b56';c.fillText('LAVAMAC',112,218,122)
     c.font='12px Arial';c.fillStyle=white;c.fillText('Lavamac',209,49,51)
     rect('#abb0a8',132,0,2,256)
     for(let j=0;j<7;j++)rect('#b2839e',177,110+j*7,53-j*3,2)
   },
   // Rust-coloured sandstone. Vary the size of the dressed blocks
   // along each course and keep the pale mortar visible at a distance.
   rodeno(){
     bg('#d4b8a2')
     const rng=random(9145),tones=['#ae7464','#ae7062','#975d52','#995e54','#b26d5b','#9c6257']
     for(let j=0;j<7;j++){
       const y=j*256/7
       for(let x=-42*rng();x<256;){
         const w=33+24*rng()
         c.beginPath()
         for(const [a,b] of [[2,6],[4,2],[w*.67,1],[w-4,2],[w-1,12],[w-2,31],[w-6,35],[6,34],[1,30]])
           c.lineTo(x+a,y+b+rng())
         c.closePath()
         c.fillStyle=tones[Math.floor(tones.length*rng())]
         c.fill()
         for(let m=0;m<85;m++){
           const l=x+3+(w-8)*rng(),v=y+3+29*rng()
           rect(m%3?'#7b413339':'#ffe6ca4a',l,v,.9+4*rng(),1+3*rng())
         }
         x+=w
       }
     }
   },
   laja(){
     bg('#afa498')
     const rng=random(657)
     for(let j=0;j<6;j++){
       const y=j*42.67
       for(let x=-44*rng();x<256;){
         const w=30+rng()*55,corner=2+7*rng(),v=rng()*3+1
         c.beginPath()
         for(const [a,b] of [[.7,6],[corner,v],[w*.67,1],[w-2,v],[w-.5,24],[w-corner,40],[8,41],[1,40-v]])c.lineTo(x+a,y+b)
         c.closePath()
         c.fillStyle=['#e9dfd0','#fbf3e7','#f9efe0','#e8ded3','#e6dacd'][Math.floor(rng()*5)]
         c.fill()
         line('#ffffff89',3,[x+2,y+7],[x+corner,y+v+2],[x+w-6,y+3])
         line('#7d6a5a51',2,[x+4,y+38],[x+w-corner-2,y+39],[x+w-2,y+26])
         x+=w
       }
     }
     wear(701,3600,'#957d642b')
   },
   crema(){
     bg('#434040')
     rect('#eee6d0',11,4,234,254)
     rect(white,15,7,229,248)
     for(const [a,b]of [[25,138],[151,241]]){
       rect('#bcb7aa',30,a,196,b-a)
       rect(cream,33,a+1,189,b-a-3)
       rect('#d6d3c4',45,a+6,166,b-a-11)
       rect('#fffdf3',48,a+7,159,b-a-14)
       line(white,4,[35,b-2],[223,b-2],[223,a+3])
     }
     circle(128,78,3.8,ink)
     rect('#aca89f',19,123,11,26)
     circle(24,128,6.1,'#716c5f')
     rect('#877356',25,125,34,4)
   },
   portada(){
     bg('#2e3030')
     for(let x=3;x<255;x+=16)rect('#594c40',x,0,14,256)
     for(let i=0;i<2;i++){
       const x=i*122+8
       rect('#241f1c',x,6,118,241)
       for(let j=0;j<5;j++)rect('#765a42',x+4,10+j*47,110,43)
       for(let j=0;j<5;j++)rect('#5f4939',x+10,16+j*47,98,31)
       circle(x+59,142,7,ink)
     }
   },
   feston(){
     rect(cream,0,0,256,91)
     for(let j=0;j<10;j++){
       const x=(j+.5)*25.6,r=11
       circle(x,94,r,cream);circle(x,94,r*.42,'#573826')
       line('#884321',2,[x-r,108],[x,134],[x+r,108])
     }
   },
   madera(){
     for(let i=0;i<=6;i++){
       const y=i*43
       rect('#f6f1e9',0,y-10,256,22);rect('#a68d7e',0,y+8,256,5)
     }
     for(let x=3;x<256;x+=125)rect(white,x,0,5,256)
   },
   escocia(){
     for(let k=0;k<8;k++){
       const x=k*32
       for(const s of [-1,1])line(white,3,[x+16,209],[x+16+s*13,136],[x+16,64])
       rect(white,x+15,0,2,256)
     }
     for(const h of [6,47,215,246])rect(white,0,h,256,6)
   },
   galon(){
     for(let i=0;i<256;i+=6)rect(i%4?'#dfdbd3':'#ffffff',i,0,6,256)
     for(const h of [0,205])rect('#40352d8f',0,h,256,7)
   }
 }
}
