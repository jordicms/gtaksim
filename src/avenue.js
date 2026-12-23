import {cafes,crossings} from './paseo.js'
import {random} from './geo.js'
import {box,ball,PI,cos,sin,Batch} from './art.js'
import {bark,plume,foliage} from './materials.js'

// Local axes along the road and outwards from the centre line.
export function avenue(scene,height,props,facadeRng,writer){
 const batch=writer||new Batch(scene,64),r=facadeRng||random(514),suelta=facadeRng||props.palmeral,leaf=suelta?null:plume(),trunk=suelta?null:bark(),sprig=facadeRng?null:props.Seto||foliage()
 if(leaf)leaf.userData.sway=true
 const green=['#668432','#75983a','#457243','#385e2d','#94a744']
 const pick=a=>a[Math.floor(r()*a.length)]
 function garden(x,z,w,h,d,flower){
   batch.add(ball,'#365229',x,height(x,z)+h,z,w*.67,h*.68,d*.72)
   for(let j=0;j<5;j++){
     const a=j*2.39
     batch.add(sprig,props.Seto?0xffffff:pick(green),x+cos(a)*w*.51,height(x,z)+h*(.83+r()*.47),z+sin(a)*d*.55,w*.65,h*.78,d*.68,a)
   }
   if(flower)for(let j=0;j<6;j++){
     const a=j*2.39
     batch.add(props.Flor||sprig,props.Flor?0xffffff:pick(['#e71e6a','#eb3d78','#ff7398','#bc225c']),x+cos(a)*w*.74,height(x,z)+h*(1.15+r()*.62),z+sin(a)*d*.82,w*.44,h*.46,d*.53,a)
   }
 }
 function palm(x,z,h,growth=1,dice=r){
   const b=height(x,z),lean=(dice()-.5)*.11,a=dice()*6
   const size=(.178+dice()*.085)*growth
   if(props.palmeral){
     // Las tiradas que gastaban las veinte hojas de antes, para no mover el resto de la calle.
     for(let i=0;i<40;i++)dice()
     const q={x,y:b,z,h,grueso:size,talla:growth*.95,vence:lean,giro:a}
     if(writer)props.palmeral.suelta(batch,q);else props.palmeral.planta(q)
     return
   }
   batch.add(trunk,0xffffff,x-h*lean/2,b+h*.5,z,size,h,size,0,0,lean)
   x-=h*lean
   batch.add(ball,'#65432a',x,b+h-.23,z,.55*growth,.92*growth,.55*growth)
   for(let i=0;i<20;i++){
     const scale=(.69+dice()*.38)*growth
     const color=['#639034','#698936','#8ca43e','#4e7a38','#87a84a'][Math.floor(dice()*5)]
     batch.add(leaf,color,x,b+h,z,scale,scale,scale,a+i*2.4,0,i/19*1.52-.58)
   }
 }
 function section(a,b,width){
   const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),u=dx/l,v=dz/l,rot=-Math.atan2(v,u)
   const pos=(t,d)=>[a[0]+u*t-v*d,a[1]+v*t+u*d]
   const kerb=width/2
   for(const k of [-1,1]){
    function place(shape,c,t,d,y,w,h,depth,tilt=0){
      const [x,z]=pos(t,k*(kerb+d))
      batch.add(shape,c,x,height(x,z)+y,z,w,h,depth,rot,tilt)
    }
    const slab=(...args)=>place(box,...args)
    const gap=t=>k<0&&[866.4,732.7].some(z=>Math.abs(pos(t,0)[1]-z)<5.2)
    const reserved=(t,pad=0)=>{
      const z=pos(t,0)[1]
      return crossings.some(p=>Math.abs(p-z)<3.15+pad)||cafes.some(c=>k===c.side&&Math.abs(z-c.z)<7.69+pad)
    }
    const n=Math.ceil(l/1.05)
    if(!gap(.05))slab('#bfb39f',.02,.08,.008,.28,.20,.205)
    if(!gap(l-.05))slab('#bfb39f',l-.02,.08,.008,.28,.20,.205)
    for(let i=0;i<n;i++){
      const t=(i+.5)*l/n
      if(gap(t))continue
      slab(pick(['#c3b9a5','#cec3b1','#c4b8aa']),t,.07,.005,l/n-.012,.216,.22)
      slab('#efe5cf',t,.07,.111,l/n-.016,.012,.2)
      if(i%18===4){
       slab('#303643',t,-.17,.016,.59,.018,.245)
       for(let j=-4;j<=4;j++)slab('#717074',t+j*.061,-.17,.028,.027,.014,.225)
      }
    }
    const count=Math.max(1,Math.round(l/13.5)),step=l/count
    for(let i=0;i<count;i++){
      const t=(i+.5)*step+(k===1?-.13:.12)*step
      if(gap(t)||reserved(t,1.65)||step<6)continue
      const [x,z]=pos(t,k*(kerb+.77))
      palm(x,z,5.65+r()*3.05)
      slab('#695436',t,.77,.105,1.08,.04,1.02)
      for(const j of [-1,1]){
       slab('#a79d88',t+j*.57,.77,.135,.08,.07,1.17)
       slab('#a79d88',t,.77+j*.55,.135,1.09,.07,.08)
      }
      for(let j=-1;j<2;j++)garden(...pos(t+j*1.48,k*(kerb+3.46)),.96,.63+r()*.83,1.21,j===0&&r()<.8)
      if(!reserved(t+3,1.2)&&i%2===0&&t+3.2<l&&!gap(t+2.5)){
       const [sx,sz]=pos(t+2.35,k*(kerb+2.4))
       batch.add(props.Banco,0xffffff,sx,height(sx,sz)+.098,sz,1,1,1,rot+(k<0?PI:0))
       if(t+4<l&&!gap(t+3.75))place(props.Papelera,0xffffff,t+3.74,2.36,.098,1,1,1)
      }
      if(!reserved(t+2.35,1.2)&&i%2===1&&t+3.2<l&&!gap(t+2.3)){
       const [mx,mz]=pos(t+2.27,k*(kerb+2.29))
       batch.add(props.Boreal,0xffffff,mx,height(mx,mz)+.098,mz,1,1,1,rot+k*1.35)
      }
    }
    for(let i=0;i<Math.floor(l/3);i++){
      const t=(i+.5)*3
      if(gap(t)||reserved(t,1.52))continue
      if(props.Cipres&&i%5===1){
        const [px,pz]=pos(t,k*(kerb+5.33))
        const size=.84+.26*Math.cos(t*2)
        batch.add(props.Cipres,0xffffff,px,height(px,pz)-.01,pz,size,size,size,rot)
      }
      const gate=i%5===3
      if(!gate){
       if(i%3===0)garden(...pos(t,k*(kerb+4.39)),1.5,1.22,1.96,i%6===0)
       slab('#ead6ac',t,3.04,.38,3,.94,.24)
       slab('#fff1d2',t,3.04,.87,3.01,.108,.34)
       slab('#c5a67c',t,3.04,.08,3,.21,.3)
      }
      for(let j=0;j<17;j++)slab('#354c45',t+(j-8)*.176,3.04,gate?.79:1.16,.031,gate?1.54:.62,.036)
      slab('#364742',t,3.04,1.49,3,.06,.062)
      slab('#efdfc0',t-1.5,3.04,.785,.3,1.71,.36)
      slab('#fff4d8',t-1.5,3.04,1.66,.39,.092,.43)
    }
   }
 }
 function facade(a,b,len,base,h,index){
   if(len<2.8||h<3||h>54)return
   const u=(b[0]-a[0])/len,v=(b[1]-a[1])/len,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
   if(Math.abs(v)<.42)return
   const dir=mx<(-132+(mz-990)*.065)?1:-1
   const k=-Math.sign(v)*dir
   if(index(mx-k*v*.6,mz+k*u*.6,.08))return
   const rot=-Math.atan2(v,u),floors=Math.max(1,Math.round(h/3.1)),rise=h/floors
   function block(c,t,d,y,w,height,depth,tilt=0){
    batch.block(c,mx+u*t-v*d*k,base+y,mz+v*t+u*d*k,w,height,depth,rot,tilt*k)
   }
   const accent=pick(['#c37149','#3c7976','#c89957','#647763','#567488'])
   block('#fff5df',0,.08,h,len+.22,.22,.46)
   block('#e2cba8',0,.075,.22,len,.44,.17)
   block('#ebdfc6',0,-.08,h+.26,len,.42,.18)
   block('#fffae8',0,-.08,h+.51,len+.035,.08,.255)
   if(len>9&&h>5){
     const t=.23*len
     block('#dec9ab',t,-1.23,h+.74,1.33,1.48,1.09)
     for(let i=0;i<3;i++)block('#795d4a',t,-.674,h+1.06+i*.14,.98,.072,.036)
     block('#faf0db',t,-1.23,h+1.53,1.55,.15,1.31)
   }
   const bays=Math.max(1,Math.round(len/3.3)),w=len/bays
   for(let j=0;j<bays;j++){
    const t=-len/2+w*(j+.5)
    if(j===0){
     block('#ede1cb',t,.075,1.49,w,2.98,.16)
     block('#493e35',t,.17,1.23,1.58,2.5,.075)
     for(const side of [-1,1]){
      block('#325260',t+side*.36,.218,1.47,.62,1.78,.036)
      block('#cfb58b',t+side*.085,.25,1.12,.038,.52,.06)
     }
     block('#fcf1d9',t,.64,2.64,2.29,.19,1.38)
    }
    for(let f=1;f<floors;f++){
     const y=f*rise
     if(props.Balcon&&w>2.65&&f%3===1&&j%3===1){
       batch.add(props.Balcon,0xffffff,mx-v*.079*k+u*t,base+y,mz+u*.079*k+v*t,w/3.21,Math.min(1,rise/2.63),1,rot+(k===1?PI:0))
       continue
     }
     block('#fff2d6',t,.44,y,w,.18,1.03)
     for(const side of [-1,1])block('#fcf5e1',t+side*(w/2-.055),.46,y+.51,.10,1.02,.92)
     block('#374c50',t,.93,y+1,w,.067,.07)
     for(let q=1;q<13;q++)block('#4d5650',t+(q/13-.5)*w,.93,y+.55,.026,.87,.026)
     const variant=Math.abs(Math.sin(mx*81+mz*27+j*34+f*113))
     if(variant<.29){
       const x=t+w*.18
       block('#bc6444',x,.98,y+.95,w*.45,.275,.29)
       block('#e6905d',x,.98,y+1.08,w*.46,.058,.32)
       for(let n=-1;n<=1;n++)block(n===0?'#687c3d':'#547243',x+n*w*.137,.98,y+1.17,w*.15,.18+.07*n,.265)
     }else if(variant>.95){
       const x=t-w*.29
       block('#e0d9c9',x,.21,y+1.84,.77,.48,.37)
       for(let q=0;q<5;q++)block('#746d60',x-.065,.406,y+1.696+.071*q,.53,.031,.023)
     }
     if(r()<.65){
       for(let q=0;q<11;q++){
        const color=q%2?'#ffeed0':accent,px=t+(.5-(q+.5)/11)*w*.85
        block(color,px,.62,y+2.47,w*.078,.06,1.37,.39)
        block(color,px,1.25,y+2.12,w*.078,.21,.046)
       }
     }
    }
   }
 }
 return {palm,section,facade,flush:()=>batch.flush()}
}
