import {edge} from '../curbs.js'
import {trazos} from '../trazos.js'
import {moro,nino,mohinoMar,ribalta,pobla,poblaI,florida,traiguera,xert,benlliure,fleming} from './secciones.js'

// Las calles de Heliòpolis centro que bajan a la playa y las que las cruzan, leídas en la
// ortofoto enderezada (±0,5 m) y en las fotos de la calle.
// Contenedores que en la ortofoto parecían coches: [vía, lado, [cota, color], …], pegados al
// bordillo. El sitio se ve, y se corre hasta dos metros o tres donde el juego tiene una puerta;
// el color es estimado y «iglú» es el del vidrio.
const contenedores=[
 [ribalta,1,[3099.7,'gray'],[3097.7,'gray'],[3073.6,'blue'],[3071.9,'gray'],[3070.2,'gray'],[3068.5,'gray'],[3066.8,'iglú']],
 [florida,-1,[2777.3,'gray'],[2775.5,'gray'],[2773.5,'iglú'],[2768.8,'yellow']],
 [fleming,1,[142.4,'gray'],[133.6,'gray'],[78,'gray'],[-46.2,'gray'],[-48,'gray'],[-62,'gray']]
]
// Árboles jóvenes en alcorque, vistos en la ortofoto y en la calle: [vía, lado, …cotas].
const alcorques=[[moro,-1,3211.7,3221.5,3233.5],[moro,1,3203.8,3230.8],[nino,1,3216.4]]
export function muebles({run,row,place}){
 for(const [id,k,...l]of alcorques)if(run(id))row(run(id),k,.6,'tree',l,'small')
 for(const [id,k,...l]of contenedores){
   const r=run(id)
   if(r)for(const [n,c]of l)place(r,n,k*(edge(r,r.chain(n),k)-(c==='iglú'?.72:.66)),c==='iglú'?'recycle':'container',c==='iglú'?undefined:c)
 }
}
export function pintaPlaya(view){
 const {run,linea,marca,barra,banda,orilla,aspa,zigzag,alto,treinta}=trazos(view)
 // Mohíno hacia el mar: un carril entre dos filas, sin eje.
 for(const [k,a,b]of [[-1,311,262],[1,311,262]])banda(mohinoMar,k,a,b)
 for(const x of [301.5,288])barra(mohinoMar,x,1.95,3.7,.1)
 // Ribalta, de Fleming a Benlliure: fila a los dos lados y dos pares de bandas sonoras.
 for(const k of [-1,1])banda(ribalta,k,2998,2857)
 for(const z of [2990.3,2988.8,2979,2977.6])barra(ribalta,z,-3.5,3.3,.2)
 // La reserva amarilla junto a la cebra, y el bordillo amarillo delante de la Pobla.
 const r=run(ribalta),caja=[2864.6,2856.8].map(z=>r.chain(z))
 for(const d of [-3.5,-2.7,-1.85])linea(r.at(caja[0],d),r.at(caja[1],d),.13,'#dcae45')
 for(const s of caja)linea(r.at(s,-3.5),r.at(s,-1.85),.13,'#dcae45')
 orilla(ribalta,-1,3143,3126,{sep:.12,w:.16,c:'#dcae45'})
 // Pobla de Tornesa: una raya deja la senda junto a la tapia; delante del vado, el aspa amarilla.
 marca(pobla,-1.6,{a:-205,b:-173,trazo:1,paso:2});orilla(pobla,-1,-91,50)
 aspa(pobla,-199,-193.5,.4,1.8);treinta(pobla,-231.5,-.6)
 orilla(benlliure,-1)
 // Xert: detención y bordes continuos en la boca.
 alto(xert,107.8,-1.5,1.7);orilla(xert,-1,110.5,118);orilla(xert,1,108,118)
 // Florida: la reserva amarilla del principio y las detenciones de las que salen a ella.
 marca(florida,-1.95,{a:2996,b:2984,c:'#dcae45'});zigzag(florida,2996,2984,-2.05,-3.6)
 alto(poblaI,-597.4,-2,2);alto(traiguera,-544.2,-3.2,3.2)
}
