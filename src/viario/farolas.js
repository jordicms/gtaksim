// Las farolas de barrio van una cada 41 m, estimadas. Si una cae delante de una puerta del
// cierre, se corre a lo largo de la tapia hasta pasar el pilar más cercano.
const LADO=16,CERCA=3.4,PASO=.42,indices=new WeakMap()
function puertas(filas){
 let m=indices.get(filas)
 if(m)return m
 indices.set(filas,m=new Map())
 for(const r of filas)for(const e of r.entries??[]){
   const p=r.point(e.u),i=Math.floor(p[0]/LADO),j=Math.floor(p[1]/LADO)
   for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++){const k=a+','+b;if(!m.has(k))m.set(k,[]);m.get(k).push([r,e])}
 }
 return m
}
// La puerta que tapa ese punto, con lo que hay a lo largo desde la punta de la tapia.
export function anteUna(filas,x,z){
 for(const [r,e]of puertas(filas).get(Math.floor(x/LADO)+','+Math.floor(z/LADO))??[]){
   const [ax,az]=r.point(0),[bx,bz]=r.point(1),dx=bx-ax,dz=bz-az,u=(x-ax)*dx+(z-az)*dz,d=Math.abs((x-ax)*dz-(z-az)*dx)
   if(d<CERCA&&Math.abs(u-e.u)<(e.w??1.1)/2+PASO-.01)return {r,e,u,dx,dz}
 }
}
// `vale` dice si el sitio nuevo sirve: ni en la calzada ni dentro de una casa.
export function lejosDePuertas(filas,x,z,vale=()=>true){
 const q=anteUna(filas,x,z)
 if(!q)return [x,z]
 const w=(q.e.w??1.1)/2+PASO,salidas=[q.e.u-w,q.e.u+w].map(u=>u-q.u)
 // Con dos puertas seguidas se salta también la otra.
 for(const s of [-1,1]){
   const otra=q.r.entries.find(e=>e!==q.e&&Math.abs(q.u+salidas[(s+1)/2]-e.u)<(e.w??1.1)/2+PASO-.01)
   if(otra)salidas.push(otra.u+s*((otra.w??1.1)/2+PASO)-q.u)
 }
 for(const t of salidas.sort((a,b)=>Math.abs(a)-Math.abs(b))){
   const p=[x+q.dx*t,z+q.dz*t]
   if(Math.abs(t)<6&&!anteUna(filas,...p)&&vale(...p))return p
 }
 return [x,z]
}
