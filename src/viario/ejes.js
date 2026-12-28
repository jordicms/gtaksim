// Pintura de la calzada en Sant Tomàs y la avinguda de Castelló, que siguen el trazado
// general (../world.js) y no un lote. Leída en las fotos públicas de noviembre de 2024.
// `orilla`: lado con raya amarilla junto al bordillo (1, derecha del sentido del plano).
// `eje`: d, metros desde el centro; trazo 0, continua. a y b, en Z, donde solo se ve un tramo.
const amarillo='#dcae45',blanco='#f9f3dd'
const continua=d=>({d}),discontinua=d=>({d,trazo:2.6,paso:5.6})
const doble=[continua(1.52),continua(1.78),discontinua(-1.65)]
const vias={
 46581986:{orilla:[-1,1],eje:[continua(0)]},
 772875464:{orilla:[-1,1],eje:[continua(0)]},
 // De la plaza a Santa Àgueda, dos carriles hacia el norte y uno hacia el sur.
 471444336:{orilla:[-1,1],eje:doble},
 469742616:{orilla:[-1,1],eje:doble},
 // Junto al aparcamiento de poniente no hay raya de borde, solo la de las plazas.
 469742617:{orilla:[-1],plazas:[86,210],eje:[{d:0,trazo:3.75,paso:8}]},
 664892717:{orilla:[],eje:[{d:0,trazo:3.75,paso:8,b:318},{d:0,a:318}]}
}
export function ejes(road,a,b,strip,paint){
 const via=vias[road.id]
 if(!via)return false
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),en=t=>a.map((v,i)=>v+(b[i]-v)*t/l)
 for(const k of [-1,1]){
   const junto=via.orilla.includes(k),medio=(a[1]+b[1])/2
   if(!junto&&medio>via.plazas?.[0]&&medio<via.plazas[1])continue
   strip(paint,a,b,junto?.13:.115,k*(road.w/2-(junto?.22:.45)),.019,junto?amarillo:blanco)
 }
 for(const {d,trazo=0,paso=2.4,a:lo=-Infinity,b:hi=Infinity}of via.eje)for(let t=trazo?1:0;t<l-.2;t+=paso){
   const u=Math.min(l,t+(trazo||paso)),z=en((t+u)/2)[1]
   if(z>lo&&z<hi)strip(paint,en(t),en(u),.13,d,.022,blanco)
 }
 return true
}
// Pasos de cebra con el asfalto rojo entre las barras, por el centro del paso.
const rojos=new Set(['-711.2,-764.3'])
export const pasoRojo=(x,z)=>rojos.has(x+','+z)
