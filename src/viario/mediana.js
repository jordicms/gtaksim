// Mediana de Miquel Peris. En la ortofoto (PNOA) es una franja verde pintada
// sobre el asfalto, entre las dos filas de coches, sin bordillo. Los trozos con
// plantas, junto a la glorieta y al norte de Z = 228, siguen levantados.
// [calzada oeste, calzada este, Z inicial, Z final, ¿cebreado en la punta?]
const tramos=[
 [24806992,223025593,-61,0,true],[24806992,223025593,0,88],
 [223025596,223025594,133,227]
]
// Pasos de peatones: ahí la franja se interrumpe.
const pasos=[[-9.5,-2.5],[153,161],[206,214]]
export function pintada(r,s,k){
 if(k>0)return false
 const z=r.at(s,0)[1]
 return tramos.some(([o,e,a,b])=>(r.id===o||r.id===e)&&z>=a&&z<b)
}
// Raya continua entre la calzada este y el pasillo de la batería. Donde acaba la
// batería pasa a trazos, como eje de los dos carriles. Leída en la ortofoto (PNOA).
function pintaRaya(runs,layer,ground){
 const r=runs.get(223025593)
 if(!r)return
 const zs=r.p.map(p=>p[1]),d=1.78
 const trazo=(a,b)=>{
   if(a<Math.min(...zs)||b>Math.max(...zs)||pasos.some(([p,q])=>b>p&&a<q))return
   const en=(z,e)=>ground(r.at(r.chain(z),d+e),.02)
   layer.quad(en(a,-.06),en(a,.06),en(b,.06),en(b,-.06),'#f4f3ec')
 }
 for(let z=-57.5;z<56;z+=2)trazo(z,z+2)
 for(let z=59.5;z<86;z+=5.6)trazo(z,z+2.3)
}
// Asfalto de bordillo a bordillo y la franja verde en medio.
export function pintaMediana(runs,borde,layer,ground){
 pintaRaya(runs,layer,ground)
 for(const [o,e,a,b,punta] of tramos){
   const oeste=runs.get(o),este=runs.get(e)
   if(!oeste||!este)continue
   // Un lote solo dibuja la parte de su propio eje.
   const zs=r=>[Math.min(...r.p.map(p=>p[1])),Math.max(...r.p.map(p=>p[1]))]
   const lo=Math.max(a,zs(oeste)[0],zs(este)[0]),hi=Math.min(b,zs(oeste)[1],zs(este)[1])
   const lado=(r,z)=>{const s=r.chain(z);return r.at(s,-borde(r,s,-1))}
   const en=(z,t)=>{const p=lado(oeste,z),q=lado(este,z);return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]}
   const franja=(z,y,t,u,h,c)=>layer.quad(ground(en(z,t),h),ground(en(z,u),h),ground(en(y,u),h),ground(en(y,t),h),c)
   const n=Math.ceil((hi-lo)/2)
   for(let i=0;i<n;i++){
     const z=lo+(hi-lo)*i/n,y=lo+(hi-lo)*(i+1)/n,m=(z+y)/2,ancho=Math.max(.5,Math.hypot(...en(m,0).map((v,j)=>v-en(m,1)[j])))
     const f=Math.min(.36,.6/ancho)
     franja(z,y,0,1,.008,'#e0dfd9')
     if(!pasos.some(([p,q])=>m>p&&m<q))franja(z,y,.5-f,.5+f,.02,'#7fe3a6')
     // Rayas blancas de la isleta, antes de que empiecen los coches.
     if(punta&&y<-46&&i%2===0){franja(z,z+.55,.04,.5-f,.02,'#f4f3ec');franja(z,z+.55,.5+f,.96,.02,'#f4f3ec')}
   }
 }
}
