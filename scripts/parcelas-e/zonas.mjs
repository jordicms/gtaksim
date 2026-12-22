// Casillas de cada zona de E y reparto de las fincas que cruzan un límite: son
// de quien tiene la mayor parte de su superficie.
const banda=(x0,x1,...zs)=>zs.flatMap(z=>Array.from({length:x1-x0+1},(_,i)=>x0+i+','+z))
export const casillasE={
 norte:banda(-9,-1,7),
 centro:[...banda(-8,-1,8),...banda(-5,-1,9)],
 sur:banda(-5,-1,10)
}
// Devuelve parcela -> casilla con más superficie, solo de las fincas propias.
export function repartoE(plots,zona){
 const owner=new Map(Object.entries(casillasE).flatMap(([z,list])=>list.map(k=>[k,z]))),out=new Map()
 plots.forEach((p,k)=>{
   const xs=p.map(v=>v[0]),zs=p.map(v=>v[1]),l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...zs),b=Math.max(...zs)
   if(r< -1620||l>0||b<1260||t>1980)return
   const cells=new Map(),sums=new Map(),n=32
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     const x=l+(r-l)*(i+.5)/n,z=t+(b-t)*(j+.5)/n
     let hit=false
     for(let q=0,w=p.length-1;q<p.length;w=q++){const [a,c]=p[q],[d,e]=p[w];if(c>z!==e>z&&x<(d-a)*(z-c)/(e-c)+a)hit=!hit}
     if(!hit)continue
     const c=Math.floor(x/180)+','+Math.floor(z/180),o=owner.get(c)??'fuera'
     cells.set(c,(cells.get(c)||0)+1);sums.set(o,(sums.get(o)||0)+1)
   }
   const top=m=>[...m].sort((a,b)=>b[1]-a[1])[0]?.[0]
   if(top(sums)===zona)out.set(k,top(new Map([...cells].filter(([c])=>owner.get(c)===zona))))
 })
 return out
}
