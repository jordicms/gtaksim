import {abreBocas} from '../lote.js'
import {medidas} from './medidas.js'

// Heliòpolis sur, de la avenida de Mohíno a Rafael Balaguer. Lecturas sobre la
// ortofoto del PNOA (±0,3 m) y linderos del Catastro. Ver
// docs/fidelidad/viario/f3. Las cotas van en X o en Z según el lado largo de la
// calle dentro del ámbito: Apòstol Santiago y Fleming, en Z.
export const apostol=24037703,flemingN=24872963,flemingC=468909341,flemingB1=468909338,flemingB2=468909339,flemingB3=468909337,flemingB4=468909340,flemingS=24037903,
 subeFleming=23970906,bajaFleming=586081128,entraMohino=586081230,cruzaFleming=441673375,rodea=23970946,
 mohinoMar=23970962,mohinoB=23970961,mohinoO=24872964,mohinoE=586081239,
 bassot=24038020,tasio=24038002,balaguer=24038001,giraBalaguer=214433960,hierro=297971728,
 serradalN=586081207,serradal=586081222,serradalP=586081208,serradalV=297971731

export const limites=[[140,900,3240,3530],[330,900,3530,3960]]
export const enteras=new Set()
export const enF3=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
export const ejes=new Map()

const fleming=[10,[[3500,2.7],[3960,2.3]],1.6,'b1-eje',[5.1,5.5]]
export const calles=new Map([
 [apostol,[4,1.3,.7,'b1',[2.2,2.7]]],
 [flemingN,[6.4,.6,.9,'b1',[4,4.2]]],[flemingC,fleming],[flemingB1,fleming],[flemingB2,fleming],[flemingB3,fleming],[flemingB4,fleming],[flemingS,fleming],
 // El nudo de Mohíno: isleta y rayas blancas a la izquierda de cada ramal.
 [subeFleming,[4.4,0,1.9,'b1',[2.2,3.2]]],[bajaFleming,[4.4,0,1.5,'b1',[2.2,5]]],[entraMohino,[4.4,0,1.6,'b1']],[cruzaFleming,[4,0,0,'b1']],
 [rodea,[5.4,.8,.6,'b1',[3,3.1]]],[mohinoO,[5,0,.9,'b1',[2.5,3.6]]],[mohinoE,[5,0,1.6,'b1',[2.5,3.4]]],
 [mohinoMar,[7,1.45,1.5,'b1',[3.7,3.9]]],[mohinoB,[7,1.8,1.6,'b1-eje',[3.5,5.7]]],
 [bassot,[10,2.3,2.1,'b1-eje',[5.2,5.3]]],[tasio,[11,1.9,2,'b1-eje',[5.6,5.6]]],[balaguer,[10,2.4,2.2,'b1-eje',[5.1,5.3]]],
 [giraBalaguer,[4.6,0,1.8,'b1']],[hierro,[5.6,0,2.3,'b1',[2.8,2.8]]],
 [serradalN,[6.8,2,2.2,'b1',[3.4,5.2]]],[serradal,[6.8,3,2.6,'b1',[3.4,5.1]]],[serradalP,[6.8,2,2,'b1',[3.4,3.6]]],[serradalV,[3,.4,2.6,'b1']]
])
export const ramales=[subeFleming,bajaFleming,entraMohino,cruzaFleming,rodea,mohinoO,mohinoE,giraBalaguer,serradalV]
// Bahías que apartan el bordillo de la línea: los coches en ángulo.
const bahias=[[apostol,1,3261,3292,5.2],[mohinoB,-1,190,243,7.3]]
const m=medidas(calles,bahias),{fila}=m
export const {perfiles,ensanches,aceras,bordillo,paso,fondo}=m
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set()
export const sustituidas=new Set()
export const glorietas=[]
// Isleta de Rafael Balaguer, con su árbol, y las dos de la avenida de Mohíno.
export const isletas=[
 {p:[[509.4,3783.4],[513.5,3783],[519.4,3786],[524,3791],[524.8,3795.4],[522.6,3797.4],[517.2,3797.6]],relleno:'#c9c3b6'},
 {p:[[522.6,3807.9],[525.6,3807.7],[525,3811]],relleno:'#c9c3b6'},
 {p:[[181.2,3297.8],[184.6,3295.8],[186.2,3298.4],[184.2,3300]],relleno:'#c9c3b6'}
]
export const cunas=[
 [[497,3778],[514,3777],[529,3790],[534,3803],[527,3825],[514,3804]],
 [[154,3297],[168,3297.5],[183,3291],[195,3311],[213,3343],[180,3309]]
]
export const pasos=[[flemingC,3658.5],[flemingC,3500.5],[flemingS,3898],[tasio,566.5],[tasio,449.8],[balaguer,537],[bassot,497.2],[bassot,326]]
const F=(id,k,...l)=>l.map(([a,b])=>fila(id,k,a,b))
export const aparcamiento=[
 ...F(flemingC,-1,[3711,3705.5],[3684,3678.5],[3631.5,3626],[3573.5,3568],[3542,3536.5],[3517,3511.5],[3496,3490.5],[3467.5,3445.5],[3438,3432.5],[3400,3394.5],[3383,3377.5],[3362,3356.5],[3353,3347.5]),
 ...F(flemingC,1,[3714,3703],[3602.5,3597],[3589,3583.5],[3581.5,3563.5],[3492,3486.5],[3462.5,3451],[3443.5,3438],[3428.5,3423],[3378,3372],[3367,3361.5]),
 ...F(flemingS,-1,[3956,3950],[3949,3943.5],[3941,3933],[3916.5,3907.5],[3894.5,3889.5]),
 ...F(flemingS,1,[3950,3939.5],[3934.5,3929],[3928.5,3916],[3913.5,3903.5],[3892,3887]),
 ...F(bassot,-1,[498,478.5],[477,471],[461,450],[444.5,428],[401,356]),
 ...F(bassot,1,[490.5,461.5],[456.5,420.5],[400,380.5],[363,357.5],[351,340]),
 ...F(tasio,-1,[564,546],[542,533],[529,523.5],[501.5,491.5]),
 ...F(tasio,1,[564,558.5],[553.5,548],[541.5,522]),fila(tasio,1,489,483.5),
 ...F(balaguer,-1,[681,648.5],[644.5,628.5],[624.5,618.5],[613.5,608.5],[593.5,577.5],[572,555]),
 ...F(balaguer,1,[676,669.5],[662.5,656],[651.5,641.5],[632,626],[625.5,619],[615,603.5],[582.5,572.5],[568.5,553.5],[551.5,540.5]),
 ...F(hierro,1,[297,279.5],[231,220.5],[189.5,184]),
 ...F(serradal,1,[3388,3380.5]),...F(serradalN,1,[3324.5,3319],[3316.5,3311]),
 ...F(flemingN,1,[3275,3263]),
 // Apòstol: una fila contra las tapias del lado de tierra.
 ...F(apostol,1,[3314,3320],[3331,3342],[3361,3366],[3380.5,3385],[3390.5,3405],[3440.5,3457],[3482,3487],[3509,3514.5],[3529.5,3535],[3543.5,3548.5],
  [3555,3560],[3567.5,3572],[3576,3581],[3608.5,3614],[3629.5,3635],[3661.5,3681.5],[3696.5,3701.5],[3732.5,3738],[3750,3755],[3763,3786],
  [3860.5,3866],[3868,3873.5],[3882.5,3910.5],[3913,3928],[3929,3958]),
 fila(apostol,1,3261.5,3278,{ancho:4.6,tipo:'angle',borde:5.2}),fila(apostol,1,3285,3291,{ancho:4.6,tipo:'angle',borde:5.2}),
 fila(mohinoB,-1,191,242,{ancho:4.6,tipo:'angle',borde:7.3}),...F(mohinoB,1,[227,216.5],[210,205],[203,194])
]
// Dentro de un cruce, o donde la tapia del chaflán llega al bordillo, no hay acera: [vía, lado (0, los dos), desde, hasta].
const abiertas=[[tasio,1,567.2,577],[balaguer,0,513,535],[flemingB2,1,3778,3804],[flemingB3,1,3804,3824]]
const abre=abreBocas(perfiles,enF3)
// En los cruces oblicuos la acera entra en la otra calzada antes de la boca
// recta. Se abre también cada tramo cuyo fondo pisa la calle vecina.
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 const vias=[...runs.values()].filter(r=>perfiles.has(r.id)),nuevas=[]
 const caja=r=>[0,1].flatMap(j=>[Math.min(...r.p.map(q=>q[j]))-12,Math.max(...r.p.map(q=>q[j]))+12])
 const cajas=new Map(vias.map(r=>[r,caja(r)]))
 for(const r of vias)for(const q of vias){
   if(q===r)continue
   const [a,b,c,d]=cajas.get(q)
   for(const k of [-1,1]){
     let tramo
     for(let s=.25;s<r.length;s+=.5){
       const [x,z]=r.at(s)
       if(x<a||x>b||z<c||z>d)continue
       const lo=borde(r,s,k),hi=calles.get(r.id)[k<0?1:2]===0?0:fondo(r,s,k)
       const pisa=hi>lo&&[0,.25,.5,.75,1].map(t=>lo+(hi-lo)*t).some(e=>{
         const h=q.project(...r.at(s,k*e))
         return h.s>.05&&h.s<q.length-.05&&h.d<borde(q,h.s,h.offset<0?-1:1)+.2
       })
       if(!pisa)continue
       if(tramo&&s-tramo.hi<.8)tramo.hi=s+.5
       else nuevas.push([r,tramo={k,lo:s-.5,hi:s+.5}])
     }
   }
 }
 for(const [r,o]of nuevas)r.openings.push(o)
 for(const [id,k,a,b]of abiertas){
   const r=runs.get(id)
   if(!r)continue
   const [u,w]=[r.chain(a),r.chain(b)].sort((p,q)=>p-q)
   r.openings.push({k,lo:Math.max(0,u),hi:Math.min(r.length,w)})
 }
}
