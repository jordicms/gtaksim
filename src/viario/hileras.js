import {tube,box,Batch} from '../art.js'
import {hoyo} from './arrimo.js'
import {vivero,pesoPropio} from '../acabado/piloto/zona.js'

// Hileras de la avinguda de Barcelona y de Mossén Elíes, leídas copa a copa en la
// vista aérea: [x, z, radio de la copa]. Donde la calzada real es más ancha que la
// del juego, el tronco va al borde de la acera. Se han dejado fuera las que caían
// sobre un coche, un letrero o una tapia.
export const tipuanas=[
 [-820.3,-625.1,3.4],[-816.7,-630,5.1],[-811,-637.9,4.7],[-804.8,-645.6,3.2],[-799.3,-654.2,4.3],[-793.5,-662.2,4.1],[-787.1,-671.1,4.5],
 [-781.5,-678.9,4.9],[-775.9,-686.7,4.3],[-769.9,-695.1,4.3],[-764.6,-702.4,4],[-791.3,-644.2,5.6],[-784.9,-653.7,4.5],[-779.8,-660.9,4],
 [-775.4,-667.2,4.9],[-769.9,-674.3,4],[-764.5,-681.1,4.8],[-760.1,-708.6,4.3],[-755.2,-715.5,5.6],[-743.2,-732.1,5.2],[-736.8,-741,4.7],
 [-731.1,-748.9,4.5],[-725.1,-757.3,3.2],[-721.1,-762.9,3.9],[-738.6,-718.7,5.6],[-731.7,-728.4,4.1],[-726,-736.1,4],[-720.7,-743.7,3.6],
 [-714.5,-752.4,4.7],[-696.7,-772.2,5.1],[-659.4,-846.7,3],[-655.9,-854,4.7],[-650.2,-861.9,4.9],[-642.2,-871.7,5.8]
]
export const pinos=[
 [-631,-888.6,6.3],[-621.9,-901.2,5.4],[-614.3,-911.8,4.5],[-604.7,-925.1,2.7],[-648.7,-844.3,6.5],[-641,-855,5.8],[-616.7,-888.7,3.4],
 [-611.1,-896.5,6.5],[-602,-909.2,5.4],[-582.7,-950.7,3.9],[-556.3,-972.5,4],[-539,-996.6,3.4],[-531.2,-1007.4,4.3]
]
export const elies=[
 [-757.2,11.7,5],[-758.5,5.2,2.9],[-756.2,28.4,4],[-755.1,36.2,3],[-753.5,47.1,1.8],[-754.4,51.6,1.9],[-753.2,59.4,2.5],
 [-745.1,3.6,5],[-745.7,-4.6,2.9],[-744.4,11,2.5],[-743.8,18.1,2.9],[-743.1,26.9,3.4],[-742.4,34.4,3.3],[-741.6,43.1,2.1],
 [-741.1,49.8,3],[-740.3,58.7,2.9],[-739.8,65.2,4.3],[-739,74,2.5],[-738.4,81.6,2.2],
 [-763.9,-58.2,4],[-763,-46.8,3.2],[-763.6,-38.4,4],[-761.6,-14.4,3.6]
]

// Estas crecen en tierra, sin acera debajo: no llevan alcorque.
const conAcera=new Set([-784.9,-779.8,-775.4,-738.6,-731.7,-726,-720.7,-714.5])
const enTierra=(x,z)=>z<-600?!conAcera.has(x):x===-758.5

// Vías de Barcelona cuya hilera ya no sale por regla en world.js.
export const medidas=new Set([520371490,470381888,519123025,519123026,470381887,625615133])
// Junto al mar no hay setos ni palmeras: un muro de piedra en la orilla.
export const orilla=new Set([519121768,215836453])
// El olivo que salía por sorteo al lado de una farola de Mossén Elíes.
export const enElies=(x,z)=>x>-762&&x<-734&&z>-8&&z<98

export function hileras({scene,batch,props,plants,height,suelo=height}){
 const {huerto}=vivero,aparte=huerto&&new Batch(huerto.grupo(scene),112)
 const plantar=(x,z,copa,kind)=>{
   const y=height(x,z),cambia=huerto&&pesoPropio(x,z)>.5,b=cambia?aparte:batch,t=copa/2.3,h=2.9+.25*copa*.8
   if(cambia)huerto.puestos.push({p:[x,y,z],kind,copa,ancho:t,alto:.6+.13*copa})
   b.add(tube,'#74685c',x,y+h/2,z,.12,h+.14,.12)
   if(!enTierra(x,z)){const [a,l,giro]=hoyo(suelo,x,z,1);batch.add(box,'#7f6d54',x,y+.05,z,a,.09,l,giro)}
   // Las ramas nacen del tronco, por grande que sea la copa.
   const l=1.5*Math.sqrt(t),fuera=l*.257
   for(let i=0;i<5;i++){
     const a=i*2.39+z,u=Math.sin(a)*t,v=Math.cos(a)*t
     b.add(tube,'#736558',x+Math.sin(a)*fuera,y+h-.35+l*.43,z+Math.cos(a)*fuera,.06,l,.06,a,.54)
     b.add(plants.Seto,i%2?'#a9b87f':'#93ac79',x+u*.82,y+h+1+(i*.37%.46),z+v*.82,1.85*t,1.55*t,1.9*t,a)
   }
 }
 for(const [x,z,r] of tipuanas)plantar(x,z,r,'castello')
 for(const [x,z,r] of elies)plantar(x,z,r,'elies')
 for(const [x,z,r] of pinos){const w=r/.56,h=6.4+r*.9;batch.add(props.Pino,0xffffff,x,height(x,z)-.04,z,w,h,w,z)}
 aparte?.flush()
}
// Sentinella: el pinar del montículo, sus olivos y el murete de piedra con valla.
const sentinella=[['Pino',-1045.7,-398.2,11.6,10.5],['Olivo',-1033.2,-398.3,2,1.9],['Olivo',-1026,-401.4,1.5,1.5],['Olivo',-1039.8,-386.5,1.7,1.7],['Olivo',-1018.3,-383.6,2.4,2.1],['Pino',-1050.2,-414,6,6.6],['Pino',-1035.3,-421.1,6,6.4]]
const murete=[[-1036,-412.4],[-1030.5,-412.9],[-1024.8,-413.6]]
// Ferrandis: pinos y cipreses altos detrás del seto de poniente. La fila es
// estimada: la copa se ve en la calle y el tronco no.
const altos=[1712,1724,1737,1749,1762,1775,1788,1801,1814].map((z,i)=>[i%3===1?'Cipres':'Pino',-220.3-(z-1749)*.095,z])
// Palmeras de abanico y banderolas de obra leídas en la vista de la calle de noviembre
// de 2024: cruce de Barcelona con Jorge Comín y jardín de Jaume I 66. [x, z, altura del tronco]
const abanicos=[[-714.5,-771,7.8],[-718.8,-777,6.6],[-706.9,-785.9,7.6],[-701.6,-787.2,6.2],[-462.9,-326.1,6.7]]
// Violant de Casalduch: palmeras canarias en los jardines del norte, leídas en la ortofoto. El alto es estimado.
const canarias=[[-376.3,-425.8,5.2],[-367.9,-424.8,5.8],[-349.4,-427.4,4.9],[-345.7,-422.3,5.5]]
const banderolas=[[-708.4,-793],[-700.5,-801.3],[-698.4,-803.8],[-696.7,-805.2]]
const postes=[[-137.96,-1254.91],[-137.18,-1272.53]]
// Alturas estimadas por la foto; el sitio de los troncos, detrás del cierre, también.
const bau=[['Pino',-128.6,-1279.5,8.6,12.4],['Pino',-129.4,-1290.5,8,11.2],['Pino',-128.3,-1302,8.4,12],['Cipres',-150.3,-1259.4,1.1,1.35],['Cipres',-149.6,-1274.9,1,1.1],['Cipres',-151.4,-1275.2,1,1]]
export function sueltos({batch,props,plants,height,strip,paving,paint}){
 // Ferrandis: eje continuo junto al paso del 120, leído en la vista de 2024.
 const eje=[[-188.06,1563],[-190.8,1588.5],[-192.18,1602]]
 for(let i=1;i<eje.length;i++)strip(paint,eje[i-1],eje[i],.145,0,.023,'#f9f3dd')
 // Y el zigzag amarillo de no aparcar, entre ese paso y la fila de coches.
 const zig=(s,d)=>[-189.353-.1072*(s-1575)+.9943*d,s+.1066*d]
 for(let s=1566.8,i=0;s<1584.2;s+=1.85,i++)strip(paint,zig(s,i%2?-3.45:-5.02),zig(s+1.85,i%2?-5.02:-3.45),.11,0,.023,'#d9ab3a')
 for(const [x,z,h] of canarias)props.palmeral?.planta({x,y:height(x,z),z,h,especie:'canaria',talla:.9,giro:x*3})
 for(const [x,z,h] of abanicos)props.palmeral?.planta({x,y:height(x,z),z,h,especie:'abanico',giro:x*3,vence:.03})
 // Conde Bau: el cable entre los dos postes de madera y los pinos tras el muro de piedra.
 const tramo=8,cable=i=>{const t=i/tramo;return [postes[0][0]+(postes[1][0]-postes[0][0])*t,8.4-1.6*t*(1-t),postes[0][1]+(postes[1][1]-postes[0][1])*t]},suelo=height(...postes[0])
 for(let i=0;i<tramo;i++){
   const a=cable(i),b=cable(i+1),l=Math.hypot(b[0]-a[0],b[2]-a[2])
   batch.add(box,'#2c2d2d',(a[0]+b[0])/2,suelo+(a[1]+b[1])/2,(a[2]+b[2])/2,.035,.035,l+.03,Math.atan2(b[0]-a[0],b[2]-a[2]),-Math.atan((b[1]-a[1])/l))
 }
 for(const [n,x,z,w,h] of bau)batch.add(props[n],0xffffff,x,height(x,z)-.05,z,w,h,w,z)
 // Baldosa crema con cintas rojas entre el jardín de la esquina y la avenida.
 const esquina=(t,d)=>[-711.2+.583*t-.812*d,-764.3-.812*t-.583*d]
 for(const d of [6.2,8.6,11])strip(paving,esquina(-4.5,d),esquina(8,d),2.42,0,.022,'#d9d2c2')
 for(const t of [-2.5,1,4.5])strip(paving,esquina(t,5),esquina(t,12.2),.34,0,.034,'#a5695a')
 for(const [x,z] of banderolas){
   const y=height(x,z);batch.add(box,'#b9b5ab',x,y+.15,z,.8,.3,.8,.62);batch.add(tube,'#dcdcd8',x,y+3.9,z,.045,7.6,.045)
   batch.add(box,'#59617f',x+.33,y+5.6,z-.24,.78,3.9,.03,.62)
 }
 // Carrer de la Mar: losa gris de fachada a fachada, como la vecina la Pau.
 strip(paving,[-867.5,-412.9],[-916.6,-408.1],3.02,0,.024,'#9ca5a6',.19)
 for(const [n,x,z,w,h] of sentinella)batch.add(props[n],0xffffff,x,height(x,z)-.05,z,w,h,w,z)
 for(const [n,x,z] of altos){const pino=n==='Pino',h=pino?10.5+z%3:2+z%2*.2,w=pino?8.4:1.5;batch.add(props[n],0xffffff,x,height(x,z)-.05,z,w,h,w,z)}
 for(let i=1;i<murete.length;i++){
   const [a,b]=[murete[i-1],murete[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,y=height(x,z),rot=-Math.atan2(b[1]-a[1],b[0]-a[0])
   batch.add(box,'#a3977f',x,y+.3,z,l+.1,.8,.32,rot);batch.add(box,'#8b8f8a',x,y+1.5,z,l+.1,.04,.04,rot);batch.add(box,'#8b8f8a',x,y+1.1,z,l+.1,.04,.04,rot)
   for(let j=0;j<4;j++){const t=(j+.5)/4;batch.add(tube,'#8b8f8a',a[0]+(b[0]-a[0])*t,y+1.1,a[1]+(b[1]-a[1])*t,.025,.9,.025)}
 }
}
// Muro de mampostería parda por el lado del mar, de dos en dos piedras.
export function muroMar({block,tapaBoca},[x0,z0],[x1,z1],lado){
 const l=Math.hypot(x1-x0,z1-z0),u=(x1-x0)/l,v=(z1-z0)/l,n=Math.ceil(l/6),rot=-Math.atan2(v,u),tonos=['#8d7356','#7d664d','#9a8164','#86705a']
 for(let i=0;i<n;i++){
   const t=(i+.5)*l/n,x=x0+u*t+v*lado,z=z0+v*t-u*lado
   if(tapaBoca(x,z,u,v))continue
   block('#75604a',x,.38,z,l/n+.03,.92,.4,rot);block('#94795b',x,.87,z,l/n+.03,.1,.46,rot)
   for(let j=0;j<8;j++){const d=((j%4)-1.5+(j>3?.3:-.1))*l/n/4.2;block(tonos[(i+j*3)%4],x+u*d,j>3?.6:.24,z+v*d,1.05-.09*(j%3),.31,.45,rot)}
 }
}
