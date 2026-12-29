import {Color} from 'three'
import {cortes,paseo} from './viario/c8/paseo.js'
import {Batch,box,ball,tube,contactPatch} from './art.js'
import {random,lineX,dist} from './geo.js'
import {beachStrip} from './ratlla.js'
import {ribbon} from './ribbon.js'
import {streetFrame} from './coastProps.js'
import {vestir} from './costa/playa.js'
import {farolaLejana} from './costa/farola.js'
import {hotelEnd,lawn,shoreWall,villasPlan} from './villas.js'
import {summer} from './villasSummer.js'

const white='#f8f1dc',iron='#253c40',steel='#415459',stone='#cec6b6'
export function villasBeach(surface,map,height){
 const plan=(map.street||map.inland)?.villas||villasPlan(map)
 if(!plan)return
 // Match the park's sand at z=-85, then follow the outer edge of
 // the low sea wall, including the two wider squares.
 const back=[[32,-1720],[23,-1695],[16,-1686],[14,-1672],plan.at(hotelEnd,4.52)]
 const outline=[]
 for(let z=-1720;z< -85;z+=2){
   const x=z<hotelEnd?lineX(back,z):plan.road(z)+shoreWall(z)-.19
   outline.push([x,z])
 }
 outline.push([plan.road(-85)+4.45,-85])
 for(const z of cortes)outline.push([plan.road(z)+shoreWall(z)-.19,z])
 outline.sort((a,b)=>a[1]-b[1])
 beachStrip(surface,outline,map,height)
}

function pavement({plan,paving,gravel,height}){
 const {at,paths,points}=plan
 const pt=([x,z],h)=>[x,height(x,z)+h,z]
 const fill=(layer,p,c,y)=>layer.quad(...p.map(v=>pt(v,y)),c)
 // Pale transverse keys, blue-grey runners and paired ochre borders.
 // Draw just the faces of the different bands, avoiding stacked slabs.
 const palette=['#b5bcba','#bec4c0','#b6beba','#bdc1bb']
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],z=(a+b)/2
   if(b-a<.001)continue
   const band=(l,r,c,h=.032,layer=paving)=>{
     const q=(t,d)=>at(t,typeof d==='number'?d:d(t))
     fill(layer,[q(a,l),q(a,r),q(b,r),q(b,l)],c,h)
   }
   const key=i%4===0
   band(-5.27,-4.88,stone)
   if(lawn(z)){
     band(-4.88,-3.37,'#89a260',.038,gravel)
     band(-3.37,-3.2,'#ede2c9',.072)
   }else band(-4.88,-3.2,key?'#cbc6b5':'#e0dbcb')
   band(-3.2,-2.16,'#e5d7bd')
   band(-2.16,-1.89,'#8e989c')
   band(-1.89,1.89,key?'#e4d7bd':palette[i%4])
   band(1.89,2.16,'#929da1')
   band(2.16,3.2,'#e6d9c0')
   band(3.2,shoreWall,'#c9ccc4')
   if(b-a>.61){
     const u=a+.185
     fill(paving,[at(a,-4.9),at(a,shoreWall(a)),at(u,shoreWall(u)),at(u,-4.9)],key?'#868e97':'#a3acae',.041)
   }
 }
 paseo({plan,paving,height,gravel})
 const tones=['#be895d','#c8986d','#bc8659','#ca946b','#bf8960']
 for(const {p,id,w,wood} of paths){
   if(id==='paseo')continue
   const end=typeof id==='string'
   const first=end?[[p[0][0]+shoreWall(p[0][1]),p[0][1]],...p.slice(1)]:p
   ribbon(first,w,wood?.338:1.75,(q,j)=>{
     const c=wood?tones[j%5]:j%6?'#ddd7c9':'#c4b799'
     const trim=wood?.964:1
     fill(paving,[q(0,-1),q(0,1),q(trim,1),q(trim,-1)],c,wood?.018:end?.024:-.039)
   })
 }
 // A stepped apron in front of the hotel, outside the through street.
 const east=[[26,-1704],[19,-1694],[14,-1672],[6,hotelEnd]]
 const west=[[-16.26,-1704],[-20.9,-1673],[-29.18,hotelEnd]]
 for(let a=-1704,i=0;a<hotelEnd;a+=1.78,i++){
   const b=Math.min(hotelEnd,a+1.78)
   const edge=(z,t)=>lineX(west,z)*(1-t)+lineX(east,z)*t
   for(let j=0;j<20;j++){
     const lane=(z,k)=>[edge(z,(j+k)/20),z]
     const c=j===1||j===18||i%6===1?'#abb4b2':(j+i)%2?'#ddd5bf':'#e0d9c8'
     fill(paving,[lane(a,0),lane(a,1),lane(b,1),lane(b,0)],c,-.016)
   }
 }
 for(const [x,z,w,d] of [[-1,10,38,53],[-940,-265,34,11]]){
   for(let u=-w/2;u<w/2;u++)for(let v=-d/2;v<d/2;v++){
     const p=(a,c)=>[x+a,z+c]
     fill(paving,[p(u,v),p(u+1,v),p(u+1,v+1),p(u,v+1)],(u+v)%6?'#e1ccb0':'#b78764',-.056)
   }
 }
}

function walls({plan,plants,local}){
 const rng=random(115)
 for(const [i,{kind,p,l,w}] of plan.walls.entries()){
   const b=(...args)=>local(p,box,...args)
   if(kind==='sea'){
     b('#b5a893',0,0,.135,w-.07,.559,l+.019)
     b('#e2d9c3',0,0,.442,w,.113,l+.02)
   }else{
     b('#f0e5c9',0,0,.318,w,.914,l+.01)
     b(white,0,0,.786,w+.12,.109,l+.032)
     if(kind==='garden'){
       local(p,plants.Seto,'#749157',-.397,0,.996,1.12,1.66,l*1.08)
       if(rng()<.37&&l>1){
         local(p,plants.Flor,'#fde7ee',-.217,l*.18,1.09,.86,.78,.9)
       }
     }else{
       for(let j=-l/2+.116;j<l/2;j+=.245)b(steel,0,j,1.26,.029,1,.029)
       for(const y of [.91,1.66])b(iron,0,0,y,.07,.07,l+.02)
     }
     if(i%2===0&&l>1.3){
       b('#f2e6d1',0,-l/2,.83,.337,1.823,.32)
       b(white,0,-l/2,1.81,.427,.129,.406)
     }
   }
 }
}

// Adelfas rosas que asoman sobre la tapia de las torres de Coloma (agosto de 2024).
// El portillo, a 34,3 m, queda libre.
const rosa=new Color(1.5,2.2,2.3),palido=new Color(1.7,3.4,2.9)
function adelfas({plan,plants,local}){
 const fila=([a,b],semilla,desde,hasta,libre,alto,talla)=>{
   const largo=dist(a,b),rng=random(semilla)
   for(let u=desde;u<Math.min(hasta,largo-1);u+=2.3){
     if(Math.abs(u-libre)<2)continue
     const p=[a[0]+(b[0]-a[0])*u/largo-.86*talla,a[1]+(b[1]-a[1])*u/largo,rng()*6]
     local(p,plants.Flor,rng()<.7?rosa:palido,0,0,alto+rng()*.22,1.15*talla,(.92+rng()*.3)*talla,1.25*talla)
   }
 }
 fila([[-31.6,-1175.9],[-37.3,-1244.5]],1655,1.6,Infinity,34.3,1.86,1)
 // Villa Elisa: una hilera a cada lado de la verja baja, tan altas como el porche.
 fila([[-42.9,-1565],[-34.6,-1637.6]],1663,6.5,26.8,-9,2.25,1.35)
 fila([[-42.9,-1565],[-34.6,-1637.6]],1664,45.6,66.4,-9,2.25,1.35)
}

function furniture(frame){
 const {plan,local,lights,height,palm,shadow}=frame
 for(const {kind,p,size,l} of plan.props){
   const b=(...args)=>local(p,box,...args)
   const rod=(c,x,z,y,r,h)=>local(p,tube,c,x,z,y,r,h,r)
   const cast=(w,d)=>local(p,shadow,0xffffff,0,0,.056,w,1,d)
   if(kind==='palm'){
     palm(p[0],p[1],size)
     cast(2.7,2.7)
   }else if(kind==='seat'){
     cast(1.46,2.79)
     for(const k of [-1,1]){
       const z=k*(l/2-.23)
       b(steel,-.17,z,.344,.06,.66,.072,0,0,.29)
       b(steel,.17,z,.261,.06,.476,.072,0,0,-.24)
       b(iron,0,z,.417,.64,.057,.066)
     }
     for(let j=0;j<5;j++)b(j%2?'#2f201c':'#38261f',.251-j*.118,0,.47,.108,.073,l)
     for(let j=0;j<4;j++)b('#34231e',-.259-j*.031,0,.573+j*.127,.069,.113,l,0,0,.24)
   }else if(kind==='bin'){
     // Colgada de la farola: cubo negro con tapa.
     rod('#262b2d',0,0,.59,.195,.78)
   }else if(kind==='atril'){
     for(const z of [-.27,.27])b('#c3c5c1',0,z,.38,.09,.8,.09)
     b('#eceae2',0,0,.85,.52,.05,.86,0,0,-.42)
     cast(.9,1.1)
   }else if(kind==='ducha'){
     b('#a07a4e',0,0,1.03,.16,2.1,.16)
     b('#9a7650',.42,0,.04,1.2,.08,1.1)
   }else if(kind==='abanico'){
     frame.props?.palmeral?.planta({x:p[0],y:height(p[0],p[1]),z:p[1],h:size,especie:'abanico',giro:p[1]*2.3,vence:.05*Math.sin(p[1]*1.7)})
     cast(1.9,1.9)
   }else if(kind==='lamp'){
     cast(1.14,1.14)
     local(p,farolaLejana(),0xffffff,0,0,0,1,1,1)
     lights.push([p[0],height(p[0],p[1])+3.63,p[1]])
   }else if(kind==='candelabra'){
     const h=4.7
     cast(1.14,1.14)
     rod(iron,0,0,.412,.12,.805)
     rod(iron,0,0,h/2,.055,h)
     for(const y of [.146,.781,h-.197])rod(steel,0,0,y,.145,.096)
     for(const k of [-1,0,1]){
       const y=h+(k?0:.48),x=k*.761
       b(iron,x/2,0,y-.205,.058,.97,.072,0,0,-k*1.011)
       rod(iron,x,0,y,.21,.128)
       local(p,ball,'#fff5ce',x,0,y+.282,.197,.297,.197)
       for(const s of [-1,1])b(iron,x+.166*s,0,y+.263,.036,.526,.036,0,0,-s*.276)
       rod(steel,x,0,y+.56,.287,.097)
       rod(iron,x,0,y+.651,.17,.106)
       rod(iron,x,0,y+.775,.052,.23)
     }
     lights.push([p[0],height(p[0],p[1])+h+.29,p[1]])
   }else if(kind==='tap'){
     b('#3b636a',0,0,.56,.339,1.046,.274)
     b('#ccc6b5',0,0,1.13,.37,.09,.306)
     rod('#b7c8c8',-.126,0,1.226,.075,.165)
     cast(.86,.64)
   }else summer(frame,kind,p,size)
 }
}

export function coast(view){
 const {map,scene}=view,plan=(map.street||map.inland)?.villas||villasPlan(map)
 if(!plan)return
 const batch=new Batch(scene,96),boundary=new Batch(scene,168)
 const frame=streetFrame({...view,batch,plan,shadow:contactPatch()})
 pavement(frame)
 walls(streetFrame({...view,batch:boundary,plan}))
 adelfas(streetFrame({...view,batch:boundary,plan}))
 boundary.flush()
 furniture({...frame,local:vestir(frame.local)})
 const [x,z]=[3.04,-1692.61]
 if(typeof document!=='undefined')frame.letter('TERRAZA VORAMAR',[x,z,-.294],3.62,5.82,.79,0,'#14676e')
 batch.flush()
}
