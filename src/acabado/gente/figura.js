// Esqueleto de 19 huesos y posturas. Todo en ejes de la persona: -z delante,
// y arriba, origen en el suelo. Sin objetos nuevos por cuadro.
export const HUESOS=19
const PADRE=['pelvis','vientre','pecho','cuello','cabeza','brazoI','anteI','manoI','brazoD','anteD','manoD','musloI','piernaI','pieI','puntaI','musloD','piernaD','pieD','puntaD']
const {sin,cos,sqrt,min,max,hypot,PI}=Math
export const sube=(a,b,x)=>{const t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
export const mezcla=(a,b,t)=>a+(b-a)*t

// Matrices de 3×3 por filas dentro de una lista plana.
function euler(o,i,x,y,z){ // Ry·Rx·Rz
 const a=cos(x),b=sin(x),c=cos(y),d=sin(y),e=cos(z),f=sin(z)
 o[i]=c*e+d*b*f;o[i+1]=-c*f+d*b*e;o[i+2]=d*a
 o[i+3]=a*f;o[i+4]=a*e;o[i+5]=-b
 o[i+6]=-d*e+c*b*f;o[i+7]=d*f+c*b*e;o[i+8]=c*a
}
function por(o,i,a,j,b,k){
 const p=b[k],q=b[k+1],r=b[k+2],s=b[k+3],t=b[k+4],u=b[k+5],v=b[k+6],w=b[k+7],x=b[k+8]
 for(let n=0;n<9;n+=3){
   const c=a[j+n],d=a[j+n+1],e=a[j+n+2]
   o[i+n]=c*p+d*s+e*v;o[i+n+1]=c*q+d*t+e*w;o[i+n+2]=c*r+d*u+e*x
 }
}
const unidad=v=>{const l=hypot(v[0],v[1],v[2])||1;v[0]/=l;v[1]/=l;v[2]/=l;return v}
// Base con y=d y z=q quitando a q lo que vaya según d.
function base(o,i,d,q){
 const k=d[0]*q[0]+d[1]*q[1]+d[2]*q[2]
 let x=q[0]-k*d[0],y=q[1]-k*d[1],z=q[2]-k*d[2];const l=hypot(x,y,z)||1;x/=l;y/=l;z/=l
 o[i+1]=d[0];o[i+4]=d[1];o[i+7]=d[2];o[i+2]=x;o[i+5]=y;o[i+8]=z
 o[i]=d[1]*z-d[2]*y;o[i+3]=d[2]*x-d[0]*z;o[i+6]=d[0]*y-d[1]*x
}
const traspuesta=(o,i,a,j)=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++)o[i+r*3+c]=a[j+c*3+r]}

export function esqueleto(juntas){
 const p=PADRE.map(n=>juntas[n]),resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],largo=(a,b)=>hypot(...resta(a,b))
 // Reposo de cada miembro, ya traspuesto: base de destino · reposo = giro.
 const reposo=new Float64Array(HUESOS*9),tmp=new Float64Array(9),eje=Array(HUESOS)
 for(const [a,b] of [[5,p[6]],[6,p[7]],[7,juntas.finI],[8,p[9]],[9,p[10]],[10,juntas.finD],[11,p[12]],[12,p[13]],[15,p[16]],[16,p[17]]]){
   eje[a]=unidad(resta(b,p[a]));base(tmp,0,eje[a],[0,0,-1]);traspuesta(reposo,a*9,tmp,0)
 }
 return {p,reposo,eje,brazo:largo(p[5],p[6]),ante:largo(p[6],p[7]),mano:largo(p[7],juntas.finI),muslo:largo(p[11],p[12]),pierna:largo(p[12],p[13]),
   tobillo:p[13][1],cadera:p[11][1],separa:p[15][0],alto:p[4][1]+.2}
}
// Grosor por zonas: ensancha sin alargar.
export function complexion(e,{tronco=1,barriga=1,miembros=1,cabeza=1,caderas=1}={}){
 const s=new Float64Array(HUESOS*9)
 for(let b=0;b<HUESOS;b++){
   const g=[caderas,barriga,tronco,mezcla(1,tronco,.5),cabeza][b]??miembros,u=b===4||!e.eje[b]?null:e.eje[b]
   for(let r=0;r<3;r++)for(let c=0;c<3;c++)s[b*9+r*3+c]=b===4?(r===c?g:0):u?(r===c?g:0)+(1-g)*u[r]*u[c]:r===c?(r===1&&b<5?1:b>10&&b<19&&!u?mezcla(1,g,.4):g):0
 }
 return s
}

const R=new Float64Array(HUESOS*9),O=new Float64Array(HUESOS*3),L=new Float64Array(9),M=new Float64Array(9)
const d1=[0,0,0],d2=[0,0,0],q1=[0,0,0],v=[0,0,0]
function punto(o,i,b,x,y,z,S){ // junta hija: O[b]+R[b]·S[b]·(x,y,z)
 const s=b*9,a=S[s]*x+S[s+1]*y+S[s+2]*z,c=S[s+3]*x+S[s+4]*y+S[s+5]*z,d=S[s+6]*x+S[s+7]*y+S[s+8]*z
 o[i]=O[b*3]+R[s]*a+R[s+1]*c+R[s+2]*d;o[i+1]=O[b*3+1]+R[s+3]*a+R[s+4]*c+R[s+5]*d;o[i+2]=O[b*3+2]+R[s+6]*a+R[s+7]*c+R[s+8]*d
}
const gira=(o,b,x,y,z)=>{const s=b*9;o[0]=R[s]*x+R[s+1]*y+R[s+2]*z;o[1]=R[s+3]*x+R[s+4]*y+R[s+5]*z;o[2]=R[s+6]*x+R[s+7]*y+R[s+8]*z;return o}
function hueso(e,b,d,q){base(L,0,d,q);por(R,b*9,L,0,e.reposo,b*9)}

// Postura: ángulos en radianes. Adelante es positivo en `inclina`.
export const postura=()=>({x:0,y:0,z:0,pelvis:[0,0,0],vientre:[0,0,0],pecho:[0,0,0],cuello:[0,0,0],cabeza:[0,0,0],
 // brazo: adelante, separa, codo, giro hacia dentro, muñeca, y punto fijo si lo hay
 brazos:[0,1].map(()=>({adelante:0,separa:.12,codo:.25,dentro:.15,muneca:0,vuelta:0,fijo:null,codoHacia:null,dorso:null})),
 pies:[0,1].map(()=>({x:0,y:0,z:0,punta:0,abre:.12,dedos:0,rodilla:null})),sinPies:false})

export function resuelve(e,S,P,sal,desde,raiz){
 const p=e.p
 O[0]=P.x;O[1]=P.y;O[2]=P.z
 euler(R,0,-P.pelvis[0],P.pelvis[1],P.pelvis[2])
 for(const [b,a,g] of [[1,0,P.vientre],[2,1,P.pecho],[3,2,P.cuello],[4,3,P.cabeza]]){
   punto(O,b*3,a,p[b][0]-p[a][0],p[b][1]-p[a][1],p[b][2]-p[a][2],S)
   euler(L,0,-g[0],g[1],g[2]);por(R,b*9,R,a*9,L,0)
 }
 for(let k=0;k<2;k++){
   const s=k?1:-1,b=5+k*3,A=P.brazos[k]
   punto(O,b*3,2,p[b][0]-p[2][0],p[b][1]-p[2][1],p[b][2]-p[2][2],S)
   if(A.fijo){
     // Codo por dos huesos hacia donde apunte codoHacia.
     let x=A.fijo[0]-O[b*3],y=A.fijo[1]-O[b*3+1],z=A.fijo[2]-O[b*3+2]
     const l=hypot(x,y,z)||1,t=min(l,(e.brazo+e.ante)*.9985);x/=l;y/=l;z/=l
     const a=(e.brazo**2+t*t-e.ante**2)/(2*t),h=sqrt(max(0,e.brazo**2-a*a)),c=A.codoHacia||[s*.5,-1,.2]
     const m=c[0]*x+c[1]*y+c[2]*z;v[0]=c[0]-m*x;v[1]=c[1]-m*y;v[2]=c[2]-m*z;unidad(v)
     d1[0]=x*a+v[0]*h;d1[1]=y*a+v[1]*h;d1[2]=z*a+v[2]*h
     d2[0]=x*t-d1[0];d2[1]=y*t-d1[1];d2[2]=z*t-d1[2];unidad(d1);unidad(d2)
     q1[0]=-v[0];q1[1]=-v[1];q1[2]=-v[2]
   }else{
     const f=A.adelante,a=A.separa
     gira(d1,2,s*sin(a),-cos(f)*cos(a),-sin(f)*cos(a))
     // Hacia dónde dobla el codo: delante y algo hacia el cuerpo.
     gira(q1,2,-s*sin(A.dentro),sin(f)*cos(A.dentro),-cos(f)*cos(A.dentro))
     const m=q1[0]*d1[0]+q1[1]*d1[1]+q1[2]*d1[2];for(let i=0;i<3;i++)q1[i]-=m*d1[i];unidad(q1)
     for(let i=0;i<3;i++)d2[i]=cos(A.codo)*d1[i]+sin(A.codo)*q1[i]
   }
   hueso(e,b,d1,q1);punto(O,b*3+3,b,p[b+1][0]-p[b][0],p[b+1][1]-p[b][1],p[b+1][2]-p[b][2],S)
   for(let i=0;i<3;i++)v[i]=q1[i]*cos(A.codo||0)-d1[i]*sin(A.codo||0)
   if(A.fijo){const m=d2[0]*q1[0]+d2[1]*q1[1]+d2[2]*q1[2],n=d2[0]*d1[0]+d2[1]*d1[1]+d2[2]*d1[2];for(let i=0;i<3;i++)v[i]=q1[i]*n-d1[i]*m}
   hueso(e,b+1,d2,v)
   if(A.vuelta){ // medio giro del antebrazo
     const u=e.eje[b+1],c=cos(A.vuelta*.5),n=sin(A.vuelta*.5)
     eje(M,u,c,n);por(R,(b+1)*9,R,(b+1)*9,M,0)
   }
   punto(O,b*3+6,b+1,p[b+2][0]-p[b+1][0],p[b+2][1]-p[b+1][1],p[b+2][2]-p[b+1][2],S)
   if(A.palma){for(let i=0;i<9;i++)R[(b+2)*9+i]=A.palma[i]}
   else{
     for(let i=0;i<9;i++)R[(b+2)*9+i]=R[(b+1)*9+i]
     if(A.vuelta){eje(M,e.eje[b+2],cos(A.vuelta*.5),sin(A.vuelta*.5));por(R,(b+2)*9,R,(b+2)*9,M,0)}
     if(A.muneca){eje(M,[0,0,1],cos(A.muneca*s),sin(A.muneca*s));por(R,(b+2)*9,R,(b+2)*9,M,0)}
   }
 }
 for(let k=0;k<2;k++){
   const s=k?1:-1,b=11+k*4,A=P.pies[k]
   punto(O,b*3,0,p[b][0]-p[0][0],p[b][1]-p[0][1],p[b][2]-p[0][2],S)
   let x=A.x-O[b*3],y=A.y-O[b*3+1],z=A.z-O[b*3+2]
   const l=hypot(x,y,z)||1,t=min(l,(e.muslo+e.pierna)*.9992);x/=l;y/=l;z/=l
   const a=(e.muslo**2+t*t-e.pierna**2)/(2*t),h=sqrt(max(0,e.muslo**2-a*a)),c=A.rodilla||[s*sin(A.abre*.8),0,-1]
   const m=c[0]*x+c[1]*y+c[2]*z;v[0]=c[0]-m*x;v[1]=c[1]-m*y;v[2]=c[2]-m*z;unidad(v)
   d1[0]=x*a+v[0]*h;d1[1]=y*a+v[1]*h;d1[2]=z*a+v[2]*h
   d2[0]=x*t-d1[0];d2[1]=y*t-d1[1];d2[2]=z*t-d1[2];unidad(d1);unidad(d2)
   hueso(e,b,d1,v);punto(O,b*3+3,b,p[b+1][0]-p[b][0],p[b+1][1]-p[b][1],p[b+1][2]-p[b][2],S)
   hueso(e,b+1,d2,v);punto(O,b*3+6,b+1,p[b+2][0]-p[b+1][0],p[b+2][1]-p[b+1][1],p[b+2][2]-p[b+1][2],S)
   euler(R,(b+2)*9,A.punta,-s*A.abre,0)
   punto(O,b*3+9,b+2,p[b+3][0]-p[b+2][0],p[b+3][1]-p[b+2][1],p[b+3][2]-p[b+2][2],S)
   euler(L,0,A.dedos,0,0);por(R,(b+3)*9,R,(b+2)*9,L,0)
 }
 // Matriz final por hueso, en tres filas, ya en el mundo.
 for(let b=0;b<HUESOS;b++){
   por(L,0,R,b*9,S,b*9)
   const [a,c,d]=p[b],i=desde+b*12
   for(let r=0;r<3;r++)M[r]=O[b*3+r]-(L[r*3]*a+L[r*3+1]*c+L[r*3+2]*d)
   for(let r=0;r<3;r++){
     const x=raiz[r*4],y=raiz[r*4+1],z=raiz[r*4+2],j=i+r*4
     sal[j]=x*L[0]+y*L[3]+z*L[6];sal[j+1]=x*L[1]+y*L[4]+z*L[7];sal[j+2]=x*L[2]+y*L[5]+z*L[8]
     sal[j+3]=x*M[0]+y*M[1]+z*M[2]+raiz[r*4+3]
   }
 }
}
function eje(o,u,c,s){
 const [x,y,z]=u,t=1-c
 o[0]=t*x*x+c;o[1]=t*x*y-s*z;o[2]=t*x*z+s*y;o[3]=t*x*y+s*z;o[4]=t*y*y+c;o[5]=t*y*z-s*x;o[6]=t*x*z-s*y;o[7]=t*y*z+s*x;o[8]=t*z*z+c
}
// Posición de una junta tras resolver, en ejes de la persona.
export const junta=(b,o=[0,0,0])=>{o[0]=O[b*3];o[1]=O[b*3+1];o[2]=O[b*3+2];return o}
export function raizDe(o,x,y,z,a,e){ // rumbo a como en el resto del juego
 const c=cos(a)*e,s=sin(a)*e
 o[0]=c;o[1]=0;o[2]=-s;o[3]=x;o[4]=0;o[5]=e;o[6]=0;o[7]=y;o[8]=s;o[9]=0;o[10]=c;o[11]=z;return o
}

// ---------- andar, correr y estar quieto ----------
// Zancada de cada paso en metros según la velocidad.
export const zancada=(v,e)=>(v<2.6?.34+.27*v:.62+.165*v)*e.alto/1.76
const APOYO=.62
// fase: ciclos. f: 0 quieto, 1 en marcha. Los pies apoyados van atrás justo a la
// velocidad del cuerpo: no patinan.
export function andar(e,P,fase,v,f,m){
 const corre=sube(2.4,4.2,v),paso=zancada(v,e),apoyo=mezcla(APOYO,.36,corre),L=2*paso*apoyo,tau=2*PI
 const c=cos(tau*fase),s=sin(tau*fase),tob=e.tobillo,cad=e.p[0][1]
 for(let k=0;k<2;k++){
   const A=P.pies[k],l=k?1:-1;let t=(fase+(k?.5:0))%1;if(t<0)t+=1
   let z,y=0,punta=0,dedos=0
   if(t<apoyo){
     const u=t/apoyo;z=L*(u-.5)
     punta=.32*(1-corre*.8)*(1-sube(0,.16,u))-(.62+.25*corre)*sube(.56,1,u)
     dedos=(.55+.2*corre)*sube(.60,1,u)
   }else{
     const u=(t-apoyo)/(1-apoyo),q=L*(1-apoyo)/apoyo/2 // enlaza la velocidad de despegue y de apoyo
     const h=u*u*(3-2*u);z=L*(.5-h)+q*2*(u*(1-u)*(1-2*u))*.5
     y=(.045+.16*corre)*sin(PI*min(1,u*1.25))*(u<.8?1:1)+.018*sin(PI*u)
     y*=u<.8?1:0;y+=.02*sin(PI*u)
     punta=mezcla(-(.62+.25*corre),.32*(1-corre*.8),sube(.05,.72,u));dedos=.55*(1-sube(0,.3,u))
   }
   // El pie pivota sobre el talón o sobre la punta, no sobre el tobillo.
   const talon=.052,bola=.128,sp=sin(punta),cp=cos(punta)
   let dy,dz
   if(punta>0){dy=talon*sp+tob*cp-tob;dz=talon+tob*sp-talon*cp}
   else{dy=-bola*sp+tob*cp-tob;dz=-bola+tob*sp+bola*cp}
   const an=mezcla(e.separa*1.18,e.separa*.55,sube(.4,1.4,v))
   A.x=l*mezcla(e.separa*1.14,an,f);A.y=tob+(y+dy)*f;A.z=(z+dz)*f+mezcla(m.pieZ[k],0,f);A.punta=punta*f;A.dedos=dedos*f;A.abre=mezcla(m.abre+.08,m.abre*.7,f)
   A.rodilla=null
 }
 const baja=mezcla(.0,.028+.05*corre,f)
 P.x=(.022*(1-corre*.6)*-s)*f+m.peso*(1-f)
 P.y=cad-baja+(.013+.03*corre)*-cos(2*tau*(fase-.03))*f*(corre>.5?-1:1)-.012*(1-f)*Math.abs(m.peso)/.03
 P.z=.0
 const br=(.30+.35*corre)*m.brio*min(1,v/1.15+.1*corre)
 P.pelvis[0]=.03*f+.10*corre*f;P.pelvis[1]=.085*c*f+m.giro*.4*(1-f);P.pelvis[2]=(.045*s)*f-m.peso*2.2*(1-f)
 P.vientre[0]=.01+m.encorva*.4+.03*corre*f;P.vientre[1]=-.06*c*f;P.vientre[2]=-.03*s*f+m.peso*1.5*(1-f)
 P.pecho[0]=-.015+m.encorva*.6+.05*corre*f;P.pecho[1]=-.11*c*f+m.giro*.3*(1-f);P.pecho[2]=-.012*s*f+m.peso*1.1*(1-f)
 P.cuello[0]=m.encorva*-.35;P.cuello[1]=.04*c*f+m.mira[1]*.4;P.cuello[2]=0
 P.cabeza[0]=-m.encorva*.65-.03*f-.12*corre*f+m.mira[0];P.cabeza[1]=.045*c*f+m.mira[1]*.6;P.cabeza[2]=m.mira[2]||0
 for(let k=0;k<2;k++){
   const A=P.brazos[k],w=(k?c:-c)
   A.fijo=null;A.palma=null;A.vuelta=.35;A.muneca=.06
   A.adelante=mezcla(.03,br*w-.02+.05*corre,f);A.separa=mezcla(.115,.10,f)+m.abreBrazo;A.dentro=mezcla(.35,.18+.35*corre,f)
   A.codo=mezcla(.20,.24+max(0,w)*.28*m.brio+1.15*corre,f)
 }
}
