import {TorusGeometry,ShapeUtils,Vector2} from 'three'
import {boundary,clubWalk} from './playingFields.js'
import {kit,ivory,white,ink,wood,red} from './hotelGardens.js'
import {sites} from './lodgings.js'
import {dibuja as torremar,pieza} from './torremar.js'

const blue='#244f9f',pole='#526364',chalk='#fffbe7'
const hoop=new TorusGeometry(.221,.018,5,21)
const carpet=new Set([1158280058,1158280060])

// Sample all corners and all lines along the slope of each court, so a
// goal line or the service box does not float above the pitch.
function markings(view,court){
 const {p,w,l,width:a,length:d,way,sport,club}=court
 const {floor,point}=kit(view,p)
 // La tierra batida va con la grava: el pavimento le dibujaba juntas de ladrillo.
 const suelo=court.torremar&&view.gravel?kit({...view,paving:view.gravel},p).floor:floor
 const tennis=sport==='tennis',paddle=sport==='padel',pickle=sport==='pickleball'
 const basket=sport==='basketball',fronton=sport==='pelota'
 const racquet=tennis||paddle||pickle
 const turf=way%3===0?'#498853':'#578f5c',clay=way%2?'#b7684b':'#c27750'
 const courtColor=club?carpet.has(way)?'#347798':'#568e7a':way%4===2?clay:way%4===1?'#47899f':'#599173'
 const base=court.paint??(court.municipal?'#719364':way===24739710?'#77946b':racquet?paddle?'#2974a5':pickle?'#4582a2':courtColor:basket?'#b6694c':fronton?'#608879':turf)
 const mm=d>65?.145:racquet?.078:.101
 const stripe=(x,z,u,v)=>floor(chalk,x,z,u,v,.052)
 const line=(z,width=a,x=0)=>stripe(x,z,width,mm)
 const side=(x,length=d,z=0)=>stripe(x,z,mm,length)
 function arc(x,z,r,start=0,end=2*Math.PI){
   const n=Math.max(Math.ceil((end-start)*r*1.67),16)
   const spot=(i,j)=>{
     const t=start+(end-start)*i/n
     return point(x+Math.cos(t)*(r+mm*j),z+Math.sin(t)*(r+mm*j),.051)
   }
   for(let i=0;i<n;i++)view.paving.quad(spot(i,.5),spot(i,-.5),spot(i+1,-.5),spot(i+1,.5),chalk)
 }
 if(racquet){
   const margin=tennis&&club?2.36:0
   suelo(court.margin??(paddle?'#477e75':'#578460'),0,0,w+.12+2*margin,l+.14+3.46*margin,court.margin?.002:-.058)
   suelo(base,0,0,a+.16,d+.16,court.margin?.019:.006)
 }else if(!basket&&!fronton){
   const n=d>70?14:8
   for(let i=0;i<n;i++)floor(i%2?turf:'#629754',0,(i+.5-n/2)*l/n,w,l/n+.003,.005)
 }else floor(base,0,0,w,l,.006)
 for(const k of [-1,1]){
   line(k*d/2)
   side(k*a/2)
 }
 if(racquet){
   const service=paddle?d*.341:pickle?2.138:d*.269
   for(const k of [-1,1]){
     if(tennis)side(k*a*.375)
     line(k*service,a*(tennis?.75:1))
     if(pickle)side(0,d/2-service,k*(service+d/2)/2)
     if(tennis)side(0,.224,k*(d/2-.113))
   }
   if(!pickle)side(0,service*2)
   return
 }
 if(fronton){
   if(club)side(0)
   for(let j=1;j<=7;j++)line(d*(j/8-.5),a)
   return
 }
 line(0)
 arc(0,0,basket?1.801:d*.086)
 for(const k of [-1,1]){
   const area=basket?4.906:a*.61,len=basket?5.8:d*.157
   if(basket)floor('#578697',0,k*(d-len)*.5,area,len,.022)
   for(const j of [-1,1])side(j*area*.5,len,k*(d-len)*.5)
   line(k*(d/2-len),area)
   if(basket){
     arc(0,k*(d/2-len),1.81)
     arc(0,k*(d/2-1.189),6.718,k>0?Math.PI:0,k>0?2*Math.PI:Math.PI)
   }else{
     for(const j of [-1,1])side(j*area*.225,len*.357,k*(d-len*.357)*.5)
     line(k*(d/2-len*.357),area*.45)
     stripe(0,k*(d*.392),.218,.218)
   }
 }
}

function equipment(view,{kind,p,top:h,w,owner}){
 if(pieza(view,arguments[1],{kit}))return
 const {b,t,o,seto}=kit(view,p)
 if(kind==='shade'){
   if(h>7.72)view.palm(p[0],p[1],h)
   else view.pine(p[0],p[1],h)
 }else if(kind==='net'){
   for(const k of [-1,1]){
     t(pole,k*w*.49,0,h*.5,.054,h+.071,.054)
     b(white,k*w*.245,0,h-.038,w*.5,.068,.071,0,0,k*.018)
   }
   for(let j=0;j<6;j++)b('#253437',0,0,h-.18-j*.138,w,.029,.019)
   const n=Math.floor(w/.267)
   for(let j=0;j<n;j++)b('#394948',(j+.5-n/2)*w/n,0,h*.515,.019,h-.14,.024)
 }else if(kind==='goal'){
   for(const k of [-1,1]){
     b(white,k*w*.5,0,h/2,.095,h,.113)
     b('#879b96',k*w*.5,-.479,h/2,.058,Math.hypot(h,1.008),.053,0,Math.atan2(1.008,h))
     if(w<6)for(let j=0;j<5;j++)b(red,k*w*.5,0,.203+j*.394,.1,.203,.119)
   }
   b(white,0,0,h,w+.091,.104,.113)
   for(let i=0;i<=7;i++)b('#bfd1ca',0,-i*.134,h*(1-i/8),w,.023,.023)
   for(let j=-7;j<=7;j++)b('#b8c5c2',j*w/15,-.491,h/2,.024,Math.hypot(h,.979),.021,0,Math.atan2(.99,h))
 }else if(kind==='hoop'){
   b('#476788',0,0,1.717,.151,3.54,.157)
   b(pole,0,.491,3.453,.139,.128,.974)
   b('#f3f1e4',0,1.019,3.494,1.81,1.049,.101)
   for(const i of [-1,1]){
     b(ink,i*.29,1.074,3.293,.035,.444,.029)
     b(ink,0,1.074,3.293+i*.216,.616,.036,.027)
   }
   view.local(p,hoop,'#c74316',0,1.344,3.054,1,1,1,0,Math.PI/2)
   for(let j=0;j<10;j++)b(white,.188*Math.cos(j*.628),1.344+.184*Math.sin(j*.628),2.88,.03,.349,.029)
 }else if(kind==='rebound'||kind==='side'){
   b(owner==='montornes-fronton'?'#7a8559':blue,0,0,h/2,w,h,.221)
   for(const y of [.174,.961,h-.043])b(white,0,0,y,w,.053,.231)
   for(const x of [-w*.492,w*.493])b('#25396c',x,0,h/2,.21,h+.155,.362)
 }else if(kind==='screen'){
   view.local(p,view.glass,'#88bdc2',0,0,1.086,w,2.185,.071)
   for(let j=0;j<4;j++)b('#2a5051',(j/3-.5)*w,0,h/2,.089,h,.099)
   for(let j=0;j<=5;j++)b('#243e40',0,0,h-j*.144,w,.034,.034)
   for(const y of [.092,2.144,h])b('#355157',0,0,y,w,.077,.081)
 }else if(kind==='lamp'){
   const tall=h>5
   t(pole,0,0,h/2,.074,h,.077)
   t('#7e8986',0,0,.539,.115,1.232,.119)
   if(tall){
     b(pole,0,0,h,1.8,.081,.082)
     for(const x of [-.576,0,.576]){
       b('#435054',x,0,h+.197,.524,.415,.179,0,.36)
       b('#e9e9d8',x,.066,h+.145,.432,.341,.133,0,.36)
     }
   }else{
     o(white,0,0,h+.065,.221,.245,.224)
     view.lights.push([p[0],view.height(p[0],p[1])+h,p[1]])
   }
 }else if(kind==='olive'){
   t(wood,0,0,1.094,.202,2.211,.176,.407,0,-.076)
   for(let i=0;i<5;i++){
     const a=i*2.39
     t('#685238',.37*Math.cos(a),-.37*Math.sin(a),1.931,.087,1.522,.078,a,0,-.736)
     seto(i%2?'#657d42':'#7f8a4c',1.045*Math.cos(a),-1.045*Math.sin(a),2.683+.185*i,2.029,1.421,2.2,a)
   }
 }else if(kind==='pier'){
   b(ivory,0,0,h/2,w,h,.596)
   b(white,0,0,h,w+.09,.112,.691)
 }else if(kind==='fence'){
   b('#3264aa',0,0,.149,w,.59,.22)
   const count=Math.floor(w/.197)
   for(let j=0;j<count;j++)b(white,(j+.5-count/2)*w/count,0,1.125,.042,1.588,.045)
   for(const y of [.472,1.75])b(white,0,0,y,w,.057,.086)
   b(white,-.5*w,0,h/2,.114,h+.127,.117)
 }else if(kind==='flag'){
   t(ink,0,0,h/2,.023,h,.023)
   b(red,.19,0,h-.084,.38,.201,.039)
   t('#283626',0,0,.049,.097,.011,.097)
 }
}

function miniature(view,p,i){
 const {floor,b}=kit(view,p)
 floor('#c4b197',0,0,3.911,7.898,-.048)
 floor('#54934a',0,0,2.487,6.261,.008)
 for(const k of [-1,1]){
   b('#b68f65',k*1.229,0,.065,.09,.25,6.26)
   b('#ae9167',0,k*3.13,.066,2.532,.25,.082)
   if(i%3===0)b('#a34c3b',k*.89,0,.257,.494,.514,.913)
   if(i%3===1)b('#ae9167',k*.629,k*.921,.163,1.121,.33,.278,k*.38)
 }
 if(i%3===0)b('#e8d4b8',0,0,.54,2.227,.133,.984)
 if(i%3===2)for(const k of [-1,1])b('#e1b580',0,k*.553,.121,1.62,.076,1.179,0,k*.252)
}
// The club lawn follows OSM 170564765. Subdivide long edges instead of
// spanning both sides of the grounds with one flat polygon.
function clubLawn(view){
 const ring=boundary.map(([x,z])=>new Vector2(x,z))
 const add=(a,b,c)=>{
   const da=a.distanceToSquared(b),db=b.distanceToSquared(c),dc=c.distanceToSquared(a)
   const longest=Math.max(da,db,dc)
   if(longest<121){
     const point=({x,y:z})=>[x,view.height(x,z)-.153,z]
     view.paving.tri(point(a),point(b),point(c),'#8eaa59')
   }else{
     if(longest===db)[a,b,c]=[b,c,a]
     else if(longest===dc)[a,b,c]=[c,a,b]
     const mid=a.clone().lerp(b,.5)
     add(a,mid,c)
     add(mid,b,c)
   }
 }
 for(const [a,b,c] of ShapeUtils.triangulateShape(ring,[]))add(ring[a],ring[b],ring[c])
 const path=clubWalk.slice(3).concat([[-598.21,1109.78]])
 for(const [i,p] of path.entries())if(i){
   const [x,z]=path[i-1],dx=p[0]-x,dz=p[1]-z
   const frame=[x+dx/2,z+dz/2,Math.atan2(dx,dz)]
   const {floor}=kit(view,frame),len=Math.hypot(dx,dz)
   floor('#d8bf96',0,0,2.52,len+.72,-.063)
   for(const k of [-1,1])floor('#e5d4b8',k*1.196,0,.109,len+.09,-.049)
 }
}

function clubhouse(view,gate){
 clubLawn(view)
 const f=kit(view,gate)
 f.floor('#d1c5ae',10.26,-5.482,108,11.914,-.094)
 for(const z of [-3.88,-1.43]){
   f.floor(z===-3.88?'#c88068':'#dbc6a7',9.75,z,102.2,2.372,-.027)
   f.floor('#e5dfc2',10.4,z+1.151,102.593,.121,.011)
 }
 f.floor('#e5cfad',-.21,-7.16,6.35,14.346,.033)
 f.sign('ENTRADA',-3.35,-3.096,1.596,.574,.248,blue,white)
 f.sign('FRARES',4.12,-3.087,1.553,.572,.244,blue,white)
 for(const k of [-1,1]){
   const x=k>0?3.65:-2.92
   for(let j=0;j<20;j++)f.b(white,x,-3.43-j*.18,1.044,.045,2.03,.04)
   for(const y of [.13,1.97])f.b(white,x,-5.134,y,.055,.086,3.484)
 }
 const {b,sign}=kit(view,sites.pistas)
 b('#345291',0,.015,4.848,10.288,3.03,.168)
 b('#e9e9df',0,.116,4.012,8.231,1.997,.15)
 sign('MAS DELS FRARES',0,.204,4.293,7.909,.997,white,blue)
 sign('CLUB DE TENNIS I PÀDEL',0,.207,3.547,6.747,.487,white,'#2a4673')
 for(let j=0;j<35;j++)b('#526976',-5.09+.3*j,.061,7.329,.022,2.145,.024)
 for(let j=0;j<9;j++)b('#526976',0,.051,6.421+j*.236,10.27,.022,.023)
 for(const x of [-5.11,0,5.11])b('#41515a',x,.04,7.353,.103,2.182,.102)
 b('#375761',0,.032,8.39,10.29,.078,.084)
 const box=kit(view,sites.box)
 box.floor('#545453',0,2.501,11.287,5.014,.013)
 for(const x of [-4.25,4.25]){
   box.b(ink,x,.728,1.842,.147,3.682,.151)
   box.b('#d8a12c',x,.65,2.777,.171,.123,.179)
   box.b(ink,x,.376,3.655,.093,.092,.742)
 }
 box.b(ink,0,.732,3.655,8.526,.13,.112)
 for(let j=0;j<8;j++){
   const x=(j-3.5)*1.009
   box.b('#555457',x,.367,3.574,.053,.061,.676)
 }
}
export function sportView(view){
 const {courts,fixtures,golf,gate}=view.plan
 for(const c of courts)markings(view,c)
 for(const q of fixtures)equipment(view,q)
 for(const [i,p] of golf.entries())miniature(view,p,i)
 if(gate)clubhouse(view,gate)
 if(courts.some(c=>c.torremar))torremar(view,{kit})
}
