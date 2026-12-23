import {species} from '../forest.js'
// Los jardines medidos dicen lo ancho que se ve cada árbol en la ortofoto, pero
// no lo que tiene al lado. La copa se estrecha hasta la pared, y no se planta el
// árbol cuyo tronco cae dentro de una casa. El tronco nunca se mueve.
export const besideWalls=(forest,solid)=>({add(x,y,z,h,kind,width=1){
 if(solid(x,z,0))return
 const full=species[kind].radius*width*h
 let r=full
 if(kind!=='scrub')while(r>Math.max(.9,full*.3)&&solid(x,z,r-.15))r-=.25
 forest.add(x,y,z,h,kind,width*r/full)
}})
