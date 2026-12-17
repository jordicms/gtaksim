import * as T from 'three'
import {random} from '../../geo.js'
import {box,painting} from '../../art.js'
import {sandHeight,seaSide} from './layout.js'

// Small, shared details make scale readable across the three views.
export function details(scene,b,layout){
 const rng=random(8272)
 const {add,rod,cube,orb}=b
 const porcelain='#fff5dd',ceramic='#2a6a72',sand='#e2c197',orange='#d96f2a'
 const cup=new T.CylinderGeometry(.044,.033,.076,12)
 const handle=new T.TorusGeometry(.022,.005,5,10)
 const glass=new T.MeshPhysicalMaterial({color:'#bee6e4',roughness:.13,transparent:true,
   opacity:.43,depthWrite:false,metalness:.18})
 const shade=new T.CylinderGeometry(.036,.024,.094,12)
 for(const {x,z,index} of layout.tables){
   const order=index%3
   const c=order===0?ceramic:porcelain
   const y=.776
   for(const k of [-1,1]){
     const v=x+(.5-rng())*.17,u=z+k*(.16+rng()*.048)
     if(order===1&&k===1){
       rod(orange,v,y+.059,u,.034,.116,.034)
       add(shade,0xffffff,v,y+.07,u,1.21,1.47,1.21,0,0,0,glass)
       rod('#d9b05a',v,y+.145,u,.003,.156,.003,0,0,.146)
       continue
     }
     rod(c,v,y+.007,u,.077,.014,.077)
     add(cup,c,v,y+.055,u,1,1,1)
     rod('#6a341b',v,y+.094,u,.036,.005,.036)
     add(handle,c,v+.046,y+.054,u,1,1,1)
     cube('#b3bab9',v-.069,y+.016,u,.023,.005,.105,.18)
   }
   if(index%2===0){
     cube('#375f5e',x-.19,y+.007,z,.123,.012,.178,.14)
     cube(sand,x-.185,y+.014,z,.104,.003,.155,.14)
   }else{
     add(shade,ceramic,x-.16,y+.047,z,1.4,1,1.4)
     for(let j=0;j<5;j++){
       const angle=j*2.39
       const u=x-.16+.043*Math.cos(angle),v=z+.043*Math.sin(angle)
       rod('#49622e',u,y+.124,v,.003,.15,.003)
       orb(j%2?'#dc5c64':porcelain,u,y+.211+rng()*.027,v,.034,.026,.031)
     }
   }
 }
 // A lean-to menu written for this test set. It has no POI or business id.
 const menu=new T.Group()
 for(const k of [-1,1]){
   const panel=new T.Mesh(new T.BoxGeometry(.61,1.18,.047),new T.MeshStandardMaterial({color:'#9c6945'}))
   panel.position.set(0,.582,k*.149)
   panel.rotation.x=-k*.237;panel.castShadow=true
   menu.add(panel)
 }
 painting(menu,(c,w,h)=>{
   c.fillStyle='#153e38';c.fillRect(0,0,w,h)
   c.strokeStyle='#e3ae70';c.lineWidth=5;c.strokeRect(17,17,w-34,h-34)
   c.textAlign='center';c.fillStyle='#f9ebcf'
   c.font='italic 65px Georgia';c.fillText('La Brisa',w/2,125,w*.88)
   for(let j=0;j<3;j++){
     const y=275+j*125
     c.fillStyle='#f6d9a6';c.font='bold 34px Avenir Next, sans-serif'
     c.fillText(['CAFÈ','ORXATA','GELATS'][j],w/2,y)
     c.fillStyle='#aecdb8';c.font='26px Georgia'
     c.fillText(['del matí','i fartons','artesans'][j],w/2,y+39)
   }
   for(let j=0;j<3;j++){
     c.beginPath()
     for(let i=0;i<122;i++)c.lineTo(w/2-60+i,h-124+j*15+7*Math.sin(i*.091))
     c.stroke()
   }
 },[0,.175,0],.581,.524,.879,480)
 menu.children.at(-1).rotation.x=-.237
 menu.rotation.y=1.052;menu.position.set(-2.87,0,5.05);scene.add(menu)
 const colors=['#cd6749','#358180','#d79438','#285779']
 for(const [i,[x,z,a]] of layout.towels.entries()){
   if(i%4===0)continue
   const index=(i+1)%4
   const dir=Math.cos(a),side=Math.sin(a)
   const top=sandHeight(x)+.364
   const place=(c,at,len,y)=>add(box,c,x+at*side,y-.03*at,z+at*dir,.49,.008,len,a,.03)
   place(colors[index],.259,.75,top)
   for(const v of [.485,.554])place(porcelain,v,.021,top+.005)
 }
 for(const z of [-7.68,7.68]){
   const x=5.13,v=z+1.23
   rod('#9f7d54',x,.663,v,.048,1.57,.048)
   const buoy=new T.TorusGeometry(.257,.071,7,28)
   add(buoy,'#cc4e2e',x,.91,v+.05,1,1,1)
   for(const k of [-1,1]){
     cube(porcelain,x+k*.259,.91,v+.05,.143,.11,.14)
     cube(porcelain,x,.91+k*.259,v+.05,.113,.141,.142)
   }
   cube('#174e70',x,1.421,v+.071,.743,.25,.043)
   for(let i=0;i<12;i++){
     const a=i/11
     cube('#f9efcb',x+.051*i-.287,1.39+.015*Math.sin(a*14),v+.099,.053,.027,.014)
   }
 }
 for(const z of [-28,-31,17.74]){
   for(let i=0;i<6;i++)b.add(bushLeaf(),i%2?'#71995e':'#467961',-6+Math.sin(z+i)*.37,
     .35,z+Math.cos(i)*.56,1,1,1,i*2.34,0,seaSide*.25+rng())
 }
}

let leaf
function bushLeaf(){
 if(!leaf)leaf=new T.ConeGeometry(.108,.79,5)
 return leaf
}
