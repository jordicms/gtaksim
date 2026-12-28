import {move,yaw} from '../geo.js'
import {bordillo} from './glorieta.js'

// The centre falls just north of A. Keep the circular kerb whole where the
// three southern arms meet it. Do not extend the reconstruction up the road.
const centre=[-824.52,-180.34],radius=7.06,n=48
const at=(i,r=radius)=>move(centre,i*2*Math.PI/n,r)
// Carril bici verde que rodea la rotonda por el lado de Mossén Elíes, entre el
// bordillo blanco y negro de la calzada y la acera. Contornos leídos en la vista
// aérea, a un metro. `rojos`: los remates teja, donde sale a la calzada.
const verdes=[
 {fuera:[[-817.1,-155.1],[-816.8,-160],[-816.1,-165],[-815.2,-168.7],[-812.6,-172.2],[-810.9,-173.2],[-808.6,-171.9]],
  dentro:[[-813.7,-156.2],[-813.9,-159],[-813.8,-162.3],[-812.9,-165.6],[-811.4,-168],[-810.2,-169.6],[-808.6,-171.6]]},
 {fuera:[[-811.2,-179.5],[-811,-182],[-810.5,-184.5],[-808.9,-187.6],[-806.5,-190.3]],
  dentro:[[-808.2,-177.4],[-806.4,-180.2],[-806.4,-184.6],[-805.7,-186.4],[-804.6,-188]]}
]
const rojos=[[[-810.1,-173.4],[-808.5,-175.3],[-807.4,-173.9],[-808.6,-172]],[[-806.5,-190.3],[-803.4,-193.7],[-802,-192.1],[-804.6,-188]],[[-817.1,-155.1],[-817.2,-152.9],[-813.8,-153.6],[-813.7,-156.2]]]
function orillaBici(view){
 const {paint,height}=view,en=([x,z],y)=>[x,height(x,z)+y,z],mez=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t)
 const manto=(a,b,c,d,y,color)=>{
   const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2)
   for(let i=0;i<n;i++)for(let j=0;j<2;j++){
     const p=(t,u)=>en(mez(mez(a,b,t),mez(d,c,t),u),y)
     paint.quad(p(i/n,j/2),p((i+1)/n,j/2),p((i+1)/n,(j+1)/2),p(i/n,(j+1)/2),color)
   }
 }
 for(const {fuera:f,dentro:d} of verdes){
   for(let i=1;i<f.length;i++)manto(f[i-1],f[i],d[i],d[i-1],.028,'#93b58f')
   bordillo(view,f,{tipo:'bicolor',alto:.1,ancho:.24,dentro:1})
 }
 for(const [a,b,c,d] of rojos)manto(a,b,c,d,.036,'#93736b')
}

export function stationIsland(plan,obstacles){
 if(!plan.runs.has(105892228))return
 plan.island={centre,radius}
 obstacles.push({p:Array.from({length:n},(_,i)=>at(i)),viario:'station'})
}

export function stationSquare({viario,asphalt,paving,paint,gravel,height,strip}){
 if(!viario.island)return
 orillaBici({paving,paint,height})
 const pt=([x,z],h)=>[x,height(x,z)+h,z]
 const sample=(i,r,y)=>pt(at(i,r),y)
 for(let i=0;i<n;i++){
   const band=(layer,a,b,y,h,c)=>layer.quad(sample(i,a,y),sample(i+1,a,y),sample(i+1,b,h),sample(i,b,h),c)
   band(asphalt,radius,14.18,.016,.018,'#f8f8f5')
   const curb=i%2?'#f8f6e8':'#393b39'
   band(paving,radius,radius,.012,.168,curb)
   band(paving,radius-.29,radius,.168,.168,curb)
   band(paint,radius+.18,radius+.346,.044,.044,'#fffdec')
   gravel.tri(pt(centre,.246),sample(i,radius-.27,.144),sample(i+1,radius-.27,.144),'#92975e')
 }
 // Painted splitter between the entrance and the exit towards the square.
 const a=[-822.99,-165.17],b=[-820.89,-165.63],c=[-821.22,-160.9]
 const line=(u,v,w=.134)=>strip(paint,u,v,w,0,.041,'#fefaea')
 const lerp=(p,q,t)=>p.map((x,i)=>x+t*(q[i]-x))
 paint.tri(...[a,b,c].map(p=>pt(p,.032)),'#578874')
 const p=[-819.1,-164.61],turn=yaw(p,[-818.3,-170.4])
 const q=(u,d)=>move(p,turn,u,d)
 const yieldA=q(-1.11,0),yieldB=q(1.11,-.74),yieldC=q(1.11,.74)
 line(yieldA,yieldB);line(yieldB,yieldC);line(yieldC,yieldA)
 for(let v=-1.42;v<1.46;v+=.62)line(q(1.78,v),q(1.78,v+.43),.34)
 line(a,b);line(b,c);line(a,c)
 for(let t=.18;t<.9;t+=.245)line(lerp(a,c,t),lerp(b,c,t+.109),.28)
 // The crossing in front of the Moll is continuous across the parking
 // apron (OSM 515062899). The cycle path crosses the same lowered strip.
 strip(asphalt,[-826.17,-148.25],[-786.84,-153.43],4.61,0,.024,'#f5f5f1')
 const patch=(l,r,s,t,layer=paving,tint='#d9cdb7',y=-.035)=>{
   const count=Math.ceil(Math.max(Math.abs(s[1]-l[1]),Math.abs(s[0]-l[0]))/3)
   const left=i=>pt(lerp(l,s,i/count),y),right=i=>pt(lerp(r,t,i/count),y)
   for(let j=0;j<count;j++)layer.quad(left(j),right(j),right(j+1),left(j+1),tint,1.8,.47)
 }
 patch([-847.9,-153],[-829.6,-151.6],[-845,-136.6],[-827.9,-138.1])
 patch([-833.1,-140],[-827.4,-141.1],[-827.92,-92],[-823.32,-92])
 patch([-835,-92.46],[-823.25,-92.77],[-831.31,-65.94],[-822.1,-65.59])
 patch([-813.22,-147.46],[-790.76,-150.52],[-811.54,-132.57],[-785.18,-134.42],asphalt,'#e5e3dd')
 patch([-812.02,-132.36],[-808.78,-132.64],[-809.09,-101.48],[-805.04,-101.58])
 patch([-801.6,-134],[-785.07,-136.02],[-798.62,-103.7],[-773.05,-103.75],asphalt,'#e6e5e0')
 patch([-810.4,-102.72],[-769.74,-103.8],[-809.45,-98.23],[-766.91,-97.19])
 patch([-809.45,-101.31],[-804.13,-101.79],[-807.6,-67.5],[-802.42,-68.11])
 // The single carriageway fans out around the parking median at Peris.
 // The north and south crossings span the complete forecourt.
 patch([-823.51,-84.7],[-810.41,-84.7],[-826.86,-64.23],[-802.14,-64.23],asphalt,'#e7e6e1',.004)
 patch([-827.42,-64.01],[-796.03,-64.01],[-825.04,-58.72],[-798.13,-58.72],asphalt,'#e7e6e1',.004)
 patch([-825.04,-58.72],[-798.13,-58.72],[-825.72,-8.45],[-795.37,-8.45],asphalt,'#e7e6e1',-.021)
 patch([-826.97,-12.56],[-795.73,-12.56],[-828.11,-.04],[-793.51,-.04],asphalt,'#e7e6e1',.003)
 for(let i=0;i<5;i++){
   const z=-71.99+i*1.14,k=.43+.221*i
   line([-814.84-k,z],[-814.84+k,z+.68],.235)
 }
 patch([-852.18,-71.61],[-832.05,-72.15],[-852.15,-47.52],[-830.55,-47.64],gravel,'#9b9d65')
 strip(paving,[-849.8,-59.13],[-842,-58.7],2.42,0,.014,'#dfdad1')
 strip(paving,[-842,-58.7],[-827.01,-63.8],2.42,0,.014,'#dfdad1',.21)
 // Do not fill the forecourt of the Moll with an invented connection
 // for motor traffic. Keep its narrow pedestrian route through to Elíes.
 strip(paving,[-810.21,-101.1],[-771.7,-101.3],2.87,0,.01,'#e1d9ca')
 strip(paving,[-771.7,-101.3],[-765.67,-97.92],2.87,0,.01,'#e1d9ca',.28)
}
