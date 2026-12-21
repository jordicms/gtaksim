import {collides,dist,move,yaw} from '../../geo.js'
import {descenso} from './trazas.js'

// PNOA y V126–133. El STOP cierra sólo la salida de La Comba.
// El otro sentido se abre al nordeste junto al ensanche de tierra.
const tope=[-1494.43,496.93],eje=[-1487.68,489.29]
const entre=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
const salida=[
 [4.47,tope],[13.5,[-1499.7,491.9]],[23.75,[-1505,486.68]],[28.17,[-1509,483.5]],
 [31.31,[-1512,482.35]],[34.4,[-1515,481.6]]
]
const entrada=[
 [4.52,[-1478.63,479.46]],[9.31,[-1486.7,479.1]],[16.18,[-1494,477.8]],
 [26.4,[-1505.22,474.38]],[30.44,[-1509.8,473.5]],[35.55,[-1515.6,474.06]]
]

export function giroComba(plan){
 const ramal=plan.runs.get(586081318),cv=plan.runs.get(descenso)
 // Una huella común para el dibujo y la adherencia. Si el coche
 // abandona el ancho ordinario dentro de la boca, sigue en firme.
 const bandas=plan.comba=[-1,1].map(k=>{
   const borde=s=>ramal.at(s,k*(ramal.w/2-.055))
   const extremo=k<0?ramal.stations[3]:40
   const puntos=[...(k<0?salida:entrada),[extremo,borde(extremo)]]
   // La raya queda unos 12 cm antes del asfalto de la CV. Llevar
   // el firme hasta dentro del arcén, sin adelantar la detención.
   const s=cv.project(...puntos[0][1]).s
   puntos[0]=[4.26,cv.at(s,-cv.w/2+.18)]
   const planta=[...puntos.map(t=>t[1]),...ramal.stations.filter(s=>s>puntos[0][0]&&s<extremo).reverse().map(borde),borde(puntos[0][0])]
   return {k,borde,puntos,planta}
 })
 const anterior=plan.pavement
 plan.pavement=(x,z)=>{
   if(x>=-1521&&x<=-1478&&z>=473&&z<=497){
     if(bandas.some(b=>collides(b.planta,x,z,0)))return .007
     // La calle más cercana se consulta cada 0,18 s. Al salir del
     // ensanche ya hay asfalto aunque la última lectura sea del arcén.
     if(cv.project(x,z).d<=cv.w/2||ramal.project(x,z).d<=ramal.w/2)return .006
   }
   return anterior(x,z)
 }
 ramal.stop=entre(tope,eje,.5)
 ramal.stopFromEnd=true
 // El eje de la red llega al centro de la CV. Para salir hacia el
 // puente la tangente debe comenzar antes, en la mitad derecha de
 // la boca. No afecta al tráfico que ya circula por la carretera.
 const nudo=ramal.p[0]
 // El tráfico conserva las dos salidas. Espera en la cuña y acaba
 // la aproximación antes del eje contrario, incluso al girar al sur.
 ramal.turn={node:nudo,tangent:cv.at(cv.chain(nudo[1])-2.87,-2.26),accept:id=>id===cv.id}
 // El mismo desplazamiento rige todo el tramo de aproximación.
 // Reservar 1,24 m hasta el borde incluso antes de la ampliación.
 const centro=ramal.lane
 ramal.lane=(ida,seed,e)=>!ida&&e?.from.p[0]===ramal.p[1][0]?2.075:centro(ida,seed,e)
 for(const via of [ramal,cv]){
   const anterior=via.guide
   via.guide=(ida,p,i,s)=>{
     const k=dist(p[i],nudo)<.05?i:i+1
     if(p[k-1]&&p[k+1]&&dist(p[k],nudo)<.05&&ramal.project(...p[k-1]).d<.05&&p[k+1][1]>nudo[1]){
       if(k===i)return cv.at(cv.chain(nudo[1])-3.96,-2.14)
       if(i>1&&Math.abs(s-ramal.stations[1])<.01&&ramal.project(...p[i-1]).s>14)
         return ramal.at(13.31,-3.04)
     }
     return anterior(ida,p,i,s)
   }
 }
}

export function ensanche({viario,asphalt,height}){
 // Los extremos transversales siguen el canto del asfalto ordinario.
 // Subdividir en los cambios de pendiente y en ambos sentidos para
 // que no se entierre el borde junto al estribo del puente.
 for(const {k,borde,puntos} of viario.comba){
   for(let i=1;i<puntos.length;i++){
     const [a,p]=puntos[i-1],[b,q]=puntos[i]
     const n=Math.ceil((b-a)/1.45)
     function punto(j,d){
       const s=a+(b-a)*j/n
       const [x,z]=entre(borde(s),entre(p,q,j/n),d/4)
       return [x,height(x,z)+.007,z]
     }
     for(let j=0;j<n;j++)for(let d=0;d<4;d++){
       const u=k<0?d+1:d,v=k<0?d:d+1
       asphalt.quad(punto(j,u),punto(j+1,u),punto(j+1,v),punto(j,v),'#ffffff')
     }
   }
 }
}

export function marcasComba(view,linea,marca,alto){
 ensanche(view)
 const r=view.viario.runs.get(586081318),cv=view.viario.runs.get(descenso)
 const boca=cv.chain(r.p[0][1]),d=-3.3
 marca(cv,d,.121,0,2.3,.06,boca-10.12)
 marca(cv,d,.121,.81,1.67,boca-10.12,boca+10.84)
 marca(cv,d,.121,0,2.3,boca+10.84)
 linea(tope,eje,.35)
 alto(move(r.stop,r.angle(4.65),2.16),r.angle(4.65)+Math.PI,.97)
 // Una raya separa los dos sentidos hasta el STOP. El eje vuelve
 // a ser discontinuo al acercarse a la curva.
 linea(eje,r.at(6.59),.111)
 marca(r,0,.111,0,2,6.59,35.73)
 marca(r,0,.116,2.39,6.2,35.73)
 const extremo=-r.w/2+.146
 const tramo=[...salida.map(t=>t[1]),r.at(35.73,extremo)]
 for(let i=1;i<tramo.length;i++){
   const p=tramo[i-1],q=tramo[i],n=Math.ceil(dist(p,q)/2)
   for(let j=0;j<n;j++)linea(entre(p,q,j/n),entre(p,q,(j+1)/n))
 }
 marca(r,extremo,.121,0,2.3,35.73)
 marca(r,-extremo,.121,0,2.3,40)
 const otra=[...entrada.slice(1).map(t=>t[1]),r.at(40,-extremo)]
 for(let i=1;i<otra.length;i++)linea(otra[i-1],otra[i])
}

export function senalesComba({run,add,place,sign}){
 const r=run(586081318)
 add('sign',[-1495.48,496.4],yaw(eje,tope)-Math.PI/2,'stop')
 // V134–139. Sólo la señal que mira al este comparte la farola.
 add('lamp',r.at(r.chain(-1523.6),3.96),r.angle(r.chain(-1523.6)),'bend20R')
 sign(run(1553629398),442,-3.95,'bend20L',true)
 place(r,-1553,4.14,'lamp')
 place(r,-1560.91,4.09,'lamp')
 add('panel',[-1568.14,478.8],-.22,'chevronR')
 add('panel',[-1561.91,484.94],4.84,'chevronL')
}
