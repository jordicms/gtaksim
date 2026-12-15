import {box,tube,ball,cone} from './art.js'
import {marketView} from './marketView.js'
import {worksView} from './eurosolWorks.js'
import {offset} from './ratlla.js'
import {frontages} from './eurosol.js'
import {terraceTable} from './beachBusinessView.js'

const white='#fbfaf4',ivory='#f4ecd8',honey='#c59365',brick='#ab5139'
const navy='#1d528e',wave='#77b7dc',sea='#2e7988',ink='#302c32',iron='#404842'
const half=Math.PI/2

function tiles({height,paving,local,plan}){
 for(const {q,w,l,name} of plan.floors){
   const tile=name==='villalmar'?'#d4ab88':name==='belumar'?'#e1c4a4':'#c47059'
   const pt=(x,z,h)=>{
     const [a,b]=offset(q,x,z)
     return [a,height(a,b)+h,b]
   }
   for(let z=-l/2;z<l/2;z+=1.29){
     const t=Math.min(l/2,z+1.29)
     paving.quad(pt(-w/2,z,.144),pt(-w/2,t,.144),pt(w/2,t,.144),pt(w/2,z,.144),tile)
     paving.quad(pt(-w/2,z,-.052),pt(-w/2,t,-.052),pt(-w/2,t,.144),pt(-w/2,z,.144),honey)
     paving.quad(pt(w/2,z,.144),pt(w/2,t,.144),pt(w/2,t,-.052),pt(w/2,z,-.052),honey)
   }
   for(const z of [-l/2,l/2])paving.quad(pt(-w/2,z,.144),pt(w/2,z,.144),pt(w/2,z,-.055),pt(-w/2,z,-.055),honey)
   const n=Math.floor(l/.84)
   for(let i=1;i<=n;i++)local(offset(q,0,i*l/n-l/2),box,'#b9937f',0,0,.148,w,.005,.015)
 }
}

function dining(view){
 const {plan,local,palm,pine}=view
 for(const {q,l,type} of plan.rails){
   const b=(...args)=>local(q,box,...args)
   const n=Math.ceil(l/2.54)
   if(type==='stone'){
     b('#948269',0,0,.244,.252,.449,l)
     for(let j=0;j<2;j++){
       const m=Math.floor(l/(.36+.121*j))
       for(let i=0;i<m;i++)b(i%4===0?'#cbc2b0':i%3?'#d2b798':'#c7a687',
         -.014,(i+.5-m/2)*l/m,.223+.154*j,.26,.136,l/m-.022)
     }
     b(white,0,0,.46,.32,.073,l)
     for(const y of [.659,.98])b(white,0,0,y,.081,.087,l)
     for(let i=0;i<=n;i++)b(white,0,(i/n-.5)*l,.745,.087,.646,.085)
   }else if(type==='wave'){
     b(white,0,0,.427,.25,.646,l)
     b(wave,-.129,0,.465,.025,.225,l)
     for(let i=0;i<=n;i++)b(white,0,(i/n-.5)*l,.722,.342,1.177,.371)
     const m=n*8
     for(let j=0;j<m;j++){
       const z=(j+.5-m/2)*l/m,h=1.338+.073*Math.cos(j*Math.PI/4)
       b(wave,.056,z,(h+.72)/2,.1,h-.72,l/m+.012)
       b(ink,-.065,z,.972,.031,.442,.034)
       b(iron,-.071,z,1.169+.061*Math.sin(j*Math.PI/4),.026,.038,l/m+.025,0,-.153*Math.cos(j*Math.PI/4))
     }
   }else if(type==='slat'){
     b(white,0,0,.298,.26,.521,l)
     b(white,0,0,1.215,.125,.09,l)
     const m=Math.ceil(l/.191)
     for(let i=0;i<m;i++)b(i>m-23&&i%2?navy:white,0,(i+.5-m/2)*l/m,.863,.095,.8,l/m-.031)
   }else{
     b(brick,0,0,.312,.253,.509,l)
     for(const y of [.593,1.038])b(white,0,0,y,.135,.11,l)
     for(let i=-1;i<=1;i++)b(white,0,i*l*.491,.724,.129,.888,.14)
     for(let i=-5;i<=5;i++)b(white,0,i*l/12,.76,.038,.439,.052)
   }
 }
 for(const {q,name} of plan.tables){
   const colors=name==='villalmar'?[white,iron,'#e1c89d']:name==='belumar'?[navy,white,ivory]:[ink,iron,honey]
   terraceTable(view,q,0,0,.144,colors)
   local(q,tube,white,-.202,0,.996,.147,.033,.147)
   local(q,tube,sea,.118,.123,1.086,.053,.213,.053)
   local(q,tube,white,.118,.123,1.21,.031,.067,.031)
   local(q,box,'#eee4c9',.202,-.173,1.067,.07,.192,.159)
 }
 for(const {q,kind} of plan.posts){
   local(q,tube,white,0,0,1.58,.073,3.051,.073)
   local(q,tube,kind==='blue'?navy:ivory,0,0,.391,.099,.612,.099)
 }
 for(const {q,h,kind} of plan.trees)(kind==='palm'?palm:pine)(q[0],q[1],h)
}

function villalmar(view){
 const {local,letter,plan}=view
 const q=frontages.villalmar,b=(...args)=>local(q,box,...args)
 for(const p of plan.arches){
   local(p,box,white,0,0,1.27,.392,2.38,.367)
   local(p,box,'#b79a7f',0,0,.583,.55,1.082,.514)
   local(p,box,ivory,0,0,1.138,.596,.08,.54)
 }
 // Voussoirs in the plane of the street. The arch is open below.
 for(let i=0;i<24;i++){
   const a=(i+.5)*Math.PI/24
   const z=3.12+1.594*Math.cos(a),y=2.372+1.457*Math.sin(a)
   b(white,0,z,y,.398,.252,.411,0,a)
   if(i>=6&&i<18)b('#3875ad',-.206,z,y,.035,.248,.369,0,a)
 }
 b(navy,-.23,3.12,3.751,.065,.457,2.095)
 letter('VILLALMAR',offset(q,-.274,3.12),3.75,2.085,.459,-half,navy,white)
 // A smaller peaked marquee overlaps the last bay of the long lunch room.
 for(let j=0;j<4;j++){
   const z=-18.79+j*5.32
   b(j===2?white:'#eee7d9',2.657,z,3.28,5.136,.122,5.333,0,0,.056)
   for(const x of [.472,4.82])b(white,x,z,3.04,.134,.137,5.335)
   b(white,2.677,z-2.65,3.083,5.13,.205,.117)
 }
 b(white,.13,-10.815,3.039,.137,.557,21.32)
 for(const [text,z,w,clr] of [['PIZZERÍA',-18.42,4.432,ink],['KEBAB',-14.48,3.348,ink],
   ['FRANKFURT VILLALMAR',-9.229,6.927,navy],['BOCATERÍA',-3.317,4.59,ink]]){
   letter(text,offset(q,.048,z),3.041,w,.544,-half,white,clr)
 }
 local(q,cone,white,2.78,-1.508,3.634,3.188,1.169,2.822,.15)
 b(white,.013,-1.405,3.07,.27,.54,4.852)
 letter('RESTAURANTE',offset(q,-.137,-1.405),3.068,4.726,.527,-half,white,ink)
 b(white,.014,5.098,2.017,.104,4.11,.102)
 b(navy,.014,5.098,4.276,.698,1.86,.431)
 for(const k of [-1,1])letter('BAR',offset(q,.014,5.098+.235*k),4.523,.66,.48,k===1?0:Math.PI,navy,white)
 // The pitched roof is visible from the palm-lined avenue and the air.
 for(const k of [-1,1]){
   const x=9.76+k*4.371
   b(brick,x,9.862,4.253,9.203,.172,20.302,0,0,-k*.159)
   for(let j=0;j<64;j++)b(j%4?'#ca6741':'#d18b57',x,.037+j*.316,4.37,9.153,.136,.14,0,0,-k*.159)
 }
 for(let i=0;i<6;i++)local(q,ball,i%3?'#788740':'#546c3b',1.33,12.737+i*1.168,.929,.828,.848,.836)
}

function belumar(view){
 const {local,letter}=view
 const q=frontages.belumar,b=(...args)=>local(q,box,...args)
 const frame=(x,w,a,end,n,fabric)=>{
   const mid=x+w/2,l=end-a
   for(const u of [x,mid,x+w])b(white,u,a+l/2,u===mid?4.128:3.022,.088,.116,l+.062)
   for(let j=0;j<=n;j++){
     const z=a+l*j/n
     b(white,mid,z,3.015,w+.083,.088,.093)
     b(white,mid,z,3.566,.074,1.138,.087)
     for(const k of [-1,1]){
       const h=Math.hypot(w*.5,1.108),angle=-k*Math.atan2(1.108,w*.5)
       b(white,mid+k*w/4,z,3.565,h+.133,.093,.091,0,0,angle)
       if(j<n&&fabric.includes(j))b(j%2?white:'#ece8db',mid+k*w/4,z+l/n*.5,3.631,h+.056,.065,l/n+.017,0,0,angle)
     }
   }
 }
 frame(1.147,6.52,-15.17,-1.82,3,[0,1])
 frame(1.147,6.52,1.88,8.16,2,[])
 frame(2.18,7.88,11.61,31.09,4,[0,2,3])
 // Two open gates. The palms and the pine rise through gaps in the roof.
 for(const k of [-1,1]){
   b(white,1.001,1.326*k,.919,.335,1.686,.345)
   b(navy,1.393,1.383*k,1.903,.156,3.636,.149)
   b(ink,1.912,1.316*k,.987,1.43,.067,.042)
   b(ink,1.912,1.316*k,1.547,1.43,.05,.043)
   for(let i=0;i<8;i++)b(ink,1.233+i*.196,k*1.316,.877,.033,1.479,.04)
 }
 b(navy,1.393,0,3.57,.21,.162,2.919)
 b(white,1.251,0,3.58,.084,.524,2.79)
 letter('BELUMAR',offset(q,1.192,0),3.581,2.736,.527,-half,white,navy)
 b(white,1.928,10.899,1.373,.133,2.733,.108)
 local(q,tube,navy,1.873,10.898,2.66,.743,.189,.743,0,0,half)
 local(q,tube,white,1.753,10.898,2.66,.658,.046,.658,0,0,half)
 b(navy,1.667,10.898,2.66,.11,.385,1.969)
 letter('TERRAZA',offset(q,1.59,10.898),2.662,1.962,.363,-half,navy,white)
 b(white,2.165,21.35,2.977,.156,.512,19.584)
 for(const [text,z] of [['Restaurante',14.03],['Belumar',20.971],['Paellas',27.795]]){
   letter(text,offset(q,2.038,z),2.976,4.542,.495,-half,white,navy)
 }
 for(let i=0;i<19;i++)b(white,2.124,27.807+i*.187,1.965,.077,1.674,.183)
 // The wall behind the awnings carries the blue wave and a yellow sun.
 b('#407fa1',7.54,.932,4.751,.259,2.798,19.824)
 for(let i=0;i<40;i++){
   const h=.456+.325*Math.cos(.425*i)+.21*Math.sin(.253*i)
   b(i%9?wave:'#c2dfe6',7.389,-8.716+i*.494,3.682+h/2,.089,h+.401,.513)
 }
 local(q,tube,'#ffde87',7.349,-4.541,5.179,.679,.094,.679,0,0,half)
 for(const y of [5.933,6.234])b('#a8673b',7.33,.93,y,.422,.192,20.049)
 for(const z of [-8.916,-4.767,-.65,3.715,7.821,10.774])
   b('#935f3e',7.298,z,4.886,.216,2.567,.19)
 b('#d5b484',7.596,5.85,1.71,.32,3.291,8.78)
 b(brick,6.998,5.85,3.352,1.617,.187,8.98,0,0,.26)
 for(let j=0;j<37;j++)b(j%4?'#c9663a':'#d18b58',6.986,1.524+j*.239,3.49,1.647,.147,.162,0,0,.26)
 for(const z of [3.06,5.89,8.66]){
   b(ink,7.376,z,1.748,.144,2.203,2.103)
   b('#496564',7.281,z,1.986,.072,1.576,1.899)
   for(let i=0;i<10;i++){
     const a=i*Math.PI/5
     b(i%5===0||i%5===2?white:'#b54f38',7.157,z+.422*Math.cos(a),1.893+.422*Math.sin(a),.108,.301,.104,0,a)
   }
 }
}

function palmeral(view){
 const {local,letter}=view,q=frontages.pinguins
 const b=(...args)=>local(q,box,...args)
 for(const z of [-4.277,4.277]){
   b(white,1.42,z,.832,2.93,1.434,.16)
   b('#975e3c',2.93,z,1.686,.206,3.396,.212)
   b(white,1.47,z,2.911,3.18,.19,.155)
 }
 for(let j=0;j<25;j++)b(j%4?'#ac7752':'#c8966a',1.398,(j-12)*.367,3.393,3.393,.135,.352,0,0,-.076)
 for(const z of [-4.274,-1.124,1.124,4.274])b('#7f5030',1.444,z,3.263,3.509,.174,.198,0,0,-.076)
 b('#905e42',3.124,0,3.126,.196,.388,9.42)
 for(let i=0;i<4;i++)b(honey,3.205,0,3.023+i*.073,.06,.052,9.437)
 letter('PINGÜIN’S',offset(q,3.247,0),3.121,3.27,.407,half,ivory,'#a53932')
 // Three penguins over the entrance, made from the same shapes as
 // the rest of the scene so they catch the changing light.
 for(let i=-1;i<=1;i++){
   const y=i===0?3.929:3.74,z=.728*i
   local(q,ball,ink,2.987,z,y,.284,.487,.299)
   local(q,ball,ink,3.035,z,y+.365,.256,.247,.245)
   local(q,ball,white,3.137,z,y-.037,.171,.35,.21)
   local(q,cone,'#ed9335',3.329,z,y+.373,.075,.193,.093,0,0,-half)
   for(const k of [-1,1]){
     local(q,ball,'#e7953c',3.062,z+.144*k,y-.451,.164,.065,.08)
     local(q,ball,ink,3.035,z+.258*k,y+.028,.098,.273,.096,0,k*.48)
     local(q,ball,white,3.241,z+.095*k,y+.432,.047,.05,.038)
   }
 }
}

export function eurosolView(view){
 worksView(view)
 marketView(view)
 tiles(view)
 dining(view)
 villalmar(view)
 belumar(view)
 palmeral(view)
}
