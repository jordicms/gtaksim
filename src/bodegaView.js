import {PI,cone} from './art.js'
import {kit} from './hotelGardens.js'
import {offset} from './ratlla.js'
import {bodega,alley} from './gual.js'

const white='#fbfaf3',cream='#ede0c7',slab='#b8aa96',brick='#93503a',grass='#7f924e',
 stone='#a9846b',iron='#2b2c2d',charcoal='#323634',wood='#655342',silver='#a7aba8',
 pairs=[-1,1],half=PI/2

function crest({b},x,z,y,w,rise){
 const steps=27
 for(let j=0;j<steps;j++){
   const k=(j+.5)/steps-.5
   const h=rise*(1-k*k*4),a=Math.atan(-8*rise*k/w)
   b(cream,x+k*w,z,y+h/2-.053,w/steps+.004,h+.128,.247)
   b(slab,x+k*w,z+.015,y+h,w/steps/Math.cos(a)+.019,.155,.322,0,0,a)
   b(cream,x+k*w,z+.022,y+h+.067,w/steps/Math.cos(a)+.021,.067,.365,0,0,a)
 }
}

// The figure above the entrance is a small, pale silhouette, also
// visible on the axis of the promenade behind the trees.
function figure(view,y){
 const {o,t}=kit(view,bodega)
 t(slab,0,0,y,.27,.15,.25)
 t(cream,0,0,y+.112,.19,.156,.186)
 view.local(bodega,cone,cream,0,0,y+.688,.209,1.228,.161)
 o('#c6b89a',.017,.015,y+1.062,.132,.254,.104)
 o(slab,.026,.067,y+1.33,.092,.113,.091)
 o(cream,.026,.017,y+1.372,.101,.117,.093)
 o(cream,.172,.051,y+1.004,.08,.2,.08,0,.035,-.157)
 o(cream,-.129,.101,y+1.072,.075,.212,.071,0,.275,.257)
}
function zebra({strip,paint},p,u,v,d){
 for(let j=-3;j<=3;j++)strip(paint,offset(p,u+j*.421,v-d),offset(p,u+j*.421,v+d),.214,0,.071,white)
}
function cycle(view,k){
 const {floor}=k
 floor('#8b8985',0,16.759,31.62,4.479,.026)
 for(const z of [16.211,18.783])floor(white,0,z,23.61,.071,.044)
 for(let j=-6;j<=6;j++)floor(white,j*1.82,17.503,.876,.059,.044)
 // V78, V81. Solo hay una cebra en el paseo de Gual. Los dos
 // extremos del carril bici se señalizan desde viario/d1.
 zebra(view,bodega,0,16.83,1.89)
 for(const s of pairs){
   const {b,t}=kit(view,offset(bodega,9.24*s,17.498+s*.62))
   for(const z of [-.353,.353]){
     t(white,z,0,.05,.22,.009,.222)
     t('#8c8a83',z,0,.058,.169,.009,.17)
   }
   for(const v of [-1,1])b(white,v*.168,-.075,.066,.379,.014,.068,v*.455)
   b(white,0,-.183,.066,.064,.013,.424,0)
   b(white,0,-.37,.066,.277,.011,.062)
   b(white,s*.99,0,.049,.563,.011,.078)
   for(const v of pairs)b(white,s*1.156,v*.081,.049,.276,.011,.078,v*s*.726)
 }
 // The planted traffic islands flare on both sides of the path,
 // leaving the bicycle lane and the two approaches clear.
 const t=kit(view,alley)
 for(const k of pairs){
   t.floor(grass,-37.655,3.927*k,6.53,4.714,.042)
   t.floor(grass,-34.493,3.232*k,4.84,3.063,.043)
 }
 t.floor(cream,-39.307,0,3.071,3.33,.04)
}

export function bodegaView(view,tiles){
 const k=kit(view,bodega)
 const {b,t,q,floor,y0}=k
 const top=view.height(-1114.1,444.4)+8.044-y0
 const centre=q(0,-6.966)
 const level=top+.046+y0-view.height(centre[0],centre[1])
 tiles.saddle(centre,40.616,14.522,level,1.971)
 b(cream,0,0,top-.199,40.13,.321,.269)
 t(brick,0,-6.966,top+2.041,.124,40.79,.139,0,0,half)
 for(const s of pairs){
   b(cream,4.13*s,.123,top/2,.27,top,.211)
   b(cream,0,-6.966+s*7.218,top,40.611,.117,.197)
 }
 crest(k,0,.192,top,8.483,1.756)
 figure(view,top+1.881)
 floor('#dbc9aa',0,5.641,39.604,11.38,.023)
 floor('#cbb49f',0,5.697,3.76,11.836,.038)
 for(const s of pairs){
   floor('#7b904f',s*10.91,7.625,15.439,7.316,.047)
   floor(cream,s*3.114,7.625,.224,7.374,.054)
   floor('#cc8c78',s*1.608,5.744,.198,11.529,.048)
 }
 floor(cream,0,12.794,39.937,3.537,.036)
 floor('#c98c78',0,13.691,39.937,.546,.052)
 for(let j=-5;j<=5;j++)floor('#c98c78',j*3.712,12.88,.454,3.387,.052)
 cycle(view,k)
 const door=[-1106.45,384.05,half+Math.atan2(2.7,26.9)]
 const v=kit(view,door)
 const y=top+y0-v.y0
 crest(v,-9.489,.112,y,6.81,1.552)
 v.b(brick,2.148,.188,y-.917,22.386,.131,.362)
 for(let i=0;i<86;i++)v.t(brick,-8.78+i*.256,.216,y-.853,.119,.486,.119,0,half+.21)
}

export function bodegaProp(view,{p,type,w,lamp},masonry){
 const k=kit(view,p),{o,t,b,seto}=k
 if(type==='bodega-pier'){
   masonry.at(k)(0,0,1.321,.446,2.812,.458)
   b(brick,0,0,2.713,.548,.143,.54)
   b(cream,0,0,2.819,.588,.074,.588)
   for(let j=0;j<6;j++)b(cream,0,0,2.866+j*.034,.563-j*.091,.041,.563-j*.091)
   if(lamp){
     t(iron,0,0,3.106,.054,.276,.052)
     b('#ffe1a3',0,0,3.401,.201,.31,.204)
     for(const i of pairs)for(const j of pairs)b(iron,.101*i,.101*j,3.396,.023,.34,.024)
     view.local(p,cone,iron,0,0,3.639,.201,.192,.197)
     o(iron,0,0,3.745,.042,.054,.042)
     view.lights.push(k.point(0,.27,3.326,true))
   }
 }else if(type==='stucco'||type==='bars'){
   const open=type==='bars',top=open?1.014:1.923
   b(cream,0,0,top/2-.073,w+.048,top+.148,.289)
   b('#e5d7c1',0,0,.225,w+.043,.593,.313)
   b(brick,0,0,top,w+.097,.095,.338)
   if(open){
     for(let j=0;j<20;j++)t(iron,w*((j+.5)/20-.5),0,1.786,.018,1.578,.018)
     for(const h of [1.124,2.488])b(iron,0,0,h,w+.028,.056,.055)
   }
 }else if(type==='leaf'){
   b(iron,0,0,.477,.094,.72,1.906)
   for(let j=0;j<14;j++)t(iron,0,j*.138-.906,1.629,.021,1.771,.021)
   for(const y of [.873,2.286])b(iron,0,0,y,.076,.057,1.896)
 }else if(type==='araucaria'){
   const height=p[1]>418?23.4:21.6,vuelo=1.42,pisos=13
   t(wood,0,0,height*.407,.354,height*.839,.347)
   t(wood,0,0,height*.824,.144,height*.357,.147)
   for(let j=0;j<pisos;j++)for(let i=0;i<6;i++){
     const a=i*PI/3+j*1.278,r=(3.186-j*.195+.291*Math.sin(i+j*3))*vuelo
     const x=r*Math.sin(a),z=r*Math.cos(a),y=4.6+(height-4.8)*j/(pisos-1)
     t('#584938',x*.5,z*.5,y,.059,r,.059,a,half)
     seto((j+i)%2?'#7b907b':'#9eaf85',x*.768,z*.768,y+.168,(1.293-j*.05)*vuelo,.62,r*1.037,a,-.197)
   }
 }else if(type==='yucca'){
   t(wood,0,0,1.234,.15,2.54,.15)
   for(let j=0;j<3;j++)for(let i=0;i<7;i++){
     const a=i*2.39+j*.754,r=.48+j*.139
     o(j%2?'#546937':'#587749',Math.sin(a)*r,Math.cos(a)*r,2.443+j*.414,.171,1.122,.086,a,.726+j*.44)
   }
 }else if(type==='stone'){
   for(let i=0;i<3;i++)o(i===0?stone:'#916859',i*.526-.497,.12*i,.364,.562,.624-.109*i,.494,i*.42,.173)
 }else if(type==='hedge'){
   seto('#78934d',0,0,1.147,1.394,2.472,1.483)
 }else if(type==='rack'){
   for(const s of pairs)t(silver,0,s*.479,.416,.039,.873,.039)
   b(silver,0,0,.827,.077,.081,.996)
 }else if(type==='turn'){
   t(silver,0,0,1.34,.039,2.724,.039)
   t(white,0,.043,2.472,.347,.072,.347,0,half)
   t('#1f579e',0,.089,2.472,.319,.032,.319,0,half)
   b(white,0,.11,2.472,.432,.072,.015)
   for(const s of pairs)b(white,-.143,.112,2.472+s*.073,.215,.067,.019,0,0,s*.764)
 }else if(type==='box'){
   b('#aaa694',0,0,.564,1.068,1.138,.65)
   b(cream,0,0,1.142,1.126,.091,.696)
   for(const x of [-.284,.284]){
     b('#adaea9',x,0,1.721,.474,1.08,.541)
     b(white,x,.279,1.721,.44,.982,.053)
     b(charcoal,x,.32,1.889,.168,.123,.032)
   }
 }
}
