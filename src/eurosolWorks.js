import {box,tube,ball} from './art.js'
import {dist} from './geo.js'
import {offset} from './ratlla.js'

const iron='#434d56',cream='#f2eade',slate='#6d7f87',steel='#bfc9c8',concrete='#b5ada3'
const blue='#244f79',clay='#ac603e',sand='#d6ae78',wood='#c7894b',orange='#ef9a34'
const half=Math.PI/2

// A compact lattice crane, parked parallel to the street, and a crawler
// at the southern end. Machinery and stage of construction are illustrative.
function crane({local},p){
 const b=(...args)=>local(p,box,...args)
 b(concrete,0,0,.627,3.54,.873,3.548)
 b(iron,0,0,1.214,2.38,.354,2.332)
 for(const x of [-.65,.65])for(const z of [-.65,.65])b(orange,x,z,7.867,.139,13.792,.139)
 for(let i=0;i<10;i++){
   for(const k of [-.65,.65]){
     const y=1.986+i*1.3,a=i%2?.785:-.785
     b(orange,k,0,y,.077,.081,1.858,0,a)
     b(orange,0,k,y,1.858,.081,.077,0,0,a)
     if(i%2===0){
       b('#dfa743',0,k,y-.64,1.419,.136,.164)
       b('#dfa743',k,0,y-.64,.164,.136,1.419)
     }
   }
 }
 b(iron,0,0,14.61,2.17,.43,2.11)
 b(orange,0,0,15.175,2.327,.832,2.279)
 b(cream,-1.27,1.261,15.682,1.478,1.925,1.918)
 b('#395363',-1.339,1.318,15.816,1.437,1.264,1.913)
 b(iron,-1.276,1.246,16.737,1.6,.184,2.106)
 for(const k of [-1,1]){
   b(orange,.563*k,5.3,15.737,.121,.137,26.83)
   b(orange,.494*k,5.3,16.686,.099,.099,26.83)
   for(let j=0;j<25;j++)b(orange,.534*k,-7.568+j*1.075,16.21,.084,.093,1.451,0,j%2?.728:-.728)
   b(orange,0,k*1.191,18.066,.15,5.221,.154,0,-k*.439)
 }
 for(let j=0;j<13;j++)b(orange,0,-8+j*2.174,15.737,1.205,.101,.101)
 b(iron,0,0,20.402,.442,.404,.835)
 for(const z of [-7.87,8.52,17.74])b(iron,0,z/2,18.547,.05,.043,Math.hypot(z,3.733),0,Math.atan(3.733/z))
 for(let i=0;i<4;i++)b(i%2?steel:slate,0,-7.869+.479*i,15.146,1.356,1.94,.449)
 b(iron,0,10.859,15.602,.814,.313,1.27)
 for(const t of [-.143,.143])b(iron,t,10.86,12.817,.034,5.784,.035)
 b(orange,0,10.86,9.999,.413,.514,.543)
}

function digger({local},p){
 const b=(...args)=>local(p,box,...args)
 for(const x of [-1.17,1.17]){
   b(iron,x,0,.695,.726,.92,3.904)
   for(let j=0;j<14;j++)b('#625f59',x,-1.821+j*.281,1.184,.741,.082,.201)
   for(let j=0;j<6;j++)local(p,tube,slate,x*1.31,-1.515+j*.603,.691,.25,.102,.25,0,0,half)
 }
 b(iron,0,0,1.23,1.99,.366,2.661)
 b(orange,0,-.243,1.697,2.981,.779,3.967)
 b(orange,.66,-.668,2.423,1.618,.867,2.724)
 b(iron,0,-2.083,2.029,2.905,.82,.473)
 b(iron,-.796,.223,2.76,1.337,2.117,2.001)
 b('#456272',-.81,.24,2.984,1.387,1.433,2.053)
 b(orange,-.79,.188,3.859,1.471,.178,2.193)
 for(const z of [-.722,1.066])b(iron,-1.506,z,2.92,.1,1.851,.117)
 b(orange,.3,2.74,3.632,.658,.529,4.228,0,-.842)
 b(orange,.3,5.28,5.15,.63,.508,2.563,0,.119)
 b(orange,.3,6.212,3.33,.481,.434,3.941,0,-1.383)
 b(iron,.3,3.752,3.664,.177,.176,4.381,0,-.439)
 b(steel,.3,5.564,3.599,.196,.181,2.861,0,-1.28)
 b(iron,.3,5.365,1.013,1.462,1.136,1.469,0,-.586)
 for(let i=-2;i<=2;i++)b(iron,.3+i*.3,4.463,.73,.147,.152,.81,0,.12)
}

// These four faces share the exact polygon with the foot and vehicle
// collision tests. The wooden access to the promenade runs outside it.
export function worksView(view){
 const {at,plan:{site},local,height,letter,paving}=view
 const top=([x,z])=>[x,height(x,z)+.106,z]
 for(let j=2;j<site.length;j++)paving.tri(top(site[0]),top(site[j-1]),top(site[j]),'#bd9465')
 for(const [i,p] of site.entries()){
   const t=site[(i+1)%site.length],l=dist(p,t),n=Math.ceil(l/2.54)
   const z=[...p,Math.atan2(t[0]-p[0],t[1]-p[1])]
   for(let j=0;j<n;j++){
     const w=l/n,k=offset(z,0,(j+.5)*w)
     const b=(...args)=>local(k,box,...args)
     const gate=i===0&&[5,6,7].includes(j)
     b(gate?slate:j%3?'#d9ddd9':'#c6cdcb',0,0,1.127,.075,2.268,w+.013)
     b('#899895',0,0,.251,.089,.36,w+.029)
     b(steel,0,0,2.25,.134,.097,w+.018)
     for(let a=1;a<9;a++)b(gate?'#7b8e9b':steel,0,w*(a/9-.5),1.277,.102,1.889,.044)
     b(iron,0,-w/2,1.21,.125,2.434,.135)
     if(gate)b(cream,-.069,0,1.115,.027,.175,w)
     if(i===0&&[3,13,23].includes(j)||i===2&&j===9){
       b(blue,-.092,0,1.374,.062,1.336,2.32)
       letter('EUROSOL',offset(k,-.147,0),1.561,2.26,.745,-half,blue,cream)
       letter('OBRAS',offset(k,-.147,0),.98,2.26,.458,-half,cream,iron)
     }
   }
 }
 const q=at(1923.42,19.04)
 const b=(...args)=>local(q,box,...args)
 // Foundations, shuttering, stacked tile pallets, sand and site cabin.
 b(concrete,1.434,-9.43,.335,14.674,.497,24.616)
 for(let j=0;j<5;j++)for(const x of [-4.713,1.483,7.734]){
   const z=-19.976+j*5.457,h=x<1?1.28:j<3?3.495:2.113
   b('#c8bfb0',x,z,.546+h/2,.661,h,.618)
   for(const k of [-.19,.19])b(iron,x+k,z,.612+h+.411,.047,1.07,.057)
   if(j===2||j===3)for(const u of [-.38,.38])b(wood,x+u,z,1.586,.103,2.334,.827)
   if(j<4)b(concrete,x,z+2.768,.672,.371,.305,5.537)
 }
 for(const x of [-6.416,-4.922,-3.39])for(const z of [8.78,10.664,12.557]){
   b(wood,x,z,.291,1.292,.176,1.601)
   for(let i=0;i<7;i++)b(i%2?clay:'#c6784b',x,z,.45+i*.152,1.245,.133,1.574)
   for(const k of [-.38,.38])b(cream,x+k,z,.848,.071,1.116,1.608)
 }
 for(const t of [[7.57,-24.39,3.23],[4,-25.17,2.31],[-.83,-26.44,2.95]])
   local(q,ball,sand,t[0],t[1],-.287,t[2]*1.231,t[2],t[2])
 for(const z of [22.1,26.17]){
   b(blue,-5.7,z,1.713,3.917,3.09,3.986)
   b(cream,-5.7,z,3.296,4.13,.205,4.174)
   for(const side of [-2,2]){
     b(cream,-5.7+side,z,2.037,.156,1.294,2.113)
     b('#435d6e',-5.7+side*1.039,z,2.048,.088,1.066,1.914)
   }
 }
 crane(view,offset(q,-5.088,-3.43))
 digger(view,offset(q,2.788,19.7))
}
