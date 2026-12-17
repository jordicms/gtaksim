import * as T from 'three'
import {painting,box} from '../../art.js'
import {random} from '../../geo.js'
import {extend,inject} from '../materials/shader.js'
import {seaSide} from './layout.js'

const ivory='#f3dfb9',lime='#ffefd5',dark='#294344',teal='#1b6661',wood='#82543c'
const stone='#c29f79'
const colors=['#d79059','#e5bc7c','#db966e','#e1b06a','#c97c50','#e2c296']

function lettering(scene,text,at,y,w,h,reverse=false){
 const bg=reverse?'#f9e3b2':'#104646',fg=reverse?'#205956':'#fbe5b9'
 painting(scene,(c,a,b)=>{
   c.fillStyle=bg;c.fillRect(0,0,a,b)
   c.strokeStyle=fg;c.lineWidth=b*.023
   c.strokeRect(a*.013,b*.09,a*.974,b*.82)
   c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle'
   c.font='600 '+Math.round(b*.56)+'px Georgia, serif'
   c.fillText(text,a*.5,b*.52,a*.89)
 },at,y,w,h,768)
}

export function villas(scene,b,materials){
 const {cube,rod,orb,add}=b
 const rng=random(8423)
 const windowMaterial=new T.MeshStandardMaterial({roughness:.146,metalness:.29,emissive:0xffb875,emissiveIntensity:0,envMapIntensity:1.55})
 extend(windowMaterial,'vidrio-de-villa',shader=>{
   const head='varying vec3 pane;\n'
   shader.vertexShader=head+inject(shader.vertexShader,'#include <begin_vertex>',
     'pane=(instanceMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader=head+inject(shader.fragmentShader,'#include <emissivemap_fragment>',`
     float floorId=floor(pane.y/3.89);
     float sectionId=floor(pane.z/3.175);
     float seed=fract(sin(sectionId*7.7+floorId*11.1)*357.898);
     float folds=.69+.13*cos(pane.z*34.+seed)+.04*sin(pane.z*76.);
     float edge=abs(fract(pane.z/3.175+.4)-.5);
     float curtains=smoothstep(.094,.23,edge);
     float above=smoothstep(.51,3.8,pane.y);
     diffuseColor.rgb*=.71+.52*above+.32*folds;
     diffuseColor.rgb+=vec3(.078,.08,.063)*curtains*folds*above;
     totalEmissiveRadiance*=mix(.24,1.,step(.22,seed))*(.77+.31*folds-.22*curtains);
   `)
 })
 const heart=new T.MeshStandardMaterial({color:'#fff1be',emissive:0xffbc65,emissiveIntensity:.3})
 const cutout=new T.Shape()
 cutout.moveTo(-1,0);cutout.lineTo(1,0);cutout.absarc(0,0,1,0,Math.PI,false)
 const arch=new T.ShapeGeometry(cutout,18)
 function glass(x,y,z,w,h){
   add(box,'#31535a',x,y,z,.086,h,w,0,0,0,windowMaterial)
 }
 function balcony(x,y,z,w,railing){
   cube(lime,x+.38,y,z,1.08,.136,w+.21)
   cube(stone,x+.372,y-.098,z,.96,.073,w+.12)
   for(const k of [-1,1]){
     cube(railing,x+.461,y+1,z+k*w/2,.84,.055,.052)
     for(let i=0;i<5;i++)cube(railing,x+.15+i*.163,y+.53,z+k*w/2,.029,.916,.029)
   }
   for(const h of [.14,.8,1])cube(railing,x+.87,y+h,z,.047,.049,w+.045)
   const n=Math.ceil(w/.125)
   for(let j=0;j<=n;j++){
     const v=z+(j/n-.5)*w
     cube(railing,x+.873,y+.51,v,.026,.94,.026)
     if(j%3===0)cube(railing,x+.877,y+.66,v,.053,.105,.105,0,Math.PI/4)
   }
 }
 function upper(x,y,z,shutters,rail){
   cube(ivory,x+.08,y+1.26,z,.186,2.52,1.65)
   cube(dark,x+.162,y+1.19,z,.086,2.24,1.39)
   glass(x+.196,y+1.23,z,1.262,2.13)
   cube(lime,x+.24,y+1.25,z,.046,2.14,.074)
   for(let i=1;i<=3;i++)cube(lime,x+.24,y+.19+i*.527,z,.043,.041,1.27)
   for(const k of [-1,1]){
     cube(shutters,x+.128,y+1.21,z+k*.996,.1,2.36,.544)
     for(let j=0;j<14;j++)cube(shutters,x+.191,y+.212+j*.151,z+k*.996,.067,.107,.465,0,0,-.27)
     for(let j=0;j<3;j++)cube(shutters,x+.19,y+.105+j*1.1,z+k*.996,.057,.086,.51)
   }
   cube(lime,x+.19,y+2.55,z,.43,.144,1.88)
   if(rail)balcony(x+.15,y,z,1.99,dark)
 }
 function arcade(x,z,w,h,doors=true){
   const radius=w*.421
   glass(x+.047,h*.5,z,radius*2,h)
   add(arch,'#33515a',x+.087,h,z,radius,radius,1,seaSide,0,0,windowMaterial)
   for(let i=0;i<22;i++){
     const a=(i+.5)*Math.PI/22
     cube(i===10||i===11?lime:ivory,x+.133,h+Math.sin(a)*(radius+.078),z+Math.cos(a)*(radius+.078),
       .277,.18,.159*(radius+.078),0,seaSide-a)
   }
   for(const k of [-1,1]){
     const at=z+k*(radius+.082)
     cube(lime,x+.123,h*.5,at,.29,h,.189)
     cube(ivory,x+.136,.17,at,.353,.34,.298)
     cube(lime,x+.136,h,at,.346,.185,.294)
   }
   cube(teal,x+.096,h,z,.064,.067,radius*2)
   cube(teal,x+.096,(h+radius)/2,z,.05,h+radius,.07)
   for(const k of [-1,1]){
     cube(teal,x+.108,h*.5,z+k*radius*.56,.058,h,.067)
     if(doors)cube('#c29554',x+.14,1.19,z+k*.087,.054,.336,.037)
   }
   for(const height of [.33,1.74])cube(teal,x+.096,height,z,.066,.059,radius*2)
   cube(wood,x+.099,.148,z,.06,.29,radius*2)
 }
 function lamp(x,y,z){
   cube(dark,x+.15,y+.18,z,.36,.043,.091)
   rod(dark,x+.32,y+.09,z,.022,.236,.022)
   add(box,0xffffff,x+.32,y-.102,z,.179,.311,.179,0,0,0,heart)
   for(const k of [-1,1])cube(dark,x+.32,y-.102+k*.17,z,.22,.038,.22)
   for(const u of [-1,1])for(const v of [-1,1])cube(dark,x+.32+u*.091,y-.102,z+v*.091,.02,.34,.02)
 }
 function roof(x,h,z,w,d){
   for(const k of [-1,1]){
     const plane=new T.BoxGeometry(d*.54,.144,w+.83)
     plane.rotateZ(k*.246)
     plane.translate(x-d*.5-k*d*.264,h+.58,z)
     const m=new T.Mesh(plane,materials.material('tile'))
     m.castShadow=m.receiveShadow=true
     scene.add(m)
   }
   cube('#a34c30',x-d*.5,h+1.18,z,.194,.13,w+.8)
   for(const k of [-1,1])cube(ivory,x-.5*d,h-.08,z+k*(w*.5),d+.4,.19,.3)
 }
 function villa(x,z,n,levels,wall,shutters,cafe=false){
   const w=n*3.175,h=3.96+levels*3.33,d=8.5
   const body=new T.Mesh(new T.BoxGeometry(d,h,w).translate(x-d/2,h/2,z),materials.material('plaster',{color:wall}))
   body.castShadow=body.receiveShadow=true;scene.add(body)
   for(const k of [-1,1]){
     cube(lime,x+.063,h*.5,z+k*(w*.5-.089),.321,h,.21)
     for(let j=0;j<h-.27;j+=.55)cube(ivory,x+.136,j+.19,z+k*(w*.5-.15),.187,.379,.32)
     for(let j=0;j<3;j++){
       const y=1.44+3.46*j
       if(y>h-.7)continue
       for(let u=0;u<3;u++){
         const a=x-1.6-2.52*u,r=z+k*w/2
         cube(ivory,a,y,r,1.65,2.24,.21)
         cube(shutters,a,y,r+k*.118,1.44,2.08,.085)
         for(let l=0;l<9;l++)cube(shutters,a,y-.8+l*.196,r+k*.185,1.321,.166,.043,0,.197)
       }
     }
   }
   for(let j=0;j<=levels;j++){
     const y=3.865+j*3.33
     cube(lime,x+.021,y,z,.52,.176,w+.34)
     cube(stone,x+.016,y-.172,z,.26,.096,w+.16)
   }
   for(let j=0;j<n;j++){
     const u=z+(j-(n-1)/2)*3.175
     arcade(x,u,2.78,1.924,j===Math.floor(n/2))
     lamp(x,2.226,u-1.48)
     for(let f=0;f<levels;f++)upper(x,4.02+f*3.33,u,shutters,f===0&&j%2===0)
     if(cafe){
       const r=x+.58
       for(let k=0;k<15;k++){
         const fabric=k%2===0?'#e7d5b5':'#1c766e',v=u+(k-7)*.208
         cube(fabric,r,2.812,v,1.11,.048,.209,0,0,-.37)
         cube(fabric,r+.504,2.537,v,.041,.198,.209)
         cube('#e4b466',r+.511,2.442,v,.049,.022,.209)
       }
     }
   }
   cube(lime,x-d/2,h+.049,z,d+.58,.18,w+.68)
   cube('#c77a46',x-d/2,h+.154,z,d+.65,.054,w+.75)
   roof(x,h,z,w,d)
   if(cafe){
     lettering(scene,'L A   B R I S A',[x+.241,z,seaSide],3.462,3.98,.517)
     lettering(scene,'CAFÈ   •   GELATS',[x+.21,z+4.66,seaSide],3.438,3.41,.462,true)
     lettering(scene,'BENICÀSSIM',[x+.21,z-4.66,seaSide],3.438,3.41,.462,true)
     return
   }
   const t=z+w*.5-1.4
   cube(wall,x-1.61,h+.87,t,3.19,3.8,3.41)
   cube(lime,x-1.61,h+2.78,t,3.69,.195,3.78)
   for(const k of [-1,1]){
     cube(lime,x+.018,h+1.34,t+k*.93,.19,2.21,.246)
     glass(x+.06,h+1.5,t+k*.422,.67,1.63)
     cube(shutters,x+.136,h+1.36,t+k*.416,.06,.043,.675)
   }
   const top=new T.ConeGeometry(2.69,1.48,4)
   add(top,'#b85636',x-1.61,h+3.59,t,1,1,1,Math.PI/4)
   rod(dark,x-1.61,h+4.5,t,.025,.78,.025)
   orb('#bc8b45',x-1.61,h+4.71,t,.123,.123,.123)
 }
 villa(-8.04,.26,5,1,'#e1af74',teal,true)
 villa(-10.08,-15.86,4,2,colors[2],'#337069')
 villa(-9.65,15.95,4,2,colors[1],'#496975')
 villa(-11.34,-32.67,4,1,'#e2cb94','#a24e3a')
 for(const sign of [-1,1]){
   for(let i=0;i<7;i++){
     const z=sign*(49+i*9.68)
     const y=6.9+Math.floor(rng()*4)*3
     cube(colors[i%colors.length],-12.65,y/2,z,8,y,9.42)
     cube(lime,-12.65,y,z,8.52,.194,9.7)
     for(let j=0;j<Math.floor(y/3);j++){
       for(const dx of [-1,1])for(const w of [-1,1]){
         cube(ivory,-12.6+dx*1.95,1.48+j*3,z+4.71*w,2.19,1.99,.12)
         cube('#416574',-12.6+dx*1.95,1.48+j*3,z+4.78*w,1.99,1.76,.062)
         cube(lime,-12.6+dx*1.95,1.48+j*3,z+4.82*w,.058,1.8,.047)
       }
       cube('#3d6261',-8.6,1.5+j*3,z,.22,1.86,8.56)
       cube(lime,-8.16,.33+j*3,z,1.21,.189,9.51)
       cube('#b3d2c8',-7.66,.84+j*3,z,.093,.88,9.49)
       cube(dark,-7.66,1.32+j*3,z,.098,.053,9.49)
     }
   }
 }
 return light=>{
   windowMaterial.emissiveIntensity=light*.43
   heart.emissiveIntensity=.1+light*2.7
 }
}
