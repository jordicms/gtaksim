// Movimiento de tierras de una carretera: plataformas a su cota, desmontes,
// terraplenes y el terreno natural donde no hacen falta. Sirve para cualquier
// cruce a dos alturas. Un corredor es
//   {eje, cota(s), semi, talud, pie, muro, fuerza, manda, vale}
//   eje      trazado() con su planta.
//   cota     cota de la plataforma a `s` metros del inicio.
//   semi     media anchura [izquierda, derecha], números o funciones de s.
//   talud    pendiente de las tierras, vertical entre horizontal (.5).
//   desmonte pendiente del corte si no es la del terraplén: la roca aguanta más.
//   alcance  metros desde el eje hasta los que llegan sus tierras (30).
//   pie      (s, lado) → alto del muro al pie del desmonte, en metros.
//   muro     (x, z) → caída que retiene un muro al borde del terraplén.
//   fuerza   (s) → 0 deja el terreno como está, 1 impone la cota.
//   manda    la plataforma gana a cualquier otra que se le cruce.
//   vale     (x, z) → false donde no hay plataforma (el vano de un puente).
// `llano(x, z)`, de 0 a 1, marca las isletas entre ramales: allí la tierra apenas sube.
const CELDA=12,ALCANCE=30
const num=f=>typeof f==='function'?f:()=>f

// Pasado el extremo de un eje ya no hay calzada, solo tierra a su cota.
const firme=({s,c})=>s>.01&&s<c.eje.length-.01
export function explanacion(corredores,{llano=()=>0}={}){
 const lista=corredores.map(c=>({talud:.5,...c,izq:num(c.semi[0]),der:num(c.semi[1]),fuerza:c.fuerza??(()=>1)}))
 const rejilla=new Map(),clave=(x,z)=>Math.floor(x/CELDA)*10000+Math.floor(z/CELDA)
 let caja=[Infinity,-Infinity,Infinity,-Infinity]
 lista.forEach((c,n)=>c.eje.tramos.forEach((t,i)=>{
   const m=c.alcance??ALCANCE,x=[t.a[0],t.b[0]],z=[t.a[1],t.b[1]],lim=[Math.min(...x)-m,Math.max(...x)+m,Math.min(...z)-m,Math.max(...z)+m]
   caja=[Math.min(caja[0],lim[0]),Math.max(caja[1],lim[1]),Math.min(caja[2],lim[2]),Math.max(caja[3],lim[3])]
   for(let a=Math.floor(lim[0]/CELDA);a<=Math.floor(lim[1]/CELDA);a++)for(let b=Math.floor(lim[2]/CELDA);b<=Math.floor(lim[3]/CELDA);b++){
     const k=a*10000+b
     if(!rejilla.has(k))rejilla.set(k,[])
     rejilla.get(k).push([n,t])
   }
 }))
 // Posición del punto respecto a cada corredor cercano.
 function cerca(x,z){
   if(x<caja[0]||x>caja[1]||z<caja[2]||z>caja[3])return
   const celda=rejilla.get(clave(x,z))
   if(!celda)return
   // Cada casilla guarda seguidos los tramos de un mismo corredor.
   const r=[]
   for(let i=0;i<celda.length;){
     const n=celda[i][0],c=lista[n];let m=Infinity,k,g
     for(;i<celda.length&&celda[i][0]===n;i++){
       const {a,l,u,v}=celda[i][1],p=x-a[0],q=z-a[1],e=Math.max(0,Math.min(l,p*u+q*v)),dx=p-e*u,dz=q-e*v,d=dx*dx+dz*dz
       if(d<m){m=d;k=celda[i][1];g=e}
     }
     if(c.vale&&!c.vale(x,z))continue
     const s=k.s+g,d=Math.sqrt(m),lado=(z-k.a[1])*k.u-(x-k.a[0])*k.v<0?-1:1
     r.push({d,s,lado,c,e:d-(lado<0?c.izq:c.der)(s)})
   }
   return r.length?r:undefined
 }
 // `fuera` calcula la cota de la tierra aunque el punto roce una plataforma.
 function nivel(x,z,natural,fuera=false){
   const r=cerca(x,z)
   if(!r)return natural
   const suave=1-.88*llano(x,z)
   let suma=0,peso=0,L=-Infinity,U=Infinity,a,b
   for(const {c,s,lado,e:real} of r){
     const y=natural+(c.cota(s)-natural)*c.fuerza(s)
     if(real<=0&&!fuera){
       if(c.manda)return y
       const w=.01-real;suma+=w*y;peso+=w
       continue
     }
     const e=Math.max(0,real),t=c.talud*suave,w=(c.desmonte??c.talud)*suave,u=y+(c.pie?.(s,lado)??0)+w*e,l=y-(c.muro?.(x,z)??0)-t*e
     // Cota de partida de cada constreñimiento, para repartir si chocan.
     if(u<U){U=u;b={e,y:u-w*e}}
     if(l>L){L=l;a={e,y:l+t*e}}
   }
   if(peso)return suma/peso
   if(L<=U)return Math.max(L,Math.min(U,natural))
   const d=a.e+b.e
   return d<1e-6?(a.y+b.y)/2:(a.y*b.e+b.y*a.e)/d
 }
 return {lista,cerca,nivel,toca:(x,z)=>rejilla.has(clave(x,z)),dentro:(x,z)=>!!cerca(x,z)?.some(h=>h.e<=0&&firme(h))}
}

// Malla del terreno ajustada a los bordes de las plataformas. Una rejilla
// general de 3 o 6 m tapa el pie de un muro o deja ver un hueco; aquí cada
// vértice cercano a un borde se coloca encima de él. `celda` dibuja un
// cuadrado de lado `lado` con esquina en (x, z) y devuelve false si no le toca.
// `medias(x, z)` marca, entre las finas, las celdas que pueden ir a doble paso: el
// borde recto de una carretera larga gasta así la cuarta parte.
export function tapiz(obra,natural,{finas,medias=()=>false,paso=1.5,baja=.23,lado=6,hunde=()=>0}){
 const vertices=new Map(),n=Math.round(lado/paso)
 const gruesa=(a,b)=>!finas((a+.5)*lado,(b+.5)*lado)
 const media=(a,b)=>medias((a+.5)*lado,(b+.5)*lado)
 const esquina=(a,b)=>{const [x,z]=[a*lado,b*lado];return [x,obra.nivel(x,z,natural(x,z))-baja-hunde(x,z),z]}
 const entre=(p,q,t)=>p.map((v,k)=>v+(q[k]-v)*t)
 function costura(i,j){
   const [u,w]=[i/n,j/n],[a,b]=[Math.floor(u),Math.floor(w)]
   if(u===a&&w===b)return gruesa(a,b)||gruesa(a-1,b)||gruesa(a,b-1)||gruesa(a-1,b-1)?esquina(a,b):undefined
   if(u===a)return gruesa(a,b)||gruesa(a-1,b)?entre(esquina(a,b),esquina(a,b+1),w-b):undefined
   if(w===b)return gruesa(a,b)||gruesa(a,b-1)?entre(esquina(a,b),esquina(a+1,b),u-a):undefined
 }
 // Un vértice que toca una celda media se ajusta con su paso. El que cae a mitad de
 // una arista de esa celda va en la recta de sus dos vecinos.
 function doble(i,j){
   const [u,w]=[i/n,j/n],[a,b]=[Math.floor(u),Math.floor(w)],bordeU=u===a,bordeW=w===b
   const toca=media(a,b)||bordeU&&media(a-1,b)||bordeW&&media(a,b-1)||bordeU&&bordeW&&media(a-1,b-1)
   if(!toca)return [1]
   return [2,bordeU&&j%2?[[i,j-1],[i,j+1]]:bordeW&&i%2?[[i-1,j],[i+1,j]]:undefined]
 }
 function vertice(i,j){
   const k=i*100000+j
   let v=vertices.get(k)
   if(v)return v
   let x=i*paso,z=j*paso
   // En el borde con una celda gruesa el vértice va sobre su arista recta.
   const recto=costura(i,j)
   if(recto){vertices.set(k,recto);return recto}
   const [ancho,cose]=doble(i,j)
   if(cose){const m=entre(vertice(...cose[0]),vertice(...cose[1]),.5);vertices.set(k,m);return m}
   const r=obra.cerca(x,z)
   // El borde más próximo. Un vértice metido en otra plataforma no se mueve.
   const h=r?.filter(h=>Math.abs(h.e)<paso*ancho*.72).sort((p,q)=>Math.abs(p.e)-Math.abs(q.e))[0]
   if(h&&!r.some(q=>q!==h&&q.e<-.3)){
     const [a,b]=h.c.eje.at(h.s),f=h.d>.01?(h.d-h.e+.015)/h.d:1
     x=a+(x-a)*f;z=b+(z-b)*f
   }
   // `hunde` baja también los vértices sueltos que saldrían por encima de otra calle.
   v=[x,obra.nivel(x,z,natural(x,z),true)-baja-(x===i*paso&&z===j*paso?hunde(x,z):0),z]
   if(vertices.size>4000)vertices.clear()
   vertices.set(k,v)
   return v
 }
 // La luz de cada vértice sale de sus vecinos de la rejilla, también de los de la
 // celda y el sector de al lado: la ladera se ve lisa y sin costuras. Un salto
 // de muro no cuenta: se toma solo el lado que sigue siendo tierra.
 function normal(i,j){
   const v=vertice(i,j)
   if(v.normal)return v.normal
   const g=doble(i,j)[0]
   const cae=(p,q,k)=>{
     const s=(a,b)=>{const d=b[k]-a[k];return d>.3?(b[1]-a[1])/d:NaN},t=[s(p,v),s(v,q)].filter(g=>Math.abs(g)<1.3)
     return t.length?t.reduce((a,b)=>a+b)/t.length:0
   }
   const u=cae(vertice(i-g,j),vertice(i+g,j),0),w=cae(vertice(i,j-g),vertice(i,j+g),2),l=Math.hypot(u,1,w)
   return v.normal=[-u/l,1/l,-w/l]
 }
 // `color` puede ser una función (x, z). Si la capa trae `luces`, se apuntan ahí
 // las normales de cada cara: primer vértice y sus tres valores.
 return function celda(capa,x,z,color){
   if(!finas(x+lado/2,z+lado/2))return false
   const i0=Math.round(x/paso),j0=Math.round(z/paso)
   const tono=typeof color==='function'?color:()=>color
   const tri=(p,q,s)=>{
     const [a,b,c]=[vertice(...p),vertice(...q),vertice(...s)]
     // Bajo el firme la tierra no estorba y evita rendijas en las cuñas. Junto a
     // un muro sí taparía la calzada: allí se corta en el mismo borde.
     const [m,o]=[(a[0]+b[0]+c[0])/3,(a[2]+b[2]+c[2])/3],r=obra.cerca(m,o)
     if(!r?.some(({c,s,lado,e})=>firme({c,s})&&e<((c.pie?.(s,lado)??0)>.05||(c.muro?.(m,o)??0)>.05?0:-1.3))){
       // Al llevar un vértice al borde, un triángulo puede darse la vuelta.
       const bien=(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])<=0
       capa.luces?.push([capa.p.length/3,normal(...p),normal(...bien?q:s),normal(...bien?s:q)])
       if(bien)capa.tri(a,b,c,tono(m,o))
       else capa.tri(a,c,b,tono(m,o))
     }
   }
   const m=media(Math.round(x/lado),Math.round(z/lado))?2:1
   for(let i=0;i<n;i+=m)for(let j=0;j<n;j+=m){
     const [a,b,c,d]=[[i0+i,j0+j],[i0+i,j0+j+m],[i0+i+m,j0+j+m],[i0+i+m,j0+j]]
     if((i+j)/m%2){tri(a,b,c);tri(a,c,d)}else{tri(a,b,d);tri(b,c,d)}
   }
   // Faldón hacia las celdas gruesas: tapa la diferencia entre las dos mallas.
   const falda=(p,q)=>{
     const f=v=>[v[0],v[1]-.8,v[2]]
     capa.quad(p,q,f(q),f(p),tono(p[0],p[2]))
   }
   for(let i=0;i<n;i+=m){
     if(!finas(x-lado/2,z+lado/2))falda(vertice(i0,j0+i),vertice(i0,j0+i+m))
     if(!finas(x+lado*1.5,z+lado/2))falda(vertice(i0+n,j0+i),vertice(i0+n,j0+i+m))
     if(!finas(x+lado/2,z-lado/2))falda(vertice(i0+i,j0),vertice(i0+i+m,j0))
     if(!finas(x+lado/2,z+lado*1.5))falda(vertice(i0+i,j0+n),vertice(i0+i+m,j0+n))
   }
   return true
 }
}
