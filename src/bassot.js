import {box,seto,tube,ball,label} from './art.js'
import {clamp} from './geo.js'

// Z is the local coordinate on the avenue. This section follows the turn
// at the bus bay, the two side streets and the beach access opposite Bassot.
export const startBassot=3391.6,endBassot=3677.1,stopZ=3408.7,beachZ=3504.1
export const bay=z=>clamp((14-Math.abs(z-stopZ))/7,0,1)
export const junction=z=>Math.abs(z-3492)<6.4||Math.abs(z-3609.5)<5.4
const gates=[3427.5,3443,3465,3506,3552,3589,3626,3652]
export function fences(){
 const runs=[]
 for(let a=startBassot;a<endBassot;a+=2.4){
   const b=Math.min(endBassot,a+2.4),z=(a+b)/2
   if(z>3422&&z<3457||junction(z)||gates.some(g=>Math.abs(z-g)<2.05))continue
   const style=z<3446?'recorte':z<3486?'hedge':z<3553?'balusters':z<3606?'paneles':'malla'
   runs.push({a,b,z,style})
 }
 return runs
}
export function solids(at,obstacles,sections){
 const panel=(a,b,u,v)=>{
   const p=[[a,u],[a,v],[b,v],[b,u]].map(([z,d])=>at(z,d).slice(0,2))
   obstacles.push({p,bassot:true})
 }
 for(const {a,b} of fences())panel(a,b,-6.22,-5.94)
 panel(stopZ-1.8,stopZ+1.8,6.04,6.17)
 for(const z of [stopZ-1.75,stopZ+1.75])panel(z-.05,z+.05,4.59,4.72)
 for(const {t,end,z,near} of sections)if(z>=startBassot&&!near)panel(t,end,11.87,12.25)
}

// Hand-built street furniture based on November 2024 street views. The
// dimensions, gate spacing, plant species and signage are visual estimates.
export function bassot({scene,at,height,place,pole,spot,palm,pine,plants,props,lights,pasa=()=>{}}){
 const ink='#29393d',blue='#20558f',white='#faf5e8',sand='#d9b795'
 const b=(...args)=>place(box,...args)
 function sign(text,z,d,y,w,h,rot=0,bg=blue){
   const [x,t,a]=at(z,d)
   label(scene,text,x,height(x,t)+y,t,a+rot,w,h,bg)
 }
 // Four blue posts, arched roof and open bench.
 const z=stopZ
 for(const k of [-1,1]){
   for(const d of [4.65,6.1])pole(z+k*1.75,d,2.52,.053,blue)
   for(let j=-6;j<=6;j++){
     const y=2.91-.0088*j*j
     b(blue,z+k*1.76,5.38+j*.131,y,.152,.113,.113,0,0,-.135*j)
   }
 }
 for(let j=-6;j<=6;j++)b(j%3?'#d8dcc7':'#bdc9cb',z,5.38+j*.131,2.9-.0088*j*j,.148,.051,4.31,0,0,-.135*j)
 for(const d of [4.56,6.2])b(blue,z,d,2.54,.088,.106,4.51)
 for(const y of [.37,1.08,2.35])b(blue,z,6.1,y,.061,.071,4.18)
 for(const k of [-1,1])b(ink,z+k,5.86,.367,.28,.48,.083)
 for(const d of [5.66,5.81,5.96])b('#a9aeb2',z,d,.622,.14,.08,3.54)
 b(white,z-.61,6.02,1.65,.061,1.11,1.09)
 sign('BUS',z-.61,5.979,1.97,.91,.29,-Math.PI/2)
 for(let i=0;i<6;i++)b(i%2?blue:'#7b9899',z-.61,5.98,1.74-i*.088,.022,.028,.76)
 sign('Heliòpolis',z+1.83,5.38,2.42,1.58,.32)
 for(let i=0;i<6;i++){
   for(const k of [-1,1])b('#fac83f',z-6.1+2.05*i+k*.51,2.48,.033,.098,.016,2.03,-k*.96)
 }
 // Painted letters stay on the road, facing approaching traffic.
 const letters=['111101110101111','101101101101111','111100111001111']
 for(const [j,glyph] of letters.entries())for(let i=0;i<15;i++)if(glyph[i]==='1'){
   b('#f9d263',z+5.25+Math.floor(i/3)*.258,.15+j*.61+i%3*.15,.038,.153,.02,.319)
 }
 for(let i=0;i<4;i++)b(white,z+8+i*1.12,2.9-i*.18,.032,.29,.012,1.51,-.89)
 place(props.Papelera,0xffffff,z+3.1,6.12,.13,1,1,1)
 // Timber panels, hedges, balustrades and railings with the same gaps as collision.
 for(const {a,b:end,z:t,style} of fences()){
   const len=(end-a)*1.183
   b('#e9decb',t,-6.08,.462,.235,.97,len)
   b(white,t,-6.08,.974,.285,.092,len)
   if(style==='recorte'){
     // Seto recortado detrás del murete ocre.
     place(seto,'#64854c',t,-6.4,1.4,.7,1.4,len)
     continue
   }else if(style==='paneles'){
     // Muro gris rosado con pilares y paños oscuros.
     b('#cdbfb4',t,-6.08,.72,.25,.6,len)
     b('#5d5f57',t,-6.08,1.32,.05,.62,len)
     b('#cdbfb4',a,-6.08,.95,.34,1.6,.34)
     continue
   }else if(style==='malla'){
     // Paños de malla verde entre pilares crema.
     b('#3f5a49',t,-6.08,1.28,.05,.56,len)
     b(white,a,-6.08,1.05,.26,1.2,.2)
   }else if(style==='balusters'){
     for(let j=0;j<10;j++){
       const q=a+(j+.5)*(end-a)/10
       place(tube,white,q,-6.08,1.162,.053,.36,.053)
       place(ball,white,q,-6.08,1.085,.091,.143,.091)
     }
     b(white,t,-6.08,1.36,.282,.076,len)
   }else{
     b(white,a,-6.08,1.29,.103,.75,.115)
     for(const y of [1.12,1.34,1.56])b(ink,t,-6.08,y,.047,.044,len)
   }
   place(plants.Seto,style==='malla'?'#86a461':'#a2ad68',t,-6.91,1.18,1.34,1.21,len*.78)
 }
 for(const t of [3401,3407,3414,3421,3434,3440]){
   b('#88644e',t,-4.75,.119,1,.022,1)
   spot(pine,t,-4.75,5.23+Math.sin(t)*.5)
 }
 for(let t=3403.9;t<endBassot;t+=22.6){
   if(junction(t)||gates.some(g=>Math.abs(t-g)<2.4))continue
   pole(t,-4.17,6.5,.072,'#adb5b1')
   b(ink,t,-3.94,6.54,.64,.124,.34)
   const [x,v]=at(t,-3.94)
   lights.push([x,height(x,v)+6.48,v])
 }
 for(const [t,name] of [[3492,'El Bassot'],[3609.5,'Pintor Tasio']]){
   const q=t+5.7
   pole(q,-4.3,3.04,.046,'#a8a8a1')
   sign(name,q+.09,-4.3,2.9,1.69,.325)
   place(tube,'#c94136',q,-4.3,2.27,.336,.073,.336,0,Math.PI/2)
   b(white,q+.055,-4.3,2.27,.48,.113,.043)
   for(const k of [-1,1])for(let i=0;i<3;i++){
     place(props.Bolardo,'#a7a59b',t+5.54*k,-5.71+.657*i,.115,.104,.57,.104)
   }
 }
 // The access runs between the trees. Leave the centre of the crossing clear.
 const t=beachZ
 for(const k of [-1,1])b('#b89171',t+1.57*k,8.52,.144,7.36,.027,.275)
 if(props.Eucalipto){place(props.Eucalipto,0xffffff,t-8.8,9,.1,10.6,9.8,10.6,1.3);pasa(2)}
 else spot(pine,t-8.8,10.64,8.85)
 for(let row=0;row<5;row++)b(row%2?'#a2a260':'#9ca15d',t-6.12,15.1+row*2.6,.037,2.61,.07,8.69)
 for(const [u,d,h] of [[-5,17.1,7.22],[-7.73,21.21,6.56],[-4.8,24.3,7.69]])spot(palm,t+u,d,h)
 pole(t-2.37,11.38,2.7,.044)
 sign('Heliòpolis',t-2.37,11.28,2.46,1.33,.342,-Math.PI/2)
 b(white,t-2.37,11.38,1.82,.072,.85,.66)
 for(let i=0;i<4;i++)b(i===0?blue:'#7b9899',t-2.37,11.331,2.08-i*.111,.019,.045,.49)
 for(let i=0;i<9;i++){
   const u=t-3.85-i*.3
   for(const d of [10.98,11.48])pole(u,d,.59,.028,'#858d90')
   b('#858d90',u,11.23,.59,.54,.057,.061)
 }
 for(const q of [3455,3531,3594,3639]){
   b(sand,q,5.34,.33,1.04,.44,1.72)
   place(plants.Seto,'#91aa6e',q,5.34,.65,.82,.39,1.15)
 }
}
