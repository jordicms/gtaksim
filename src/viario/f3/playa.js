import {trazos} from '../trazos.js'
import {moro,nino,bassot,tasio,balaguer,mohinoB,serradalN,serradal,flemingN,apostol} from './secciones.js'

// Las calles que bajan a la playa entre Mohíno y Balaguer, y el Serradal delante de ellas.
// Leído en la ortofoto enderezada (±0,5 m) y en las fotos de la calle. En las transversales
// las cotas son X y el eje va del mar hacia dentro: −1 es el lado sur.
// Contenedores: [vía, lado, metros del eje, [cota, color], …]. «iglú» es el del vidrio.
// El sitio se ve en la ortofoto; el color, salvo en Balaguer, es estimado.
const contenedores=[
 [bassot,1,4.4,[482.4,'gray'],[480.2,'gray'],[476.2,'yellow'],[473.4,'blue']],
 [tasio,-1,4.75,[500.2,'gray'],[498.3,'gray'],[496.4,'gray'],[494.5,'yellow'],[492.6,'blue']],
 [balaguer,1,4.3,[634.6,'iglú'],[632.4,'blue'],[630.5,'blue']],
 // En la calle empiezan en Z 3383; aquí taparían los porches de esa casa y van contra la tapia siguiente.
 [serradal,1,7,[3371.6,'gray'],[3369.7,'gray'],[3367.8,'yellow'],[3365.9,'green'],[3364,'gray']]
]
export function muebles({run,row,place}){
 for(const [id,k,d,...l]of contenedores)for(const [n,c]of l)if(run(id))place(run(id),n,k*d,c==='iglú'?'recycle':'container',c==='iglú'?undefined:c)
 // Moró y Niño Perdido: árboles jóvenes en alcorque, vistos en la ortofoto y en la calle.
 for(const [id,k,...l]of [[moro,-1,3259,3284.8,3296.5,3309.6,3319.8,3332.3],[moro,1,3248.3,3288.9,3307.8,3324.6,3330.7],[nino,1,3246.8,3258,3269,3289.6,3301.5]])if(run(id))row(run(id),k,.6,'tree',l,'small')
 // Los pinos de la acera de tierra del Serradal.
 if(run(serradal))row(run(serradal),-1,.9,'tree',[3432,3420.6,3413,3405,3395,3384,3376])
}
export function pintaPlaya(view){
 const {marca,barra,rumbo,banda,cebreado,alto}=trazos(view)
 // Raya de los coches a los dos lados, de esquina a esquina, haya coches o no.
 for(const [id,k,a,b]of [[bassot,-1,497,429],[bassot,1,491,423],[bassot,-1,407,341],[bassot,1,402,338],
   [tasio,-1,564,514],[tasio,1,564,511],[tasio,-1,504,455],[tasio,1,502,455],
   [balaguer,-1,680,609],[balaguer,1,677,604],[balaguer,-1,592,543],[balaguer,1,588,543],[mohinoB,1,240,193],[serradal,1,3438,3366]])banda(id,k,a,b)
 // Franjas blancas donde acaba la fila, junto a cada esquina.
 for(const [id,k,a,b]of [[bassot,-1,428,424.5],[bassot,1,421,417.5],[bassot,-1,411,408],[bassot,1,404.6,402.6],[bassot,-1,340,337],[bassot,1,337,333.5],
   [balaguer,1,602.5,599],[balaguer,-1,596,593]])cebreado(id,a,b,k*3.5,k*4.9,{paso:1.1,sesgo:1,w:.3})
 // Detenciones y flechas. El eje es continuo en los últimos metros.
 alto(bassot,494.6,-3.1,-.1,true);alto(bassot,329.2,.1,3.2);marca(bassot,0,{a:337,b:329.4})
 alto(tasio,573.6,-4.2,-.1,true);alto(tasio,452.4,.1,3.6);marca(tasio,0,{a:457.5,b:452.6})
 alto(balaguer,680.8,-3.1,-.1,true);marca(balaguer,0,{a:678.5,b:668.5})
 alto(mohinoB,186.8,.1,3.6);marca(mohinoB,0,{a:198.5,b:187})
 rumbo(bassot,487,-1.4,-1,true);rumbo(tasio,560,-1.4,-1,true);rumbo(tasio,559.5,1.8)
 // De frente y a la derecha: el brazo sale del asta, metro y medio antes de la punta.
 for(const [id,n,d,vuelta]of [[tasio,524,1.7],[tasio,496.5,-1.8,true],[balaguer,562,1.9],[balaguer,543.8,1.9]]){rumbo(id,n,d,0,vuelta);rumbo(id,n+(vuelta?-1.5:1.5),d,1,vuelta)}
 rumbo(tasio,458.5,-1.8,0,true);for(const g of [-1,1])rumbo(tasio,458.5,1.8,g)
 // Apòstol Santiago cruza las tres: se detiene antes de cada una.
 for(const z of [3495.6,3649.6,3790.4])alto(apostol,z,-1.6,1.9)
 // El Serradal lleva el eje continuo y, a poniente, la raya a trazos junto al bordillo.
 for(const [id,a,b]of [[serradal,3450,3333],[serradalN,3326,3304]]){marca(id,0,{a,b});marca(id,-3.05,{a,b,trazo:1,paso:2,corta:-1})}
 barra(serradal,3438.5,3.1,5)
 // Ceda el paso del ramal que entra en Fleming desde el nudo.
 marca(flemingN,-3.9,{a:3272.5,b:3262.5,trazo:.6,paso:1.1,w:.22})
}
