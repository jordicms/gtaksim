import {box} from '../../art.js'
import {dist,move,yaw} from '../../geo.js'

// V9, V37–38, V47–50. El murete de Xiva queda entre el asfalto y
// la senda. El pasamanos de Farja se interrumpe en el cruce de Castelló.
const perfiles=[
 ['zocalo',[[-1431.88,563.3],[-1432.31,594.9],[-1433.26,601.5],[-1437.75,626.2],[-1440.66,638.7],
   [-1440.35,648.5],[-1436.92,693.5],[-1434.13,699.8]]],
 ['balaustre',[[-1160.36,448.44],[-1141.32,452.52],[-1115.38,457.89],[-1099.73,460.84],[-1084.78,462.14],
   [-1042.83,465.76],[-1033.54,466.67]]],
 ['balaustre',[[-1015.11,467.88],[-996.55,469.34],[-984.13,468.89],[-971.72,467.28],
   [-962.61,464.61],[-946.11,457.31],[-909.03,433.26],[-900.2,426.41]]],
 ['baranda',[[-1032.28,469.44],[-1034.1,488.51]]],
 ['baranda',[[-1209.85,435.21],[-1205.33,459.68]]],
 ['baranda',[[-1223.34,437.68],[-1218.52,462.07]]],
 ['verde',[[-1469.25,481.15],[-1459.24,495.52]]],
 ['verde',[[-1463.73,477.45],[-1453.27,492.18]]]
]
const lineas=perfiles.flatMap(([tipo,pts])=>pts.slice(1).map((b,i)=>{
 const a=pts[i],t=yaw(a,b),w=tipo==='zocalo'?.29:tipo==='balaustre'?.237:.152
 return {a,b,t,w,tipo,l:dist(a,b)}
}))
export const pretiles=lineas.map(({a,b,t,w})=>[
 move(a,t,0,-w/2),move(a,t,0,w/2),move(b,t,0,w/2),move(b,t,0,-w/2)
])
export function margenes({viario,batch,height,palm,strip,paving,paint}){
 palm(-1024.99,603.53,4.36)
 for(const {a,t,l,tipo,w} of lineas){
   const balaustre=tipo==='balaustre',bajo=tipo==='zocalo',verde=tipo==='verde'
   const c=verde?'#3e756a':bajo?'#b8aa96':'#e8e4d7'
   const n=Math.ceil(l/(bajo?3.11:2.31))
   for(let j=0;j<n;j++){
     const largo=l/n,s=(j+.5)*largo
     const f=u=>height(...move(a,t,u))
     const h0=f(j*largo),h1=f((j+1)*largo),g=Math.atan2(h1-h0,largo)
     function pieza(d,h,b,v,r,color=c,rx=0){
       const [x,z]=move(a,t,s+d)
       batch.add(box,color,x,(h0+h1)/2+(h1-h0)*d/largo+h,z,b,v,r,-t,rx)
     }
     if(bajo){pieza(0,.18,w,.55,largo+.033,c,g);continue}
     pieza(0,.117,w,.32,largo+.016,balaustre?'#c5bca4':'#aba89e',g)
     pieza(0,1.121,w,.107,largo+.019,c,g)
     pieza(-largo/2,.67,w,.97,w)
     if(balaustre){
       const r=Math.ceil(largo/.438)
       for(let i=1;i<r;i++){
         const d=largo*(i/r-.5)
         pieza(d,.678,.102,.828,.115)
         pieza(d,.449,.163,.321,.157)
       }
     }else for(const y of [.51,.81])pieza(0,y,.054,.062,largo+.012,c,g)
   }
 }
 // La vía ciclista sobre el andén sigue la curva de la balaustrada.
 const carril=[[-1095.06,458.57],[-1084.96,459.64],[-1042.37,463.36],[-1030.52,464.43]]
 const este=[[-1017.78,465.29],[-995.69,466.78],[-971.24,465.27],[-947.03,455.17],[-910.06,431.24],[-900.02,424.01]]
 // La banda del andén vuelve a subir desde la rampa de Bodolz.
 // Muestrear la misma transición que utiliza el peatón.
 for(let i=0;i<12;i++){
   const v=(j,d,y)=>{
     const x=-1099.68+j*.385,z=458.09+j*.04+d
     return [x,height(x,z)+viario.pavement(x,z)+y,z]
   }
   function tramo(layer,a,b,y,c){
     layer.quad(v(i,a,y),v(i+1,a,y),v(i+1,b,y),v(i,b,y),c)
   }
   tramo(paving,-1.12,1.12,.014,'#dfcdb0')
   for(const k of [-1,1])tramo(paint,k*.99-.07,k*.99+.07,.035,'#428769')
 }
 for(const linea of [carril,este])for(const [i,p] of linea.slice(1).entries()){
   const q=linea[i]
   strip(paving,q,p,2.24,0,.117,'#dfcdb0',.068)
   for(const k of [-1,1])strip(paint,q,p,.141,k*.99,.151,'#428769',.106)
 }
}
