import * as T from 'three'
import {Surface,texture} from '../art.js'
import {move} from '../geo.js'
import {phase} from './semaforos.js'

const faces=['cross','stop','access','closed','bus','parking','slow','end','round','left','centre','triangle','noLeft','straight','priority']
const white='#fffdf1',red='#c72327',blue='#14569a'
const small=['limit30','limit50','noParking','noPassing','limit80']
const iconSize=256/small.length
// Cuatro recuadros en el antiguo dorso del aviso ciclista.
// El dorso ya existe invertido en el ceda. Se conserva la resolución
// de las demás señales y se utiliza la misma textura de 1024 px.
const branch=['limit60','limit40','rightBend','exitPanel']
function drawSigns(c){
 function disk(r,ink){
   c.fillStyle=ink;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill()
 }
 function polygon(n,r,ink,start){
   c.beginPath()
   for(let i=0;i<n;i++)c.lineTo(r*Math.cos(start+i*2*Math.PI/n),r*Math.sin(start+i*2*Math.PI/n))
   c.closePath();c.fillStyle=ink;c.fill()
 }
 function rect(x,y,w,h,ink){c.fillStyle=ink;c.fillRect(x,y,w,h)}
 function caption(t,size,y,ink){
   c.font='900 '+size+'px Arial';c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle'
   c.fillText(t,0,y,186)
 }
 for(let i=0;i<faces.length+6+small.length;i++){
   c.save()
   const rev=i-faces.length
   // Dorsos, límites y peligro ciclista en la última celda.
   if(rev>=6){
     c.translate(768+iconSize*(rev-5.5),928)
     c.scale(iconSize/256,iconSize/256)
   }else if(rev>=4){
     c.translate(rev===4?832:960,832)
     c.scale(.5,.5)
   }else if(rev>=0){
     c.translate(800+64*rev,992)
     c.scale(.25,.25)
   }else c.translate(i%4*256+128,Math.floor(i/4)*256+128)
   const f=faces[i]
   if(rev===5){
     for(const [j,kind] of branch.entries()){
       c.save()
       c.translate(j%2?64:-64,j<2?-64:64);c.scale(.5,.5)
       if(kind==='rightBend'){
         polygon(3,120,red,-Math.PI/2);polygon(3,86,white,-Math.PI/2)
         c.lineWidth=19;c.strokeStyle='#20272b'
         c.beginPath();c.moveTo(-21,32);c.quadraticCurveTo(-21,-21,23,-21);c.stroke()
       }else if(kind==='exitPanel'){
         rect(-120,-112,240,224,white)
         c.rotate(Math.PI/4);rect(-12,-34,24,112,'#19252b')
         polygon(3,54,'#19252b',-Math.PI/2)
       }else{
         disk(120,red);disk(96,white);caption(kind.slice(-2),107,6,'#1d282c')
       }
       c.restore()
     }
   }else if(rev>=6){
     disk(120,red)
     const tipo=small[rev-6]
     disk(96,tipo==='noParking'?blue:white)
     if(tipo==='noParking'){
       c.rotate(-Math.PI/4)
       rect(-12,-106,24,212,red)
     }else if(tipo==='noPassing'){
       for(const k of [-1,1]){
         const ink=k<0?red:'#212c31'
         rect(44*k-36,-9,72,48,ink)
         rect(44*k-26,-32,52,29,ink)
         rect(44*k-16,-23,32,12,white)
       }
     }else caption(tipo.slice(-2),107,6,'#1d282c')
   }else if(rev===4){
     polygon(3,120,red,-Math.PI/2)
     polygon(3,86,white,-Math.PI/2)
     c.strokeStyle='#222b2e'
     c.lineWidth=5
     for(const x of [-27,27]){
       c.beginPath();c.arc(x,18,14,0,Math.PI*2);c.stroke()
     }
     c.beginPath()
     for(const [x,y] of [[-27,18],[-13,-8],[17,-8],[1,18],[-27,18],[1,18],[-17,-15],[-23,-15]])c.lineTo(x,y)
     c.moveTo(27,18);c.lineTo(13,-19);c.lineTo(23,-19);c.stroke()
   }else if(!f){
     const back='#a6aeaf'
     if(rev===0)disk(116,back)
     if(rev===1)polygon(8,124,back,Math.PI/8)
     if(rev===2)rect(-115,-115,230,230,back)
     if(rev===3)polygon(3,120,back,Math.PI/2)
   }else if(f==='noLeft'){
     disk(116,white);disk(111,red);disk(86,white)
     const ink='#182226'
     rect(19,-40,21,99,ink)
     rect(-27,-40,56,21,ink)
     c.fillStyle=ink;c.beginPath();c.moveTo(-61,-29)
     c.lineTo(-21,-59);c.lineTo(-21,1);c.fill()
     c.rotate(Math.PI/4);rect(-106,-10,212,20,red)
   }else if(f==='stop'){
     polygon(8,124,white,Math.PI/8);polygon(8,115,red,Math.PI/8);caption('STOP',81,4,white)
   }else if(f==='triangle'){
     polygon(3,120,red,Math.PI/2);polygon(3,87,white,Math.PI/2)
   }else if(['access','slow','closed'].includes(f)){
     disk(116,white);disk(111,red)
     if(f==='closed')rect(-83,-19,166,38,white)
     else disk(86,white)
     if(f==='slow')caption('20',107,6,'#1d282c')
   }else if(f==='left'||f==='straight'){
     if(f==='straight')c.rotate(Math.PI/2)
     disk(116,white);disk(110,blue)
     rect(-61,-12,138,24,white)
     c.beginPath();c.moveTo(-83,0);c.lineTo(-24,-51);c.lineTo(-24,51);c.fill()
   }else if(f==='round'){
     disk(116,white);disk(110,blue)
     for(let j=0;j<3;j++){
       c.beginPath();c.arc(0,0,66,-2.14,-1.01);c.lineWidth=16;c.strokeStyle=white;c.stroke()
       c.save();c.translate(-32,-58);c.rotate(-.43);polygon(3,24,white,Math.PI);c.restore()
       c.rotate(2*Math.PI/3)
     }
   }else{
     rect(-115,-115,230,230,white);rect(-107,-107,214,214,blue)
     if(f==='priority'){
       for(const [x,k,size,ink] of [[44,1,1,white],[-44,-1,.78,red]]){
         c.save();c.translate(x,0);c.scale(size,k*size)
         rect(-10,-47,20,126,ink)
         c.beginPath();c.moveTo(0,-86);c.lineTo(39,-24);c.lineTo(-39,-24);c.fill();c.restore()
       }
     }
     if(f==='parking')caption('P',174,9,white)
     if(f==='end'){rect(-19,-34,38,113,white);rect(-69,-64,138,52,white);rect(-62,-57,124,37,red)}
     if(f==='bus'){
       rect(-88,-91,176,132,white);rect(-54,-75,108,93,'#142d3c')
       rect(-45,-60,90,42,white)
       for(const x of [-43,28]){rect(x,16,15,12,'#142d3c');rect(x,-7,14,9,white)}
       caption('BUS',51,75,white)
     }
     if(f==='centre'){
       rect(-104,-63,208,167,'#ecdfba')
       caption('Benicàssim',35,-85,white)
       rect(65,-59,32,158,'#6eb6ce')
       for(let j=0;j<7;j++)rect(-96,-43+j*20,j===3?161:65,5,white)
       for(let j=0;j<4;j++)rect(-86+j*18,-56,6,150,white)
       rect(-66,-20,11,11,red)
     }
     if(f==='cross'){
       c.fillStyle=white;c.beginPath();c.moveTo(0,-95);c.lineTo(99,80);c.lineTo(-99,80);c.fill()
       for(let j=-2;j<=2;j++)rect(j*28-9,58,18,11,'#172a36')
       const ink='#172a36'
       c.save();c.translate(1,-37);disk(12,ink);c.restore()
       c.strokeStyle=ink;c.lineWidth=13;c.lineCap='round'
       c.beginPath();c.moveTo(0,-18);c.lineTo(-6,13);c.lineTo(-29,46)
       c.moveTo(-6,13);c.lineTo(23,46);c.moveTo(-32,8);c.lineTo(0,-16);c.lineTo(28,8);c.stroke()
     }
   }
   c.restore()
 }
}

// A single atlas for the entire lot. Reverse faces show the backplate,
// so a prohibition cannot be read from the permitted direction.
export function signFaces(scene){
 const panel=new Surface(),bulbs=[]
 function face(p,a,y,w,h,kind){
   const flipped=kind==='noRight'||kind==='right'||kind==='leftBend'
   const bike=kind==='cycleWarn'
   const icon=small.indexOf(kind)
   const slot=branch.indexOf(kind==='leftBend'?'rightBend':kind)
   const id=bike||icon>=0||slot>=0?15:faces.indexOf(kind==='right'?'left':flipped?'noLeft':kind)
   if(id<0)throw Error('Missing road sign '+kind)
   const warning=bike||kind==='rightBend'||kind==='leftBend'
   const back=warning?3:flipped||icon>=0||kind.startsWith('limit')?0:kind==='stop'?1:kind==='triangle'?3:['access','closed','slow','round','left','noLeft','straight'].includes(kind)?0:2
   for(const k of [1,-1]){
     const compact=icon>=0
     const [u,v,span]=k<0?[.75+back/16,.0625,.0625]:
       compact?[.75+icon*iconSize/1024,(96+iconSize/2)/1024,iconSize/1024]:
       slot>=0?[.875+slot%2/16,.25-Math.floor(slot/2)/16,.0625]:
       bike?[.75,.25,.125]:[id%4/4,1-Math.floor(id/4)/4,.25]
     function point(side,height){
       const [x,z]=move(p,a,-.072+.012*-k,side*k*w/2)
       return [x,y+height*h/2,z]
     }
     const bl=point(-1,-1),br=point(1,-1),tl=point(-1,1),tr=point(1,1)
     const uv=(x,y)=>[u+(flipped&&k===1?1-x:x)*span,v-(k<0&&warning?1-y:y)*span]
     panel.tri(bl,br,tr,white,[uv(0,1),uv(1,1),uv(1,0)])
     panel.tri(bl,tr,tl,white,[uv(0,1),uv(1,0),uv(0,0)])
   }
 }
 function finish(){
   if(panel.p.length){
     const m=panel.flush(scene,texture(drawSigns,1024),false)
     m.material.side=T.FrontSide;m.material.alphaTest=.5
   }
   if(!bulbs.length)return ()=>{}
   const lamps=new T.InstancedMesh(new T.CircleGeometry(.107,12),new T.MeshBasicMaterial(),bulbs.length)
   bulbs.forEach(({p,a,y},i)=>lamps.setMatrixAt(i,new T.Matrix4().makeRotationY(-a).setPosition(p[0],y,p[1])))
   scene.add(lamps)
   const shades={green:'#2aff8b',amber:'#ffb42c',red:'#ff342c',off:'#293737'}
   let previous
   return t=>{
     const state=phase('avenue',t)+phase('torre',t)
     if(state===previous)return
     previous=state
     bulbs.forEach(({group,color},i)=>lamps.setColorAt(i,new T.Color(shades[phase(group,t)===color?color:'off'])))
     lamps.instanceColor.needsUpdate=true
   }
 }
 return {face,bulbs,finish}
}
