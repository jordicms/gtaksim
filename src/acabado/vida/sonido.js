import {random} from '../../geo.js'

const {sin,PI,hypot,exp,min,max,floor}=Math
export const campanario=[-940.5,-246.6]
const vocales=[[730,1090],[530,1840],[390,1990],[570,840],[440,1020]]

// Murmullo de conversación sin palabras: varias voces con sílabas al azar.
// Se calcula una vez y se repite; los extremos se funden para que no salte.
export function murmullo(hz=8000,segundos=4.5,voces=6){
 const n=floor(hz*segundos),cola=floor(hz*.4),d=new Float32Array(n+cola),r=random(5150)
 for(let v=0;v<voces;v++){
   const base=v%2?185+r()*45:98+r()*35
   for(let i=floor(r()*hz*.5);i<d.length;){
     const largo=floor(hz*(.09+r()*.16)),[f1,f2]=vocales[floor(r()*5)],f=base*(.9+r()*.25),fuerza=.4+r()*.6
     const w=[]
     for(let h=1;h*f<2600&&h<13;h++)w.push([h*f*2*PI/hz,(exp(-(((h*f-f1)/170)**2))+.5*exp(-(((h*f-f2)/230)**2))+.05)*fuerza])
     for(let k=0;k<largo&&i+k<d.length;k++){
       const e=sin(PI*k/largo);let y=0
       for(const [q,g] of w)y+=sin(k*q)*g
       d[i+k]+=y*e*e
     }
     i+=largo+floor(hz*(r()<.16?.35+r()*.8:.015+r()*.05))
   }
 }
 for(let k=0;k<cola;k++){const u=k/cola;d[k]=d[k]*u+d[n+k]*(1-u)}
 const out=d.slice(0,n);let tope=0
 for(const y of out)tope=max(tope,Math.abs(y))
 return out.map(y=>y/tope)
}
// Cuánto se oye la terraza en p y por qué lado.
export function reparto(p,lado,sitios){
 let nivel=0,pan=0
 for(const [x,z] of sitios){
   const dx=x-p[0],dz=z-p[1],d=hypot(dx,dz)
   if(d>45)continue
   const g=1/(1+(d/5)**2);nivel+=g;pan+=g*(dx*lado[0]+dz*lado[1])/max(4,d)
 }
 return [min(1,nivel),nivel?max(-.85,min(.85,pan/nivel)):0]
}
export const campanadas=(antes,ahora)=>{
 const h=floor(ahora/60)%24
 return floor(antes/60)!==floor(ahora/60)&&(ahora-antes+10080)%10080<5&&h>=8&&h<=22?(h%12||12):0
}

export function sonidoCalle(ctx,terrazas){
 const general=ctx.createGain(),r=random(77);general.gain.value=0;general.connect(ctx.destination)
 const datos=murmullo(),b=ctx.createBuffer(1,datos.length,8000);b.copyToChannel(datos,0)
 const ruido=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),q=ruido.getChannelData(0)
 for(let i=0;i<q.length;i++)q[i]=r()*2-1
 const panel=v=>{const p=ctx.createStereoPanner();p.pan.value=v;p.connect(general);return p}
 function bucle(buffer,tipo,f,Q,destino,ritmo=1){
   const s=ctx.createBufferSource(),filtro=ctx.createBiquadFilter(),g=ctx.createGain()
   s.buffer=buffer;s.loop=true;s.playbackRate.value=ritmo;filtro.type=tipo;filtro.frequency.value=f;filtro.Q.value=Q;g.gain.value=0
   s.connect(filtro).connect(g).connect(destino);s.start(0,r()*buffer.duration);return g
 }
 const mesa=panel(0),charla=bucle(b,'lowpass',2300,.4,mesa),charla2=bucle(b,'lowpass',1900,.4,mesa,.91)
 const aire=bucle(ruido,'lowpass',240,.3,general),chicharra=bucle(ruido,'bandpass',6100,3.2,general)
 // El chirrido de la cigarra es un ruido agudo que tiembla.
 const temblor=ctx.createOscillator(),hondo=ctx.createGain(),valvula=ctx.createGain()
 chicharra.disconnect();valvula.gain.value=.5;hondo.gain.value=.5;temblor.frequency.value=43;temblor.connect(hondo).connect(valvula.gain);temblor.start()
 chicharra.connect(valvula).connect(general)
 function nota(t,f0,f1,dura,nivel,pan,tipo='sine'){
   const o=ctx.createOscillator(),g=ctx.createGain(),p=panel(pan)
   o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dura)
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(nivel,t+min(.012,dura/4));g.gain.exponentialRampToValueAtTime(.0001,t+dura)
   o.connect(g).connect(p);o.start(t);o.stop(t+dura+.03);o.onended=()=>p.disconnect()
 }
 let turno=0,gorrion=1,vencejo=4,grillo=1,vaso=3,hora
 return {
   aleteo(n){
     const t=ctx.currentTime
     for(let k=0;k<min(5,n)*4;k++){
       const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),a=t+k*.034+r()*.02
       s.buffer=ruido;f.type='bandpass';f.frequency.value=900+r()*700;f.Q.value=.8
       g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(.075*exp(-k/12),a+.008);g.gain.exponentialRampToValueAtTime(.0001,a+.045)
       s.connect(f).connect(g).connect(general);s.start(a,r());s.stop(a+.06)
     }
   },
   actualizar(s,camara,lado,activo,peso){
     const t=ctx.currentTime
     if(t<turno)return
     turno=t+.1
     const {h,light}=s.rhythm,dentro=!!s.room||!!s.flight,vol=activo&&!dentro?peso:0
     general.gain.setTargetAtTime(vol*2.1,t,.35)
     const antes=hora??s.time;hora=s.time
     if(!vol)return
     const p=[camara.x,camara.z],[nivel,pan]=reparto(p,lado,terrazas)
     const gente=h>=9||h<1?h<11||h>=23||h<1?.5:1:0
     charla.gain.setTargetAtTime(nivel*gente*.12,t,.3);charla2.gain.setTargetAtTime(nivel*gente*.085,t,.3);mesa.pan.setTargetAtTime(pan,t,.2)
     aire.gain.setTargetAtTime(.035,t,.5)
     chicharra.gain.setTargetAtTime(h>11&&h<20.5?.0065*(.75+.25*sin(t*.35)):0,t,1.2)
     if((vaso-=.1)<0){vaso=1.2+r()*4;if(nivel*gente>.12)for(const f of [3150,4870])nota(t+r()*.03,f*(.94+r()*.12),f*.93,.16,.018*nivel,pan)}
     if(light>.2&&(gorrion-=.1)<0){
       gorrion=1.1+r()*4;const lugar=r()*1.6-.8,n=1+floor(r()*4),g=.009+r()*.014
       for(let k=0;k<n;k++)nota(t+k*(.13+r()*.06),3900+r()*900,2900+r()*700,.07,g,lugar)
     }
     if(light>.35&&(vencejo-=.1)<0){
       vencejo=5+r()*11;const a=r()*1.8-.9
       for(let k=0;k<15;k++)nota(t+k*.036,6100-k*45+r()*250,5300-k*35,.032,.0095*sin(PI*(k+1)/17),max(-1,min(1,a+(r()-.5)*.1)),'triangle')
     }
     if(light<.12&&(grillo-=.1)<0){grillo=.55+r()*.5;for(let k=0;k<3;k++)nota(t+k*.045,4350,4300,.03,.008,-.5+.9*floor(r()*2))}
     const golpes=campanadas(antes,s.time)
     if(golpes){
       const dx=campanario[0]-p[0],dz=campanario[1]-p[1],d=hypot(dx,dz),g=.05/(1+(d/70)**2),lugar=max(-.8,min(.8,(dx*lado[0]+dz*lado[1])/max(20,d)))
       for(let k=0;k<golpes;k++)for(const [m,a,dura] of [[.5,.5,3.2],[1,1,2.6],[1.19,.6,1.9],[1.5,.35,1.4],[2,.5,1.1],[2.74,.22,.6]])nota(t+.1+k*1.7,392*m,391.4*m,dura,g*a,lugar)
     }
   }}
}
