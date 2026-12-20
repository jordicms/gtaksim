import {tile} from './piezas.js'

const white='#fffef5',ash='#a29784'
// Corner piers and chimney flues share the same limestone facing. The
// width of the reveal matters in the side view across the next garden.
export function joinery({quad,panel,slab,repeat},{point,at},f,tiles){
 for(const [t,w,b,h,front,back=0,paint='#e2d0b1',finish='mamposteria']of f.ashlar||[]){
   const u=at(t)
   slab(paint,u,b,w,h,front,back)
   if(!tiles||!finish)continue
   const n=Math.max(1,Math.round(h/1.211))
   repeat(paint,u,b,front+.011,w,h,finish,1.312,n)
   for(let j=0;j<n;j++)for(const side of [-1,1]){
     const p=(i,z)=>point(u+side*(w/2+.011),b+h*i/n,z)
     tile(tiles,finish,p(j,front),p(j,back),p(j+1,back),p(j+1,front),paint)
   }
 }
 // The translucent blocks flank the staircase, they are not a door.
 for(const [t,w,y,h,d=.049]of f.paves||[]){
   const u=at(t)
   panel('#798287',u,y,d,w,h)
   if(!tiles)continue
   const n=Math.max(2,Math.round(w/.241)),m=Math.round(h*n/w)
   for(let j=0;j<m;j++)for(let k=0;k<n;k++){
     const x=u+w*((k+.5)/n-.5)
     const c=['#72807f','#95a397','#585f5e','#6e7971'][(j+k*3+j*k)%4]
     panel(c,x,y+j*h/m,d+.027,w/n-.011,h/m-.012)
     panel('#a9b5b1',x,y+(j+.871)*h/m,d+.033,w/n-.027,.014)
     panel('#545249',x-w/n*.427,y+j*h/m,d+.034,.011,h/m-.027)
   }
 }
 for(const [t,w,b,h,z,pattern,frame,tint='#fff7e6']of f.panels||[]){
   const x=at(t)
   slab(frame,x,b,w,h,z,z-.244)
   if(tiles)panel(tint,x,b+.141,z+.012,w-.279,h-.286,pattern)
   slab(frame,x,b+h,w+.249,.14,z+.233,z-.352)
 }
 // Two stacked air conditioning units at the recess between the bays.
 for(const [t,b,z,n=1]of f.machines||[]){
   const u=at(t)
   for(let j=0;j<n;j++){
     const y=b+j*.637
     slab('#eee8dd',u,y,.841,.538,z,z-.313)
     if(!tiles)continue
     panel('#767979',u-.084,y+.034,z+.019,.55,.461,'rejilla')
     for(const side of [-1,1]){
       slab(ash,u+side*.314,y-.039,.038,.05,z-.056)
       slab('#f5eee2',u+side*.312,y+.305,.037,.179,.094)
     }
   }
 }
 for(const [t,w,h,d,rise,n,a,b] of f.valances??(f.valance?[f.valance]:[])){
   const x=at(t)-w/2
   const count=tiles?n:1
   const p=(j,y,z)=>point(x+w*j/count,h+y,z)
   for(let j=0;j<count;j++){
     const c=j%2?a:b
     quad(c,p(j,rise,.031),p(j+1,rise,.031),p(j+1,0,d),p(j,0,d))
     const y=i=>-.184+Math.cos(i*Math.PI*.5)*.021
     quad(c,p(j,0,d),p(j+1,0,d),p(j+1,y(j+1),d),p(j,y(j),d))
   }
   slab(ash,at(t),h+rise,w+.048,.061,.163)
 }
 if(f.bonnet){
   const [t,w,y,rise,d,c,edge]=f.bonnet
   const p=(i,z,v=0)=>point(at(t)+(w*.5+v)*Math.cos(Math.PI*i/10),y+(rise+v)*Math.sin(Math.PI*i/10),z)
   const top=point(at(t),y,d)
   for(let i=0;i<10;i++){
     quad(c,p(i,.014),p(i+1,.014),p(i+1,d),p(i,d))
     if(edge){
       quad(edge,p(i,d),p(i+1,d),p(i+1,d,.044),p(i,d,.044))
       if(tiles)quad('#aea797',p(i,.015),p(i,d),p(i+.042,d),p(i+.042,.015))
     }else quad(c,top,p(i,d),p(i+1,d),top)
   }
   for(const s of [-1,1])slab('#211e22',at(t)+s*w*.49,y-.058,.043,.069,d)
 }
 // Upper shutters over the terrace of 29. The lower footprint is a
 // single storey. Recess the upper line as seen from across the street.
 if(f.terraceRoom){
   const {y,h,d,w,panes,blue}=f.terraceRoom
   const plinth=y-.041
   slab(white,0,plinth,w,h,-d,-d-1.837)
   slab('#f6f7ed',0,y+h-.108,w+.132,.158,.526-d,-d-2.021)
   const roof=(x,z)=>point(x,y+h+.092+.171*(z+d-.526)*-1,z)
   const n=Math.round(w/1.698)
   for(let j=0;j<n;j++){
     const l=w*(j/n-.5),r=l+w/n
     const pts=[roof(l,.528-d),roof(r,.528-d),roof(r,-d-.617),roof(l,-d-.617)]
     if(tiles)tile(tiles,'tejas',...pts,'#e6d3bc')
     else quad('#96654a',...pts)
   }
   for(const t of panes){
     const x=at(t),lo=y+.53
     panel(tiles?'#ffffff':'#454e52',x,lo,-d+.01,1.355,1.564,tiles?'carbon':null)
     for(const s of [-1,1]){
       slab(blue,x+s*.948,lo,.471,1.597,-d+.099,-d+.01)
       if(tiles)panel(blue,x+s*.949,lo+.058,-d+.109,.397,1.483,'mallorquina')
     }
     if(tiles)panel('#313133',x,lo,-d+.162,1.383,1.589,'barras')
   }
   for(const s of [-1,1])slab(white,s*(w/2-.078),y-.064,.144,.91,.018,-d-.152)
   slab(white,0,y-.06,w,.911,.022,-.147)
   slab(ash,0,y+.834,w+.081,.053,.042,-.16)
 }
}
