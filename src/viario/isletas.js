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

// Raya amarilla junto al bordillo de Jaume I: los dos lados al norte del Carrer
// Alacant y el de poniente frente a Remolins, como se ve en las fotos de 2024.
export function amarillasJaume(linea,run,edge){
 const c='#dcae45',r=run
 for(const k of [-1,1])for(let s=3;s<32;s+=2.4){const e=Math.min(32,s+2.4);linea(r.at(s,k*(edge(r,s,k)-.2)),r.at(e,k*(edge(r,e,k)-.2)),.12,c,.045)}
 for(let z=28;z<50;z+=2.4){const e=Math.min(50,z+2.4);linea([x(z)-3.08,z],[x(e)-3.08,e],.12,c,.045)}
}
// Plaza reservada: cuadro azul con la silla de ruedas, mirando a la calzada.
export function plazaAzul(linea,at,s,d,l=2){
 const c='#f4f1e4',p=(u,v)=>at(s+u*l,d-v*l),t=(a,b,w=.13)=>linea(p(...a),p(...b),w,c,.049)
 linea(at(s-l/2,d),at(s+l/2,d),l,'#6ba6cb',.043)
 t([-.08,.3],[-.08,.36],.2);t([-.08,.24],[-.03,-.02]);t([-.05,.1],[.14,.1]);t([-.03,-.02],[.16,-.02]);t([.16,-.02],[.25,-.26]);t([.25,-.26],[.34,-.24])
 const g=i=>[-.04+.23*Math.cos(i),-.13+.23*Math.sin(i)]
 for(let i=0;i<9;i++)t(g(2.1+i*.45),g(2.55+i*.45),.1)
}
