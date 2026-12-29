import {storefrontView} from './shopPaths.js'
import {isPromenade} from './heliopolis.js'
import {onAvenue} from './terrers.js'
import {Batch,box,tube,PI,ball,contactPatch} from './art.js'
import {towerBeds} from './torreon.js'
import {visits} from './visits.js'
import {random,dist} from './geo.js'
export function gardens(scene,props,plants,height,avenue,map,solid){
 const b=new Batch(scene,80),rng=random(273),shadow=contactPatch()
 const put=(shape,c,x,z,y,w,h,d,a=0)=>b.add(shape,c,x,height(x,z)+y,z,w,h,d,a)
 const block=(...args)=>put(box,...args)
 function bed(x,z,r){
  put(tube,'#c8af87',x,z,.02,r,.36,r)
  put(tube,'#74583c',x,z,.218,r*.93,.04,r*.93)
  put(shadow,0xffffff,x,z,.024,r*3.3,1,r*3.3)
  for(let i=0;i<11;i++){
   const a=i*2.39,u=x+Math.sin(a)*r*.69,v=z+Math.cos(a)*r*.69
   put(plants.Seto,i%2?'#aab879':'#95b168',u,v,.19,.52,.52,.52,a)
   if(i%3)put(plants.Flor,0xffffff,u,v,.53,.42,.55,.42,a)
  }
 }
 function palm(x,z,h){
  avenue.palm(x,z,h)
  put(shadow,0xffffff,x,z,.042,3.8,1,3.8)
 }
 function olive(x,z,h=1.3){
  put(props.Olivo,0xffffff,x,z,-.11,h,h,h,rng()*6)
  put(shadow,0xffffff,x,z,.045,5.4,1,5.4)
 }
 function plantsAt(x,z){
  for(let i=0;i<8;i++){
   const a=i*2.39,u=x+Math.sin(a)*.69,v=z+Math.cos(a)*.69
   put(plants.Seto,i%2?'#97ad6b':'#829c4b',u,v,-.07,1,.76,1,a)
   if(i%2)put(plants.Flor,0xffffff,u,v,.43,.84,.61,.8,a)
  }
 }
 for(const i of [1,2,3]){
  const [,dest,,p]=visits[i],elisa=i===3,x=p[0]-(elisa?3.4:0),z=dest[1],w=elisa?14:8
  const depth=i===3?12.4:10
  // Symmetric entrance planting and a clear central footpath.
  const length=x-dest[0]-depth-4.53
  block('#dfc7a6',x-4.46-length/2,z,-.067,length,.086,4.35)
  for(const s of [-1,1]){
   const u=x-length/2-4.46
   block('#788b46',u,z+s*(w+2.23)/2,-.146,length,.15,w-2.23)
   for(let j=0;j<2;j++){
    const dx=x-5.3-j*(length-1.42)
    block('#e8cfaa',dx,z+s*2.5,.57,.53,1.43,.53)
    block('#ffefcf',dx,z+s*2.5,1.32,.68,.14,.68)
    put(ball,'#fff2cc',dx,z+s*2.5,1.61,.224,.27,.224)
   }
   for(let j=0;j<length-.5;j+=.65){
    put(plants.Seto,'#83924a',x-4.85-j,z+s*3.05,-.02,.91,.69,.89,rng()*6)
    if(j%2<1)put(plants.Flor,0xffffff,x-4.85-j,z+s*3.05,.44,.49,.5,.5,rng()*6)
   }
   palm(x-8.6,z+s*(w-.84),8.56+rng()*2.2)
   olive(x-11.65,z+s*(w-1.33),1.04)
   plantsAt(x-6.46,z+s*5.22)
   // El pino inclinado que asoma sobre la verja baja (agosto de 2024).
   if(elisa&&s>0)put(props.Pino,0xffffff,-41.3,-1595.4,-.05,6.4,9.4,6.4,1.1)
   // La verja de Villa Elisa va con las de sus vecinas, en parcelasC/voramar/cercasPaseo.js.
   if(elisa)continue
   block('#d3b797',x-4.5,z+s*(w+2.58)*.5,.27,.35,.76,w-2.58)
   block('#f1e2ca',x-4.5,z+s*(w+2.58)*.5,.69,.46,.115,w-2.58)
   for(let j=2.65;j<w;j+=.21)put(tube,'#364c45',x-4.5,z+s*j,1.01,.028,.79,.028)
   block('#41524c',x-4.5,z+s*(w+2.58)*.5,1.32,.066,.059,w-2.58)
  }
 }
 for(const [x,z]of towerBeds){
   palm(x,z,7.8+rng()*1.7);bed(x,z,1.21)
 }
 for(const [x,z,a]of [[-5,28,PI],[4.8,27,PI],[-13,-4,PI/2]])put(props.Banco,0xffffff,x,z,-.035,1,1,1,a)
 for(const [x,z]of [[-12.49,-1688.95],[6.43,-1680.8],[12,-1681],[21,-1688],[24,-1702],[26,-1716]]){
   palm(x,z,8+rng()*2.6);bed(x,z,1.55)
 }
 for(let j=0;j<5;j++){
   const x=-1.24+j*3.74,z=-1686-j*.81
   put(tube,'#f8e9d1',x,z,.18,.47,.77,.58)
   put(props.Agave,0xffffff,x,z,.54,.88,.86,.88,j)
 }

 // Carrer Bayer. Paving bands run perpendicular to the east end of the church.
 const plaza=(x,z)=>[-941+x*.969-z*.247,-247+x*.247+z*.969]
 for(let j=-13;j<18;j++){
  const u=12.65+j*1.1
  for(let k=-17;k<=6;k++){
   const [x,z]=plaza(u,k*1.47)
   if((j<0&&k>=-5)||x>-912.5||z<-270||x< -945)continue
   block('#797875',x,z,-.107,1.11,.22,1.49,-.25)
   block(j%4===0?'#d8d1c1':k%3?'#aba99e':'#b8b4a9',x,z,-.088,1.091,.22,1.46,-.25)
  }
 }
 for(let i=0;i<8;i++)put(tube,'#87837f',...plaza(25.71,8-i*2.9),.27,.173,.72,.173)
 block('#838f4b',...plaza(15.05,-4.73),.035,5.25,.126,7.56,-.25)
 for(const i of [-1,1]){
  block('#dfc7a6',...plaza(15.05+i*2.65,-4.73),.13,.14,.29,7.82,-.25)
  block('#dfc7a6',...plaza(15.05,-4.73+i*3.82),.13,5.33,.29,.15,-.25)
  palm(...plaza(-14,4.27*i),8.6)
 }
 palm(...plaza(15.7,-6.83),10.4)
 for(let j=0;j<3;j++){
   const u=3.63+j*3.54
   block('#e8d4b8',...plaza(u,-11.33),.17,3.54,.48,3.54,-.25)
   block('#668440',...plaza(u,-11.33),.43,3.42,.09,3.27,-.25)
   for(let l=0;l<4;l++)put(plants.Seto,'#91a982',...plaza(u-1.26+l*.81,-12.51),.61,.91,.69,.88,j)
   if(j!==1)olive(...plaza(u,-10.93),1.25)
 }
 for(const v of [-14.45,-8.6,-2.62])put(tube,'#797674',...plaza(19.43,v),.28,.19,.61,.19)

 for(let i=0;i<4;i++){
   const k=-.65+3.03*i
   for(const u of [18.3,21.57])block('#543e32',...plaza(u,k),1.53,.22,3.2,.22,-.25)
   block('#614532',...plaza(19.93,k),3.12,4,.25,.23,-.25)
   if(i!==3)put(props.Banco,0xffffff,...plaza(18.64,k+1.5),.03,1,1,1,PI/2-.25)
 }
 for(let j=0;j<10;j++)block('#5a422f',...plaza(18.25+j*.38,3.9),3.3,.12,.17,10.05,-.25)
 for(let j=0;j<24;j++)put(plants.Seto,'#91a366',...plaza(18.35+.4*Math.sin(j),-.55+j*.389),3.42,.97,.45,.95,j)
 for(const r of map.roads)if(r.id===55378185||r.id===23995838||r.id===24050757){
   for(let i=1;i<r.p.length;i++){
    const a=r.p[i-1],d=r.p[i],l=dist(a,d)
    if(isPromenade(r.id,a,d)||onAvenue(r.id,a,d)||Math.min(a[1],d[1])<1050)continue
    const u=(d[0]-a[0])/l,v=(d[1]-a[1])/l,rot=-Math.atan2(v,u)
    const point=(t,k)=>[a[0]+u*t-v*k,a[1]+v*t+u*k]
    const n=Math.ceil(l/3.5)
    for(let j=0;j<n;j++){
     const t=(j+.5)*l/n
     block('#d7c6a9',...point(t,7.79),-.066,l/n+.09,.098,3.66,rot)
     block('#ddd1b9',...point(t,5.93),.017,l/n+.06,.139,.183,rot)
     if(j%2===0)block('#f9efce',...point(t,4.72),.05,1.5,.022,.069,rot)
    }
    for(let j=7;j<l-4;j+=16){
      const [x,z]=point(j,9.23)
      if(solid(x,z,.87)||storefrontView(x,z,.75))continue
      palm(x,z,6+rng()*3)
      if(j%3===1)put(props.Banco,0xffffff,...point(j+2.74,9),.012,1,1,1,rot+PI)
      if(j%3===0)plantsAt(...point(j+2,9.31))
    }
   }
 }
 b.flush()
}
