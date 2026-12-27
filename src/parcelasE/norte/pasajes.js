// Tres pasajes de Matilde Salvador que el catastro dibuja como construcción de
// una planta. En la ortofoto son calzada abierta entre las villas: aquí se
// quedan como suelo, sin muros ni cubierta. El cuarto contorno, en Gimeno Tomás,
// es la solera de una nave que ya no está: hormigón gastado y algo de escombro.
const claves=new Map([['-662.7,1293.1',8],['-620.1,1300.5',8],['-568.8,1308',8],['-910.1,1329',7]])
export const pasaje=b=>b.levels===1&&claves.get(b.p[0]+'')===b.p.length

// Franjas de metro y medio, de la boca al fondo, para seguir el terreno.
function franjas(p){
 const [a,b]=p,o=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1])
 const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],c=p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[1]/p.length],[0,0])
 const s=Math.sign(-(c[0]-o[0])*u[1]+(c[1]-o[1])*u[0]),v=[-u[1]*s,u[0]*s]
 const q=p.map(([x,z])=>[(x-o[0])*u[0]+(z-o[1])*u[1],(x-o[0])*v[0]+(z-o[1])*v[1]])
 const fin=Math.max(...q.map(k=>k[1])),n=Math.ceil(fin/1.5),out=[]
 for(let i=0;i<=n;i++){
   const d=Math.min(fin-.02,Math.max(.12,fin*i/n)),cruces=[]
   q.forEach((k,j)=>{const m=q[(j+1)%q.length];if(k[1]<d!==m[1]<d)cruces.push(k[0]+(m[0]-k[0])*(d-k[1])/(m[1]-k[1]))})
   if(cruces.length)out.push([Math.min(...cruces),Math.max(...cruces)].map(w=>[o[0]+u[0]*w+v[0]*d,o[1]+u[1]*w+v[1]*d]))
 }
 return out
}
// La parte despejada de la losa: los árboles crecen solo en los bordes.
const claro=[[-934.4,1310.5],[-929.8,1290.4],[-910.5,1299.9],[-893,1293.9],[-890.5,1307.2],[-892.7,1314.2],[-900.8,1319.6],[-923.5,1320]]
export const enSolera=(x,z)=>x>-935&&x< -890&&z>1290&&z<1321&&claro.reduce((s,a,i)=>{const b=claro[(i+1)%claro.length];return a[1]>z!==b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]?!s:s},false)
// Montones de escombro [x, z, radio, alto], donde los enseña la ortofoto del PNOA.
const escombro=[[-920.3,1312.8,1.5,.55],[-916.1,1313.8,.9,.35],[-919.2,1304.7,.7,.3],[-928.9,1309.2,1.6,.5],[-932.4,1310.2,1,.35],[-894.8,1315.7,.8,.25]]
// Va con la malla del asfalto, aclarada: la de aceras tiene dibujo de adoquín.
function solera(p,height,losa,paving){
 const c=p.reduce((s,q)=>[s[0]+q[0]/p.length,s[1]+q[1]/p.length],[0,0]),f=franjas(p.map(q=>q.map((v,k)=>c[k]+(v-c[k])*.86)))
 const y=([x,z],h=.03)=>[x,height(x,z)+h,z],n=8,m=([a,b],t)=>y([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
 for(let i=1;i<f.length;i++)for(let k=0;k<n;k++){
   // Paños de losa con distinto desgaste, siempre los mismos.
   const g=((i>>1)*7+(k>>1)*5)%4
   losa.quad(m(f[i-1],k/n),m(f[i-1],(k+1)/n),m(f[i],(k+1)/n),m(f[i],k/n),['#f3e7d2','#fff3de','#e8dcc7','#f9edd8'][g])
 }
 for(const [x,z,r,h] of escombro)for(let k=0;k<5;k++){
   const q=(j,e)=>y([x+Math.cos(j*1.2566)*r*e*(j%2?1:.75),z+Math.sin(j*1.2566)*r*e],e<1?h*(.8+.2*(j%3)):.02)
   paving.quad(q(k,1),q((k+1)%5,1),q((k+1)%5,.35),q(k,.35),['#cfcac0','#a89c8c','#dedad2','#b7aa9a','#c4beb3'][k])
   paving.quad(q(k,.35),q((k+1)%5,.35),y([x,z],h),y([x,z],h),'#d5d0c6')
 }
}
export function pasajes({map,height,paving,asphalt=paving}){
 for(const b of map.buildings)if(b.p.length===7&&pasaje(b))solera(b.p,height,asphalt,paving)
 for(const b of map.buildings)if(b.p.length===8&&pasaje(b)){
   const f=franjas(b.p),y=([x,z])=>[x,height(x,z)+.03,z]
   for(let i=1;i<f.length;i++)for(let k=0;k<4;k++){
     const m=([p,q],t)=>y([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])
     const lado=k===0||k===3?'#b9b3a8':'#8a8986',t=[0,.09,.5,.91,1]
     paving.quad(m(f[i-1],t[k]),m(f[i-1],t[k+1]),m(f[i],t[k+1]),m(f[i],t[k]),lado)
   }
 }
}
