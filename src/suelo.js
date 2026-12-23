// Lo que se ve labrado o gastado en el suelo de cada parcela, sobre su color. Va
// en el lienzo del sector: no cuesta nada por cuadro. Todo depende de la posición
// en el mapa, para que dos sectores vecinos dibujen lo mismo en su borde.
const azar=(a,b,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)}
function contorno(ctx,p){ctx.beginPath();for(const [x,z] of p)ctx.lineTo(x,z);ctx.closePath()}
// Rumbo del lado más largo: por ahí se labra.
function rumbo(p){
 let m=0,a=0
 for(let i=0;i<p.length;i++){
   const [x,z]=p[i],[u,v]=p[(i+1)%p.length],l=Math.hypot(u-x,v-z)
   if(l>m){m=l;a=Math.atan2(v-z,u-x)}
 }
 return a
}
// Bandas paralelas de lado a lado de la caja, cada `paso` metros.
function bandas(ctx,[x0,z0,x1,z1],a,paso,ancho,origen=0){
 const u=Math.cos(a),v=Math.sin(a),e=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]],d=e.map(([x,z])=>z*u-x*v),s=e.map(([x,z])=>x*u+z*v)
 const [i,j]=[Math.min(...s),Math.max(...s)]
 ctx.beginPath()
 for(let n=Math.ceil((Math.min(...d)-origen)/paso);n*paso+origen<=Math.max(...d);n++){
   const q=n*paso+origen+(azar(n,paso)-.5)*paso*.08
   ctx.moveTo(i*u-q*v,i*v+q*u);ctx.lineTo(j*u-q*v,j*v+q*u)
 }
 ctx.lineWidth=ancho;ctx.stroke()
}
// Rodales sueltos: `tonos` con su transparencia, uno por casilla de `lado` metros.
function rodales(ctx,[x0,z0,x1,z1],tonos,lado,cuantos,tam){
 for(let i=Math.floor(x0/lado)-1;i<=x1/lado+1;i++)for(let j=Math.floor(z0/lado)-1;j<=z1/lado+1;j++){
   if(azar(i,j,lado)>cuantos)continue
   const x=(i+azar(i,j,1))*lado,z=(j+azar(i,j,2))*lado,r=lado*tam*(.5+azar(i,j,3))
   ctx.fillStyle=tonos[Math.floor(azar(i,j,4)*tonos.length)]
   for(const f of [1,.66]){ctx.beginPath();ctx.ellipse(x,z,r*f,r*f*(.45+.4*azar(i,j,5)),azar(i,j,6)*3.1,0,7);ctx.fill()}
 }
}
const silvestre=['#b09a6438','#a5935c40','#8d7b4c30','#6f7a3c38']
// Con `cota`, el tramo del lienzo que toca: [x0, z0, x1, z1].
export function labra(ctx,k,p,cota){
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 const c=[Math.max(cota[0],Math.min(...xs)),Math.max(cota[1],Math.min(...zs)),Math.min(cota[2],Math.max(...xs)),Math.min(cota[3],Math.max(...zs))]
 if(c[0]>=c[2]||c[1]>=c[3]||!/orchard|farmland|allotments|construction|scrub|grassland|forest|wood/.test(k))return
 ctx.save();contorno(ctx,p);ctx.clip()
 if(k==='orchard'){
   // region.js planta cada seis metros, a tres del borde de la casilla: la tierra
   // labrada va por la calle que queda en medio.
   const a=Math.abs(Math.sin(rumbo(p)))>.7?Math.PI/2:0
   ctx.strokeStyle='#8d714a8c';bandas(ctx,c,a,6,3.7)
   ctx.strokeStyle='#6e573a59';bandas(ctx,c,a,6,1.3)
   rodales(ctx,c,['#9c80553d','#77813f45'],11,.5,.42)
 }else if(k==='farmland'){
   const a=rumbo(p)
   ctx.strokeStyle='#8a70484d';bandas(ctx,c,a,3.2,1.5)
   rodales(ctx,c,['#8f845040','#a88d5c40','#7a6a4233'],16,.6,.5)
 }else if(k==='allotments'){
   const a=rumbo(p)
   ctx.strokeStyle='#6f5a3c8c';bandas(ctx,c,a,2.8,1.4)
   ctx.strokeStyle='#5c7a3a80';bandas(ctx,c,a,5.6,1,1.4)
 }else if(k==='construction'){
   // Tierra movida: menos naranja, con calvas de zahorra, matas y rodadas.
   ctx.fillStyle='#ab977899';ctx.fillRect(c[0],c[1],c[2]-c[0],c[3]-c[1])
   rodales(ctx,c,['#cbbd9e52','#94795452','#7d804a59','#b59f7a4d'],13,.75,.5)
   const a=rumbo(p),d=xs.reduce((s,x,i)=>s+zs[i]*Math.cos(a)-x*Math.sin(a),0)/p.length
   ctx.strokeStyle='#84694873'
   for(const q of [-.95,.95])bandas(ctx,c,a+.07,34,.75,d+q)
 }else{
   rodales(ctx,c,silvestre,14,.72,.5);rodales(ctx,c,silvestre,6,.35,.42)
 }
 ctx.restore()
}
