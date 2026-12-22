import {blank} from '../parcelasB3/casas.js'
import {house} from '../parcelasB4/casas.js'

// Terraces of equal houses. Each row stores the complete surveyed ring, so
// every vertex is signed, and the exposure of an edge picks its treatment:
// `style(edge)` gets the outward normal, the length and the storeys.
// Party walls and anything it does not name stay plain.
export const vertices=text=>text.split('/').map(p=>p.split(',').map(Number))
export function terraces(table,source,tone,storeys,style){
 return table.flatMap(([id,levels,text])=>{
   const ring=vertices(text),whole=[ring.length,...ring.flatMap(([x,z],j)=>[j,x,z])]
   const paint=tone(levels),faces=[]
   ring.forEach((a,i)=>{
     const b=ring[(i+1)%ring.length],length=Math.hypot(b[0]-a[0],b[1]-a[1])
     const spec=style({id,levels,length,normal:[(b[1]-a[1])/length,(a[0]-b[0])/length]})
     if(spec)faces.push([id,i,[a,b,levels].join('/'),source,{...blank(paint),...spec}])
   })
   if(!faces.length)faces.push([id,0,[ring[0],ring[1],levels].join('/'),source,blank(paint)])
   const [first,...others]=faces
   first[4]=house(whole,paint,storeys(levels),ring[0],first[4],blank(paint))
   return [first,...others]
 })
}
