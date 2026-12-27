import {casillas,huertos,setos} from './datos.js'

// El campo junto a la N-340, la AP-7, la vía y la carretera del Desert, por tipos de
// suelo y no planta a planta. Cada casilla de 180 m son 15 × 15 cuadros de 12 m leídos en
// la ortofoto: s tierra con alguna mata, m matas, M matorral, p pinos claros, P pinar,
// punto, nada; cualquier otra letra es un huerto de la lista de la casilla.
const LADO=180,PASO=12,N=15
const azar=(a,b,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)}
const copa={pine:.52,orchard:.72,scrub:.9,naranjo:.9,cypress:.2}
const planta=(x,z,kind,r,h)=>({x,z,kind,r,h,width:Math.max(.45,Math.min(1.7,r/(copa[kind]*h)))})
function lee(texto){
 const t=[]
 for(const [,letra,n] of texto.matchAll(/([.a-zA-Z])(\d*)/g))for(let i=0;i<(n||1);i++)t.push(letra)
 return t
}
// Lo que lleva de media un cuadro: [matas, pinos], y el tamaño de cada cosa.
const suelto={s:[.35,0],m:[2.2,.05],M:[4.3,.1],p:[1.7,.85],P:[.5,1.75]}
export const tinta={s:'#b2997666',m:'#9a896590',M:'#807d5ab0',p:'#76774fb0',P:'#5f6445c4',huerto:'#a9876399'}

export function campo(cx,cz,small=false){
 const i=Math.round(cx/LADO),j=Math.round(cz/LADO),dato=casillas[i+','+j]
 if(!dato)return null
 const t=lee(dato[0]),lista=dato[1]||[],plantas=[]
 const tipo=(x,z)=>{const u=Math.floor((x-cx)/PASO),v=Math.floor((z-cz)/PASO);return u<0||v<0||u>=N||v>=N?'.':t[v*N+u]}
 // Hileras de cipreses que cortan el viento.
 for(const [x0,z0,x1,z1,claro] of setos){
   if(Math.max(x0,x1)<cx||Math.min(x0,x1)>=cx+LADO||Math.max(z0,z1)<cz||Math.min(z0,z1)>=cz+LADO)continue
   const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/(claro?4.2:small?3.6:2.7)))
   for(let q=0;q<=n;q++){
     const x=x0+(x1-x0)*q/n,z=z0+(z1-z0)*q/n,w=azar(x,z)
     if(x>=cx&&x<cx+LADO&&z>=cz&&z<cz+LADO)plantas.push(planta(x,z,'cypress',claro?.8:1.5,(claro?4.6:6)+1.8*w))
   }
 }
 const cipreses=[...plantas]
 // Un tope por casilla: lo que pase se aclara, que de lejos no se nota.
 const tope=(small?300:620)-plantas.length
 let matas=0,pinos=0
 for(const k of t)if(suelto[k]){matas+=suelto[k][0];pinos+=suelto[k][1]}
 const cuadros=new Map();for(const k of t)if(k!=='.'&&!suelto[k])cuadros.set(k,(cuadros.get(k)||0)+1)
 const filas=[...cuadros].map(([k,n])=>{const q=huertos[lista['abcdefghijklnoqrtuvwxyz'.indexOf(k)]];return {k,n,q,total:n*PASO*PASO/(q[1]*q[2])}})
 const arboles=filas.reduce((s,f)=>s+f.total,0)
 const aclaraHuerto=Math.max(1,arboles/(tope*.8)),ralo=Math.min(1,Math.max(.3,(tope-arboles/aclaraHuerto)/(matas+pinos+1)))
 for(let v=0;v<N;v++)for(let u=0;u<N;u++){
   const s=suelto[t[v*N+u]];if(!s)continue
   const X=cx+u*PASO,Z=cz+v*PASO,pinar=t[v*N+u]==='P'
   for(let c=0;c<2;c++){
     const cuantos=s[c]*(c?Math.max(.6,ralo):ralo),n=Math.floor(cuantos+azar(X,Z,c+1))
     for(let q=0;q<n;q++){
       const x=X+PASO*azar(X+q,Z,c+3),z=Z+PASO*azar(X,Z+q,c+5),a=azar(x,z)
       // Los cipreses se leyeron también como pinos: junto a su hilera no van.
       if(c&&cipreses.some(p=>Math.hypot(p.x-x,p.z-z)<7))continue
       if(c)plantas.push(planta(x,z,'pine',(pinar?2.1:1.6)+1.3*a,(pinar?5.4:3.9)+3.2*azar(x,z,2)))
       else plantas.push(planta(x,z,'scrub',.55+.85*a*a+(ralo<.7?.2:0),.5+.75*azar(x,z,2)))
     }
   }
 }
 // Las filas siguen el mismo compás en toda la ciudad: no se cortan entre casillas.
 for(const {k,q:[giro,fila,pie,r,verde]} of filas){
   const a=giro*Math.PI/180,c=Math.cos(a),s=Math.sin(a),junto=pie*aclaraHuerto,ancho=Math.min(r*Math.min(1.35,Math.sqrt(aclaraHuerto)),2.4)
   const e=[[cx,cz],[cx+LADO,cz],[cx,cz+LADO],[cx+LADO,cz+LADO]],U=e.map(([x,z])=>(x*c+z*s)/fila),V=e.map(([x,z])=>(z*c-x*s)/junto)
   for(let m=Math.ceil(Math.min(...U));m<=Math.max(...U);m++)for(let n=Math.ceil(Math.min(...V));n<=Math.max(...V);n++){
     const w=azar(m,n,giro),p=m*fila+(w-.5)*.35,o=n*junto+(azar(n,m)-.5)*.4,x=p*c-o*s,z=p*s+o*c
     if(tipo(x,z)!==k||w<.03)continue
     plantas.push(planta(x,z,verde?'naranjo':'orchard',ancho*(.88+.24*w),verde?Math.max(1.5,ancho*1.15)+.5*w:Math.max(1.9,ancho*1.5)+.6*w))
   }
 }
 // El color de la tierra va en el lienzo de la casilla, sin coste por cuadro.
 function pinta(ctx,rural=()=>true){
   for(let v=0;v<N;v++)for(let u=0;u<N;u++){
     const k=t[v*N+u];if(k==='.')continue
     const X=cx+(u+.5)*PASO,Z=cz+(v+.5)*PASO
     if(!rural(X,Z))continue
     ctx.fillStyle=tinta[k]||tinta.huerto
     for(const f of [1,.72]){ctx.beginPath();ctx.ellipse(X+(azar(X,Z,1)-.5)*4,Z+(azar(X,Z,2)-.5)*4,10*f,(7.5+2.5*azar(X,Z,3))*f,azar(X,Z,4)*3.1,0,7);ctx.fill()}
   }
 }
 return {tipo,plantas,pinta}
}

// Junto al convento del Desert los árboles ya están medidos uno a uno. Falta el matorral
// alto que cierra el camino por los dos lados, tras metro y medio de hierba.
// Solo en las vías que lo tienen: el camino del convento y la carretera del Desert.
const espeso=new Set([3,4,5,6].flatMap(j=>['-26,'+j,'-25,'+j]))
export const conMatorral=new Set([822687918,1546806267])
export function orla(cx,cz,caminos,small=false){
 const i=Math.round(cx/LADO),j=Math.round(cz/LADO),plantas=[]
 if(!espeso.has(i+','+j))return plantas
 for(const [a,b,medio] of caminos){
   const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/2.1),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
   for(let q=0;q<n;q++)for(const lado of [-1,1])for(let f=0;f<3;f++){
     const p=l*(q+.5)/n,w=azar(a[0]+p*u,a[1]+p*v,f*2+lado)
     // La tercera fila apenas asoma entre las otras dos: basta con menos de la mitad.
     if(w<(small?.55:f===2?.6:.12))continue
     const d=lado*(medio+2.4+f*2.3+1.3*(w-.5)),o=p+(azar(w,q,f)-.5)*1.4,x=a[0]+u*o-v*d,z=a[1]+v*o+u*d
     if(x<cx||x>=cx+LADO||z<cz||z>=cz+LADO)continue
     // La malla entera, solo en la primera fila y de cerca: las de detrás quedan tapadas.
     plantas.push({...planta(x,z,'scrub',.85+.35*f+.4*azar(x,z),1+.35*f+.6*azar(z,x)),cerca:f?.08:.19})
   }
 }
 const tope=small?200:430,cada=plantas.length/tope
 return cada<=1?plantas:plantas.filter((_,n)=>Math.floor(n/cada)!==Math.floor((n-1)/cada))
}
