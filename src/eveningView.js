import {SphereGeometry,CylinderGeometry} from 'three'
import {Batch,box,tube,ball,contactPatch} from './art.js'
import {vivero,pesoPropio} from './acabado/piloto/zona.js'
import {dist,random} from './geo.js'
import {offset} from './ratlla.js'
import {streetFrame} from './coastProps.js'
import {at,chairPlace,wallLamps,plazaLeft,plazaTop,plazaRight,plazaFoot,canopies,fence} from './evening.js'

const iron='#343437',silver='#a7a89d',cream='#f8edd5',milk='#f7f6eb',black='#26272b'
const wood='#8b5636',moss='#436138',clay='#a96854',brass='#dcad68'
const cupola=new SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI*.5)
const parasol=new CylinderGeometry(.03,1,1,12)
const roof=new CylinderGeometry(.03,1,1,18)

function squares({paving,strip,map}){
 // Follow both sides of the wedge at Select up to the narrowest point.
 // Run parallel short courses to avoid paving over the day traffic lane.
 const left=dist(plazaLeft,plazaTop),right=dist(plazaFoot,plazaRight)
 for(let i=0;i<60;i++){
   const t=(i+.5)/60
   const a=at(plazaLeft,plazaTop,left*t,-.53)
   const b=at(plazaFoot,plazaRight,right*t,-.31)
   strip(paving,a,b,1.33,0,.005,'#e1d6c6',.08)
 }
 const accents=[[-1074.25,-122.71],[-1057.1,-121.37],[-1041.18,-162.82]]
 for(const [i,p] of accents.entries())strip(paving,p,accents[(i+1)%3],.29,0,.022,'#b99580')
 const a=[-856.5,-185.4],b=[-853.7,-133]
 const step=t=>at(a,b,t,0)
 const length=dist(a,b)
 strip(paving,a,b,7.85,6.11,-.023,'#f1e4d4')
 for(const d of [2.41,4.95,7.96])strip(paving,a,b,.356,d,-.004,clay)
 for(let t=13;t<length;t+=3.46)strip(paving,step(t),step(t+.3),5.94,5.17,-.003,clay)
 // Fill the longer, pale pavement outside the white gates on Barcelona.
 for(const id of [520371490,470381888]){
   const p=map.roads.find(r=>r.id===id)?.p
   if(!p)continue
   const a=p.at(id===520371490?-2:0),b=p.at(id===520371490?-1:1)
   strip(paving,a,b,5.84,6.19,-.022,'#eee8d7',.51)
   for(const d of [3.44,6.72])strip(paving,a,b,.171,d,-.011,'#bbaa95')
 }
 strip(paving,[-832.6,-571.8],[-824.9,-593.1],9.45,0,-.045,'#d7cdb6')
 strip(paving,[-821.42,-595.1],[-807.68,-598.46],8.94,0,-.042,'#dbd2c0')
}

function porch(view,{p,name,width:w,depth:d}){
 const {local,letter,glass,lights,height}=view
 const white=name==='corb',cloth=white?milk:'#f2e5ce',ink=white?black:'#7f4831'
 const h=white?2.99:2.91
 const part=(...a)=>local(p,box,...a)
 for(const k of [-1,1]){
   part(cloth,0,k*d*.25,h+.11,w+.083,.069,d*.53,0,k*.135)
   part(cloth,0,k*d*.5,h-.101,w+.115,.422,.086)
   part(ink,0,k*d*.5,h-.29,w+.117,.028,.098)
   part(cloth,k*w*.5,0,h-.105,.091,.41,d+.096)
   for(const u of [-1.35,1.35,w*.5-.07,.07-w*.5])part(silver,u,0,h,.063,.071,d)
   // Name both edges so the address is legible from the dining room too.
   const point=offset(p,0,k*(d*.5+.056))
   letter(white?'el CORB   ·   ROCK CAFÉ':'Restaurante    Casa Vicente    Comidas Caseras',
     point,h-.085,white?3.92:w-.46,.36,k<0?Math.PI:0,cloth,ink)
   if(white){
     for(const side of [-1,1]){
       for(let j=0;j<12;j++){
         const y=.04+.194*j/11
         part(black,side*(2.11+j*.174),k*(d*.5+.05),h-.275+y/2,.176,y,.019)
         if(j%2)part(black,side*(2.03+j*.174),k*(d*.5+.05),h+.024,.052,.059,.022,0,0,.57)
       }
     }
   }else{
     part(cloth,0,k*d*.49,h-.602,w,.67,.043)
     if(k===1){
       for(const side of [-1,1]){
         local(p,glass,silver,side*(1.35+w/2)*.5,k*d*.482,1.052,w/2-1.42,1.84,.045)
         part(cloth,side*(1.35+w/2)*.5,k*d*.482,.11,w/2-1.42,.327,.055)
       }
     }
   }
 }
 for(const v of [-2.7,0,2.7]){
   const [x,z]=offset(p,v,0)
   lights.push([x,height(p[0],p[1])+h-.33,z,'terrace'])
   part(iron,v,0,h-.13,.024,.355,.024)
   local(p,ball,'#ffe9ae',v,0,h-.31,.083,.086,.084)
 }
}

function dining(view,p,n){
 const {local,shadow,rng}=view
 const b=(...a)=>local(p,box,...a)
 local(p,shadow,0xffffff,0,0,.055,2.2,1,n>2?2.05:1.41)
 b(iron,0,0,.37,.087,.731,.087)
 b(iron,0,0,.042,.447,.072,.417)
 b(wood,0,0,.751,.684,.053,.669)
 b('#d5b68f',0,0,.779,.669,.024,.657)
 if(rng()<.72){
   local(p,tube,milk,.14,.08,.809,.107,.024,.107)
   local(p,tube,'#adc7c2',-.16,-.15,.85,.042,.128,.043)
   b(clay,.14,-.205,.87,.13,.16,.026)
 }
 for(let i=0;i<n;i++){
   const chair=chairPlace(p,i)
   const seat=(col,x,z,y,w,h,d)=>local(chair,box,col,x,z,y,w,h,d)
   seat('#343336',0,0,.452,.425,.052,.47)
   seat(iron,.21,0,.68,.054,.435,.47)
   for(let j=0;j<3;j++)seat('#4a494b',.24,0,.63+j*.095,.018,.062,.46)
   for(const k of [-1,1])for(const s of [-1,1])seat(iron,k*.166,s*.187,.235,.034,.444,.034)
 }
}

function pot({local},p,w){
 local(p,box,'#9baca6',0,0,.206,w,.411,.447)
 local(p,box,'#718580',0,0,.394,w+.032,.068,.488)
 local(p,box,'#584235',0,0,.436,w-.062,.037,.422)
 for(let i=0;i<9;i++){
   const t=(i-4)*w*.101,h=.254+(i*3%7)*.037
   local(p,ball,i%2?moss:'#78904a',t,.08*Math.sin(i),.52,.087,h*.53,.098,0,0,-t)
 }
 local(p,ball,'#75a14f',-.25,0,.921,.108,.54,.092)
 for(const k of [-1,1])local(p,ball,'#669151',-.25+k*.12,0,.953+k*.1,.081,.224,.082,0,0,-.51*k)
}

function fixtures(view,{p,type,w,span,h,base,chairs,dark}){
 const {height,local,shadow,lights,palm,rng,plants}=view
 const b=(...a)=>local(p,box,...a),t=(...a)=>local(p,tube,...a)
 switch(type){
 case 'table':dining(view,p,chairs);break
 case 'pot':pot(view,p,w);break
 case 'shade':
   t(silver,0,0,1.3,.032,2.6,.032)
   local(p,parasol,milk,0,0,2.48,1.439,.396,1.439)
   for(let j=0;j<6;j++)local(p,box,cream,0,0,2.269,2.86,.023,.02,j*Math.PI/6)
   t(iron,0,0,2.69,.041,.087,.041)
   break
 case 'lamp':
   t(iron,0,0,h/2,.067,h,.067)
   t(iron,0,0,.304,.106,.61,.106)
   t(iron,0,0,h-.27,.508,.09,.508)
   t('#ffe0a6',0,0,h-.211,.223,.118,.223)
   local(p,roof,iron,0,0,h,.47,.262,.47)
   for(const u of [-.31,.31])b(iron,u,0,h-.146,.026,.23,.036,0,0,-u*2)
   lights.push([p[0],height(p[0],p[1])+h-.253,p[1],'shared'])
   break
 case 'post':{
   const dh=height(base[0],base[1])-height(p[0],p[1]),a=2.94+dh
   b(milk,0,0,a*.5-.03,.098,a+.1,.098)
   b(silver,0,0,.07,.155,.224,.157)
   break
 }
 case 'tree':{
   b('#807464',0,0,.038,.97,.072,.92)
   b('#554531',0,0,.079,.812,.025,.79)
   // Con el acabado, el árbol va aparte para poder cambiarlo.
   const {huerto}=vivero,suyo=huerto&&pesoPropio(p[0],p[1])>.5
   if(suyo)huerto.puestos.push({p:[p[0],height(p[0],p[1]),p[1]],kind:'evening',ancho:1.2,alto:h/5})
   const arbol=suyo?view.aparte:local
   arbol(p,tube,'#755f47',0,0,h*.32,.147,h*.64,.141)
   for(let j=0;j<5;j++){
     const a=j*2.39,x=Math.cos(a)*h*.131,z=Math.sin(a)*h*.131
     arbol(p,tube,'#75614b',x*.5,z*.5,h*.54,.067,h*.304,.067,-a,0,-.473)
     arbol(p,ball,j%2?'#49773e':'#688046',x,z,h*(.78+.086*rng()),h*.207,h*.182,h*.204)
     arbol(p,plants.Seto,0xffffff,x+.14,z-.19,h*.846,h*.372,h*.393,h*.377)
   }
   local(p,shadow,0xffffff,0,0,.047,3.8,1,3.26)
   break
 }
 case 'bench':
   b('#c4bcb0',0,0,.388,1.92,.166,.518)
   for(const x of [-.69,.69])b('#ada397',x,0,.177,.242,.356,.475)
   local(p,shadow,0xffffff,0,0,.066,2.71,1,.97)
   break
 case 'sphere':
   local(p,ball,'#4d4946',0,0,.241,.235,.241,.235)
   t(iron,0,0,.057,.168,.117,.168)
   local(p,shadow,0xffffff,0,0,.05,.862,1,.842)
   break
 case 'bollard':
   t(iron,0,0,.355,.056,.798,.056)
   t('#b3b0a7',0,0,.673,.057,.053,.057)
   t(black,0,0,.746,.066,.094,.066)
   break
 case 'palm':palm(p[0],p[1],h);break
 case 'pier':
   b(dark?black:milk,0,0,dark?1.31:.856,.448,dark?2.68:1.799,.439)
   break
 case 'fence':{
   const n=Math.ceil(span/2.63)
   for(let j=0;j<n;j++){
     const width=span/n,q=offset(p,width*(j+.5-n/2),0)
     local(q,box,milk,0,0,.313,width+.03,.772,.287)
     for(const v of [.718,1.53])local(q,box,milk,0,0,v,width,.053,.078)
     for(let k=0;k<8;k++){
       const x=width*(k+.5-4)/8
       local(q,box,milk,x,0,1.115,.022,.838,.02)
       for(const s of [-1,1])local(q,box,milk,x,0,1.113,.022,.667,.027,0,0,s*.508)
     }
     local(q,box,milk,-width/2,0,.862,.236,1.74,.342)
     local(q,box,'#435a42',0,.346,.85,width+.048,1.332,.332)
   }
   break
 }
 }
}

// The two round roofs sit behind the screened garden wall. Their bases
// overlap the footprint of building 779 so the silhouette also reads in flight.
function garden(view){
 const {local,height,letter,lights}=view
 for(const [x,z,r,h] of [[-812.21,-578.14,2.4,1.42],[-812.87,-586.14,1.88,1.25]]){
   const p=[x,z,-1.49]
   const b=(...a)=>local(p,box,...a)
   local(p,tube,cream,0,0,3.54,r,2.52,r)
   local(p,tube,milk,0,0,4.87,r+.06,.167,r+.06)
   local(p,cupola,milk,0,0,4.917,r,h,r)
   local(p,tube,brass,0,0,5.02+h,.067,.35,.067)
   for(let j=0;j<12;j++){
     const a=j*Math.PI/6
     b('#6a5a46',r*Math.sin(a),r*Math.cos(a),4.058,.253,.746,.055,a)
     b(cream,(r+.036)*Math.sin(a),(r+.036)*Math.cos(a),3.671,.326,.059,.095,a)
   }
 }
 for(const p of [[-818.87,-572.57,-1.485],[-817.68,-586.85,-1.485]]){
   local(p,tube,milk,0,0,2.18,.287,4.418,.287)
   local(p,tube,cream,0,0,4.438,.395,.19,.395)
   local(p,roof,milk,0,0,4.875,.323,.75,.323)
   local(p,ball,brass,0,0,5.262,.08,.08,.08)
 }
 for(const [mid,dark] of [[6.355,false],[17.83,true]]){
   const p=offset(fence,mid,0)
   if(dark){
     local(p,box,black,0,0,2.402,2.83,.679,.45)
     for(const k of [-1,1])local(p,box,black,k*.871,0,1.997,.476,.306,.417,0,0,.7*k)
     letter('TOBIKO',offset(p,0,-.238),2.431,1.982,.465,Math.PI,black,cream)
   }else{
     local(p,box,milk,0,0,2.564,2.76,.286,.28)
     letter('Casablanca',offset(p,0,-.159),2.582,2.26,.237,Math.PI,milk,'#746045')
   }
   for(const k of [-1,1]){
     const [x,z]=offset(p,k*1.23,0)
     local(p,ball,'#ffe9c1',k*1.23,0,2.88,.153,.149,.153)
     lights.push([x,height(p[0],p[1])+2.88,z,'terrace'])
   }
 }
}

function doorLights({height,local,lights,letter}){
 // A round blade sign can be read from either end of Barberà.
 const beer=[-940.08,-73.893,3.0367]
 local(beer,box,iron,0,.49,3.106,.054,.052,1.08)
 local(beer,box,iron,0,.045,2.966,.106,.47,.12)
 local(beer,tube,'#474344',0,.667,2.765,.336,.104,.336,0,0,Math.PI/2)
 local(beer,tube,'#e1c383',0,.667,2.765,.304,.12,.304,0,0,Math.PI/2)
 local(beer,tube,'#384458',0,.667,2.765,.277,.133,.277,0,0,Math.PI/2)
 for(const k of [-1,1])letter('St. Pauli',offset(beer,.073*k,.667),2.765,.481,.136,k*Math.PI/2,'#384458','#f7eed2')
 for(const [x,z,a,h] of wallLamps){
   const p=[x,z,a]
   local(p,box,iron,0,.057,h+.38,.172,.72,.166)
   local(p,box,iron,0,.452,h+.57,.061,.071,.86)
   local(p,box,iron,0,.417,h+.412,.041,.046,.69,0,-.477)
   local(p,tube,iron,0,.814,h+.44,.036,.324,.036)
   local(p,roof,iron,0,.814,h+.236,.291,.212,.291)
   local(p,tube,'#ffdea5',0,.814,h,.162,.297,.162)
   local(p,tube,iron,0,.814,h-.175,.18,.063,.18)
   for(const k of [-1,1])for(const l of [-1,1])
     local(p,box,iron,k*.117,.814+l*.117,h,.02,.322,.02)
   const q=offset(p,0,.824)
   lights.push([q[0],height(x,z)+h,q[1],'tomas'])
 }
 // Only put light sources on an actual fitting. Keep the warm spill small
 // on narrow streets so the neighbouring lettering remains legible.
 const list=[
   [-1037.48,-171.42,.825,2.49],[-1057.21,-150,.825,2.58],[-1061.17,-145.39,.825,2.58],
   [-1091.06,94.08,-1.39,2.76],[-1091.78,99.07,-1.39,2.76],
   [-978.93,-58.63,-1.51,2.75],[-997.22,-59,1.64,2.46],[-949.31,-75.12,3.04,3.03],
   [-994.64,-437.38,-.94,2.65],[-1012.84,189.96,1.63,2.83],
   [-1018.35,-263.24,3.11,2.64],
   // The private fitting is on the narrow door below the flight (Querol 30).
   [-869.732,62.143,1.4677,2.47],
   [-939.34,-81.73,-.074,2.56],[-862.17,-139.84,1.63,2.56]
 ]
 for(const [x,z,a,h] of list){
   const p=[x,z,a]
   local(p,box,iron,0,.153,h+.199,.058,.052,.372)
   local(p,roof,iron,0,.341,h+.122,.158,.154,.158)
   local(p,ball,'#ffe89f',0,.345,h,.081,.099,.085)
   const q=offset(p,0,.392)
   lights.push([q[0],height(x,z)+h,q[1],'terrace'])
 }
}
export function eveningView(view){
 const plan=(view.map.street||view.map.inland)?.evening
 if(!plan)return
 const setup=streetFrame({...view,shadow:contactPatch(),rng:random(8207)})
 const lote=vivero.huerto&&new Batch(vivero.huerto.grupo(view.scene),112)
 if(lote)setup.aparte=streetFrame({...view,batch:lote}).local
 squares(setup)
 for(const awning of canopies)porch(setup,awning)
 for(const item of plan.items)fixtures(setup,item)
 garden(setup)
 doorLights(setup)
 lote?.flush()
}
