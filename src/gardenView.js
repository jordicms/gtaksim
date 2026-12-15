import {ball,tube} from './art.js'
import {dist} from './geo.js'

const lime='#f9f4e3',metal='#47535a',stone='#dba672'
const hedge=['#656e31','#44632d','#517034','#44652f']
const bush=['#79944c','#638146','#587645','#718248']
// Drawn once with the ordinary plot furniture of each streaming tile.
// Signed u runs along the fence, negative v goes back into the garden.
export function gardenView(t,b,foliage,props,height,pool,forest){
 const {w,x,z,dx,dz,point,site,sign,order,seed}=t
 const angle=-Math.atan2(dz,dx),ground=height(x,z)
 const box=(c,u,y,v,width,h,d,roll=0)=>{
   const [px,pz]=point(u,v)
   b.block(c,px,ground+y,pz,width,h,d,angle,0,roll)
 }
 const plant=(color,u,y,v,width,h,d,shape=props.Seto)=>{
   const [px,pz]=point(u,v)
   if(pool(px,pz,width*.57))return
   foliage.add(shape,color,px,height(px,pz)+y,pz,width,h,d,angle)
 }
 const colom=site==='colom',comin=site==='comin',millars=site==='millars',yellow=site==='ochre'
 const tiles=site==='albocasser',tall=site==='quevedo',lattice=site==='benlliure'
 const white=site==='serrano'||millars||tall
 const face=colom?'#dcd9ce':yellow?'#dbb884':white?lime:lattice?'#e7c499':stone
 const h=colom?.54:yellow?1.32:lattice?1.05:millars?.49:comin?.67:.799
 const gate=w*sign*(yellow?.314:.235),size=yellow?1.38:1.027
 const top=yellow?1.834:colom?1.944:comin?1.73:millars?1.017:lattice?1.598:1.304
 const steel=yellow||colom?metal:site==='serrano'&&seed%3?'#896648':tiles?'#525555':lime
 const privacy=tall||tiles&&order%3!==0||comin&&seed%4!==1||site==='serrano'&&order%3!==0
 const shrub=(u,width,level)=>{
   box(hedge[seed%4],u,(level+.35)/2,-.357,width,level-.35,.538)
   const n=Math.ceil(width/.69)
   for(let j=0;j<n;j++){
     const a=u+width*((j+.5)/n-.5)
     plant(bush[(j+seed)%4],a,level-.153,-.351,.763,.473,.665)
     if((j+seed)%13===1)for(let k=0;k<8;k++){
       plant(k%3?'#ac3e63':'#d2638a',a+Math.cos(k*2)*.214,level+Math.sin(k*2)*.123,-.152+.13*Math.cos(k),.096,.076,.084,ball)
     }
   }
 }
 for(const s of [-1,1]){
   const end=s*w*.5,start=gate+s*size*.5,width=Math.abs(end-start),u=(end+start)*.5
   if(yellow&&s!==sign&&order===0){
     const n=3.63,v=end-s*(n*.5+.38)
     box(metal,v,.812,0,n,1.827,.112)
     for(let j=0;j<20;j++)box('#657076',v-n*.475+j*n*.05,.823,.068,.018,1.647,.016)
     for(const k of [-1,1])box(face,v+k*n*.5,.858,0,.225,1.939,.27)
     box(face,(v-s*n*.5+start)*.5,.75,0,width-n-.338,2.067,.18)
     box(metal,v,1.734,0,n,.061,.163)
     continue
   }
   box(face,u,h*.5-.122,0,width+.009,h+.244,.204)
   box(colom?'#d9d4c8':lime,u,h+.023,.005,width+.016,.072,.237)
   if(comin||tiles){
     for(let v=.154;v<h-.054;v+=.159)box('#bb8759',u,v,.104,width,.014,.013)
   }
   if(colom){
     box('#254039',u,1.226,0,width,1.311,.088)
     box('#babbb3',u,1.915,0,width,.067,.117)
     const n=Math.ceil(width/1.94)
     for(let j=0;j<n;j++)box('#b7bab1',start+s*width*j/n,1.214,.062,.047,1.398,.051)
     for(let j=1;j<=6;j++)box('#51655c',u,.579+j*.18,.047,width,.013,.008)
     if(order%5===1)shrub(u,width*.849,2.1)
   }else if(comin||tiles||yellow){
     const shade=yellow?metal:comin?'#3e4e41':'#ece4d6'
     box(shade,u,h+.192,0,width,.282,.088)
     box(yellow?metal:lime,u,h+.354,0,width,.047,.107)
     if(tiles)for(let k=0;k<3;k++)box('#c2b9a2',u,h+.13+k*.077,.055,width,.012,.024)
     if(comin&&!privacy&&order%2===0){
       box('#e9e9df',u,h+.653,-.059,width,.638,.093)
       for(let j=0;j<5;j++)box('#c7cac4',u,h+.384+j*.12,.008,width,.014,.052)
     }
   }else{
     box(lime,u,h+.465,0,width,.084,.183)
     const n=Math.ceil(width/(millars?.216:.313))
     for(let j=0;j<n;j++){
       const a=start+s*width*(j+.5)/n
       if(lattice||site==='serrano'){
         for(const d of [-1,1])box(lime,a,h+.225,0,.048,.482,.082,d*.606)
       }else box(lime,a,h+.237,0,.081,.423,.111)
     }
   }
   if(privacy)shrub(u,width*.961,tall?1.886:1.63+(order%4)*.123)
   if(!colom){
     const pillar=tiles?'#b46e49':yellow?face:lime
     box(pillar,start,top*.5,0,.188,top+.138,.255)
     box(lime,start,top+.076,0,.227,.075,.297)
   }
 }
 if(yellow)for(const s of [-1,1])box(face,s*(w*.5-.135),.727,0,.316,2.133,.268)
 box(face,gate,-.093,0,size+.071,.357,.236)
 // The gate is solid in the movement model. No house numbers, plates or
 // private vehicle details are propagated to these plots.
 box(steel,gate,.263,0,size,.549,.105)
 for(const s of [-1,1])box(steel,gate+s*size*.465,top*.5,0,.068,top,.106)
 if(colom||comin||lattice||yellow){
   box(colom?'#303b3b':steel,gate,top*.5,-.016,size-.066,top,.063)
   const n=colom?12:8
   for(let j=0;j<n;j++)box(colom?'#abb1ae':yellow?'#858b90':'#878984',gate,.546+j*(top-.536)/n,.031,size-.097,.019,.016)
 }else{
   for(let i=0;i<8;i++)box(steel,gate+size*(i/8-.432),top*.5,0,.049,top,.059)
 }
 box(steel,gate,top,0,size,.054,.098)
 box('#c1b489',gate+size*.327,.823,.109,.106,.039,.096)
 // Vary the garden behind the screen without planting over a pool.
 const offset=-sign*w*.29
 if(site==='benlliure'||millars&&order%2===0){
   const h=(lattice?3.82:2.47)*(.76+.136*(seed%4))
   for(let k=0;k<4;k++){
     const len=h*(1-k*.18),u=offset+(k%2?1:-1)*k*.176
     plant(k%2?'#4a652f':'#627341',u,len/2,-1.13,.117,len,.117,tube)
     plant('#637741',u,len,-1.13,.118,.185,.118,ball)
     for(const du of [-.079,.024])plant('#8b984b',u+du,len/2,-1.026,.018,len,.022,tube)
   }
 }else if(comin&&(t.index<1440?order%2===0:order%4===0)){
   const [px,pz]=point(offset,-1.461)
   forest.add(px,height(px,pz)-.06,pz,4.27+(order%3)*.214,'orchard',.773)
 }else if(!colom&&(seed%3!==1||tiles||yellow)){
   if(tiles||yellow||tall){
     const [px,pz]=point(offset,-1.38)
     if(!pool(px,pz,.648))forest.add(px,height(px,pz)-.051,pz,3.54+(seed%4)*.26,'cypress',.79)
   }
   plant('#58753b',offset,.936,-1.161,1.45,1.98,1.337)
   plant(bush[order%4],offset+.288,1.643,-1.127,.864,.938,.878)
 }
 if(colom){
   // The wide footway has bands of red and cream paving at each gate.
   const run=4.273
   const rise=height(...t.right)-height(...t.left)
   const grade=Math.atan2(rise,w)
   const [px,pz]=point(0,run)
   const tilt=-Math.atan2(height(px,pz)-ground,run)
   const paver=(u,width,shade,lift)=>{
     const [a,c]=point(u,run*.5)
     b.block(shade,a,height(a,c)+lift-.19,c,width,.38,run+.063,angle,tilt,grade)
   }
   paver(0,w+.089,'#e1d1b3',-.045)
   for(const side of [-1,1])paver(gate+side*.748,.428,'#bc7e5d',-.038)
 }
 if(site==='serrano'||millars){
   // A narrow exterior stair up to the porch or the upper gallery.
   const run=Math.min(5.62,Math.min(dist(t.a,t.left),dist(t.b,t.right))-.53)
   const n=millars?17:6,step=millars?.19:.134
   const x=millars?sign*(w*.5-.74):gate
   for(let i=0;i<n;i++){
     const y=step*(i+1),d=run/n
     box(lime,x,y*.5-.1,-.28-d*(i+.5),1.032,y+.2,d+.015)
     box('#c7a079',x,y,-.28-d*(i+.5),1.05,.048,d+.025)
     if(millars&&i%2===0)for(const s of [-1,1])box(lime,x+s*.496,y+.39,-.28-d*(i+.5),.05,.875,.048)
   }
   if(millars)for(const s of [-1,1]){
     const [p,q]=point(x+s*.496,-run/2-.28)
     b.block(lime,p,ground+.91+n*step*.5,q,.069,.058,Math.hypot(run,n*step),angle,Math.atan2(n*step,run))
   }else box(lime,0,.381,-run-.524,w-.098,.782,.914)
 }
}
