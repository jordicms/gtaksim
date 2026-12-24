// Todo va a una sola malla de piedra por casilla. La piedra lleva su despiece en
// metros, así que un muro alto no estira la fábrica.
const PIEDRA='#f1ebe0',REMATE='#ffffff',LOSA='#ffffff',CANTO='#e4dac8'
const cara=(s,a,b,c,d,tono,w,h,o=0)=>{
 const k=.475,A=[o,0],B=[o+w*k,0],C=[o+w*k,h*k],D=[o,h*k]
 s.tri(a,b,c,tono,[A,B,C]);s.tri(a,c,d,tono,[A,C,D])
}
const en=([x,z],y)=>[x,y,z]
// Muro de contención en tramos de unos tres metros, cada uno a nivel, con su
// albardilla y la tierra del bancal hasta donde la alcanza la ladera.
// La tierra va en la malla del terreno: así tiene el césped o la tierra de su sitio.
export function bancal(s,t,height,mata,tierra){
 const n=Math.max(1,Math.round(t.l/3)),paso=t.l/n,G=.3,F=t.f,p=(u,d)=>t.punto(u,d)
 const pieza=Array.from({length:n},(_,i)=>{
   const l=i*paso,r=l+paso,fondo=[l,(l+r)/2,r].map(u=>height(...p(u,F)))
   return {l,r,fondo,abajo:Math.min(...[l,(l+r)/2,r].map(u=>height(...p(u,0))))-.35,alto:Math.max(...fondo)+.06}
 })
 pieza.forEach(({l,r,fondo,abajo,alto},i)=>{
   const o=t.x*.13+l*.475,h=alto-abajo
   cara(s,en(p(l,0),abajo),en(p(r,0),abajo),en(p(r,0),alto),en(p(l,0),alto),PIEDRA,paso,h,o)
   // Un costado solo se ve si la pieza de al lado es más baja.
   if(!(pieza[i+1]?.alto>=alto))cara(s,en(p(r,0),abajo),en(p(r,F),abajo),en(p(r,F),fondo[2]),en(p(r,0),alto),PIEDRA,F,h,o)
   if(!(pieza[i-1]?.alto>alto))cara(s,en(p(l,F),abajo),en(p(l,0),abajo),en(p(l,0),alto),en(p(l,F),fondo[0]),PIEDRA,F,h,o)
   // Albardilla que vuela cinco centímetros; detrás, la tierra hasta juntarse con la ladera.
   const c=alto+.07
   cara(s,en(p(l,-.05),alto-.02),en(p(r,-.05),alto-.02),en(p(r,-.05),c),en(p(l,-.05),c),REMATE,paso,.09,o)
   cara(s,en(p(l,-.05),c),en(p(r,-.05),c),en(p(r,G),c),en(p(l,G),c),REMATE,paso,.35,o)
   tierra(en(p(l,G),alto),en(p(l,F),fondo[0]),en(p(r,F),fondo[2]),en(p(r,G),alto))
   const azar=Math.abs(Math.sin(t.x*3.1+t.z*1.7+i*2.3))
   for(let k=0;k<2;k++)if(azar*7%1<.8-.3*k){
     const d=1+(F-1.6)*((azar*29+k*.37)%1),[x,z]=p(l+paso*(.27+.46*k),d)
     mata(x,alto-.04+(Math.min(...fondo)-alto)*d/F,z,.52+.4*((azar*13+k*.4)%1))
   }
 })
}
// Senda de la puerta a la casa: en cuesta son peldaños y en llano, losas sueltas.
export function senda(s,t,height){
 const M=.62
 for(let d=.05;d<t.l-.2;){
   const [a,b]=[height(...t.punto(d)),height(...t.punto(d+.5))],cae=Math.abs(b-a)/.5
   const largo=Math.min(t.l-d,cae>.08?Math.max(.3,Math.min(.62,.17/cae)):.55),e=d+largo
   const y=Math.max(...[[d,-M],[d,M],[e,-M],[e,M]].map(q=>height(...t.punto(...q))))+.03,p=(u,v,q=y)=>en(t.punto(u,v),q)
   cara(s,p(d,-M),p(e,-M),p(e,M),p(d,M),LOSA,largo,1.24,d)
   if(cae>.08){
     const f=y-.42,u=b>a?d:e
     cara(s,p(u,-M,f),p(u,M,f),p(u,M),p(u,-M),CANTO,1.24,.42,d)
     for(const m of [-M,M])cara(s,p(d,m,f),p(e,m,f),p(e,m),p(d,m),CANTO,largo,.42,d)
   }
   d=e+(cae>.08?0:.11)
 }
}
