// Mueve el eje de las calles de El Refugi y La Bartola a donde la ortofoto enseña la
// calzada, sin tocar cruces ni extremos, y escribe src/viario/<lote>/ejes.js.
//   node scripts/viario-g/desplaza.mjs h3
import {writeFileSync as write} from 'node:fs'
import data from '../../data/benicassim.json' with {type:'json'}
// Vía: [metros desde el comienzo, metros a la derecha].
const lotes={
 h3:{24279579:[[0,0],[376,0],[388,-.45],[400,-.45],[412,0],[435,0]],24280097:[[0,-.7],[120,-.7],[144,0]],24280099:[[0,0],[14,1.2],[26,1.9],[44,1.9],[60,.8],[84,0]],24279582:[[0,0],[118,0],[134,.7],[157,.7],[172,0]],
   230723508:[[0,0],[160,0],[176,.8],[205,.8],[225,0]],24279585:[[0,0],[12,.4],[110,.5],[123,0]],586081082:[[0,0],[8,.6],[22,.5],[27.8,0]]},
 h4:{495945399:[[0,0],[30,0],[44,-3.8],[58,-3.8],[70.5,-3.7],[75.4,0]],318128066:[[0,0],[16,-2.1],[26,-2.1],[27.6,0],[73,0]],495945396:[[0,0],[34,0],[44,3.2],[60,3.2],[68,0],[87,0]],
   215282070:[[0,-2],[8,-1.6],[15,0],[55,0]],24280499:[[0,0],[177,0]],24280180:[[0,0],[142,0]],495945401:[[0,0],[48,0]]}
}
// Finales sin salida que el mapa mete en una casa: metros que se quitan.
const corta={24280099:2.6}
// Lo mismo por el comienzo, y vías cuyo cabo suelto o cuyo cruce con un sendero se mueve.
const empieza={24280499:9},suelta=new Set([318128066,215282070])
// Cruces que se corren enteros: todas sus vías van en la misma lista.
const cruces={'-4565.7,673.9':[-4567.1,672.4]}
const nombre=process.argv[2],mueve=lotes[nombre]
if(!mueve)throw Error('Lote desconocido '+nombre)
const filas=[]
for(const [id,t]of Object.entries(mueve)){
 const r=data.roads.find(r=>r.id===+id),p=[]
 const nudo=q=>data.roads.some(o=>o.id!==r.id&&!(o.walk&&suelta.has(r.id))&&o.p.some(v=>v[0]===q[0]&&v[1]===q[1]))
 const lee=s=>{let i=1;while(i<t.length-1&&t[i][0]<s)i++;const [a,u]=t[i-1],[b,v]=t[i];return u+(v-u)*Math.max(0,Math.min(1,(s-a)/(b-a)))}
 let s=0
 r.p.forEach((b,i)=>{
   if(i){
     const a=r.p[i-1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/8)),u=[-(b[1]-a[1])/l,(b[0]-a[0])/l]
     for(let j=1;j<n;j++){const d=lee(s+l*j/n);p.push([0,1].map(k=>+(a[k]+(b[k]-a[k])*j/n+u[k]*d).toFixed(2)))}
     s+=l
   }
   if(nudo(b)||(!i||i===r.p.length-1)&&!(suelta.has(r.id)&&lee(s))){p.push(b);return}
   const c=r.p[i+1]??b,a=r.p[i-1]??b,m=Math.hypot(c[0]-a[0],c[1]-a[1]),d=lee(s)
   p.push([+(b[0]-(c[1]-a[1])/m*d).toFixed(2),+(b[1]+(c[0]-a[0])/m*d).toFixed(2)])
 })
 if(empieza[id]){let q=empieza[id];while(Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])<=q){q-=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]);p.shift()}const [a,b]=p,l=Math.hypot(b[0]-a[0],b[1]-a[1]);p[0]=[0,1].map(k=>+(a[k]+(b[k]-a[k])*q/l).toFixed(2))}
 if(corta[id]){const [a,b]=p.slice(-2),l=Math.hypot(b[0]-a[0],b[1]-a[1]);p[p.length-1]=[0,1].map(k=>+(b[k]-(b[k]-a[k])*corta[id]/l).toFixed(2))}
 p.forEach((q,i)=>{if(cruces[q])p[i]=cruces[q]})
 filas.push(` [${id},${JSON.stringify(p)}]`)
}
write(new URL(`../../src/viario/${nombre}/ejes.js`,import.meta.url),`// Generado por scripts/viario-g/desplaza.mjs. No editar.
export const ejes=new Map([${filas.length?'\n'+filas.join(',\n')+'\n':''}])
`)
console.log(filas.length,'ejes')
