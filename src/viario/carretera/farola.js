import {box,tube} from '../../art.js'
import {move} from '../../geo.js'

// Farola alta de carretera: báculo troncocónico de `alto` metros con uno o dos
// brazos. `a` es el rumbo de la calzada; `lados` = [1] brazo a la derecha, [-1]
// a la izquierda o [1, -1]. Añade su bombilla a las luces de la noche.
export function farola(v,{p,a,alto=10,lados=[1],brazo=1.8,color='#9da4a5'}){
 const [x,y,z]=v.en(p)
 v.batch.add(tube,color,x,y+alto*.25-.15,z,.12,alto*.5+.4,.12)
 v.batch.add(tube,color,x,y+alto*.75,z,.08,alto*.5,.08)
 v.batch.add(box,'#b4afa2',x,y-.06,z,.5,.52,.5,-a)
 for(const k of lados){
   const [u,w]=move(p,a,0,k*brazo/2),[b,c]=move(p,a,0,k*brazo)
   v.batch.add(box,color,u,y+alto,w,brazo,.08,.08,-a,0,k*.06)
   v.batch.add(box,'#7d8586',b,y+alto+.02,c,.75,.13,.3,-a)
   v.lights?.push([b,y+alto-.1,c])
 }
}
export const pieFarola=p=>[[p[0]-.2,p[1]-.2],[p[0]+.2,p[1]-.2],[p[0]+.2,p[1]+.2],[p[0]-.2,p[1]+.2]]
