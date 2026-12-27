// Puertas de los locales del lado de tierra que el dibujo trae pintadas y que por
// sí solas pasaban por ventana o por tablas: aquí se dice cuál es la entrada.
// Medidas del dibujo: 512 × 256 por local, [x, y] de la esquina del paño.
const puerta=(x,y)=>m=>{const q=m.planos.find(q=>q.x===x&&q.y===y&&q.h>100);if(!q)throw Error('No está la puerta en '+m.id);q.entrada=true}
// Rejas pintadas sobre la puerta: van por delante del cristal, [color, barras, travesaños].
const rejas=(c,barras,cruces)=>m=>{for(const [x,y,w,h] of [...barras,...cruces])m.planos.push({t:'rect',c,a:1,x,y,w,h,clip:null,i:999,relieve:false})}
const barrotes=(n,x,paso,y,w,h)=>Array.from({length:n},(_,j)=>[x+j*paso,y,w,h])
export const modelo={
 // Lavamac: portal con su reja blanca y persiana hasta el suelo. El ladrillo del
 // zócalo está pintado antes que la persiana, que lo tapa.
 'elies-portal':rejas('#fbfaf3',barrotes(12,54,36,45,9,201),[65,110,210,232].map(y=>[51,y,404,5])),
 'elies-persiana'(m){m.muro.length=1;m.planos=m.planos.filter(q=>q.i>=72||q.x+q.w/2<34||q.x+q.w/2>484)},
 'asador-pollos':rejas('#17171b',[27,42,57,70,82,96].map(x=>[x,73,4,172]),[114,172,226].map(y=>[17,y,94,5])),
 'asador-portal':rejas('#17171b',barrotes(11,64,38,50,6,193),[101,194].map(y=>[56,y,399,4])),
 'l-anden':puerta(254,45),
 'villa-angelita':puerta(186,37),
 'meson-estafeta':puerta(149,64),
 'rebost-dels-roures':puerta(31,68),
 lom:puerta(299,97),
 // Letras blancas sobre un cristal que era oscuro: con el interior detrás no se
 // leían. Llevan la banda del mismo color que su carpintería.
 'maros-estilistas'(m){
   m.planos.push({t:'rect',c:'#1c272c',a:1,x:9,y:53,w:494,h:47,clip:null,i:5,relieve:true})
   const [nombre,pie]=m.huecos[0].vinilos
   Object.assign(nombre,{s:'ESTILISTAS',y:70,z:26,max:200,fuente:'normal 26px Arial'})
   Object.assign(pie,{s:'CENTRO ESTÉTICO',y:90,z:12,max:140,fuente:'normal 12px Arial'})
 }
}
// Lavandería de autoservicio: lavadoras con la secadora encima, en la pared y en
// el escaparate, y un banco para doblar la ropa.
export const kits={'lavamac-benicassim':'lavanderia'}
export const generos=({t,m,l,r,W,D,B,y0,fino,caja,escaparate})=>{
 const maquina=(u,y,v)=>{
   caja(u,y,v,.62,.86,.6,'#eceeed');caja(u,y+.72,v+.005,.6,.11,.605,'#c9cecf');caja(u+.2,y+.75,v+.01,.12,.05,.61,'#c2216b')
   const z=v+.33,k=y0+y+.38;t.disco(m,u,k,z,.21,.21,{c:'#a9b0b2'},fino?undefined:8);t.disco(m,u,k,z+.035,.155,.155,{c:'#3b5560'},fino?undefined:8)
 }
 return {lavanderia(){
   const n=Math.max(1,Math.floor((W-.2)/.72))
   for(let i=0;i<n;i++){const u=l+W*(i+.5)/n;maquina(u,.1,B+.36);maquina(u,1.04,B+.36)}
   caja(l+W/2,1.98,B+.3,W-.1,.32,.5,'#c2216b')
   caja(l+W*.45,.42,-D*.55,Math.min(1.5,W*.5),.07,.42,'#d9c7a6','madera')
   escaparate((u,w)=>{const k=Math.max(1,Math.floor(w/.72));for(let i=0;i<k;i++)maquina(u-w/2+w*(i+.5)/k,0,-.6)})
 }}
}
