// Torre de Sant Vicent. Mampostería de rodeno con esquinas de sillar claro, el
// pie más ancho que la terraza, dos garitas hacia el mar y el matacán sobre la
// única puerta, a 1,80 m del suelo y con pasarela. Medidas de la ortofoto de 2026
// y de fotos de 2018 a 2024; ver docs/fidelidad/acabado-salida/torre-monumento.md.
// En estos ejes la puerta mira a -x (el paseo), el mar queda a +x y el norte a -z.
const PI=Math.PI
const ALTO=12.9,SUELO=11.7
const perfil=[[-.5,6.02],[0,5.95],[.7,5.79],[1.5,5.65],[2.5,5.53],[4,5.4],[6,5.28],[9,5.18],[ALTO,5.1]]
export const medio=y=>{
 let i=1
 while(i<perfil.length-1&&perfil[i][0]<y)i++
 const [a,p]=perfil[i-1],[b,q]=perfil[i]
 return p+(q-p)*Math.min(1,Math.max(0,(y-a)/(b-a)))
}
// Lo que no se puede atravesar además de la torre: la línea de las letras, la
// valla y la pasarela. src/torreon.js lo lleva al mapa de choques.
const letrero=[[-9.1,-12.5],[-11,-8.7],[-13.3,-1.1],[-13.3,12.3]]
const rampa={fuera:-7.4,dentro:-5.72,ini:-13.2,llano:-.4,fin:4.4,alto:1.8}
export const cierres=[
 ...letrero.slice(1).map((b,i)=>{
   const a=letrero[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[1]-a[1])*.17/l,z=(a[0]-b[0])*.17/l
   return [[a[0]+x,a[1]+z],[b[0]+x,b[1]+z],[b[0]-x,b[1]-z],[a[0]-x,a[1]-z]]
 }),
 [[rampa.fuera,rampa.ini],[rampa.dentro,rampa.ini],[rampa.dentro,rampa.fin],[rampa.fuera,rampa.fin]]
]
export const enPlaza=([x,z],[X,Z],a)=>[X+x*Math.cos(a)+z*Math.sin(a),Z-x*Math.sin(a)+z*Math.cos(a)]

// Las letras se dibujan por su eje, con las esquinas redondeadas.
const G=.25,R=.21,CAJA=1.42,BAJA=1.18
function eje(p,cerrada){
 const n=p.length,out=[]
 for(let i=0;i<n;i++){
   const b=p[i],r=b[2]??R
   if(!cerrada&&(i===0||i===n-1)||!r){out.push([b[0],b[1]]);continue}
   const a=p[(i+n-1)%n],c=p[(i+1)%n]
   const la=Math.hypot(a[0]-b[0],a[1]-b[1]),lc=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,la/2,lc/2)
   const s=[b[0]+(a[0]-b[0])*k/la,b[1]+(a[1]-b[1])*k/la],e=[b[0]+(c[0]-b[0])*k/lc,b[1]+(c[1]-b[1])*k/lc]
   for(const t of [0,.33,.67,1])out.push([0,1].map(j=>(1-t)**2*s[j]+2*t*(1-t)*b[j]+t*t*e[j]))
 }
 return out
}
const letras={
 T:w=>[[[w/2,0],[w/2,CAJA]],[[0,CAJA-G/2],[w,CAJA-G/2]]],
 o:w=>[[[G/2,G/2],[G/2,BAJA-G/2],[w-G/2,BAJA-G/2],[w-G/2,G/2],1]],
 r:w=>[[[G/2,0],[G/2,BAJA]],[[G/2,BAJA-G/2],[w,BAJA-G/2]]],
 e:w=>[[[G/2,.58],[w-G/2,.58,0],[w-G/2,BAJA-G/2],[G/2,BAJA-G/2],[G/2,G/2],[w-G/2,G/2],[w-G/2,.36]]],
 D:w=>[[[G/2,G/2,0],[G/2,CAJA-G/2,0],[w-G/2,CAJA-G/2,.3],[w-G/2,G/2,.3],1]],
 S:w=>[[[w-G/2,CAJA-.42],[w-G/2,CAJA-G/2,.3],[G/2,CAJA-G/2,.3],[G/2,CAJA*.52,.3],[w-G/2,CAJA*.52,.3],[w-G/2,G/2,.3],[G/2,G/2,.3],[G/2,.42]]],
 a:w=>[[[G/2,0],[G/2,BAJA-G/2],[w-G/2,BAJA-G/2],[w-G/2,0]],[[G/2,.46],[w-G/2,.46]]],
 n:w=>[[[G/2,0],[G/2,BAJA-G/2],[w-G/2,BAJA-G/2],[w-G/2,0]]],
 V:w=>[[[G/2,CAJA],[w/2,.1,0],[w-G/2,CAJA]]],
 i:w=>[[[w/2,0],[w/2,BAJA]]],
 c:w=>[[[w-G/2,BAJA-.36],[w-G/2,BAJA-G/2],[G/2,BAJA-G/2],[G/2,G/2],[w-G/2,G/2],[w-G/2,.36]]],
 t:w=>[[[G/2,CAJA*.95],[G/2,G/2],[w,G/2]],[[0,BAJA-G/2],[w,BAJA-G/2]]],
 X:w=>[[[G/2,0],[w-G/2,CAJA]],[[w-G/2,0],[G/2,CAJA]]],
 I:w=>[[[w/2,0],[w/2,CAJA]]]
}
const anchos={T:.76,o:.72,r:.5,e:.68,D:.8,S:.82,a:.68,n:.7,V:.8,i:.32,c:.66,t:.52,X:.84,I:.32}

export function torre({b,put,T,rng}){
 const mortero=['#b59b7f','#ba9f84','#b19679'],rodeno=['#7f5548','#89604f','#74493f','#936a57','#865b4b','#a07860']
 const sillar=['#cdbd9f','#c3b292','#d6c8ab','#bbab8d','#c9b797'],acero='#a5aba8',sombra='#2b2521'
 const mamposteria=5,liso=0,metal=6
 // Triángulos sueltos con su color, agrupados por acabado para unirlos de una vez.
 const bolsas=new Map(),tinta=new Map()
 function bolsa(k){
   if(!bolsas.has(k))bolsas.set(k,{p:[],n:[],c:[]})
   return bolsas.get(k)
 }
 function rgb(c){
   if(!tinta.has(c))tinta.set(c,new T.Color(c).toArray())
   return tinta.get(c)
 }
 function tri(k,c,p,n){
   const g=bolsa(k),v=rgb(c)
   for(let i=0;i<3;i++){g.p.push(...p[i]);g.n.push(...(n.length===3&&Array.isArray(n[0])?n[i]:n));g.c.push(...v)}
 }
 function plano(p){
   const u=[0,1,2].map(i=>p[1][i]-p[0][i]),v=[0,1,2].map(i=>p[2][i]-p[0][i])
   const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1
   return n.map(q=>q/l)
 }
 function quad(k,c,p){
   const n=plano(p)
   tri(k,c,[p[0],p[1],p[2]],n);tri(k,c,[p[0],p[2],p[3]],n)
 }
 // Cara k: 0 el mar, 1 el norte, 2 la puerta, 3 el sur. `u` crece hacia la
 // derecha de quien la mira desde fuera.
 const giro=[[1,0],[0,-1],[-1,0],[0,1]]
 const punto=(k,u,y,s=0)=>{
   const [nx,nz]=giro[k],d=medio(y)+s
   return [nx*d+nz*u,y,nz*d-nx*u]
 }
 const vanos=[
   [[.3,4.5,.3,.75]],
   [[-1.7,4.45,.46,.5],[1.7,4.45,.46,.5],[.25,3.9,.2,.44]],
   [[0,1.85,.84,1.72,'puerta'],[0,4.36,.6,.62,'azulejo']],
   [[.3,4.6,.24,.7]]
 ].map(l=>l.map(([u,y,w,h,q])=>({a:u-w/2,b:u+w/2,y,t:y+h,q})))
 // Pasos bajos del pretil, según la ortofoto.
 const bajos=[[[-1.8,1.5]],[[-2.7,-1.4]],[[1.1,1.75]],[[-2.4,-1.5],[1.2,2.1]]],BAJO=12.35
 const hiladas=[]
 for(let y=0;y<ALTO-.05;){
   const h=Math.min(.4+rng()*.13,ALTO-y)
   hiladas.push({y,h:ALTO-y-h<.2?ALTO-y:h});y+=hiladas.at(-1).h
 }
 for(let k=0;k<4;k++){
   const huecos=vanos[k],muescas=bajos[k]
   const us=[...new Set([...huecos.flatMap(o=>[o.a,o.b]),...muescas.flat()])].sort((p,q)=>p-q)
   const ys=[...new Set([...perfil.map(v=>v[0]),...huecos.flatMap(o=>[o.y,o.t]),BAJO])].sort((p,q)=>p-q)
   for(let j=1;j<ys.length;j++)for(let i=0;i<=us.length;i++){
     const y=ys[j-1],t=ys[j],a=h=>i?us[i-1]:-medio(h),c=h=>i<us.length?us[i]:medio(h)
     const m=(y+t)/2,x=(a(m)+c(m))/2
     if(huecos.some(o=>x>o.a&&x<o.b&&m>o.y&&m<o.t)||m>BAJO&&muescas.some(([p,q])=>x>p&&x<q))continue
     quad(mamposteria,mortero[(i+j)%3],[punto(k,a(y),y),punto(k,c(y),y),punto(k,c(t),t),punto(k,a(t),t)])
   }
   for(const o of huecos){
     const f=o.q==='puerta'?-.42:-.16,p=[punto(k,o.a,o.y),punto(k,o.b,o.y),punto(k,o.b,o.t),punto(k,o.a,o.t)]
     const q=[punto(k,o.a,o.y,f),punto(k,o.b,o.y,f),punto(k,o.b,o.t,f),punto(k,o.a,o.t,f)]
     for(let i=0;i<4;i++)quad(liso,o.q==='puerta'?'#a8977b':'#8a7a62',[p[i],p[(i+1)%4],q[(i+1)%4],q[i]])
     if(o.q!=='azulejo')quad(o.q?3:liso,o.q?'#5b3428':sombra,q)
     else{
       const r=q.map((v,i)=>punto(k,[o.a,o.b,o.b,o.a][i],v[1],-.1))
       quad(liso,'#e7e6da',r)
       const lamina=(c,a,b,y,t,s)=>quad(liso,c,[punto(k,a,y,s),punto(k,b,y,s),punto(k,b,t,s),punto(k,a,t,s)])
       lamina('#46718c',-.24,.24,o.y+.05,o.t-.05,-.092);lamina('#ece3c8',-.2,.2,o.y+.09,o.t-.09,-.085)
       lamina('#4d443d',-.09,.09,o.y+.13,o.y+.38,-.078);lamina('#c99a72',-.05,.05,o.y+.38,o.y+.47,-.076)
     }
     if(o.q==='puerta')for(let i=1;i<5;i++){
       const x=o.a+(o.b-o.a)*i/5
       quad(liso,'#3c211a',[punto(k,x-.009,o.y,f+.012),punto(k,x+.009,o.y,f+.012),punto(k,x+.009,o.t,f+.012),punto(k,x-.009,o.t,f+.012)])
     }
   }
   // Un sillar: la cara, un poco fuera, y los tres cantos que se ven.
   const piezas=[]
   function losa(a,c,y,t,lado=0,s=.035){
     const A=h=>lado<0?-medio(h)-s:a,C=h=>lado>0?medio(h)+s:c,tono=sillar[Math.floor(rng()*5)]
     const p=[punto(k,A(y),y,s),punto(k,C(y),y,s),punto(k,C(t),t,s),punto(k,A(t),t,s)]
     const q=[punto(k,A(y),y,-.02),punto(k,C(y),y,-.02),punto(k,C(t),t,-.02),punto(k,A(t),t,-.02)]
     quad(liso,tono,p);quad(liso,tono,[p[3],p[2],q[2],q[3]]);quad(liso,tono,[q[0],q[1],p[1],p[0]])
     if(lado<=0)quad(liso,tono,[p[2],p[1],q[1],q[2]])
     if(lado>=0)quad(liso,tono,[p[0],p[3],q[3],q[0]])
     piezas.push([A((y+t)/2)-.05,C((y+t)/2)+.05,y-.04,t+.04])
   }
   hiladas.forEach(({y,h},j)=>{
     for(const l of [-1,1]){
       const w=((j+k+(l>0))%2?1.72:1.1)+rng()*.24,d=medio(y)
       l<0?losa(0,-d+w,y+.008,y+h-.008,-1):losa(d-w,0,y+.008,y+h-.008,1)
     }
   })
   for(const o of huecos){
     if(o.q==='puerta'){
       for(let i=0;i<4;i++){
         const y=o.y+i*.43
         losa(o.a-(i%2?.36:.56),o.a-.01,y+.006,y+.424);losa(o.b+.01,o.b+(i%2?.5:.82),y+.006,y+.424)
         losa(o.b+(i%2?.515:.835),o.b+(i%2?1.25:1.45),y+.006,y+.424)
       }
       losa(o.a-.46,o.b+.46,o.t+.01,o.t+.42);losa(o.b+.475,o.b+1.4,o.t+.01,o.t+.42)
     }else if(o.q)losa(o.a-.3,o.b+.3,o.t+.01,o.t+.2),losa(o.a-.36,o.b+.36,o.y-.2,o.y-.01)
     else{
       losa(o.a-.24,o.b+.24,o.t+.01,o.t+.26);losa(o.a-.24,o.b+.24,o.y-.26,o.y-.01)
       losa(o.a-.3,o.a-.01,o.y,o.t);losa(o.b+.01,o.b+.3,o.y,o.t)
     }
   }
   for(const o of huecos)piezas.push([o.a,o.b,o.y,o.t])
   for(const [a,c] of muescas)losa(a-.12,c+.12,BAJO-.24,BAJO-.005)
   // El mampuesto: piedras de rodeno sueltas en el mortero, en tongadas flojas.
   const libre=(u,y,w,h)=>!piezas.some(([a,c,p,q])=>u+w>a&&u-w<c&&y+h>p&&y-h<q)&&
     !muescas.some(([a,c])=>y+h>BAJO&&u+w>a&&u-w<c)&&!(k===2&&y>9.3&&Math.abs(u-.35)<.95)
   for(let y=.2;y<ALTO-.16;){
     const fila=.29+rng()*.13
     for(let u=-medio(y)+.9;u<medio(y)-.9;){
       const w=.12+rng()**1.5*.27,h=Math.min(w*(.6+rng()*.4),fila*.5),x=u+w
       u+=2*w+.03+rng()*.13
       const v=y+(rng()-.5)*.09
       if(rng()<.09||v-h<.03||v+h>ALTO-.04||!libre(x,v,w,h))continue
       const m=6,gordo=w>.27,g0=rng()*6,tono=rng()<.16?'#b08565':rodeno[Math.floor(rng()*6)]
       const borde=[],alto=[],c=punto(k,x,v,.045+rng()*.03),[nx,nz]=giro[k]
       for(let i=0;i<m;i++){
         const g=(i+.5)*2*PI/m+(rng()-.5)*.5,r=.88+rng()*.2,e=.62
         const cu=Math.sign(Math.cos(g))*Math.abs(Math.cos(g))**e*r,cv=Math.sign(Math.sin(g))*Math.abs(Math.sin(g))**e*r
         const nu=cu*.6,nv=cv*.6,l=Math.hypot(1,nu,nv)
         borde.push([punto(k,x+cu*w,v+cv*h,-.012),[(nx+nz*nu)/l,nv/l,(nz-nx*nu)/l]])
         alto.push([punto(k,x+cu*w*.72,v+cv*h*.68,.045),[(nx+nz*nu*.35)/1.05,nv*.33,(nz-nx*nu*.35)/1.05]])
       }
       const centro=[nx,0,nz]
       for(let i=0;i<m;i++){
         const j=(i+1)%m
         if(gordo){
           tri(liso,tono,[borde[i][0],borde[j][0],alto[j][0]],[borde[i][1],borde[j][1],alto[j][1]])
           tri(liso,tono,[borde[i][0],alto[j][0],alto[i][0]],[borde[i][1],alto[j][1],alto[i][1]])
           if(i>1)tri(liso,tono,[alto[0][0],alto[i-1][0],alto[i][0]],[alto[0][1],alto[i-1][1],alto[i][1]])
           if(i===m-1)continue
         }else tri(liso,tono,[c,borde[i][0],borde[j][0]],[centro,borde[i][1],borde[j][1]])
       }
     }
     y+=fila
   }
   // Pretil por dentro, con sus pasos, y la terraza.
   const cortes=[-5.05,...muescas.flat(),5.05],a=k*PI/2
   for(let i=1;i<cortes.length;i++){
     const p=cortes[i-1],q=cortes[i],t=i%2?ALTO:BAJO,d=medio(t)-.5
     const [x,,z]=(([nx,nz],u)=>[nx*d+nz*u,0,nz*d-nx*u])(giro[k],(p+q)/2)
     b(i%2?'#c2ab89':'#b8a384',x,(SUELO-.1+t)/2,z,.98,t-SUELO+.1,q-p,a)
   }
 }
 b('#bda588',0,SUELO-.1,0,9.6,.2,9.6)
 b('#cbbda0',.3,SUELO+.25,.1,2.1,.5,2.1);put(new T.BoxGeometry(1.7,.06,1.7),'#6f8a94',.3,SUELO+.53,.1)
 b('#b9a586',-2.6,SUELO+.5,-1.9,.3,1,2.5);b('#b9a586',-1.6,SUELO+.5,-3.1,2.3,1,.3)
 // Gárgolas de piedra hacia el mar y el sur.
 for(const [k,u] of [[0,.4],[3,2.3],[3,-1.9]]){
   const [nx,nz]=giro[k],d=medio(11.4)+.24
   b(sillar[0],nx*d+nz*u,11.4,nz*d-nx*u,.62,.13,.24,k*PI/2);b('#5e5445',nx*(d+.02)+nz*u,11.475,nz*(d+.02)-nx*u,.6,.02,.1,k*PI/2)
 }
 // Garitas: cono de sillares hasta una punta, dos molduras y el cuerpo abierto.
 const giratoria=(perfil,c,x,z,n=16,dentro=false)=>{
   const g=new T.LatheGeometry(perfil.map(([r,y])=>new T.Vector2(r,y)),n)
   if(dentro){g.index.array.reverse();g.computeVertexNormals()}
   put(g.toNonIndexed(),c,x,0,z)
 }
 for(const s of [-1,1]){
   const x=5.3,z=s*5.3
   giratoria([[.03,9.5],[.17,9.72],[.46,10.5],[.74,11.2]],sillar[1],x,z)
   giratoria([[.74,11.2],[.84,11.24],[.84,11.38],[.78,11.42],[.93,11.62],[1.01,11.68],[1.01,11.84],[.93,11.9]],sillar[2],x,z)
   let y=11.9
   for(let j=0;j<4;j++,y+=.415)giratoria([[.93,y],[.93,y+.4],[.915,y+.415]],sillar[(j*2+1)%5],x,z)
   giratoria([[.71,13.56],[.71,11.9]],'#a59478',x,z,16)
   giratoria([[.93,13.56],[.71,13.56]],sillar[0],x,z)
   for(let j=0;j<4;j++)for(let i=0;i<7;i++){
     const g=(i+(j%2)*.5)*2*PI/7
     b('#9b8a6e',x+Math.sin(g)*.926,12.1+j*.415,z+Math.cos(g)*.926,.016,.38,.02,g)
   }
   for(const g of [PI/4*(s<0?3:1),PI/4*(s<0?3:1)+(s<0?1.1:-1.1)])b(sombra,x+Math.sin(g)*.905,12.95,z+Math.cos(g)*.905,.26,.28,.08,g)
 }
 // Matacán sobre la puerta, con dos ménsulas de tres vuelos.
 const m=.35
 for(const s of [-1,1])for(let i=0;i<4;i++)b(sillar[(i+1)%5],-5.2-.13*(i+1),9.85+i*.3,m+s*.53,.28*(i+1),.29,.27)
 b(sillar[2],-5.55,11.2,m,1,.24,1.4)
 for(const s of [-1,1])b(sillar[0],-5.55,11.9,m+s*.55,.98,1.2,.3)
 b(sillar[3],-5.93,11.45,m,.22,.3,.82);b(sillar[2],-5.93,12.35,m,.22,.32,.82)
 b(sombra,-5.72,11.9,m,.1,.62,.8);b(sillar[4],-5.55,12.62,m,1.02,.26,1.42)

 // Pasarela de acero: sube desde el norte y queda llana ante la puerta.
 const acabado=(g,k)=>{g.userData.acabado=k;return g}
 const hierro=(x,y,z,w,h,d,ry=0,rx=0)=>put(acabado(new T.BoxGeometry(w,h,d),metal),acero,x,y,z,ry,rx)
 const {fuera,dentro,ini,llano,fin,alto}=rampa,cx=(fuera+dentro)/2,ancho=dentro-fuera
 const cota=z=>z>llano?alto:.17+(alto-.17)*(z-ini)/(llano-ini)
 // Una pieza recta entre dos cotas de la pasarela.
 const tramo=(x,z,t,y,w,h,c=acero,k=metal)=>{
   const p=cota(z),q=cota(t),l=Math.hypot(t-z,q-p)
   put(acabado(new T.BoxGeometry(w,h,l),k),c,x,(p+q)/2+y,(z+t)/2,0,-Math.atan2(q-p,t-z))
 }
 for(const [z,t] of [[ini,llano],[llano,fin]]){
   tramo(cx,z,t,-.03,ancho,.06,'#8b8982',liso)
   for(const x of [fuera+.04,dentro-.04])tramo(x,z,t,-.15,.08,.24)
 }
 const baranda=(x,z,t)=>{
   const n=Math.max(1,Math.round((t-z)/1.45))
   for(let i=0;i<=n;i++){const v=z+(t-z)*i/n;hierro(x,cota(v)+.44,v,.045,1,.06)}
   for(const [p,q] of z<llano&&t>llano?[[z,llano],[llano,t]]:[[z,t]]){
     tramo(x,p,q,.97,.07,.045)
     for(const y of [.25,.49,.73])tramo(x,p,q,y,.022,.022)
   }
 }
 baranda(fuera+.04,ini,fin);baranda(dentro-.04,ini,-6.1);baranda(dentro-.04,1.2,fin)
 for(const y of [.25,.49,.73,.97])hierro(cx,alto+y,fin-.03,ancho,y>.9?.045:.022,y>.9?.07:.022)
 hierro(cx,alto-.15,fin-.04,ancho,.24,.08)
 for(const z of [-6.6,-3.4,.1,4.1])for(const x of [fuera+.22,dentro-.3])hierro(x,(cota(z)-.7)/2,z,.12,cota(z)+.2,.12)

 // Letras de chapa galvanizada en el borde de la plaza.
 function trazo(p,cerrado,o,d,f){
   const n=p.length,lados=[[],[]],g=[]
   for(let i=0;i<n;i++){
     const a=p[cerrado?(i+n-1)%n:Math.max(0,i-1)],c=p[cerrado?(i+1)%n:Math.min(n-1,i+1)],q=p[i]
     const una=(s,t)=>{const x=t[0]-s[0],y=t[1]-s[1],l=Math.hypot(x,y);return l>1e-6?[-y/l,x/l]:null}
     const e=una(a,q),h=una(q,c),u=e||h,v=h||e,x=u[0]+v[0],y=u[1]+v[1],k=G/2/Math.max(.35,(x*x+y*y)/2)
     lados[0].push([q[0]+x*k,q[1]+y*k]);lados[1].push([q[0]-x*k,q[1]-y*k])
   }
   const en=([u,v],s)=>[o[0]+d[0]*u-d[1]*s,v+o[1],o[2]+d[1]*u+d[0]*s]
   for(let i=0;i<(cerrado?n:n-1);i++){
     const j=(i+1)%n,[A,B]=lados
     g.push([A[i],B[i],B[j],A[j]].map(q=>en(q,-f)),[A[j],B[j],B[i],A[i]].map(q=>en(q,f)))
     g.push([en(A[i],f),en(A[i],-f),en(A[j],-f),en(A[j],f)],[en(B[j],f),en(B[j],-f),en(B[i],-f),en(B[i],f)])
   }
   if(!cerrado)for(const i of [0,n-1]){
     const [A,B]=lados,q=[en(A[i],f),en(B[i],f),en(B[i],-f),en(A[i],-f)]
     g.push(i?q.slice().reverse():q)
   }
   for(const q of g){q.reverse();quad(metal,plano(q)[1]>.7?'#b6bcb9':acero,q)}
 }
 const [p0,p1,p2,p3]=letrero,pletinas=[]
 function palabra(texto,desde,hasta,ancho=1,hueco=.58){
   const total=[...texto].reduce((t,c)=>t+(c===' '?hueco:anchos[c]*ancho+.1),-.1)
   const l=Math.hypot(hasta[0]-desde[0],hasta[1]-desde[1]),d=[(hasta[0]-desde[0])/l,(hasta[1]-desde[1])/l]
   const k=l/total
   let u=0
   for(const c of texto){
     if(c===' '){for(let i=0;i<3;i++)pletinas.push([desde[0]+d[0]*(u-.05+(i+.5)*hueco*k/3),desde[1]+d[1]*(u-.05+(i+.5)*hueco*k/3)]);u+=hueco*k;continue}
     const w=anchos[c]*ancho*k
     for(const p of letras[c](w)){
       const cerrado=p.at(-1)===1
       trazo(eje(cerrado?p.slice(0,-1):p,cerrado),cerrado,[desde[0]+d[0]*u,.1,desde[1]+d[1]*u],d,.14)
     }
     u+=w+.1*k
   }
 }
 palabra('SXVI',p0,p1,1.12);palabra('Torre De San Vicente',p2,p3)
 // Valla de pletinas entre los dos rótulos y hasta el arranque de la pasarela.
 for(const [a,c] of [[p1,p2],[[-7.5,ini],p0]]){
   const l=Math.hypot(c[0]-a[0],c[1]-a[1]),n=Math.round(l/.21)
   for(let i=1;i<n;i++)pletinas.push([a[0]+(c[0]-a[0])*i/n,a[1]+(c[1]-a[1])*i/n])
 }
 for(const [x,z] of pletinas)hierro(x,.42+rng()*.05,z,.012,1.05,.075,(rng()-.5)*.12)
 // Panel de la historia de la torre, junto a la I.
 const [px,pz]=[-11.5,-8.05],pa=-PI/2+.26
 b('#d8ceb6',px,1.2,pz,.66,2.6,.13,pa);b('#8f8672',px,.02,pz,.72,.2,.2,pa)
 const cartel=(c,v,y,w,h)=>b(c,px+Math.sin(pa)*.07+Math.cos(pa)*v,y,pz+Math.cos(pa)*.07-Math.sin(pa)*v,w,h,.012,pa)
 cartel('#5f5748',0,2.33,.46,.05);cartel('#a2977f',0,1.62,.48,1.02);cartel('#7f7363',0,.62,.36,.42)

 for(const [k,g] of bolsas){
   const o=new T.BufferGeometry()
   o.setAttribute('position',new T.Float32BufferAttribute(g.p,3))
   o.setAttribute('normal',new T.Float32BufferAttribute(g.n,3))
   o.setAttribute('color',new T.Float32BufferAttribute(g.c,3))
   put(acabado(o,k),null,0,0,0)
 }
}
