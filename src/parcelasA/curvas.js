import {ShapeUtils,Vector2} from 'three'
import {dist} from '../geo.js'
import {tile} from './piezas.js'

const peach='#e6b692',white='#fffcf4',beam='#e9e3d8',rail='#f2eeec'

// The curved sections of these galleries are already in the survey.
// Preserve every point. Only their small square supports meet the ground.
export function balconyPosts({posts}){
 return posts.map(([x,z])=>{
   const at=(u,v)=>[x+.979*u-.204*v,z+.204*u+.979*v]
   return [at(-.162,-.164),at(.162,-.164),at(.162,.164),at(-.162,.164)]
 })
}
export function foldingGallery(quad,tiles,{p,h,base,levels},spec){
 const {end,curved,shutters,blinds}=spec,step=h/levels
 const triangles=ShapeUtils.triangulateShape(p.map(v=>new Vector2(...v)),[])
 const at=([x,z],y)=>[x,base+y,z]
 for(const q of balconyPosts(spec))for(const [i,a] of q.entries()){
   const b=q[(i+1)%q.length]
   quad('#f6f0df',at(a,-1.553),at(b,-1.553),at(b,step),at(a,step))
 }
 for(let n=1;n<=levels;n++){
   const y=n*step,z=y+step-.196,soffit=y-(curved?.267:.231)
   for(const [a,b,c] of triangles){
     quad(beam,at(p[a],soffit),at(p[b],soffit),at(p[c],soffit),at(p[c],soffit))
     if(tiles||n===levels)quad(n===levels?'#c8805b':'#c49d7d',at(p[c],y),at(p[b],y),at(p[a],y),at(p[a],y))
   }
   for(let j=0;j<end;j++){
     const a=p[j],b=p[j+1],length=dist(a,b),dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
     const v=(t,h,d=0)=>[a[0]+t*dx-dz*d,base+h,a[1]+t*dz+dx*d]
     const panel=(c,l,r,y,t,d=0,tex)=>{
       const q=[v(l,y,d),v(l,t,d),v(r,t,d),v(r,y,d)]
       if(tex&&tiles)tile(tiles,tex,q[3],q[0],q[1],q[2],c)
       else quad(tex?tex==='cerrada'?'#dddcd6':'#718189':c,...q)
     }
     panel(peach,0,length,soffit,y+.027)
     panel(white,0,length,soffit,soffit+.064,-.008)
     if(n===levels){
       if(tiles)panel('#c38159',0,length,y+.024,y+.139,0,'tejas')
       continue
     }
     if(!curved&&j===0){
       panel(peach,0,length,y,y+1.092)
       panel(white,0,length,y+1.092,z)
       continue
     }
     const kind=shutters[n],pane=curved?kind:kind?.[j]
     const full=pane&&typeof pane==='string'
     if(pane){
       const [name,from=0,to=1]=full?[pane]:pane
       const m=Math.ceil(length*(to-from)/1.886)
       for(let k=0;k<m;k++){
         const x=length*(from+(to-from)*k/m),r=length*(from+(to-from)*(k+1)/m)
         if(j>0&&j<9&&curved){
           panel(name==='cerrada'?white:'#647179',x,r,y+.028,z,.083)
         }else panel('#efede6',x,r,y+.011,z,.087,name)
         if(tiles)panel(white,x,x+.034,y,z,.061)
       }
     }
     const shade=blinds[n]
     if(shade&&(!curved?j===1:j===9)){
       panel(shade,0,length,y+.034,y+.973,.037)
       if(tiles)panel(shade,0,length,y+.213,y+.942,.033,'toldo')
     }
     panel(rail,0,length,y+.947,y+1.011,-.014)
     if(!tiles)continue
     panel(white,0,length,y+.049,y+.089,-.014)
     if(length<.69){
       const m=Math.ceil(length/.145)
       for(let k=0;k<m;k++)panel(rail,k*length/m,k*length/m+.024,y,y+.99,-.017)
     }else{
       const m=Math.ceil(length/1.49)
       for(let k=0;k<m;k++)panel(rail,k*length/m,(k+1)*length/m,y+.035,y+.983,-.011,'barras')
     }
   }
 }
}
