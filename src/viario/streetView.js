import {box,tube,ball,cone} from '../art.js'
import {move,random} from '../geo.js'
import {lotsOf} from './lots.js'
import {signFaces} from './signs.js'
import {Batch} from '../art.js'
import {vivero,pesoPropio} from '../acabado/piloto/zona.js'
import {medida,mueble} from '../calleviva/muebles.js'
import {urbanizacion} from '../calleviva/tipos.js'
const iron='#28383b',steel='#858f91',ash='#a7adab',light='#ede5ca',slate='#3c494d'
// La tapa del iglú va aparte: una bola verde del lote sale como mata de hojas.
const tapa=ball.clone()
const wood=['#925a36','#a36b40','#af794d','#98613b']
export function streetFurniture({scene,height,batch,props,plants,lights,viario,strip,paving}){
 const {face,bulbs,finish}=signFaces(scene)
 const rng=random(6576)
 // Con el acabado, los árboles de sus calles van aparte para poder cambiarlos.
 const {huerto}=vivero,aparte=huerto&&new Batch(huerto.grupo(scene),112)
 let lote=batch
 for(const lot of lotsOf(viario))for(const {kind,p,a,detail} of lot.sites){
   const [x,z]=p,y=height(x,z)+lot.pavement(x,z)
   const pos=(u,d)=>move(p,a,d,u)
   function part(g,c,u,v,d,w,h,l,ry=0,rx=0,rz=0){
     const [x,z]=pos(u,d)
     lote.add(g,c,x,y+v,z,w,h,l,ry-a,rx,rz)
   }
   const block=(...args)=>part(box,...args)
   // El suelo dibujado queda 23 cm bajo la cota donde no hay acera: el pie baja hasta él.
   const post=(c,h,r,u=0,d=0)=>part(tube,c,u,h/2-.2,d,r,h+.4,r)
   const ring=(u,v,r,h,c=iron)=>part(tube,c,u,v,0,r,h,r)
   const bulb=(u,h,style)=>{const [x,z]=pos(u,0);lights.push([x,y+h,z,style])}
   if(medida[kind])mueble(kind,{part,post,batch:lote,height,p,y,a,detail})
   else if(kind==='palm'){
     // Palmera datilera de calle, sin tocar la serie aleatoria de los árboles.
     props.palmeral.planta({x,y,z,h:detail||7.5,grueso:.2,talla:.85,giro:x*1.7+z})
     // Alcorque enrasado con el pavimento.
     strip(paving,pos(0,-.42),pos(0,.42),.84,0,lot.pavement(x,z)+.02,'#8a7356')
   }else if(kind==='pine'){
     part(props.Pino,0xffffff,0,-.041,0,detail,detail,detail)
   }else if(kind==='recycle'){
     ring(0,.52,.62,1.05,'#40824f')
     part(tapa,'#589252',0,1.04,0,.62,.56,.62)
     part(tube,iron,-.56,1.14,0,.141,.182,.146,0,0,Math.PI/2)
   }else if(kind==='planter'){
     ring(0,.224,.269,.485,'#ddd8c6')
     ring(0,.435,.301,.104,'#faf6e9')
     ring(0,.489,.262,.015,'#64452f')
     if(detail==='yuca')for(let i=0;i<14;i++){
       const a=2.399*i,v=.07+.06*(i%4)
       part(ball,i%3?'#7f9a4c':'#a3b563',v*Math.sin(a),.93+.07*(3-i%4),v*Math.cos(a),.035,.36,.07,a,v*3)
     }else part(plants.Seto,'#91b369',0,.76,0,.81,.76,.81)
   }else if(kind==='tree'){
     if(huerto&&pesoPropio(x,z)>.5){lote=aparte;huerto.puestos.push({p:[x,y,z],kind,ancho:detail==='small'?.7:1.25,alto:detail==='small'?.86:1.45})}
     const plane=detail==='plane',size=detail==='small'?.71:plane?1.12:1
     const h=(plane?3.15:2.68)+rng()*.52
     // Alcorques estrechos de los ensanches. No invadir el cordón.
     const b=lot===viario?plane?1.09:.94:plane?.82:.74
     const base=lot.pavement(x,z)
     // Junto al bordillo se recorta: entero, asomaba como una tabla sobre la rigola.
     const hasta=(u,d,w)=>{let m=w;while(m>.2&&lot.pavement(...pos(u*m,d*m))<base-.06)m-=.03;return m}
     for(const [w,c,lift] of [[b+.18,'#b0a290',.014],[b,'#67533d',.026]]){
       const [i,j,k,l]=[[-1,0],[1,0],[0,-1],[0,1]].map(([u,d])=>hasta(u,d,b/2+.09)-(b+.18-w)/2)
       strip(paving,pos((j-i)/2,-k),pos((j-i)/2,l),i+j,0,base+lift,c)
     }
     post(plane?'#93887a':'#6f6256',h,.13*size)
     const color=plane?['#a7c185','#b9ce89','#8ca76d']:['#c2c386','#9db476','#88a46e']
     const n=plane?6:4,turn=rng()*6
     for(let j=0;j<n;j++){
       const t=turn+j*2.39,u=Math.sin(t)*size,d=-Math.cos(t)*size
       const scale=size*(plane?2.89:2.16)*(.87+.22*rng())
       part(tube,j%2?'#7b6e60':'#7f7061',u*.46,h-.08,d*.46,.058*size,1.9*size,.058*size,t,.737)
       part(plants.Seto,color[j%3],u*(plane?1.23:.86),h+size*(.81+rng()),d*(plane?1.23:.86),scale,scale*.93,scale,t)
     }
     lote=batch
   }else if(kind==='lantern'){
     post(iron,3.8,.065)
     post(iron,1.04,.105)
     for(const [h,r] of [[.09,.164],[.94,.137],[1.14,.087],[3.64,.15],[3.76,.29]])ring(0,h,r,.087)
     for(const k of [-1,1])for(const j of [-1,1])block(iron,k*.175,4.07,j*.175,.025,.59,.025)
     part(cone,iron,0,4.52,0,.4,.36,.4)
     part(ball,iron,0,4.74,0,.064,.11,.064)
     bulb(0,4.062,'tomas')
   }else if(kind==='mast'&&detail==='madera'){
     // Poste de madera del tendido, con su cruceta de aisladores.
     post('#5e4c3e',8.9,.13)
     for(const h of [8.1,8.45,8.75])block('#4a4844',0,h,0,.34,.07,.09)
   }else if(kind==='mast'||kind==='lamp'){
     const mast=kind==='mast',alta=Math.abs(detail)===2,h=mast?8.21:alta?8.6:5.86,towards=typeof detail==='number'?Math.sign(detail):(x<-461&&x>-766||x>-447&&x<-183?1:-1)
     if(detail==='bend20R'){
       face(p,a,y+2.35,.74,.74,'slow')
       face(p,a,y+3.16,.94,.94,'rightBend')
     }
     if(detail==='station')for(let j=0;j<20;j++){
       const t=j*2.39,r=1.18*Math.sqrt(j+1)
       part(plants.Seto,j%3?'#aab97b':'#9cb16c',r*Math.sin(t),.27,r*Math.cos(t),2.3,.99,2.4,t)
     }
     const color=mast?steel:alta||urbanizacion(x,z)?ash:slate
     post(color,h,mast?.126:alta?.095:.073)
     post(color,.86,mast?.169:.108)
     ring(0,.085,mast?.22:.134,.15,color)
     for(const k of mast?[-1,1]:[towards]){
       block(color,.69*k,h-.019,0,1.41,.079,.081)
       block(color,1.41*k,h-.037,0,.74,.13,.299)
       bulb(1.48*k,h-.121)
     }
   }else if(kind==='bench'||kind==='stone'){
     if(kind==='stone'){
       block('#baab95',0,.245,0,.52,.46,1.72)
       block('#ded0b8',0,.46,0,.56,.11,1.82)
     }else{
       const side=detail==='azul'?-1:-detail
       for(const d of [-.64,.64]){
         block(iron,0,.208,d,.46,.085,.081)
         block(iron,0,.075,d,.087,.725,.113)
         block(iron,-side*.22,.59,d,.072,.59,.069,0,0,side*.14)
       }
       const slats=detail==='azul'?['#40799e','#347caa','#4681a7','#458bb9']:x< -1040?[iron,slate,iron,slate]:wood
       for(let j=0;j<4;j++)block(slats[j],(j-1.5)*.136,.44,0,.12,.064,1.8)
       for(let j=0;j<3;j++)block(slats[j],-side*(.21+j*.018),.59+j*.127,0,.072,.105,1.8,0,0,side*.14)
     }
   }else if(kind==='peg'||kind==='bollard'){
     const h=kind==='peg'?.93:detail==='stone'?.56:.78
     const c=kind==='peg'?(detail==='verde'?'#1f8460':'#f6b92c'):detail==='stone'?'#afa492':'#222c30',r=detail==='stone'?.136:.066
     post(c,h,r)
     ring(0,h-.121,r+.004,.07,'#deded6')
     if(kind==='peg')ring(0,h-.31,r+.004,.07,'#deded6')
   }else if(kind==='sphere'){
     part(ball,iron,0,.227,0,.284,.284,.284)
     ring(0,.047,.224,.103)
   }else if(kind==='litter'){
     post(iron,.98,.054,-.179)
     ring(.061,.586,.191,.631,'#2c6758')
     ring(.061,.905,.218,.048,'#347364')
     ring(.061,.934,.174,.017,'#233431')
     for(let i=0;i<9;i++){
       const a=i*Math.PI*2/9
       block(iron,.061+.19*Math.cos(a),.578,.19*Math.sin(a),.015,.484,.024,a)
     }
   }else if(kind==='container'){
     const c=detail==='gray'?'#627071':detail==='blue'?'#36658a':detail==='yellow'?'#d2aa39':detail==='green'?'#508475':['#36658a','#d2aa39','#508475','#627071'][Math.floor(Math.abs(x+z))%4]
     block('#6d7978',0,.682,0,1.135,1.14,1.385)
     block(c,0,1.298,0,1.164,.272,1.422)
     for(const k of [-1,1]){
       block(iron,k*.584,1.306,0,.022,.102,.724)
       block(light,k*.572,.823,0,.021,.34,.452)
       for(const j of [-1,1])block(iron,k*.397,-.05,j*.48,.156,.48,.115)
     }
   }else if(kind==='rail'||kind==='rack'){
     const h=kind==='rail'?.95:.72,c=detail==='madera'?'#7d6147':detail==='bionda'?'#a7adae':kind==='rail'?iron:ash
     for(const d of [-.57,.57])post(c,h,.036,0,d)
     block(c,0,h,0,.08,.075,1.23)
     if(kind==='rail')for(const v of [.33,.68])block(c,0,v,0,.033,.038,1.39)
   }else if(kind==='panel'&&(detail==='chevronR'||detail==='chevronL')){
     const k=detail==='chevronR'?1:-1
     for(const d of [-.52,.52])post(steel,1.31,.044,0,d)
     block(steel,0,1.28,0,.074,.474,1.35)
     block('#164389',.039,1.28,0,.012,.444,1.32)
     for(const d of [-.48,-.16,.16,.48])for(const h of [-1,1])
       block('#f5f5ec',.048,1.28+h*.086,d,.014,.249,.09,0,h*k*.82)
   }else if(kind==='panel'){
     for(const d of [-.57,.57])post(iron,2.38,.05,0,d)
     block(iron,0,1.68,0,.132,1.5,1.384)
     face(p,a-Math.PI/2,y+1.68,1.434,1.54,'centre')
   }else if(kind==='sign'){
     post(steel,2.29,.049)
     const d=detail==='access'?.8:.74
     const salida=detail==='exit80'||detail==='exit60'||detail==='exit40'
     const cara=detail==='stopNoLeft'?'stop':detail==='turnLeft'?'left':detail
     if(detail==='bend20L'){
       post(steel,3.15,.044)
       face(p,a,y+2.35,d,d,'slow')
       face(p,a,y+3.16,.94,.94,'leftBend')
     }else if(salida){
       face(p,a,y+2.35,.95,.95,'limit'+detail.slice(-2))
       face(p,a,y+1.66,.86,.46,'exitPanel')
       if(detail==='exit40'){
         post(steel,3.2,.044)
         face(p,a,y+3.12,1.05,1.05,'rightBend')
       }
     }else face(p,a,y+2.35,d,d,cara)
     if(detail==='left'||detail==='stopNoLeft'){
       post(steel,3.07,.044)
       face(p,a,y+3.09,d,d,detail==='left'?'stop':'noLeft')
     }
     if(detail==='access'){
       block('#edece4',0,1.85,-.055,.61,.189,.04)
       for(const h of [1.81,1.881])block('#7d8282',0,h,-.078,.466,.016,.018)
     }
   }else if(kind==='signal'){
     const {arms,group}=detail
     post(steel,arms.length?5.39:3.37,.099)
     post(slate,.75,.135)
     const head=(dx,h)=>{
       block('#e5e6da',dx,h,0,.527,1.23,.16)
       block('#162f32',dx,h,-.061,.446,1.153,.257)
       for(const [i,color] of ['red','amber','green'].entries()){
         const v=h+(1-i)*.343
         block('#152e32',dx,v+.14,-.281,.277,.051,.264)
         bulbs.push({p:pos(dx,-.197),a,y:y+v,group,color})
       }
     }
     head(-.31,2.853)
     if(arms.length){
       block(steel,-.312,5.69,0,.961,.166,.152,0,0,-.8)
       block(steel,-3.28,6.01,0,5.38,.158,.157)
       for(const u of arms)head(-u,5.487)
     }
   }
 }
 aparte?.flush()
 return finish()
}
