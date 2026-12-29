import {buildingIndex,dist,segment} from '../geo.js'
import {bayWidth} from '../town.js'
import {trips} from '../trips.js'
import {correCoche,dejoCoche} from './corridos.js'

// Coches que faltaban en tres calles del casco: en las fotos de noviembre de 2024 las
// dos filas van casi llenas. Van aparte y al final, para que los que ya estaban
// conserven su modelo y su pintura. El sitio de cada uno es estimado; no se ponen
// delante de una cochera medida, de un vado amarillo ni de la vista a un local.
// [vía, lado, a lo largo de X (0) o de Z (1), sitios].
export const filas=[
 // Il·lustració
 [23957833,1,0,[-1084,-1146,-1158,-1170]],
 [23957833,-1,0,[-1083,-1129,-1144,-1167]],
 // Pere el Ceremoniós
 [24020081,1,0,[-1165,-1159,-1147,-1141,-1129,-1123,-1081]],
 [24020081,-1,0,[-1165,-1153,-1147,-1141,-1128,-1088,-1069.5,-1058]],
 // Bodolz, entre Desert y Pere el Ceremoniós
 [24020082,1,1,[249,255,261,267,273,279,285,323,329,335]],
 [24020082,-1,1,[231.6,236.8,249,255,261,267,273,279,285]],
 // Évian, a los dos lados del paso de la plaza. Sitios de la ortofoto.
 [374568960,-1,0,[-991.7,-986.1,-980.5,-975,-969.4,-963.9,-958.2,-952.6,-933.8,-928.2,-922.6,-917]]
]
// Isletas con un árbol en la fila sur de la Il·lustració, seguidas, vistas en la foto.
export const isletas=[32,40]

export function llenaFilas(map,obstacles,parked){
 const cerca=o=>{const [x,z]=o.p[0];return x>-1200&&x<-900&&z>200&&z<400}
 const solido=buildingIndex([...map.buildings.filter(cerca),...obstacles.filter(o=>!o.parked&&cerca(o))])
 for(const [id,k,eje,sitios] of filas){
   const r=map.roads.find(q=>q.id===id)
   for(const n of sitios){
     const i=r?.p.findIndex((q,j)=>j&&(q[eje]-n)*(r.p[j-1][eje]-n)<=0)
     if(!(i>0))continue
     const a=r.p[i-1],b=r.p[i],l=dist(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l]
     const bahia=bayWidth(r,(a[1]+b[1])*.5,k)
     if(!bahia)continue
     const d=k*(r.w*.5+bahia*.5),en=(s,e)=>[a[0]+u[0]*s-u[1]*e,a[1]+u[1]*s+u[0]*e],de=(n-a[eje])/u[eje],t=de+correCoche(...en(de,d),1),p=en(t,d)
     if(![-2,0,2].every(s=>!solido(...en(t+s,d),1.02)))continue
     if(dejoCoche(...en(de,d),5.4,1)||parked.some(v=>dist(v.p,p)<5.4)||map.crossings.some(q=>dist(q,p)<5.4))continue
     if(map.roads.some(q=>q!==r&&!q.walk&&q.p.some((c,j)=>j&&segment(...p,q.p[j-1],c).d<q.w*.5+3.2)))continue
     if(trips.some(v=>!v.street&&!v.shop&&(v.walk&&dist(v.walk,p)<3||v.point&&dist(v.point,p)<5)))continue
     const m=Math.round(n*10)+k*291
     parked.push({p,a:Math.atan2(u[0],-u[1])+Math.PI,v:0,parked:true,seed:((Math.abs(m)*43+11)%97)/97*.98})
     obstacles.push({parked:true,p:[en(t-2.14,d-.94),en(t+2.14,d-.94),en(t+2.14,d+.94),en(t-2.14,d+.94)]})
   }
 }
}
