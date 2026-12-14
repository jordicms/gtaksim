import {move,yaw} from './geo.js'
import {facadeBuilding} from './shopStands.js'

// Where a building is set back from the kerb, the road's standard strip
// may end before the threshold. Infill on the exposed side of each wall,
// below the regular paving and its markings but above the ground mesh.
// Keep this inside the dense central streets. Gardens retain their soil.
export function footwayEdges(fronts,paving,strip){
 for(const [b,faces] of fronts)for(const edge in faces){
   const f=faces[edge],k=f.side,curb=f.curb
   if(!(curb>.25)||curb>11||f.style==='school')continue
   if(!f.stores&&(curb>9||f.kind==='avenue'&&curb>7.95))continue
   const i=Number(edge),a=b.p[i],end=b.p[(i+1)%b.p.length]
   const tomas=f.kind==='tomas',bayer=f.kind==='bayer'
   const finish=tomas?'#ede2ca':bayer?'#dfdcd7':f.kind==='cross'?'#d7cabe':'#ded6ca'
   // Stepped cross streets get shorter returns. A small buried overlap
   // along each end closes the triangular joins at shallow bends.
   const span=Math.min(curb+.1,tomas||bayer||f.kind==='avenue'||f.stores?9.5:5.8)
   const level=tomas?-.055:bayer?-.063:f.kind==='cross'?-.072:-.094
   strip(paving,a,end,span+.07,k*(span-.07)/2,level,finish,.16)
   if(f.stores&&curb>1){
     strip(paving,a,end,.22,k*.113,level+.017,tomas?'#c29b80':'#c3b39f')
   }
 }
}

// Shared street buffers give the private approaches the same material
// and elevation sampling as the adjoining pavement.
export function courtyards(map,rows,paving,strip){
 for(const {wall,court,p,id,trade} of rows){
   if(!court)continue
   const [bi,i,k,lo,hi]=wall,ring=facadeBuilding(map.buildings[bi],bi).p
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
