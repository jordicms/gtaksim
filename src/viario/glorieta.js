import {move} from '../geo.js'

// Glorietas de los lotes posteriores al A. Los arcos del anillo siguen
// con la anchura cartográfica y su tráfico general. Aquí se dibuja lo que
// la cinta de cada arco deja sin cubrir: la calzada anular entera, el
// gorjal a su cota y la isleta central elevada.
//
// {c, isla, gorjal, fuera, verde}: centro, radio de la isleta elevada,
// radio exterior del gorjal y radio exterior de la calzada, en metros.
// `isla: 0` deja solo la calzada. `gorjal` igual a `isla`: sin gorjal.
const N=40
const giro=i=>i*2*Math.PI/N
export const contorno=({c,isla},n=16)=>Array.from({length:n},(_,i)=>move(c,i*2*Math.PI/n,isla))

export function dibujaGlorietas(lista,{asphalt,paving,gravel,paint,height}){
 for(const {c,isla,gorjal,fuera,verde} of lista){
   const en=(i,r,y)=>{const [x,z]=move(c,giro(i),r);return [x,height(x,z)+y,z]}
   const anillo=(layer,a,b,y,color,u=y)=>{
     for(let i=0;i<N;i++)layer.quad(en(i,a,y),en(i+1,a,y),en(i+1,b,u),en(i,b,u),color)
   }
   const disco=(layer,r,y,color)=>{
     for(let i=0;i<N;i++)layer.tri(en(0,0,y),en(i,r,y),en(i+1,r,y),color)
   }
   if(!isla){
     disco(asphalt,fuera,.009,'#ffffff')
     continue
   }
   anillo(asphalt,isla,fuera,.009,'#ffffff')
   // Gorjal a cota de calzada, con la línea discontinua de su borde.
   anillo(paving,isla,gorjal,.014,'#c9c8c2')
   if(gorjal>isla)for(let i=0;i<N;i+=2)paint.quad(en(i,gorjal-.32,.02),en(i+1,gorjal-.32,.02),en(i+1,gorjal-.05,.02),en(i,gorjal-.05,.02),'#fffdf2')
   // Bordillo y tierra de la isleta.
   anillo(paving,isla,isla,.014,'#8f918c',.13)
   anillo(paving,isla-.3,isla,.13,'#dfdcd6')
   disco(gravel,isla-.3,.13,verde?'#7f8f5c':'#a8946c')
 }
}
