// Salida sur de la avenida. Las dos farolas del lateral están en los datos del
// juego y solo cambian de forma. Las tres del cruce de Z 455 salen de la
// vista de la calle de noviembre de 2024; las demás son estimadas, por la acera y
// fuera de portones, plazas y señales. [x, z, rumbo del brazo hacia la calzada]
const {PI,cos,sin}=Math
export const lateral=[[-1017.51,534.47,-.15],[-1012.69,566.9,-.15]]
export const avenida=[
 [-1026.21,427.87,.092],[-1030.3,451.4,.092],[-1019.6,451.7,-3.052],[-1021.1,474.8,-3.04],[-1022.24,486.82,-3.031],
 [-1032.83,497.86,.233],[-1042.18,535.78,.275],[-1048.8,557.09,.303]]
const cabeza=([x,z,a],d)=>[x+d*cos(a),z+d*sin(a)]
export const farolas={sitios:(_,dentro)=>[
   ...lateral.map(([x,z,a])=>({tipo:'brazo',p:[x,z],a,luz:true,quita:1.55,foco:cabeza([x,z,a],1.48)})),
   ...avenida.map(([x,z,a])=>({tipo:'brazo',p:[x,z],a,luz:true}))].filter(t=>dentro(t.p))}
export const luces=()=>avenida.map(f=>{const [x,z]=cabeza(f,1.07);return [x,7,z,'farol']})
