import {box,tube,texture} from '../art.js'
import {random} from '../geo.js'

// Shared, original small repeats for the parts of private fences that
// need holes or texture. Painted onto ONE surface per streaming cell.
const patterns=['cipres','alambre','esparto','lamasBlancas','brezo','ceramica','tosca','hojas',
 'cana','aros','brotes','viejo','rustico','simple','puntas','cuarteron']
let sheet
export function gardenSheet(){
 if(sheet)return sheet
 sheet=texture(ctx=>{
   let rng=random(32498)
   const ink=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
   function line(c,w,x,y,u,v){
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v)
     ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
   }
   function curve(c,w,x,y,r){
     ctx.beginPath();ctx.arc(x,y,r,Math.PI,Math.PI*2);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()
   }
   function leaf(x,y,dx,dy,w,c){
     ctx.beginPath();ctx.moveTo(x,y)
     ctx.lineTo(x+dx*.5-w*dy,y+dy*.5+w*dx)
     ctx.lineTo(x+dx,y+dy);ctx.lineTo(x+dx*.5+w*dy,y+dy*.5-w*dx)
     ctx.fillStyle=c;ctx.fill()
   }
   const choice=list=>list[Math.floor(rng()*list.length)]
   const swatch=c=>ink(c,-6,-6,268,268)
   const grey=t=>'rgb('+[t,t,t].join(',')+')'
   function grains(n){
     for(let i=0;i<n;i++)ink(rng()<.36?'#36281b1b':'#ffffff21',rng()*256,rng()*256,2,1.43)
   }
   for(const [j,name] of patterns.entries()){
     ctx.save();ctx.translate(j%4*256+4,Math.floor(j/4)*256+4);ctx.scale(248/256,248/256)
     ctx.beginPath();ctx.rect(-3,-3,262,262);ctx.clip()
     if(name==='cipres'){
       swatch('#415430')
       for(let n=0;n<1150;n++){
         const x=rng()*273-10,y=rng()*296-16,h=19*rng()+5
         const light=165+rng()*90
         for(let m=0;m<14;m++){
           const p=m/14,s=m%2?-1:1,l=light*(.72+.25*rng())
           leaf(x+(p-.5)*5,y-p*h,rng()*s*6,-rng()*8-3.1,.221,
             'rgb('+[l*.599,l*.706,l*.463].join(',')+')')
         }
       }
       grains(2700)
     }else if(name==='alambre'){
       for(const [x0,step,width]of [[0,8,1.52],[132,15,.742]]){
         ctx.save();ctx.translate(x0,0);ctx.scale(.478,1)
         ctx.beginPath();ctx.rect(-2,-4,260,264);ctx.clip()
         for(let x=-32;x<536;x+=step){
           line('#ffffff',width,x,0,x-256,256);line('#dedede',width,x-256,0,x,256)
         }
         ctx.restore()
       }
     }else if(name==='esparto'){
       swatch('#88847e')
       for(let x=-2;x<260;x+=3.05){
         let dx=2*rng()-1
         line(grey(119+rng()*106),2.72,x+dx,0,x-dx,256)
         for(let y=0;y<256;y+=18)ink('#2a1c1763',x,y+rng()*13,1.91,rng()*15)
       }
       for(const y of [11,79,148,220])ink('#2e272473',0,y,256,2.4)
       ctx.clearRect(-3,-3,262,134)
       rosettes(ctx,line,ink)
     }else if(name==='brotes'){
       // Transparent hand-drawn sprays. The branchlets fork towards
       // the tip. Several overlapping sprays break a clipped silhouette.
       const r=random(51300)
       function twig(x,y,u,v,size,value){
         line('#647541',Math.max(1,size*.041),x,y,u,v)
         const n=Math.floor(size*.47)
         const dx=u-x,dy=v-y,len=Math.hypot(dx,dy)
         for(let j=0;j<n;j++){
           const p=j/n,side=j%2?1:-1
           const d=Math.min(19,len*(.26+r()*.13))*(1-p*.642)
           const vx=(dx-side*.583*dy)*d/len,vy=(dy+side*.583*dx)*d/len
           const ox=x+dx*p,oy=y+dy*p
           const a=value*(.54+r()*.512+.106*p)
           const c=k=>'rgb('+[a*.566*k,a*.662*k,a*.411*k].join(',')+')'
           leaf(ox,oy,vx,vy,.329,c(.916))
           leaf(ox,oy-.842,vx*.83,vy*1.04,.186,c(1.149))
         }
       }
       for(let stem=0;stem<17;stem++){
         const x=115+r()*26,y=258,u=28+r()*200,v=16+r()*38+Math.abs(u-128)*.534
         const light=145+r()*84
         line('#493e23',2.4,x,y,u,v)
         for(let j=0;j<20;j++){
           const p=j*.049,s=j%2?1:-1
           const ox=x+(u-x)*p,oy=y+(v-y)*p,d=(1-p*.79)*(.672+r()*.45)
           twig(ox,oy,ox+s*(24+r()*40)*d,oy-(34+r()*39)*d,44*d,light*(.74+.28*p))
         }
         twig(u+(x-u)*.3,v+(y-v)*.3,u,v,61,light)
       }
     }else if(name==='lamasBlancas'){
       for(let y=0;y<256;y+=16){
         ink('#7c7165',0,y-.2,256,1.66)
         ink('#d9d5cf',0,y+1.5,256,13.3);ink('#fffef6',0,y+3.1,256,1.6)
         ink('#797470',0,y+14,256,.88)
       }
       if(name==='lamasBlancas'){
         ink('#e9e9df',0,0,9,256);ink('#655c56',9,0,2,256);ink('#fffef6',2,0,1.66,256)
       }
     }else if(name==='brezo'){
       swatch('#8b8b8b')
       for(let i=0;i<256;i+=4){
         ink('#e2e2e2',0,i,256,1.27)
         ink('#4a4b4d',i,0,1.67,256);ink('#86868a',i+2.7,0,1.33,256)
       }
     }else if(name==='ceramica'){
       swatch('#897567')
       for(let y=-1;y<9;y++)for(let x=-1;x<9;x++){
         ink(choice(['#c48f6d','#deb38e','#d1a283','#b99270','#cf9f7d']),32*x+.6,32*y+.6,30.9,30.9)
         ink('#fff9dc6e',32*x+1,32*y+1,30.1,.737)
       }
       grains(3900)
     }else if(name==='tosca'){
       // Irregular limestone bond. Clip every stone against the
       // perpendicular bisectors of its neighbours before insetting.
       swatch('#b6a48b')
       const seeds=[]
       for(let i=-1;i<5;i++)for(let j=-1;j<6;j++)
         seeds.push([(i+rng()*.91)*67,(j+rng()*.93)*51])
       for(const [x,y] of seeds){
         let p=[[-105,-97],[105,-97],[105,97],[-105,97]]
         for(const [u,v]of seeds){
           const a=u-x,b=v-y,k=(a*a+b*b)*.5
           if(!k||k>12900)continue
           const out=[]
           for(const [i,[l,m]]of p.entries()){
             const [r,t]=p[(i+1)%p.length]
             const d=l*a+m*b-k,e=r*a+t*b-k
             if(d<=0)out.push([l,m])
             if((d<=0)!==(e<=0))out.push([l+(r-l)*d/(d-e),m+(t-m)*d/(d-e)])
           }
           p=out
         }
         ctx.beginPath()
         for(const [i,[u,v]] of p.entries()){
           const [a,b]=p[(i+1)%p.length]
           ctx.lineTo(x+.784*u+.147*a,y+.784*v+.147*b)
           ctx.lineTo(x+.195*u+.72*a,y+.195*v+.72*b)
         }
         ctx.closePath();ctx.fillStyle=grey(191+rng()*60);ctx.fill()
         ctx.strokeStyle='#735b463a';ctx.lineWidth=1.61;ctx.stroke()
       }
       grains(4271)
     }else if(name==='rustico'){
       swatch('#998c77')
       for(let y=-42;y<306;y+=42){
         let x=-71*rng()
         while(x<264){
           const w=46+39*rng(),v=rng()*5
           ctx.beginPath();ctx.moveTo(x+1,y+10)
           for(const [a,b] of [[7,6],[w-14,3],[w-4,9],[w-1,27],[w-9,43],[12,39],[3,33]])ctx.lineTo(x+a,y+b+v)
           ctx.closePath()
           ctx.fillStyle=grey(190+rng()*54);ctx.fill()
           ctx.strokeStyle='#4b433643';ctx.lineWidth=2;ctx.stroke()
           x+=w
         }
       }
       grains(2100)
     }else if(name==='hojas'){
       line('#635042',7,117,274,137,19)
       for(let i=0;i<154;i++){
         const y=rng()*251+12,x=137-y*.08,l=(.4+rng())*(.355*y+14)*(i%2?1:-1)
         const top=y-21-rng()*21
         line('#585144',1.8,x,y,x+l,top)
         for(let j=0;j<7;j++){
           const f=j/7,c=choice(['#4c764c','#7b8d5f','#64846d','#82a26a','#365746'])
           leaf(x+l*f,y+(top-y)*f,l*.18+(j%2?6:-4),-12-rng()*14,.166,c)
         }
       }
     }else if(name==='cana'){
       swatch('#574539')
       for(let x=0;x<256;x+=8){
         const y=rng()*240
         ink(grey(rng()*53+191),x,-4,7.3,264);ink('#ffffff41',x+2,0,1.6,256)
         ink('#65452967',x,y,7.3,2)
       }
       // The reeds repeat vertically. Use the other half of the same
       // tile for three different moulded concrete blocks on Escoin.
       ctx.clearRect(-3,-3,262,134)
       breezeblocks(ctx,line,ink)
     }else if(name==='aros'){
       ctx.save();ctx.scale(.474,1)
       for(let x=0;x<256;x+=42.66667){
         curve('#ffffff',3.65,x+21.33,26,21.33);ink('#efefef',x-1,26,3.8,201)
         line('#fcfcfc',3,x-1,226,x+41,256);line('#dfdfdf',3,x+41,226,x-1,256)
       }
       for(const y of [0,31,223,252])ink('#ffffff',0,y,256,4.3)
       ctx.restore()
       // Cast concrete loop. Alternate the small top plugs with the
       // inverted, tapered hearts, leaving the space between them open.
       ctx.save();ctx.translate(133,0)
       for(let j=0;j<3;j++){
         const x=21+42*j
         for(const s of [-1,1]){
           ctx.beginPath();ctx.moveTo(x,245)
           ctx.bezierCurveTo(x+s*4,213,x+s*18,125,x+s*17,78)
           ctx.bezierCurveTo(x+s*16,31,x+s*3,40,x+s*2,71)
           ctx.lineTo(x,85)
           ctx.strokeStyle='#fffef6';ctx.lineWidth=7;ctx.stroke()
           line('#eeeadd',5,x,0,x+s*18,34)
           line('#ecede6',6,x+s*18,33,x+s*2,39)
         }
         ink('#fcfbf2',x-11,231,22,25)
         ink('#fff9eb',x-3,69,6,54)
       }
       for(const y of [0,248])ink('#fcfbf3',0,y,129,9)
       ctx.restore()
     }else if(name==='viejo'){
       swatch('#fbf8f2');grains(5310)
       for(let j=0;j<79;j++){
         const x=rng()*256,y=256-rng()**4*155,b=rng()*19+4
         for(let k=0;k<11;k++)ink('#5547372d',x+rng()*b,y+rng()*b*.526,rng()*7,rng()*6)
       }
     }else if(name==='simple'){
       for(let x=0;x<126;x+=8)ink('#ffffff',x-.76,0,1.58,256)
       // Small sprays for flowering climbers. The green shoots and
       // the bracts share geometry, but use different ink and scale.
       ctx.save();ctx.translate(134,3);ctx.scale(.452,.972)
       for(let n=0;n<21;n++){
         const a=rng()*6.28,r=52+rng()*49
         const x=125+r*Math.sin(a),y=125+r*Math.cos(a)
         line('#887854',3,126,150,x,y)
         for(let m=0;m<8;m++){
           const p=m/9
           leaf(x+(126-x)*p,y+(150-y)*p,Math.sin(m*7.89)*31,-14-rng()*24,.316,grey(90+70*rng()))
         }
         for(let m=0;m<17;m++){
           const l=x+rng()*34-17,t=y+rng()*37-17
           for(let k=0;k<3;k++){
             const b=k*2.094+m
             leaf(l,t,Math.cos(b)*14,Math.sin(b)*14,.46,grey(143+rng()*112))
           }
         }
       }
       ctx.restore()
     }else if(name==='puntas'){
       ctx.save();ctx.scale(.474,1)
       for(let x=0;x<=256;x+=24){
         ink('#ffffff',x,25,4,236);leaf(x+2,43,0,-42,.184,'#fffefe')
       }
       ink('#ffffff',0,51,256,6);ink('#f9fffd',0,243,256,6)
       ctx.restore()
       // Open concrete blocks at the tennis court. The two half ovals
       // in the top and bottom courses interlock across the joints.
       ctx.save()
       ctx.beginPath();ctx.rect(129,0,127,256);ctx.clip()
       ink('#fffef6',128,0,128,256)
       for(let i=0;i<2;i++)for(let j=0;j<=3;j++){
         const x=161+63*i,y=j*256/3
         ctx.strokeStyle='#c1bfbe';ctx.lineWidth=7
         ctx.beginPath();ctx.roundRect(x-23,y-21,46,46,18);ctx.stroke()
         ctx.clearRect(x-18,y-19,36,39)
         ctx.save();ctx.globalCompositeOperation='destination-out'
         ctx.fillStyle='#000';ctx.fill()
         ctx.translate(x-32,y+42.667);ctx.rotate(.7854)
         ctx.fillRect(-6,-6,12,12)
         ctx.restore()
       }
       ctx.restore()
     }else{
       ctx.save();ctx.scale(.474,1)
       swatch('#8c8a83')
       for(let i=0;i<3;i++)for(let j=0;j<2;j++){
         const x=i*82+12,y=j*121+14
         ink('#ffffff',x,y,69,105);ink('#7a7370',x+3,y+3,64,100)
         ink('#b3b0aa',x+9,y+8,54,94)
       }
       ctx.restore()
       // Perforated sheet for the four framed panels in Joaquín Ibáñez.
       for(let i=0;i<15;i++)for(let j=0;j<17;j++){
         const x=132+i*8.46,y=j*8.46
         ink('#efeee9',x,y,8.57,5.45);ink('#d8d6cf',x,y+5.45,5.38,3.04)
         ink('#999587',x+5.4,y+5.2,3.03,.96)
       }
       // Offset horizontal voids, like those enclosing the pool at no. 16.
       // Four rows in one tile avoid modelling hundreds of tiny soffits.
       ink('#fff9ec',129,149,127,107)
       for(let j=0;j<4;j++)for(let i=0;i<3;i++){
         const x=130+42*i+(j%2?17:0),y=153+j*25
         ink('#9b8f80',x,y,24,10)
         ctx.clearRect(x+2,y+2,21,8)
       }
     }
     ctx.restore()
   }
 },1024)
 sheet.name='Brisa · cerramientos y jardines'
 return sheet
}
// The opposite sides of Rafael Gil pair different castings and pigments.
// In particular F1159 has a plus-shaped void. The Escoin cross is diagonal.
const moulds=['cuatrifolio','suma','ondas','palmetas']
function rosettes(ctx,line,ink){
 const stone='#fffcf6'
 for(const [k,name]of moulds.entries()){
   const n=k===3?5:4,h=120/n,w=28
   for(let j=0;j<n;j++)for(let i=0;i<2;i++){
     ctx.save();ctx.translate(1+64*k+i*w,1+j*h);ctx.scale(w/32,h/32)
     ctx.beginPath();ctx.rect(-.1,-.1,32.2,32.2);ctx.clip()
     if(name==='suma'){
       ink(stone,0,0,32,32)
       ctx.clearRect(10,4,12,24)
       ctx.clearRect(4,10,24,12)
       ink('#c7bdb5',4,8,7,2);ink('#c7bdb5',10,2,12,2);ink('#c7bdb5',22,8,7,2)
     }else if(name==='cuatrifolio'){
       for(let s=0;s<4;s++){
         ctx.beginPath();ctx.arc(16,8.75,5.87,Math.PI,2*Math.PI)
         ctx.strokeStyle=stone;ctx.lineWidth=4.7;ctx.stroke()
         line(stone,4.9,0,0,11.3,11.3)
         ink('#e9e3da',6,11.3,1.9,3.8)
         ctx.translate(32,0);ctx.rotate(Math.PI*.5)
       }
     }else if(name==='ondas'){
       ink(stone,0,0,32,32)
       ctx.globalCompositeOperation='destination-out'
       for(const s of [-1,1]){
         ctx.beginPath()
         ctx.moveTo(2,16-s*3.1)
         ctx.quadraticCurveTo(16,16+s*4.6,30,16-s*3.1)
         ctx.lineTo(30,16+s*3.8)
         ctx.quadraticCurveTo(16,16+s*14.9,2,16+s*3.8)
         ctx.fillStyle=stone;ctx.fill()
         ctx.beginPath()
         ctx.moveTo(2,16+s*9.1);ctx.lineTo(2,16+s*14);ctx.lineTo(13,16+s*14);ctx.fill()
         ctx.beginPath()
         ctx.moveTo(30,16+s*9.1);ctx.lineTo(30,16+s*14);ctx.lineTo(19,16+s*14);ctx.fill()
       }
     }else{
       for(let s=0;s<4;s++){
         ctx.beginPath();ctx.arc(16,-.6,15.2,.03,Math.PI-.03)
         ctx.strokeStyle=stone;ctx.lineWidth=4;ctx.stroke()
         line(stone,3.3,16,0,16,9)
         ctx.translate(32,0);ctx.rotate(Math.PI*.5)
       }
     }
     if(k!==2){
       ink(stone,0,0,32,1.26);ink(stone,0,30.74,32,1.26)
       ink(stone,0,0,1.31,32);ink('#ebe7dd',30.69,0,1.31,32)
     }
     ctx.restore()
   }
 }
}
const lattice=['aspas','entrelazo','cruces']
function breezeblocks(ctx,line,ink){
 const white='#fffef9',shade='#c6beb1'
 for(const [k,name]of lattice.entries()){
   const n=k===1?4:3,w=39,h=121/n
   for(let j=0;j<n;j++)for(let i=0;i<2;i++){
     const x=1+86*k+i*w,y=1+j*h
     ctx.save();ctx.translate(x,y);ctx.scale(w/40,h/40)
     ink(shade,0,0,40,4);ink(shade,0,0,3.8,40)
     ink(white,0,0,40,2.1);ink(white,0,0,2.1,40)
     ink(white,37.9,0,2.1,40);ink(white,0,37.9,40,2.1)
     if(name==='aspas'){
       for(let corner=0;corner<4;corner++){
         ctx.beginPath();ctx.arc((corner&1)*40,(corner>>1)*40,18.86,0,2*Math.PI)
         ctx.strokeStyle=white;ctx.lineWidth=3.14;ctx.stroke()
       }
       for(const y of [0,40])line(white,4,0,y,40,40-y)
     }else if(name==='entrelazo'){
       for(let j=0;j<2;j++){
         // Two interlocking parts, straight slot in one half, round
         // aperture open to the opposite side in the other half.
         ink(white,0,0,6.23,40)
         ink(white,5,0,20,3.98)
         ink(white,4,16,19,4.52)
         ctx.beginPath();ctx.arc(21.3,18.3,9.78,-Math.PI*.476,.05)
         ctx.strokeStyle=white;ctx.lineWidth=4.78;ctx.stroke()
         ink(white,28.72,15.73,4.867,17.277)
         ctx.translate(40,40);ctx.rotate(Math.PI)
       }
     }else{
       ink(white,0,0,40,40)
       ctx.globalCompositeOperation='destination-out'
       ctx.lineCap='round'
       for(const y of [10.5,29.5])line('#ffffff',10.7,10.5,y,29.5,40-y)
     }
     ctx.restore()
   }
 }
}
export function gardenTile(sheet,name,a,b,c,d,shade='#ffffff',crop){
 const rings=name==='anillasB4'
 if(rings)name='aros'
 const slots=name==='aparejo'
 if(slots)name='perforada'
 // The square garden grille uses the same cut-out for the uprights
 // and the rails. No new tile or material for the Las Vegas corner.
 if(name==='cuadricula'){
   gardenTile(sheet,'simple',d,a,b,c,shade)
   return gardenTile(sheet,'simple',a,b,c,d,shade)
 }
 if(name==='nervios')return gardenTile(sheet,'lamasBlancas',d,a,b,c,shade)
 const mould=moulds.indexOf(name)
 if(mould>=0)name='esparto'
 const k=name==='aspaDoble'?0:lattice.indexOf(name)
 const i=patterns.indexOf(k>=0?'cana':name==='tenis'?'alambre':name==='ovalos'?'puntas':name==='corazones'?'aros':name==='flores'?'simple':name==='perforada'?'cuarteron':name)
 if(i<0)return false
 let x=(i%4*256+5.25)/1024,y=1-(Math.floor(i/4)*256+250.75)/1024
 let l=name==='tenis'||name==='ovalos'||name==='corazones'||name==='flores'||name==='perforada'?x+128/1024:x
 let u=x+(name==='alambre'||name==='puntas'||name==='aros'||name==='simple'||name==='cuarteron'?118:245.5)/1024,v=y+245.5/1024
 if(rings)y=v-43/1024
 if(slots)v=y+97/1024
 else if(name==='perforada')y=v-128/1024
 if(name==='cana'||name==='esparto'&&mould<0)v=y+116/1024
 if(mould>=0){
   l=x+64*mould*(248/256)/1024;u=l+53/1024
   y=v-115.6/1024
 }
 if(k>=0){
   l=x+86*k*(248/256)/1024;u=l+74.4/1024
   y=v-(name==='aspaDoble'?77.6:116.4)/1024
 }
 // Partial repeats keep a uniform stone size on a raking coping.
 if(crop){
   const [s,t,h,k]=crop,w=u-l,z=v-y
   sheet.tri(a,b,c,shade,[[l+s*w,y],[l+t*w,y],[l+t*w,y+k*z]])
   sheet.tri(a,c,d,shade,[[l+s*w,y],[l+t*w,y+k*z],[l+s*w,y+h*z]])
   return true
 }
 sheet.tri(a,b,c,shade,[[l,y],[u,y],[u,v]])
 sheet.tri(a,c,d,shade,[[l,y],[u,v],[l,v]])
 return true
}

// Tiered habit of the tall conifers above the two gates. Needles are
// cutouts laid on the ribs, not a single plane aimed at the viewer.
export function araucaria({b,trim,garden,height},x,z,h,width,seed){
 const y=height(x,z)-.29
 const rng=random(seed)
 const wood='#73634f',pale='#eff4e0'
 const levels=Math.min(14,Math.max(7,Math.round(h/1.372)))
 b.add(tube,wood,x,y+h*.306,z,.152,h*.615,.152)
 b.add(tube,wood,x,y+h*.805,z,.097,h*.395,.097)
 for(let i=0;i<levels;i++){
   const k=i/(levels-1),base=y+h*(.243+k*.73)
   const count=7-i%3
   for(let j=0;j<count;j++){
     const a=2*Math.PI*j/count+i*1.186+rng()*.483
     const r=width*(1-.781*k)*(.731+rng()*.386),up=r*(.011+k*.259+rng()*.085)
     const p=(u,v,t)=>[x+Math.sin(a)*u+Math.cos(a)*v,base+t,z+Math.cos(a)*u-Math.sin(a)*v]
     const c=[pale,'#dfecde','#c7e8d0','#fffde3'][(j+i)%4]
     trim.add(box,wood,...p(r*.469,0,up*.284),.057,.059,r*.94,a,-Math.atan2(up*.64,r))
     const cut=(w,t)=>gardenTile(garden,'hojas',p(.065,-w,-t),p(.065,w,t),
       p(r+.159,w*.661,t+up),p(r+.159,-w*.661,up-t),c)
     cut(r*.25,.042)
     cut(.079,r*.108)
   }
 }
}
