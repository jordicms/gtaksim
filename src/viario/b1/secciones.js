// Lote B1 · Mediterrània y entorno. Ocho casillas de 180 m: X = −9 o −8,
// Z = −2 a 1. Datos propios del lote. La maquinaria (tramos, bordillos,
// pasos, aparcamiento, tráfico) es la del lote A.
//
// Metros desde el eje almacenado de cada vía. Izquierda y derecha siguen
// su sentido almacenado. Las distancias al trasdós de la acera incluyen la
// banda de aparcamiento. Son estimaciones sobre PNOA (IGN, servicio WMS
// consultado el 18-12-2026) con error de ±0,5 m, no medidas de campo.
// Ver docs/fidelidad/viario-b1.
export const limites=[[-1620,-1260,-360,360]]
export const sustituidas=new Set()
export function enB1(x,z){
 const i=Math.floor(x/180),j=Math.floor(z/180)
 return (i===-9||i===-8)&&j>=-2&&j<=1
}

// [calzada, trasdós izquierdo, trasdós derecho, tipo]. Cero: sin acera.
export const perfiles=new Map([
 // Avinguda de la Mediterrània, de norte a sur
 [1553629398,[6.7,0,0,'b1-arcen']],
 [24883037,[6.4,5,4.7,'b1-eje']],
 [586081317,[6.4,0,0,'b1-arcen']],
 [97410882,[6.4,0,0,'b1-arcen']],
 // Teresa Tárrega, Vallejo y Muntaner
 [25924247,[4.4,0,8.5,'b1']],
 [25924248,[4.4,7.7,4.7,'b1']],
 [25924252,[7.6,8.6,8.8,'b1-eje']],
 [26047381,[4.4,6.8,6.6,'b1']],
 [25924253,[4,4.9,6.6,'b1']],
 [25924254,[3.9,5,6.6,'b1']],
 // La Comba y Ferran d'Aragó
 [23970425,[4.4,8,6.3,'b1']],
 [215621391,[3.6,7,4.3,'b1']],
 [32787059,[6.2,0,6.2,'b1-eje']],
 [25924249,[7,7,6.5,'b1']],
 [75746296,[5.6,0,0,'b1']]
])
// Montevideo (≈3,4 m) y la Granja de Marinus Rich (≈2,8 m) conservan la
// sección general. Con su anchura observada dos coches del juego no se
// cruzan y el tráfico de doble sentido se bloquea. Ver pendientes.

// Cuarter entre la Comba y Muntaner: calle residencial solo para destino.
export const acceso=new Set([75746296])

// [vía, lado, desde, hasta, ancho, tipo]. La coordenada es X local en las
// vías transversales y Z en las longitudinales, como en el lote A.
export const aparcamiento=[
 [25924247,1,-1266,-1404,2.9],[25924247,1,-1425,-1497,2.9],
 [25924248,-1,-106,-152,2.3],
 [25924252,-1,-1272,-1383,2.2],[25924252,-1,-1403,-1500,2.2],
 // Cuarter: ensanche oeste sin uso confirmado y carril bici a nivel de
 // calzada por el este (vía 32789852). Ninguno recibe coches.
 [26047381,-1,-84,-121,1.8,'existing'],[26047381,1,-82,-135,2.4,'existing'],
 [25924253,1,-136,-226,2.3],
 [25924254,1,-121,-221,2.1],
 // La fila norte de la Comba ya existía en el plano del pueblo.
 [23970425,-1,-1478,-1378,2.06,'existing'],[23970425,-1,-1343,-1262,2.06,'existing'],
 // Frente al colegio la banda sur se dibuja sin coches fijos. El juego
 // forma ahí la doble fila de la entrada y necesita el bordillo libre.
 [23970425,1,-1470,-1420,2.1,'existing'],[23970425,1,-1404,-1378,2.1,'existing'],
 [23970425,1,-1340,-1316,2.1],
 [215621391,-1,-1497,-1362,2.4],
 // Mediterrània: banda oeste con línea discontinua entre la estación y
 // el cambio de sección del norte (PNOA 2024-07). Se interrumpe ante
 // el edificio de viajeros, cuya fachada ocupa esa misma línea.
 [24883037,-1,85,12,2.5],[24883037,-1,-46,-120,2.5]
]

// Acera de anchura constante detrás del bordillo, también donde la
// banda de aparcamiento lo desplaza. [vía, lado, anchura].
export const aceras=[[24883037,-1,1.8]]

// Los pasos mapeados sobre vías con perfil. Los de la Font Tallada quedan como estaban.
export const pasos=[
 [23970425,-1488.1],[23970425,-1372.9],[23970425,-1348.2],
 [24883037,-32.9],[24883037,172.6],
 [25924248,-243.9],[25924248,-104.8],
 [25924249,-310.4],[25924249,-262],
 [25924252,-1502.8],[25924252,-1401.2],[25924252,-1380.8],
 [25924253,-230.1],[26047381,-123.9],[26047381,-81.4],
 [75746296,-242.3],[75746296,-146.4],
 [215621391,-1499],[215621391,-1480],[215621391,-1354.6]
]

// Abre el bordillo en cada encuentro. La vía pasante se abre entre las
// líneas de bordillo de la que llega. La que termina se detiene en el
// trasdós de la acera de la pasante, y así la esquina queda pavimentada
// una sola vez. `borde` y `fondo` son las funciones del lote A.
export function bocas(runs,map,borde,fondo){
 const tramos=[...runs.values()].filter(r=>perfiles.has(r.id))
 const mitad=(via,s,k)=>via?borde(via,s,k):0
 for(const r of tramos)for(const q of map.roads){
   if(q.id===r.id||q.walk)continue
   const via=runs.get(q.id)
   q.p.forEach((v,i)=>{
     if(!enB1(...v))return
     const hit=r.project(...v)
     if(hit.d>.3)return
     const {s}=hit,final=s<.5||s>r.length-.5
     const lados=[q.p[i-1],q.p[i+1]].filter(Boolean)
     if(final){
       // Esta vía termina en q. Se abre a todo lo ancho.
       const u=via?.project(...v)
       let d=q.w/2+1.55
       if(u&&u.d<.3){
         const dentro=r.at(s<.5?Math.min(3,r.length):Math.max(r.length-3,0))
         const k=via.project(...dentro).offset<0?-1:1
         d=Math.max(fondo(via,u.s,k),borde(via,u.s,k))
       }
       r.openings.push(s<.5?{k:0,lo:0,hi:Math.min(d,r.length)}:{k:0,lo:Math.max(0,r.length-d),hi:r.length})
       return
     }
     for(const otro of lados){
       const lado=r.project(...otro)
       if(lado.d<.3&&lados.length<2)continue
       const k=lados.length>1?0:lado.offset<0?-1:1
       // Extensión de q a cada lado, medida sobre el eje de r.
       const a=q.p[Math.max(1,i)-1],b=q.p[Math.max(1,i)]
       const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(a[1]-b[1])/l,(b[0]-a[0])/l]
       const antes=r.at(Math.max(0,s-1)),despues=r.at(Math.min(r.length,s+1))
       const adelante=n[0]*(despues[0]-antes[0])+n[1]*(despues[1]-antes[1])>0
       const u=via?.project(...v).s??0
       const derecha=via?mitad(via,u,1):q.w/2,izquierda=via?mitad(via,u,-1):q.w/2
       const lo=s-(adelante?izquierda:derecha),hi=s+(adelante?derecha:izquierda)
       r.openings.push({k,lo:Math.max(0,lo),hi:Math.min(r.length,hi)})
       if(!k)break
     }
   })
 }
}
