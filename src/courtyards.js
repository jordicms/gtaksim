import {move,yaw} from './geo.js'

// Shared street buffers give the private approaches the same material
// and elevation sampling as the adjoining pavement.
export function courtyards(map,rows,paving,strip){
 for(const {wall,court,p,id,trade} of rows){
   if(!court)continue
   const [bi,i,k,lo,hi]=wall,ring=map.buildings[bi].p
   const a=yaw(ring[i],ring[(i+1)%ring.length])+k*Math.PI/2
   const [apron,path]=court,w=hi-lo-.1
   const tile=id==='intelier-bonaire'||id==='restaurante-azahar'?'#c98668':trade==='hotel'?'#e1d5bc':'#d7c6ae'
   const trim=trade==='camping'?'#bbb59a':id==='hotel-albades'?'#a99d90':'#a9826b'
   const track=(d,t,width,offset,y,color)=>{
     if(t<=d)return
     const n=Math.ceil((t-d)/1.44)
     for(let j=0;j<n;j++){
       const point=u=>move(p,a,d+(t-d)*u/n)
       strip(paving,point(j),point(j+1),width,offset,y,color)
     }
   }
   if(apron>.45){
     track(.02,apron,w,0,-.038,tile)
     track(apron-.13,apron,w,0,-.029,trim)
   }
   if(path<=apron+.3)continue
   const start=apron>.45?apron:.02
   track(start,path,2.13,0,-.043,tile)
   for(const k of [-1,1])track(start,path,.16,k*.98,-.034,trim)
 }
}
