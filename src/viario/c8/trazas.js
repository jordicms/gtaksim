import {dist,move,yaw} from '../../geo.js'

// Curva continua de Guarner en la Vía Verde. Tangencias de la
// ortofoto y radio del eje estimado en 10,34 m. El antiguo quiebro
// no tiene otra calle conectada. Al este se mantienen los dos nudos.
export const juan=24031304,guarner=71810113,avenida=866472330
export const cierre=[-317.5,-1471.3],limite=[-389.9,-1589]
const radio=10.34,centro=[-459.18,-1529.75]
const arco=g=>move(centro,g*Math.PI/180,radio)
const inicio=arco(-34.55),comun=arco(-90)
export const ejes=new Map([
 // El adoquín llega al borde de la loseta de Pilar Coloma. Evita
 // superponer dos firmes y sus dos alturas a través de todo el paseo.
 [525637952,[[-95.4,-1493.6],[-92.4,-1494.7],[-43.82,-1495.422]]],
 [juan,[limite,move(limite,yaw(limite,inicio),3.37),move(limite,yaw(limite,inicio),6.32),move(limite,yaw(limite,inicio),14.93),
   inicio,...[-44,-53,-62,-71,-80].map(arco),comun]],
 [guarner,[comun,...[-100,-110,-120,-130,-140,-150,-160,-171.72].map(arco),
   [-456.6,-1518.87],[-375,-1506.98],[-318.65,-1498.42],[-304.6,-1495.5],
   [-296.8,-1494.93],[-286.47,-1493.8],[-227.5,-1485.12],[-211.8,-1482.61],[-196.6,-1476.7]]]
])

// Para las tres calles de sentido único entre las viviendas, el
// desplazamiento corresponde al centro del carril sin el cordón.
const ajustes=new Map([
 [71810130,[[[5.2,.96],[15.1,.94]],[[6.3,.97],[48.17,.92]]]],
 [24031273,[[[6.1,.86],[46.9,.85]]]],
 [24031274,[[[4.4,.53],[23,.45]]]],
 [24031275,[[[5.77,.25],[35.62,.39]],[[6.1,.31],[34.6,.25]],
   [[7.31,-.85],[68.41,-.98]]]],
 [586081310,[[],[[-3.14,0]],[[3.14,0]]]]
])
export function traza(id,p){
 const pasos=ajustes.get(id)
 if(!pasos)return
 const linea=[p[0]]
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],l=dist(a,b)
   for(const [d,k] of pasos[i-1]??[]){
     const s=d<0?l+d:d
     if(s>0&&s<l)linea.push(move(a,yaw(a,b),s,k))
   }
   linea.push(b)
 }
 return linea
}
