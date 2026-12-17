import {box,tube,ball} from './art.js'
import {offset} from './ratlla.js'
import {sites} from './lodgings.js'
import {terraceTable} from './beachBusinessView.js'

export const ivory='#fffaf0',sand='#e5cbaa',white='#f6f7ee',ink='#2e3031',red='#aa3d31',
 petrol='#345461',blue='#294b79',wood='#775138',green='#4f732f',light='#9cba5c',clay='#c36441'

// One datum per structure. Paving is subdivided to lie on the surveyed
// ground. Rooms, balconies and the capitals of a portico stay level.
export function kit(view,p){
 const {local,height,paving}=view
 const q=(x,z,a=0)=>{const t=offset(p,x,z);t[2]+=a;return t}
 const instance=(shape,...args)=>local(p,shape,...args)
 const b=(...args)=>instance(box,...args)
 const t=(...args)=>local(p,tube,...args)
 const o=(...args)=>local(p,ball,...args)
 const seto=(...args)=>local(p,view.plants.Seto,...args)
 const y0=height(...p.slice(0,2))
 function sign(text,x,z,y,w,h,bg=white,fg=ink,a=0){
   const u=q(x,z,a)
   view.letter(text,u,y+y0-height(u[0],u[1]),w,h,0,bg,fg)
 }
 const point=(x,z,h,level=false)=>{
   const [u,v]=q(x,z)
   return [u,h+(level?y0:height(u,v)),v]
 }
 function floor(c,x,z,w,l,y=.029,grain=0){
   const n=Math.ceil(w/4),m=Math.ceil(l/3)
   const spot=(i,j)=>point(x+w*(i/n-.5),z+l*(j/m-.5),y)
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){
     paving.quad(spot(i,j),spot(i,j+1),spot(i+1,j+1),spot(i+1,j),(i+j)%3===1&&grain?grain:c)
   }
 }
 return {q,b,t,o,seto,sign,floor,point,p,y0,instance}
}

function planted(view,item){
 const {q:p,kind,top:h,w}=item
 const {t,o,b,seto}=kit(view,p)
 if(kind==='palm'||kind==='pine'){
   view[kind](p[0],p[1],h)
   return
 }
 if(kind==='lamp'){
   t(ink,0,0,h*.5,.063,h,.063)
   b(ink,0,0,h-.154,.82,.057,.051)
   for(const k of [-.36,.36]){
     t(ink,k,0,h-.035,.039,.249,.039)
     o(ivory,k,0,h+.179,.206,.238,.206)
   }
   view.lights.push([p[0],view.height(p[0],p[1])+h+.21,p[1]])
 }else if(kind==='cypress'){
   t(wood,0,0,h*.26,.094,h*.552,.094)
   o('#354c31',0,0,h*.47,w,h*.48,w)
   o('#466338',.012,0,h*.718,w*.657,h*.342,w*.669)
 }else if(kind==='olive'){
   t('#494b43',0,0,.346,.649,.692,.649)
   t('#605f51',0,0,.672,.677,.125,.675)
   t('#86633f',0,0,1.35,.205,1.5,.208,.3,.2,-.146)
   for(let j=0;j<7;j++){
     const a=j*2.39,y=1.933+.205*j,d=.68+.219*Math.cos(j*2.86)
     t('#68543c',d*Math.cos(a)/2,0-d*Math.sin(a)/2,y-.46,.091,1.29,.096,a,0,-.624)
     seto(j%2?'#7d8f56':'#586c43',d*Math.cos(a),0-d*Math.sin(a),y,1.44,.727,1.37,a)
   }
 }else if(kind==='boxwood'){
   t('#ac684a',0,0,h*.763,h*.814,h*1.521,h*.814)
   t('#dc9469',0,0,h*1.454,h*.891,h*.294,h*.896)
   t(wood,0,0,h*1.961,.048,h*.932,.048)
   o(green,0,0,h*2.67,h*1.168,h*1.062,h*1.122)
   seto('#769143',.02,.08,h*2.965,h*1.85,h*1.607,h*1.848)
 }else if(kind==='fountain'){
   t('#e9ddd2',0,0,.134,.713,.241,.707)
   t('#79bac2',0,0,.265,.641,.03,.641)
   t(white,0,0,.662,.146,.962,.146)
   for(let j=0;j<2;j++){
     const r=j?.248:.458,y=j?1.175:.703
     t(ivory,0,0,y,r,.092,r);t('#88bac4',0,0,y+.045,r*.91,.014,r*.91)
     for(let k=0;k<8;k++){
       const a=.7854*k,l=.437
       t('#92d5db',r*Math.cos(a),-r*Math.sin(a),y-l/2,.016,l,.016)
     }
   }
 }else if(kind==='cross'){
   t('#6a7766',0,0,1.65,.083,3.3,.083)
   b('#1c8444',0,0,3.58,1.363,1.34,.138)
   b(white,0,.08,3.58,.343,1.002,.058)
   b(white,0,.079,3.58,1.02,.355,.049)
 }else if(kind==='hedge'){
   b('#40542e',0,0,h*.446,w,h*.935,.577)
   const n=Math.ceil(w/.936)
   for(let i=0;i<n;i++)seto(i%2?green:'#68833e',(i+.5-n/2)*w/n,.046,h*.816,w/n*1.66,h*.571,.923)
 }
}

function enclosure(view,item){
 const {q:p,kind,top:h,w}=item
 const {b,t,o,seto}=kit(view,p)
 const whitewall=kind==='white'||kind==='oleander'||kind==='russet'
 const metal=kind==='green'||kind==='red'||kind==='whitePicket'
 const gray=kind==='grey',stone=kind==='stone'
 const short=gray?.97:metal?.16:stone?.737:whitewall&&kind!=='oleander'?h:.451
 const coat=stone?'#c29872':gray?'#655f60':kind==='russet'?'#ad5339':ivory
 b(coat,0,0,(short-.28)*.5,w,short+.28,.218)
 b(white,0,0,short,w+.036,.055,.245)
 if(whitewall&&kind!=='oleander')return
 if(gray){
   const n=Math.ceil(w/2.35)
   for(let j=0;j<n;j++){
     const x=(j+.5-n/2)*w/n,height=h-.107*(Math.floor(j/3)%3)
     b('#959b97',x,0,(height+short)/2,w/n,height-short,.036)
     for(let i=0;i<5;i++)b('#a9afac',x,.031,short+(height-short)*(.5+i)/5,w/n,.029,.014)
     b('#ccc9ba',x-w/(2*n),.034,(height+short)/2,.049,height-short,.055)
     b('#d5cfbd',x,.028,height,w/n,.041,.067)
   }
   if(w>16)for(let j=0;j<n;j++)seto(j%2?'#839746':green,(j+.51-n/2)*w/n,-.445,h-.1+j%2*.22,3.33,1.516,1.78)
 }else if(metal){
   const color=kind==='green'?'#314932':kind==='red'?'#a34639':white
   const gap=kind==='red'?.297:kind==='green'?.248:.155,n=Math.ceil(w/gap)
   for(let j=0;j<=n;j++){
     const x=(j/n-.5)*w
     b(color,x,0,(h+short)/2,kind==='whitePicket'?.071:.039,h-short,.048)
     if(j%3===0&&kind==='red')o(color,x,0,h,.056,.09,.056)
   }
   for(const y of [short+.13,h-.143])b(color,0,.018,y,w,.047,.048)
   for(const s of [-1,1])b(ivory,w*.5*s,0,.504,.158,1.033,.22)
 }else if(stone){
   const n=Math.ceil(w/.386)
   for(let y=0;y<3;y++)for(let j=0;j<n;j++){
     const x=(j+.5-n/2)*w/n
     b(['#b78356','#cba172','#d4b989'][(j*19+3*y+Math.floor(j/2))%3],x,.077,.089+.221*y,w/n-.014,.203,.093)
   }
   for(let j=0;j<4;j++)b(white,0,0,.751+j*.234,w,.08,.129)
   for(let j=0;j<n*2;j++)b(white,(j+.5-n)*w/(n*2),0,1.071,.079,.689,.143)
   for(const k of [-1,1])b(ivory,k*(w-.24)*.5,0,.896,.24,1.807,.265)
 }else{
   b(wood,0,0,.678,w,.568,.091)
   const n=Math.ceil(w/.776)
   for(let j=0;j<n;j++){
     const x=(j+.5-n/2)*w/n
     b('#61706c',x,0,h*.5,.017,h,.039)
     seto(j%2?green:'#395632',x,-.55,1.438,1.45,2.486,.884)
     if(j%3!==1)for(let a=0;a<5;a++)o(a%3?'#f4cbba':white,x+Math.sin(a+2*j)*.331,-.203,1.65+.342*Math.cos(4*a+j),.067,.073,.063)
   }
 }
}
export function hotelGardens(view){
 const {props,tables}=view.plan
 for(const item of props){
   const {kind}=item
   if(['table','parking','post'].includes(kind))continue
   if(['red','white','green','grey','stone','whitePicket','russet','oleander'].includes(kind))enclosure(view,item)
   else planted(view,item)
 }
 for(const {q:[x,z,a],y,name,palette} of tables){
   const table=[x,z,a],p=sites[name],ground=y+view.height(p[0],p[1])-view.height(x,z)
   terraceTable(view,table,0,0,ground,palette==='red'?['#954139',ink,'#e5e0d1']:['#e1c39f',wood,ivory])
   view.local(table,tube,white,0,0,ground+.91,.071,.149,.071)
   view.local(table,ball,light,0,0,ground+1.031,.126,.112,.129)
 }
}
