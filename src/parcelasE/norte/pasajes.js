// Tres pasajes de Matilde Salvador que el catastro dibuja como construcción de
// una planta. En la ortofoto son calzada abierta entre las villas: aquí se
// quedan como suelo, sin muros ni cubierta. El cuarto contorno es un campo
// con árboles de Gimeno Tomás donde el inventario ponía una nave.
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
export function pasajes({map,height,paving}){
 for(const b of map.buildings)if(b.p.length===8&&pasaje(b)){
   const f=franjas(b.p),y=([x,z])=>[x,height(x,z)+.03,z]
   for(let i=1;i<f.length;i++)for(let k=0;k<4;k++){
     const m=([p,q],t)=>y([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])
     const lado=k===0||k===3?'#b9b3a8':'#8a8986',t=[0,.09,.5,.91,1]
     paving.quad(m(f[i-1],t[k]),m(f[i-1],t[k+1]),m(f[i],t[k+1]),m(f[i],t[k]),lado)
   }
 }
}
