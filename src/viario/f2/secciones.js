import {abreBocas} from '../lote.js'
import {medidas} from './medidas.js'

// Heliòpolis centro y El Palmerar, X −1260 a 360 y Z 2700 a 3240. Lecturas
// sobre la ortofoto del PNOA (±0,5 m) y linderos del Catastro. Ver
// docs/fidelidad/viario/f2.
export const ribaltaSur=23970765,ribalta=24037641,ribaltaViva=378014997,apostol=24037703,fleming=24872963,pobla=24038106,
 xert=24038107,xertMar=586081223,delicias=24038240,benlliure=586081231,morella=24038351,ramon=24038317,ramonSur=24038318,
 forcall=24038350,servet=24884324,ibn=24884328,toll=24748424,mohinoMar=23970962,
 mohinoA=23936283,mohinoB=467797846,mohinoC=467797851,mohinoD=467797841,mohinoE=467797854

export const limites=[[-180,180,2700,2880],[-180,360,2880,3240]]
export const enteras=new Set()
export const enF2=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
export const ejes=new Map()

const avenida=[10.6,2.05,2.05,'b1-eje',[5.5,5.5]]
export const calles=new Map([
 // Del mar hacia dentro.
 [ribaltaSur,[6.2,.9,1.05,'b1-eje']],[ribalta,[7.2,1.55,.85,'b1']],[ribaltaViva,[3,.4,.6,'b1-ras']],
 [apostol,[3.4,.9,.45,'b1']],[fleming,[6.4,1.45,.85,'b1']],
 [pobla,[4.6,[[-107,2.3],[-92,.75]],[[-107,1.6],[-90,.42]],'b1']],
 [xert,[3.4,.32,.9,'b1']],[xertMar,[3.6,.55,.85,'b1']],
 [delicias,[6.6,[[3006,2],[3012,1.65]],.7,'b1']],[benlliure,[3.2,.95,0,'b1']],
 [morella,[3.4,.5,.6,'b1-ras']],[ramon,[3.4,1,.42,'b1']],
 [ramonSur,[3.8,1.5,[[3045,.42],[3048,3.1]],'b1']],[forcall,[3.4,.38,1,'b1']],
 [servet,[3.2,.5,.6,'b1-ras']],[ibn,[3.6,1,.8,'b1-ras']],[toll,[4.4,.15,.75,'b1']],
 [mohinoMar,[7,1.45,1.5,'b1',[3.7,3.9]]],
 [mohinoA,avenida],[mohinoB,avenida],[mohinoC,avenida],[mohinoD,avenida],[mohinoE,avenida]
])
const m=medidas(calles),{fila}=m
export const {perfiles,ensanches,aceras,bordillo,paso,fondo}=m
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([ribaltaViva,servet,ibn,morella])
export const sustituidas=new Set()

export const pasos=[[ribaltaSur,2839],[ribalta,2854.4],[ribalta,3001.5],[ribalta,3209],[fleming,63],[fleming,-81.5],
 [xertMar,236],[delicias,2968.5],[apostol,2909.6],[apostol,3001.5],[mohinoMar,313.8]]
export const aparcamiento=[
 fila(ribaltaSur,-1,2708,2729),fila(ribaltaSur,-1,2735,2752),fila(ribaltaSur,-1,2757,2769),fila(ribaltaSur,-1,2776,2798),
 fila(ribaltaSur,-1,2803,2810),fila(ribaltaSur,-1,2823.5,2830),
 fila(ribalta,-1,3099,3085),fila(ribalta,-1,3042,3024),fila(ribalta,-1,2993,2983),fila(ribalta,-1,2977,2954),fila(ribalta,-1,2949,2922),
 fila(ribalta,-1,2919,2905),fila(ribalta,-1,2898,2886),fila(ribalta,-1,2873,2867),
 fila(ribalta,1,3194,3176),fila(ribalta,1,3150,3130),fila(ribalta,1,3107,3095),fila(ribalta,1,3079,3066),fila(ribalta,1,3047,3027),
 fila(ribalta,1,2999,2978),fila(ribalta,1,2971,2965),fila(ribalta,1,2953,2934),fila(ribalta,1,2928,2922),fila(ribalta,1,2906,2900),
 fila(ribalta,1,2893,2877),fila(ribalta,1,2867,2861),
 fila(apostol,1,2816,2842),fila(apostol,1,2849,2867),fila(apostol,1,2873,2888),fila(apostol,1,2894,2900),fila(apostol,1,2926,2945),
 fila(apostol,1,2955,2971),fila(apostol,1,2980,2992),fila(apostol,1,3018,3036),fila(apostol,1,3044,3074),fila(apostol,1,3079,3085),
 fila(apostol,1,3099,3117),fila(apostol,1,3134,3140),fila(apostol,1,3151,3184),fila(apostol,1,3207,3234),
 fila(fleming,1,160,140),fila(fleming,1,129,108),fila(fleming,1,94,74),fila(fleming,1,26,14),fila(fleming,1,-21,-35),
 fila(fleming,1,-40,-56),fila(fleming,1,-88,-100),fila(fleming,1,-163,-171),
 fila(fleming,-1,150,127),fila(fleming,-1,116,108),fila(fleming,-1,84,72),fila(fleming,-1,48,30),fila(fleming,-1,26,20),
 fila(fleming,-1,12,5),fila(fleming,-1,-3,-11),fila(fleming,-1,-34,-56),fila(fleming,-1,-108,-117),fila(fleming,-1,-150,-157),
 fila(pobla,-1,-153,-136),fila(pobla,-1,-127,-116),fila(pobla,1,-45,-33),fila(pobla,1,-20,-13),fila(pobla,1,-4,19),fila(pobla,1,30,44),
 fila(xert,-1,170,150),fila(xert,-1,136,114),fila(xert,-1,96,83),fila(xert,-1,56,48),
 fila(xertMar,-1,232,217),fila(xertMar,-1,210,178),
 fila(delicias,-1,3083,3068),fila(delicias,-1,3055,3043),fila(delicias,-1,3037,3030),fila(delicias,-1,3022,3016),
 fila(delicias,-1,3004,2997),fila(delicias,-1,2994,2972),
 fila(delicias,1,3097,3076),fila(delicias,1,3064,3058),fila(delicias,1,3051,3040),fila(delicias,1,3028,3021),
 fila(delicias,1,3006,2988),fila(delicias,1,2987,2972),
 fila(benlliure,1,-71,-98.5,{ancho:4.7,tipo:'across',borde:6.5}),fila(benlliure,1,-102.9,-110),fila(benlliure,1,-117,-129,{borde:2.4}),fila(benlliure,1,-157,-163,{borde:2.5}),
 fila(morella,-1,2867,2861,{borde:3.1}),fila(morella,-1,2839,2827,{borde:3.1}),
 fila(ramon,-1,3188,3181),fila(ramon,-1,3160,3148),fila(ramon,-1,3144,3137),fila(ramon,-1,3126,3119),
 fila(ramonSur,1,3082,3068),fila(ramonSur,1,3061,3054),
 fila(ibn,-1,-28,-42,{borde:2.3}),fila(ibn,-1,-51,-65,{borde:2.5}),fila(ibn,-1,-88,-95,{borde:2.9}),
 fila(toll,-1,-125,-138),fila(mohinoMar,-1,299,288,{borde:3.3}),
 fila(mohinoA,-1,-43,-57),fila(mohinoA,1,-60,-81),fila(mohinoE,1,-156,-176)
]
const abre=abreBocas(perfiles,enF2)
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
}
