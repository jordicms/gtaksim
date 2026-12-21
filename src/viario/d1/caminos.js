import {collides,dist,move,yaw} from '../../geo.js'
import {ribbon} from '../../ribbon.js'
import {desert} from './trazas.js'

// V118–125 y PNOA. Sólo cambia el firme a pie. El eje de la cantera
// cortaba 16 m de la nave 3580. Entre su esquina sur y la parcela 533
// apenas caben 1,54 m. Se conserva el cuello, sin recortar la nave.
export function caminos(plan){
 const {runs,footpaths,overrides}=plan
 const oeste=586081320,norte=586081321,caseta=1224562142,puerta=1030950892
 const tramos=plan.tierra=[]
 // Compartir los cuatro vértices entre la superficie que pisa el
 // personaje y la malla. Los anchos se interpolan hasta cada quiebro.
 function pista(id,p,w,entrada,salida){
   footpaths.set(id,p)
   const largo=p.slice(1).map((b,i)=>dist(p[i],b))
   ribbon(p,1,Math.max(...largo),(q,i)=>{
     const inicio=d=>!i&&entrada?entrada(d):q(0,w[i]*d)
     const fin=d=>i+2===p.length&&salida?salida(d):q(1,w[i+1]*d)
     const banda=[inicio(-1),fin(-1),fin(1),inicio(1)]
     const x=banda.map(p=>p[0]),z=banda.map(p=>p[1])
     tramos.push({id,l:largo[i],banda,x0:Math.min(...x),x1:Math.max(...x),z0:Math.min(...z),z1:Math.max(...z)})
   })
 }
 // Un corte perpendicular a la pista invadía el asfalto en los
 // encuentros oblicuos. Tomar los dos puntos del canto de la carretera.
 const boca=(r,s,k,w)=>d=>r.at(s-k*d*w/2,k*r.w/2)
 const xiva=runs.get(23972584),cv=runs.get(desert),med=runs.get(1553629398)
 const via=boca(med,med.chain(397.88),1,-2.68),rampa=boca(cv,cv.chain(420)+1.62,-1,3.2)
 const cruce=[-1417.75,386.45],n=footpaths.get(norte),extremo=n.at(-1)
 const norteB=move(extremo,yaw(extremo,n.at(-2)),17)
 pista(oeste,[cruce,[-1427.5,386.6],[-1441.8,389.72],[-1480,392.22],[-1486.1,392.65],
   [-1494.2,394.14],[-1498.5,394.55],[-1514.4,395.55],[-1518.5,395.69],
   [-1523.1,395.65],[-1551.6,396.6],[-1557.2,396.6],via(0)],
   [2.4,2.72,2.72,2.72,2.54,1.66,1.36,1.36,1.9,2.6,2.6,2.6,2.6],null,via)
 pista(norte,[rampa(0),[-1419.5,409.6],[-1417.94,395],
   [-1417.85,389],cruce,norteB,extremo],[2.86,2.86,2.2,2.2,2.2,3.2,3.2],rampa)
 // Tras la caseta se recupera la pista original. En la otra boca se
 // llega a una cancela cerrada. Se respeta el interior de la parcela.
 const este=boca(xiva,xiva.length-1.59,1,3.18)
 const fin=footpaths.get(caseta)[3],rumbo=yaw(fin,footpaths.get(caseta)[4])
 const [pie,tope]=footpaths.get(puerta),acceso=boca(xiva,xiva.chain(pie[1]),-1,3.2)
 overrides.get(caseta).splice(4)
 overrides.get(puerta).splice(2)
 pista(caseta,[este(0),[-1424.5,561.1],[-1416.1,560.58],fin],
   [3.18,3.2,3.2,3.2],este,d=>move(fin,rumbo,0,1.6*d))
 pista(puerta,[acceso(0),move(tope,yaw(pie,tope),-.16)],[3.2,3.2],acceso)
 // Al sur de la plaza el andén sigue hasta las dos bandas de
 // loseta de Gual. Evitar la losa rectangular a través del giro.
 const sur=plan.corners.find(c=>c.curb[0][1]>409.5)
 if(sur){
   const fondo=[[-1007.83,415.87],[-1007.61,420.91],[-1008.73,420.99]]
   sur.anden=[...sur.back,...fondo]
 }
 const anterior=plan.pavement
 plan.pavement=(x,z)=>{
   const y=anterior(x,z)
   if(y)return y
   // Las vueltas de Castelló están fuera del rectángulo de
   // chaflanes de A. Apoyar el pie sobre la misma loseta rebajada.
   if(x>-1019&&x< -1007&&z>397&&z<421&&plan.corners.some(c=>collides(c.p,x,z,.001)||c.anden&&collides(c.anden,x,z,.001)))return .022
   for(const t of tramos)if(x>=t.x0&&x<=t.x1&&z>=t.z0&&z<=t.z1&&collides(t.banda,x,z,.001))return .02
   return 0
 }
}

export function tierra({viario,gravel,height,asphalt}){
 // La última sección del brazo sur y la primera del noroeste
 // convergen en el eje. Un triángulo cierra la junta junto a la caseta.
 const sur=viario.runs.get(23972584),otro=viario.runs.get(23972585)
 const calzada=([x,z])=>[x,height(x,z)+.006,z]
 asphalt.tri(calzada(sur.at(sur.length)),calzada(otro.at(0,otro.w/2)),
   calzada(sur.at(sur.length,sur.w/2)),'#ffffff')
 for(const {l,banda:[a,b,c,d]} of viario.tierra){
   const n=Math.ceil(l/2.2)
   const punto=([x,z],[u,v],i)=>{
     const X=x+(u-x)*i/n,Z=z+(v-z)*i/n
     return [X,height(X,Z)+.02,Z]
   }
   for(let j=0;j<n;j++)gravel.quad(punto(a,b,j),punto(a,b,j+1),
     punto(d,c,j+1),punto(d,c,j),'#bea987',l/n/6,1)
 }
}
