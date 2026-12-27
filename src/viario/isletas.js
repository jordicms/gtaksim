// Isleta pintada de Jaume I ante el Carrer Remolins, medida en la vista aérea.
// Allí la calzada se ensancha; aquí no, y por eso va más estrecha que la real,
// sin entrar en ninguno de los dos carriles.
const eje=[[-453.2,26.4],[-453.1,33],[-452.3,52.6]],z0=26.6,z1=48.9
const x=z=>{const i=z<eje[1][1]?0:1,[a,b]=[eje[i],eje[i+1]];return a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])}
export const ancho=z=>.72*Math.min(1,(z1-z)/12)
export function isletaJaume(linea){
 const c='#f4f1e4',p=(z,k)=>[x(z)+k*ancho(z),z]
 for(let z=z0;z<z1-.1;z+=2){const e=Math.min(z1,z+2);for(const k of [-1,1])linea(p(z,k),p(e,k),.13,c,.045)}
 for(let z=z0+.5;z<z1-3;z+=1.45)linea(p(z,-1),p(z+.75,1),.42,c,.044)
}
