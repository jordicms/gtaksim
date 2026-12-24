import {segment} from '../geo.js'

// Segundo contorno, metido hacia dentro. Entre los dos, cada punto sabe lo que
// le falta para la pared y el sombreador puede dibujar el vaso sin construirlo.
// Si la forma es estrecha o rara se prueba con menos y, al final, sin paredes.
export function contornoInterior(p,sentido){
 const n=p.length
 const fuera=p.map(([x,z],i)=>{const q=p[(i+1)%n],l=Math.hypot(q[0]-x,q[1]-z);return [(q[1]-z)*sentido/l,(x-q[0])*sentido/l]})
 for(const k of [1.5,.9,.45]){
   const q=p.map(([x,z],i)=>{
     const a=fuera[i],b=fuera[(i+n-1)%n],m=k/Math.max(.4,1+a[0]*b[0]+a[1]*b[1])
     return [x-m*(a[0]+b[0]),z-m*(a[1]+b[1])]
   })
   const vale=q.every(([x,z],i)=>{
     const j=(i+1)%n,u=q[j]
     if((u[0]-x)*(p[j][0]-p[i][0])+(u[1]-z)*(p[j][1]-p[i][1])<=0)return false
     for(let e=0;e<n;e++)if(segment(x,z,p[e],p[(e+1)%n]).d<k*.8)return false
     return true
   })
   if(vale)return {q,k}
 }
}
const superficie=p=>Math.abs(p.reduce((t,a,i)=>{const b=p[(i+1)%p.length];return t+a[0]*b[1]-a[1]*b[0]},0)/2)
const gresites=['#7fc4d2','#8fd0da','#6fb4cc','#a3d6d8','#78bcc4','#86c6dc']
// Tono del gresite y si lleva focos: los tienen las comunitarias y los hoteles.
export function vaso(p){
 const seña=Math.abs(Math.round(p[0][0]*7+p[0][1]*13))
 return {tono:gresites[seña%gresites.length],focos:superficie(p)>95||seña%4===0?10:0}
}

// Agua, pared y fondo en una sola cara. Se sigue el rayo dentro del agua hasta
// que da con el gresite; nada de dibujar el vaso ni la ciudad otra vez.
export const aguaGLSL=sencillo=>`
 bool focosP=faltaP>5.;
 float quedaP=focosP?faltaP-10.:faltaP;
 vec3 ojo=normalize(cameraPosition-basin.xyz);
 vec4 ondaA=texture2D(poolWaves,basin.xz*.21+vec2(.018,-.015)*poolTime);
 ${sencillo?'vec4 ondaB=ondaA;':'vec4 ondaB=texture2D(poolWaves,basin.zx*.093-vec2(.013,.009)*poolTime);'}
 vec3 waterNormal=normalize(vec3((ondaA.x+ondaB.y-1.)*.13,1.,(ondaA.y+ondaB.x-1.)*.13));
 float foam=0.,lejosP=length(vViewPosition);
 bool olasP=basin.w< -1.5;
 if(olasP){
   float bank=-2.-basin.w;
   float phase=(basin.x+987.+(basin.z-1132.)*.13)*.554+poolTime*1.72;
   float pulse=.5+.5*cos(phase);
   waterNormal=normalize(waterNormal+vec3(1.,0.,.13)*(.127*bank*pulse*sin(phase)));
   foam=smoothstep(.77,1.08,pulse+(ondaA.x-.5)*.34)*bank*(.4+.9*ondaA.a);
 }
 vec3 rayo=refract(-ojo,waterNormal,.75);
 float hastaP=1.4/max(.2,-rayo.y);
 vec2 dentroP=vec2(0.);
 bool paredP=false;
 if(!olasP&&lejosP<140.){
   vec2 ax=dFdx(basin.xz),ay=dFdy(basin.xz);
   float dx=dFdx(quedaP),dy=dFdy(quedaP),det=ax.x*ay.y-ax.y*ay.x;
   if(abs(det)>1e-9)dentroP=vec2(dx*ay.y-dy*ax.y,dy*ax.x-dx*ay.x)/det;
   float acerca=-dot(rayo.xz,dentroP);
   if(acerca>.02&&quedaP/acerca<hastaP){hastaP=quedaP/acerca;paredP=true;}
 }
 vec3 tocaP=basin.xyz+rayo*hastaP;
 float hondoP=-rayo.y*hastaP;
 vec2 piezaP=(paredP?vec2(dot(tocaP.xz,vec2(-dentroP.y,dentroP.x)),hondoP):tocaP.xz)*40.;
 float cercaP=1.-smoothstep(3.,13.,lejosP);
 vec2 celdaP=floor(piezaP);
 float azarP=fract(sin(dot(celdaP,vec2(12.99,78.23)))*43758.5);
 vec2 juntaP=abs(fract(piezaP)-.5),laminaP=abs(fract(piezaP/13.)-.5);
 vec3 gresite=diffuseColor.rgb*(1.+cercaP*((azarP-.5)*.34-.2*smoothstep(.41,.48,max(juntaP.x,juntaP.y))));
 gresite*=1.-.07*smoothstep(.478,.496,max(laminaP.x,laminaP.y))*(1.-smoothstep(12.,40.,lejosP));
 gresite*=paredP?.8+.2*smoothstep(0.,.5,1.4-hondoP):.9+.1*smoothstep(0.,.6,quedaP);
 // Una cenefa más oscura a ras de agua.
 if(paredP)gresite*=mix(vec3(.42,.6,.78),vec3(1.),smoothstep(.13,.16,hondoP));
 float redP=${sencillo?'ondaA.a':'texture2D(poolWaves,tocaP.xz*.31+vec2(-.011,.017)*poolTime+(ondaA.xy-.5)*.06).a'};
 gresite*=.84+.72*redP*redP*(1.-smoothstep(25.,70.,lejosP));
 vec3 pasoP=exp(-(hastaP+.35)*vec3(.4,.055,.035));
 diffuseColor.rgb=gresite*pasoP+vec3(.004,.15,.2)*(1.-pasoP);
 float caraA=clamp(dot(waterNormal,ojo),0.,1.);
 float fresnel=.02+.98*pow(1.-caraA,5.);
 vec3 rebote=reflect(-ojo,waterNormal);
 float solP=max(0.,dot(rebote,poolLight));
 // El reflejo no pasa por la luz de la escena: es cielo, no gresite.
 reflejoP=mix(poolSky,poolTop,pow(clamp(rebote.y,0.,1.),.53))*fresnel*.92+poolSun*poolDay*(pow(solP,420.)*2.6+pow(solP,60.)*.12);
 // Focos bajo el agua al caer la tarde.
 if(!olasP&&focosP)reflejoP+=diffuseColor.rgb*vec3(.62,.94,1.)*(1.-smoothstep(.12,.55,poolDay))*(paredP?.8:.3+.5*exp(-quedaP*1.5));
 diffuseColor.rgb*=1.-fresnel;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.95,.97),min(.8,foam));
`
