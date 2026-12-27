import {random} from '../geo.js'
import {ejeN340} from '../viario/ap7/relieve.js'

// Roca a la vista en los cortes de la N-340: el del hospital, a poniente, y la trinchera al
// sur de las gasolineras, por los dos lados. Y los bloques sueltos tras el cartel de
// entrada. El sitio sale de las fotos; el tamaño de cada piedra es a ojo.
const ocres=['#b89f79','#c6b08c','#a98f6d','#bda684','#9d8b70'],grises=['#bfb39c','#cbbfa8','#ab9f8a']
// [z inicial, z final, lado, filas]: lado −1 es poniente.
const cortes=[[-752,-652,-1,3],[-446,-306,-1,4],[-392,-310,1,4]]
export const rocas=(()=>{
 const r=random(1096),lista=[]
 for(const [z0,z1,lado,filas] of cortes)for(let z=z0;z<z1;z+=3.3)for(let f=0;f<filas;f++){
   if(r()<.12)continue
   const v=z+r()*2,x=ejeN340(v)+lado*(9.9+f*2.5+r()),t=1.7+r()*1.1
   lista.push({x,z:v,y:-.4-.3*r(),w:t,h:t*(.7+.35*r()),d:t*1.25,giro:r()*3.1,cae:(r()-.5)*.5,color:ocres[Math.floor(r()*ocres.length)]})
 }
 for(const [x,z,t] of [[-1085.6,-650.4,1.25],[-1083.2,-649.6,1.05],[-1081.2,-651.6,1.3],[-1084,-652.8,1.5],[-1086.4,-653.4,1],[-1079.4,-653.4,1.1],[-1082,-655,1.2],[-1085.2,-656,1.1],[-1079.8,-656.4,.9]])
   lista.push({x,z,y:.25*t,w:t,h:t*.8,d:t*1.1,giro:r()*3.1,cae:(r()-.5)*.6,color:grises[Math.floor(r()*3)]})
 return lista
})()
export const roca=(batch,formas,{x,z,y,w,h,d,giro,cae,color},suelo,n)=>batch.add(formas[n%formas.length],color,x,suelo(x,z)+y,z,w,h,d,giro,cae,cae*.6)
// Los bloques sueltos paran a quien se sale de la carretera.
export const solidosBordes=()=>[{p:[[-1087.2,-649],[-1080,-649],[-1078.4,-657],[-1086.6,-657.4]]}]
