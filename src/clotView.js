import * as T from 'three'
import {box,tube,ball,gable,PI,Surface,texture} from './art.js'
import {cafeSet,streetFrame} from './coastProps.js'
import {offset} from './ratlla.js'
import {yard,gate,path} from './clot.js'
import {clotSigns,forecourts} from './fuelView.js'

const ivory='#f3e5ca',chalk='#f6f1e2',cream='#ead6b0',stone='#cdb091',soil='#4f412e',
 clay='#aa6947',ochre='#c07f53',cedar='#886246',oak='#58402c',pine='#325244',
 sage='#779b7d',mint='#b2ccb1',leaf='#537942',grass='#6f9249',dark='#343331',
 zinc='#778384',coal='#26282b',pewter='#b0aea2',amber='#ffe2a2',berry='#c61938',both=[-1,1]

// A shared limestone surface with chipped courses on the well and tower.
// Derive the normals from the same joints so that light moves across
// each reveal. Keep a constant texel density on all four returns.
function masonry({scene,height}){
 const sheet=new Surface()
 function courses(normal){
   const map=texture((c,w,h)=>{
     const rect=(color,x,y,a,b)=>{c.fillStyle=color;c.fillRect(x,y,a,b)}
     rect(normal?'#8080ff':'#958066',0,0,w,h)
     const block=64
     for(let j=0;j<12;j++){
       const y=j*32
       for(let i=-1;i<6;i++){
         const x=i*block+(j%2?32:0)
         if(normal){
           rect('#4780ee',x+1,y+1,3,31);rect('#bb80ee',x+60,y+2,3,30)
           rect('#80b0f2',x+3,y+1,57,3);rect('#8056f2',x+2,y+29,59,2)
         }else{
           const k=(i+6+5*j)%6
           rect(['#d0b894','#c7aa82','#d6b994','#c9ad8c','#dbcca8','#c6a77a'][k],x+1,y+1,62,30)
           rect('#ffefcc52',x+1,y+1,60,2);rect('#67543768',x+1,y+30,60,1)
           for(let r=0;r<21;r++)rect(r%3?'#76563622':'#f9dfb331',x+3+(19*r+7*k)%53,y+1+(11*r+k)%29,1+r%6,1+r%2)
         }
       }
     }
   },384)
   if(normal)map.colorSpace=T.NoColorSpace
   return map
 }
 function wrap(p,w,d,start,top){
   const base=height(p[0],p[1])
   const v=(x,z,h)=>{
     const u=offset(p,x,z)
     return [u[0],base+h,u[1]]
   }
   for(let j=0;j<4;j++){
     const x=j<2?w/2:-w/2,z=j===0||j===3?d/2:-d/2
     const u=j%2?-x:x,t=j%2?z:-z
     sheet.quad(v(x,z,start),v(u,t,start),v(u,t,top),v(x,z,top),0xffffff,(j%2?w:d)/3.12,(top-start)/3.12)
   }
 }
 function flush(){
   if(!sheet.p.length)return
   const mat=new T.MeshStandardMaterial({map:courses(false),normalMap:courses(true),normalScale:new T.Vector2(.741,.741),roughness:.89})
   const mesh=new T.Mesh(sheet.geometry(),mat)
   mesh.receiveShadow=mesh.castShadow=true
   scene.add(mesh)
 }
 return {wrap,flush}
}

function yardFloor({strip,paving,paint,height}){
 const lane=(x,a,b,d,color,y=.037)=>strip(paving,offset(yard,x,a),offset(yard,x,b),d,0,y,color,.03)
 for(let j=-15;j<=14;j+=2)lane(j+.81,j< -6?2:-.1,18.43,2.025,'#f3eddb')
 for(let j=-15;j< -1;j+=2.2)lane(j+.5,j< -6?2:-.1,2.24,2.23,'#d7c7a6')
 for(let j=5;j<16;j+=2)lane(j+.34,-15.54,0,2.035,'#c7af84')
 for(let j=1;j<path.length;j++){
   const [x,z]=path[j-1],[u,v]=path[j],n=Math.ceil(Math.hypot(u-x,v-z)/.821)
   for(let k=0;k<n;k++){
     const t=(k+.5)/n,p=offset(yard,x+(u-x)*t,z+(v-z)*t)
     const point=(a,b)=>{
       const [x,z]=offset(p,a,b)
       return [x,height(x,z)+.061,z]
     }
     const q=i=>{
       const a=i*PI/3.5+k*1.737
       const r=.378+.068*Math.cos(k+i*5)
       return point(r*Math.sin(a),r*Math.cos(a))
     }
     for(let i=0;i<7;i++)paint.tri(point(0,0),q(i),q((i+1)%7),k%3?'#655f56':'#857767')
   }
 }
 strip(paving,offset(gate,-16.39,1.98),offset(gate,31.12,1.98),3.93,0,.036,'#d4c8b3')
}

// A pair of pitched runs bracket the open bell gable. Each tile ridge
// reaches the eaves on the same axis as the exposed beams underneath.
function chapel({local}){
 const b=(...args)=>local(yard,box,...args)
 const t=(...args)=>local(yard,tube,...args)
 const add=(...args)=>local(yard,...args)
 add(gable,ivory,-.07,.06,6.608,9.276,.61,3.21)
 b(cream,-.07,.085,6.611,9.235,.259,.327)
 for(const k of both){
   const x=-.07+k*2.347
   b(clay,x,-6.27,6.943,4.78,.139,13.07,0,0,-k*.128)
   for(let j=0;j<11;j++)t(j%3?ochre:clay,x,-.255-j*.56,7.025,.066,4.787,.077,0,0,k*(PI/2-.128))
   b(ivory,k*.664,.087,7.44,.351,1.651,.436)
   b(stone,k*.664,.103,7.929,.46,.121,.46)
   b(chalk,k*.681,.095,6.95,.482,.149,.52)
 }
 for(let i=0;i<13;i++){
   const a=(i+.5)*PI/13
   b(i%2?ivory:cream,.65*Math.cos(a),.093,7.965+.65*Math.sin(a),.188,.342,.436,0,0,a+PI/2)
 }
 b(oak,0,.093,7.995,1.196,.072,.126)
 add(ball,'#9b7954',0,.085,7.721,.238,.316,.231)
 t('#9e7251',0,.091,7.53,.295,.086,.298)
 t('#613f2b',0,.086,7.452,.064,.124,.062)
 t(dark,0,.094,8.981,.035,.614,.034)
 b(dark,0,.094,9.083,.371,.063,.068)
 b(cream,-11.52,2.298,6.492,10.994,.249,.372)
 for(const k of both)b(k===1?'#ab7048':clay,-11.52,-.534+k*1.511,6.889,11.02,.16,3.145,0,k*.148)
 for(let i=0;i<23;i++){
   const x=-16.825+i*.481
   t(i%3?ochre:clay,x,1.009,6.983,.086,3.214,.063,0,PI/2+.148)
   b(oak,x,2.32,6.324,.114,.121,.516)
 }
}

function turret({local,wrap}){
 const p=offset(yard,4.58,-17.571)
 const b=(...args)=>local(p,box,...args)
 wrap(p,2.596,2.823,-.18,11.492)
 b(stone,0,0,11.38,2.64,.177,2.85)
 b('#b89869',0,0,11.538,3.132,.219,3.328)
 b(cream,0,0,11.688,3.183,.161,3.363)
 b('#a7895e',0,0,11.811,3.076,.277,3.267)
 for(let i=0;i<4;i++){
   const rot=i*PI/2
   const wall=i%2?1.328:1.438,span=i%2?2.945:2.762
   const side=(c,x,z,y,w,h,d,roll=0)=>b(c,x*Math.cos(rot)+z*Math.sin(rot),z*Math.cos(rot)-x*Math.sin(rot),y,w,h,d,rot,0,roll)
   for(const h of [3.74,7.08,9.87]){
     side(cream,0,wall,h,.378,.961,.085)
     side(dark,0,wall+.045,h,.193,.774,.057)
     side(stone,0,wall+.07,h-.416,.402,.074,.128)
   }
   for(let j=0;j<=6;j++){
     const x=(j/6-.5)*span
     side(stone,x,wall+.079,11.036,.189,.768,.175)
     side('#d0b18a',x,wall+.141,11.234,.23,.453,.243)
     if(j<6)for(const k of both)side('#cfb991',x+span/12+k*.108,wall+.111,11.29,.251,.112,.206,k*-.573)
     if(j%2===0)side('#cfb38e',x,wall+.071,12.188,.501,.639,.372)
   }
 }
}

function well({local,wrap},p){
 const b=(...args)=>local(p,box,...args)
 const t=(...args)=>local(p,tube,...args)
 wrap(p,1.52,1.42,.011,.881)
 b(soil,0,0,.526,1.49,.082,1.37)
 b('#567778',0,0,.584,1.21,.018,1.174)
 for(const i of both){
   b(stone,i*.651,0,.926,.306,.129,1.52)
   b('#e1c59e',0,i*.618,.927,1.019,.131,.284)
   b(dark,i*.668,0,1.632,.058,1.317,.059)
   for(let j=0;j<5;j++){
     const a=j*PI*.368,r=.159-j*.0195
     b(dark,i*(.495+r*Math.cos(a)),.007,2.095+r*Math.sin(a),.154,.032,.039,0,0,i*(a+PI/2))
   }
 }
 for(let j=0;j<16;j++){
   const a=(j+.5)*PI/16
   b(dark,.669*Math.cos(a),0,2.252+.669*Math.sin(a),.152,.061,.084,0,0,a+PI/2)
 }
 t(dark,0,.037,2.728,.121,.092,.121,0,PI/2)
 t(oak,.077,.064,1.984,.015,1.51,.015)
 t(zinc,.077,.064,1.168,.181,.274,.18)
 t(coal,.077,.064,1.31,.154,.014,.154)
 t(pewter,.077,.064,1.301,.19,.035,.19)
}
function greenery({local,plants,stamp},item){
 const {p,type,w,d}=item
 const add=(...args)=>local(p,...args)
 const b=(...args)=>add(box,...args)
 if(type==='fig'){
   add(stamp,0xffffff,0,0,.043,6.1,1,6.21)
   add(tube,oak,0,0,1.124,.317,2.24,.354)
   for(let j=0;j<8;j++){
     const a=p[0]+j*PI*.762,dx=Math.sin(a),dz=Math.cos(a),y=2.251+(j%3)*.517
     add(tube,'#74604b',dx*.178,dz*.178,.846,.16,2.101,.129,a,-.223)
     add(tube,'#816e57',dx*.832,dz*.832,y,.144,2.62,.132,a,.759)
     add(plants.Seto,j%3?'#8eb266':'#63935c',1.552*dx,1.552*dz,y+1.663,3.54,2.78,3.52,a)
   }
   add(plants.Seto,'#91b477',0,0,5.47,4.76,3.07,4.57)
 }else if(type==='pot'){
   add(tube,clay,0,0,.266,.221,.481,.212)
   add(tube,ochre,0,0,.484,.256,.11,.25)
   add(tube,soil,0,0,.541,.226,.018,.223)
   add(plants.Seto,'#80a959',0,0,.701,.682,.571,.639)
   for(let j=0;j<7;j++){
     const a=j*2.39
     add(ball,j%2?berry:'#e55542',.23*Math.cos(a),.23*Math.sin(a),.865+j%3*.043,.073,.064,.071)
   }
 }else{
   b(p[1]>800?'#afa797':pine,0,0,.296,w,.494,d)
   b(p[1]>800?stone:leaf,0,0,.551,w+.054,.099,d+.052)
   const n=Math.ceil(w/.46)
   for(let i=0;i<n;i++)add(plants.Seto,i%2?'#89a86a':'#809855',((i+.5)/n-.5)*w,0,.723,.673,.688,.633,i*1.521)
 }
}
function enclosure({local,panel,plants},item){
 const {p,type,w}=item
 const add=(...args)=>local(p,...args)
 const b=(...args)=>add(box,...args)
 const rail=type==='hedge'||type==='rail',base=type==='rail'?.171:.614
 b(chalk,0,0,base*.42,w,base*1.246,.307)
 b(ivory,0,0,base,w,.091,.35)
 if(rail){
   const hedge=type==='hedge',count=Math.ceil(w/3.3),col=hedge?dark:chalk
   for(let j=0;j<=count;j++){
     const x=(j/count-.5)*w
     b(chalk,x,0,1.003,.253,2.04,.34)
     b(ivory,x,0,2.065,.317,.113,.39)
   }
   for(const y of [base+.12,1.772,1.932])b(col,0,0,y,w,.063,.078)
   const bars=Math.ceil(w/.156)
   for(let i=0;i<bars;i++)b(col,w*((i+.5)/bars-.5),0,(2.023+base)*.5,.034,2.023-base,.034)
   if(hedge)for(let i=0;i<17;i++)add(plants.Seto,i%2?'#66814a':'#608047',w*((i+.5)/17-.5),-.531,1.494,1.84,2.13,.91)
 }else if(type==='board'){
   b(chalk,0,0,1.286,w,1.286,.29)
   b(cream,0,0,1.941,w+.03,.102,.382)
   b(oak,0,.205,1.339,2.454,.866,.167)
   panel(p,'garden',0,.298,1.338,2.427,.847)
   for(const k of both){
     b(cedar,k*1.238,.237,1.337,.312,.653,.146,0,0,k*.128)
     add(tube,coal,k*1.106,.302,1.37,.029,.035,.029,0,PI/2)
   }
 }else{
   b('#426550',0,0,1.221,w,1.27,.086)
   for(const y of [.72,1.84])b(pine,0,.04,y,w,.058,.099)
   const count=Math.ceil(w*4.4)
   for(let j=0;j<count;j++)b(j%3?'#57755a':'#45624c',w*((j+.5)/count-.5),.059,1.25,.126,1.212,.024)
   const n=Math.ceil(w/2.78)
   for(let j=0;j<=n;j++)b(pine,(j/n-.5)*w,.057,1.37,.11,1.654,.092)
   if(w>7){
     b(cedar,1.325,.162,1.41,2.684,.498,.141)
     panel(p,'bar',1.325,.244,1.41,2.657,.481)
   }
 }
}

// Panels of woven cane behind the tables. The narrow gaps show the
// existing rendered side of the building and leave the centre aisle open.
function screen({local,plants},{p:base,j}){
 const p=offset(base,0,-.244)
 const b=(...args)=>local(p,box,...args)
 b(oak,0,0,1.377,3.456,2.38,.096)
 for(let i=0;i<17;i++)b(i%3?'#ae8858':'#cca57e',(i-8)*.191,.061,1.49,.174,1.92,.055)
 for(let i=0;i<9;i++)b('#946845',0,.103,.524+i*.239,3.332,.042,.034)
 b(pine,0,.204,.437,3.534,.483,.523)
 for(let i=0;i<7;i++)local(p,plants.Seto,i%2?'#96ac67':'#67904a',(i-3)*.466,.371,.786,.72,.56+Math.sin(j+i*1.53)*.21,.584,i*.26)
}

function pergola({local,lights,height}){
 const b=(...args)=>local(gate,box,...args)
 for(let j=0;j<3;j++){
   const x=5.448+j*4.007
   b('#ccac7a',x,-4.432,2.983,3.942,.106,7.88)
   for(let i=0;i<8;i++)b(cedar,x+(i-3.5)*.49,-4.432,2.91,.094,.155,8.361)
   for(const z of [-2.26,-6.49]){
     local(gate,tube,dark,x,z,2.741,.021,.394,.021)
     local(gate,ball,'#c39660',x,z,2.442,.347,.326,.344)
     local(gate,tube,oak,x,z,2.241,.271,.074,.269)
     local(gate,tube,amber,x,z,2.198,.221,.038,.221)
     const [a,v]=offset(gate,x,z)
     lights.push([a,height(gate[0],gate[1])+2.147,v])
   }
 }
 for(const z of [-.66,-4.41,-8.25])b(oak,9.52,z,2.798,12.41,.236,.192)
 for(const x of [3.51,7.42,11.38,15.46]){
   b(oak,x,-4.45,3.101,.152,.178,8.32)
   local(gate,tube,dark,x,-.66,3.275,.076,.248,.076)
   local(gate,ball,chalk,x,-.66,3.477,.193,.196,.194)
 }
}

export function clotView(view,items){
 const signs=clotSigns(view),ashlar=masonry(view)
 const frame=streetFrame({...view,panel:signs.panel,wrap:ashlar.wrap})
 const {local,stamp,props}=frame
 forecourts(frame,items)
 yardFloor(frame)
 chapel(frame)
 turret(frame)
 pergola(frame)
 for(const item of items){
   const {p,type}=item
   if(type==='beam'){
     const dy=view.height(gate[0],gate[1])-view.height(p[0],p[1])
     local(p,box,oak,0,0,(3+dy)/2,.183,3+dy,.183)
   }else if(type==='table'){
     local(p,stamp,0xffffff,0,0,.058,1.86,1,1.284)
     cafeSet(local,p,mint,pine,sage,.706)
     local(p,tube,ivory,0,0,.882,.059,.191,.059)
     local(p,ball,grass,0,0,1.004,.095,.092,.09)
   }else if(type==='reed')screen(frame,item)
   else if(type==='bench')local(p,props.Banco,0xffffff,0,0,.046,1,1,1)
   else if(type==='well')well(frame,p)
   else if(type==='fig'||type==='pot'||type==='box')greenery(frame,item)
   else if(type==='rail'||type==='hedge'||type==='board'||type==='screen')enclosure(frame,item)
 }
 signs.flush()
 ashlar.flush()
}
