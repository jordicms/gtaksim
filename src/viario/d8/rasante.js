import {tramo,mezcla} from '../d1/rasante.js'

// La vía va en una zanja de unos 8 m entre el barranco y Z 1540. Seixa la
// salva por arriba. Fondo, taludes y perfil del camino leídos en el MDT05 del
// IGN. Su cota es de ±0,5 m y el tablero no se distingue del talud.
const vias=[[626,38.41],[680,38.2],[860,38.5],[1000,39],[1160,39],[1220,39.9],[1300,39.9],[1400,39.6],[1480,39.1],[1560,39.2]]
export const cotaVia=z=>{
 let i=1
 while(i<vias.length-1&&z>vias[i][0])i++
 const [a,u]=vias[i-1],[b,v]=vias[i]
 return u+(v-u)*Math.max(0,Math.min(1,(z-a)/(b-a)))
}
// Centro de las dos vías. En Z 1540 giran hacia el mar.
export const ejeVia=z=>z<1540?-1554.75+(z-1200)*.0388:-1541.55+(z-1540)*.0388
const lado=(x,z)=>x-ejeVia(z)

export const paso=tramo(-1532.3,1223.4,-1576.1,1224.6,4.6,-15.5,15.5,lado)
export const cotaPaso=s=>47.5+.05*s
const m=paso.l/2
// Acuerdo de 12 m a poniente y bajada seguida a levante.
const eje=t=>t<-m?cotaPaso(-m)+.05*(t+m):t<m?cotaPaso(t):cotaPaso(m)+.05*(Math.min(t-m,12)-Math.min(t-m,12)**2/24)

export function trinchera(x,z,h){
 const g=Math.abs(lado(x,z)),corte=cotaVia(z)+Math.max(0,g-10)/1.7
 const t=paso.s(x,z),d=paso.d(x,z),w=Math.abs(d)
 // El camino llega al tablero sobre un terraplén corto y tendido.
 const falda=d>0?14:8
 if(w<4+falda)h=mezcla(h,eje(t),Math.min((4+falda-w)/falda,(m+(t<0?44:72)-Math.abs(t))/(t<0?34:40)))
 if(corte>=h)return h
 // Junto al tablero, el talud acaba en el estribo.
 const fondo=w<10?mezcla(corte,mezcla(corte,h,(g-15.7)/3.5),(10-w)/4):corte
 return h+(fondo-h)*Math.min(1,Math.max(0,(z-624)/40))
}
export const enTrinchera=(x,z)=>z>624&&z<1560&&x> -1660&&x< -1480
export const cercaPaso=(x,z,r)=>Math.abs(paso.s(x,z))<62+r&&Math.abs(paso.d(x,z))<26+r
