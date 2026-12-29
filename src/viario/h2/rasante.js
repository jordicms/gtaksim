import {centrados} from './ejes.js'
import {centrados as centro} from '../h5/ejes.js'
import {codo} from '../codo.js'

// Las calles de Montornés cortan la ladera al bies: sobre el relieve del juego la de
// Andròmeda se inclinaba un 30 % de lado a lado. Aquí cada calle va llana a lo ancho,
// con la cota del terreno en su eje, y el corte vuelve a la ladera detrás de los muros.
// Las de la franja central (lote H5) van en la misma red, para que los cruces casen.
// `terreno` es el relieve sin este corte. No importa nada de geo.js: geo.js lo usa.
const LLANO=5.2,FUERA=12.5,PASO=2,LADO=24
// Al norte llega hasta donde acaba les Sureres, en Z 2397, y el corte se apaga pasado el cabo.
const caja=[-3520,-2700,2380,3630]
export const cercaMontornes=(x,z,m=0)=>x>caja[0]-m&&x<caja[1]+m&&z>caja[2]-m&&z<caja[3]+m&&cercania(x,z,m)<FUERA+m
const suave=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const celda=(x,z)=>Math.floor(x/LADO)*10000+Math.floor(z/LADO)

// Los accesos particulares en cuesta siguen el trazado del mapa.
const accesos=[[[-3284.8,2921.1],[-3265.3,2922.8]],[[-3224.8,3527.9],[-3237.5,3537],[-3249.3,3545.5]],[[-3098.7,2515.5],[-3085.8,2530.1]]]
// Las Mimosas y la Melodia siguen de un lote al otro: un solo eje.
const largas=[...centrados].map(([id,p])=>centro.has(id)?[...p,...centro.get(id).slice(1)]:p)
const resto=[...centro].filter(([id])=>!centrados.has(id)).map(([,p])=>p)
const vias=[...largas,...accesos,...resto].map(p=>{
 // Muestras cada dos metros, sin mover los vértices de los extremos.
 const q=[]
 for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/PASO))
   for(let j=i>1?1:0;j<=n;j++)q.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])
 }
 return q
})
const malla=new Map()
vias.forEach((q,v)=>{
 for(let i=1;i<q.length;i++){
   const [a,b]=[q[i-1],q[i]],dx=b[0]-a[0],dz=b[1]-a[1],t={v,i,x:a[0],z:a[1],dx,dz,inv:1/(dx*dx+dz*dz||1)},m=FUERA+7
   for(let c=Math.floor((Math.min(a[0],b[0])-m)/LADO);c<=Math.floor((Math.max(a[0],b[0])+m)/LADO);c++)
     for(let f=Math.floor((Math.min(a[1],b[1])-m)/LADO);f<=Math.floor((Math.max(a[1],b[1])+m)/LADO);f++){
       const k=c*10000+f
       if(!malla.has(k))malla.set(k,[])
       malla.get(k).push(t)
     }
 }
})
function cercania(x,z){
 let mejor=1e9
 for(const t of malla.get(celda(x,z))??[]){
   const u=x-t.x,w=z-t.z,f=Math.max(0,Math.min(1,(u*t.dx+w*t.dz)*t.inv))
   mejor=Math.min(mejor,(u-t.dx*f)**2+(w-t.dz*f)**2)
 }
 return Math.sqrt(mejor)
}
// Cota de cada muestra del eje: el terreno, alisado en 14 m a cada lado. Los
// extremos no se mueven, para casar con la calle a la que llegan.
function cotas(terreno){
 const y=vias.map(q=>{
   const h=q.map(p=>terreno(...p)),n=h.length-1
   const en=i=>i<0?2*h[0]-h[Math.min(n,-i)]:i>n?2*h[n]-h[Math.max(0,2*n-i)]:h[i]
   return h.map((v,i)=>{
     if(!i||i===n)return v
     let s=0,w=0
     for(let k=-7;k<=7;k++){const p=8-Math.abs(k);s+=p*en(i+k);w+=p}
     return s/w
   })
 })
 // La que nace en mitad de otra sale con la cota ya alisada de esa otra.
 vias.forEach((q,v)=>{
   for(const [i,d]of [[0,1],[q.length-1,-1]]){
     let mejor=[2.5]
     vias.forEach((o,w)=>w!==v&&o.forEach((p,j)=>{
       const l=Math.hypot(p[0]-q[i][0],p[1]-q[i][1])
       if(j&&j<o.length-1&&l<mejor[0])mejor=[l,y[w][j]]
     }))
     if(mejor.length<2)continue
     const salto=mejor[1]-y[v][i]
     for(let k=0;k<8&&q[i+d*k];k++)y[v][i+d*k]+=salto*(1-k/8)
   }
 })
 // En la franja central, cada calle sale con la cota que resulta en el cruce y la
 // pierde en 16 m: sin esto el primer metro quedaba más empinado que el resto.
 vias.forEach((q,v)=>{
   if(v>=vias.length-resto.length)for(const [i,d]of [[0,1],[q.length-1,-1]]){
     const salto=nivel(...q[i],y).cota-y[v][i]
     for(let k=0;k<8&&q[i+d*k];k++)y[v][i+d*k]+=salto*(1-k/8)
   }
 })
 return y
}
// Cota de la red en un punto y distancia a la calle más próxima. En un cruce mandan
// las dos calles según lo cerca que estén.
function nivel(x,z,y){
   const cerca=new Map()
   for(const t of malla.get(celda(x,z))??[]){
     const u=x-t.x,w=z-t.z,f=Math.max(0,Math.min(1,(u*t.dx+w*t.dz)*t.inv)),d=(u-t.dx*f)**2+(w-t.dz*f)**2
     if(d>=FUERA*FUERA)continue
     if(!cerca.has(t.v))cerca.set(t.v,[])
     cerca.get(t.v).push(Math.sqrt(d),y[t.v][t.i-1]+(y[t.v][t.i]-y[t.v][t.i-1])*f)
   }
   let suma=0,peso=0,menor=1e9
   for(const l of cerca.values()){
     const [r,c]=codo(l),p=((FUERA-r)/(r+.4))**2
     suma+=p*c;peso+=p;menor=Math.min(menor,r)
   }
   return {cota:suma/peso,menor}
}
export function rasante(terreno,corredor){
 const y=cotas(terreno)
 return (x,z)=>{
   const h=terreno(x,z),{cota,menor}=nivel(x,z,y)
   if(menor>=FUERA)return h
   // Junto a Ample y las demás calles con rasante propia manda la suya.
   const libre=corredor?suave((corredor.distance(x,z)-3.5)/7):1
   // Al este de X −2700 el terreno es el del lote H1: el corte se apaga antes de llegar.
   const este=suave((-2700-x)/14)
   return h+(cota-h)*(1-suave((menor-LLANO)/(FUERA-LLANO)))*libre*este
 }
}
