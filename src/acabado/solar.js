// Ferrandis Salvador 52: tierra removida dentro de la valla. PNOA de 2024.
const solar=[[-200.9,712.3],[-179.1,711.3],[-179.1,712.8],[-157.6,712.0],[-155.4,729.5],[-211.2,733.6],[-211.8,720.7],[-200.8,720.3]]
const tono='#b9a184'
export function solares({gravel,height}){
 const zs=solar.map(v=>v[1]),low=Math.min(...zs)+.15,high=Math.max(...zs)-.15,n=Math.ceil((high-low)/1.3)
 const cruce=z=>{
   const xs=[]
   solar.forEach((a,i)=>{const b=solar[(i+1)%solar.length];if(a[1]<z!==b[1]<z)xs.push(a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]))})
   return [Math.min(...xs)+.25,Math.max(...xs)-.25]
 }
 const pt=(x,z)=>[x,height(x,z)+.022,z]
 for(let j=0;j<n;j++){
   const a=low+(high-low)*j/n,b=low+(high-low)*(j+1)/n,[l,r]=cruce(a),[q,s]=cruce(b),m=Math.max(1,Math.round((r-l)/2.6))
   for(let i=0;i<m;i++){
     const x=(k,u,v)=>u+(v-u)*k/m
     gravel.quad(pt(x(i,l,r),a),pt(x(i,q,s),b),pt(x(i+1,q,s),b),pt(x(i+1,l,r),a),tono)
   }
 }
}
