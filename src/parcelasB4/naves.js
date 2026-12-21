import {tile} from '../parcelasA/piezas.js'

// The two party walls on Peris are solid. Each pair of slopes is tied
// to the same stamped BU segment. No second triangular panel on the seam.
export function twinGables({quad},{point,at,height},tone,[extra,first,depth],tiles){
 const l=at(0)-extra,r=at(1)
 for(const [a,b,rise]of [[l,l+first,1.336],[l+first,r,1.48]]){
   const centre=(a+b)*.5
   for(const [u,v,h,k]of [[a,centre,.021,rise],[centre,b,rise,.021]]){
     const top=(x,z)=>point(x,height+(x===u?h:k),z)
     const p=top(u,.025),q=top(v,.025)
     quad(tone,point(u,height-.013,.025),point(v,height-.013,.025),q,p)
     quad('#986046',p,q,point(v,height+k+.112,.025),point(u,height+h+.112,.025))
     const span=tiles?3:1
     for(let j=0;j<span;j++){
       const edge=(x,i)=>point(x,height+.112+(x===u?h:k),.025-(depth+.025)*i/span)
       const f=[edge(u,j),edge(v,j),edge(v,j+1),edge(u,j+1)]
       if(tiles)tile(tiles,'tejas',...f,'#c7a687')
       else quad('#aa724c',...f)
     }
     quad(tone,point(u,height-.024,-depth),point(v,height-.024,-depth),top(v,-depth),top(u,-depth))
   }
 }
}

// Inclined corrugations share the clean part of the shutter swatch.
// Only one skin. At distance keep the continuous yellow plinth and the
// shadow gap under the sheet roof, with no extra ribs, mullions or mesh.
export function standFace({panel},{at,height,point,length},tone,low,tiles){
 const l=at(0),r=at(1),y=height-.301
 panel('#daaa54',0,low,0,length,.428-low)
 panel('#3e5876',0,y,0,length,height-y)
 panel('#5d6466',0,height-.119,.042,length,.143)
 if(!tiles)return panel(tone,0,.428,0,length,y-.428)
 const courses=Math.round(length/3.936)
 for(let i=0;i<courses;i++){
   const a=l+length*i/courses,b=l+length*(i+1)/courses
   tile(tiles,'persiana',point(b,.428,0),point(b,y,0),point(a,y,0),point(a,.428,0),
     i<7||i>16?'#4673ab':tone,[.027,.121,.955,.977])
 }
 panel('#9b907e',(r-15.67)*.5,low,.013,r+15.67,.203-low)
}
