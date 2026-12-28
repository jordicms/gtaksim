import {dist,move,yaw} from '../../geo.js'
import {box,seto,tube} from '../../art.js'
import {marcasLote} from '../marcas.js'
import {dibujaGlorietas} from '../glorieta.js'
import {roadArrow,roadStop,roadCycle} from '../markings.js'
import {ribbon} from '../../ribbon.js'
import {lateral,aquarama,frares,urbana,mar,tren,salida,ramal,bici,pasillo,vents,
 vuelta,ida,sufera,nacional,jaume,ramales,glorietas,ensanches,explanada} from './secciones.js'
import {detenciones,cedas} from './calle.js'
import {redondea} from './trazas.js'

const blanco='#f4f1e4',verde='#5f9a72',gris='#8d9092'
export function dibuja(view){
 const {viario:v,asphalt,paint,strip,paving,gravel,height,batch,plants}=view
 const run=id=>v.runs.get(id)
 if(!run(frares))return
 marcasLote(view)
 firme({run,asphalt,height})
 dibujaGlorietas(glorietas,view)
 setoCentral(glorietas[0],{height,batch})
 const linea=(p,q,w=.12,c=blanco,h=.041)=>strip(paint,p,q,w,0,h,c)
 const alto=roadStop(linea),flecha=roadArrow(linea),cicla=roadCycle(linea)
 // Un trazo por intervalo. No cruza las cebras ni las bocas indicadas.
 function marca(id,d,{w=.12,trazo=0,paso=2.4,a,b,corta=0,fuera}={}){
   const r=run(id),[lo,hi]=a===undefined?[0,r.length]:[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   const p=s=>r.at(s,typeof d==='function'?d(s):d)
   for(let s=lo;s<hi-.05;s+=paso){
     const e=Math.min(hi,s+(trazo||paso)),m=(s+e)/2
     if(fuera?.(p(m)))continue
     if(r.marks.some(t=>Math.abs(t.s-m)<2.3+(e-s)/2))continue
     if(corta&&r.openings.some(o=>(!o.k||o.k===corta)&&m>o.lo&&m<o.hi))continue
     linea(p(s),p(e),w)
   }
 }

 // V14–16. N-340: eje discontinuo y borde a 3,6 m, arcén por fuera.
 const [ante,surtidor,tras]=nacional,corta={w:.3,trazo:1,paso:2}
 for(const id of nacional.slice(3)){
   marca(id,0,{trazo:3.4,paso:8.6})
   for(const k of [-1,1])marca(id,k*3.6,{w:.15})
 }
 // Ante la gasolinera hay cuatro carriles. El de levante se cierra en Z 945 y
 // el de poniente sirve de entrada y de salida.
 for(const id of [ante,surtidor,tras])marca(id,0,{w:.15})
 marca(ante,3.6,{w:.15,a:861,b:880});marca(ante,3.4,{...corta,a:880,b:911.4})
 marca(ante,-3.9,{...corta,a:861,b:911.4});marca(ante,-7.7,{w:.15,a:861,b:895});marca(ante,-7.2,{w:.15,a:895,b:911.4})
 marca(ante,7.1,{w:.15,a:861,b:869})
 marca(surtidor,-3.9,corta);marca(surtidor,3.4,corta);marca(surtidor,-6.2,{w:.15});marca(surtidor,6.2,{w:.15})
 const cierre=run(tras)
 linea(cierre.at(0,-6.1),cierre.at(cierre.chain(945),-3.8),.15)
 marca(tras,-3.7,{w:.15,a:945,b:968.8});marca(tras,3.4,corta);marca(tras,6.2,{w:.15,a:930.9,b:940})

 // V1–5. Prolongación del lateral de D1. El eje se borra junto a la T.
 marca(lateral,0,{a:848,b:720})
 for(const k of [-1,1])marca(lateral,k*3.42,{a:862,b:720})
 // V6–11. Dos rayas de borde y ninguna central.
 for(const k of [-1,1])marca(aquarama,k*2.46,{a:1080,b:884,corta:k})
 // V24–28. Discontinua hasta los locales y continua hacia el cruce.
 marca(frares,0,{a:-1050,b:-812,trazo:2.4,paso:6.2})
 marca(frares,0,{a:-812,b:-719})
 marca(frares,-3.47,{a:-1052,b:-719})
 marca(frares,3.47,{a:-1044,b:-850,corta:1})
 marca(frares,3.47,{a:-782,b:-719,corta:1})
 // Ante la explanada de la nave el borde norte va a trazos.
 marca(frares,3.47,{a:-850,b:-782,trazo:1.8,paso:3.6})
 // V28. Dos pares de bandas de aviso en el carril que llega al cruce.
 const f=run(frares)
 for(const x of [-752.4,-751.2,-744.9,-743.7]){
   const s=f.chain(x)
   linea(f.at(s,-3.2),f.at(s,-.2),.4)
 }
 // V31. Línea discontinua del lado del campo y raya continua con la bici.
 const t=run(tren)
 marca(tren,2.05,{a:1080,b:978,trazo:1.8,paso:3.8})
 // V34. Los bordes de las dos salidas se juntan en la punta de la isleta.
 const larga=run(salida),corto=run(ramal)
 let antes
 for(let z=910.4;z>903.4;z-=.7){
   const p=larga.at(larga.chain(z),2.15),h=corto.project(...p)
   if(h.offset>-1.95)continue
   const q=corto.at(h.s,-2.05)
   if(antes){linea(antes[0],p,.13);linea(antes[1],q,.13)}
   antes=[p,q]
 }
 treinta(larga,larga.chain(926.5),linea)

 // V35–43. Tramo urbano, mediana y su nariz.
 marca(urbana,0,{a:-690,b:-496,trazo:2.4,paso:6})
 const u=run(urbana),na=run(vuelta),ni=run(ida)
 for(let i=0;i<4;i++)linea(na.at(na.length-4.6-i*1.5,-1.9),ni.at(4.6+i*1.5,-1.95),.3)
 linea(u.at(4.4,-3),u.at(4.4,-.1),.3)
 mediana({v,run,strip,paving,gravel,height,batch,plants})
 // V37–38. Bordes junto a los muros y rejilla antes del ceda.
 for(const k of [-1,1])marca(vents,k*1.5,{a:900,b:962})
 const q=run(vents)
 for(let i=0;i<9;i++)linea(q.at(q.chain(962.4)+i*.07,-1.5),q.at(q.chain(962.4)+i*.07,1.5),.034,i%2?'#33383a':'#7e8482',.03)

 // V47–49. Doble línea continua hasta las cebras.
 for(const id of jaume)for(const k of [-1,1])marca(id,k*.13,{w:.1})
 // El borde de un ramal no sigue por dentro del otro ni de la avenida.
 const ocupada=id=>([x,z])=>[...jaume,...ramales].some(o=>{
   if(o===id)return false
   const t=run(o),h=t.project(x,z)
   return h.s>0&&h.s<t.length&&Math.abs(h.offset)<t.w/2+.1
 })||Math.hypot(x-glorietas[0].c[0],z-glorietas[0].c[1])<glorietas[0].fuera
 for(const id of ramales)for(const k of [-1,1])marca(id,k*1.82,{w:.11,paso:.8,fuera:ocupada(id)})
 // V52–64. Mordedura junto a Sufera, amarillos de los vados y contenedores.
 const m=run(mar),amarillo='#dcae45'
 for(let i=0;i<4;i++){const s=m.chain(-385.2+1.05*i+4.2);linea(m.at(s,2.05),m.at(s+.75,3.5),.16)}
 for(const [a,b,d] of [[-350,-338,2.1],[-331,-318,2.1],[-307.5,-298.5,2.1],[-230.5,-216.5,-1.6]])
   marca(mar,d,{a,b,trazo:.8,paso:1.5,w:.12})
 for(const [a,b] of [[-337.4,-331.6]])for(let x=a;x<b;x+=1.2)
   linea(m.at(m.chain(x),2.12),m.at(m.chain(Math.min(b,x+1.2)),2.12),.13,amarillo)

 for(const [id,n] of detenciones){
   const r=run(id),s=r.chain(n)
   const [a,b]=id===frares?[.1,3.5]:id===mar?[-1.35,1.85]:id===tren?[-1.3,1.95]:[-1.75,1.75]
   linea(r.at(s,a),r.at(s,b),.35)
   alto(r.at(s-2.4,(a+b)/2),r.angle(s),.9)
 }
 for(const [id,n] of cedas){
   const r=run(id),s=r.chain(n)
   for(let d=-r.w/2+.45;d<r.w/2-.2;d+=.72){
     linea(r.at(s-.55,d),r.at(s,d-.24),.12)
     linea(r.at(s-.55,d),r.at(s,d+.24),.12)
   }
 }
 for(const [id,n,d,giro=0] of [[tren,966,.55],[salida,921,0],[sufera,1047.5,0,1],
   [mar,-360,.25],[mar,-262,.25],[vuelta,-458,0],[ida,-440,0],[469217222,921,1.8],[469217222,921,-1.8],[24004567,864,1.7],[24004567,864,5.2],[24004567,864,-2],[24004567,864,-5.8]]){
   const r=run(id),s=r.chain(n)
   flecha(r.at(s,d),r.angle(s)+(d<0?Math.PI:0),giro,.95)
 }
 cicleta({v,view,linea,cicla,flecha,alto,t})
 // V70–72. Pasillo entre los dos muros, de lindero a lindero.
 const p=v.footpaths.get(pasillo)
 if(p)for(let i=1;i<p.length;i++){
   // Empieza detrás de la acera de Ferrandis, que pinta terrersRoad.js.
   const a=p[i-1][0]<-125.4?[-125.4,p[i-1][1]]:p[i-1]
   strip(paving,a,p[i],1.55,0,.02,'#d9cbb2',.3)
 }
}

// Firme de los ensanches en las vías sin acera, que publicSurfaces no
// pinta, y cuñas para que ningún cambio de anchura quede en escalón.
function firme({run,asphalt,height}){
 const en=([x,z],h=.006)=>[x,height(x,z)+h,z]
 function franja(id,k,a,da,b,db){
   const r=run(id),[lo,hi]=[r.chain(a),r.chain(b)],n=Math.max(1,Math.ceil(Math.abs(hi-lo)/2.4))
   const p=(i,f)=>{const t=i/n;return en(r.at(lo+(hi-lo)*t,k*(r.w/2+(da+(db-da)*t)*f)))}
   for(let i=0;i<n;i++)asphalt.quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),'#ffffff')
 }
 for(const [id,k,a,b,m] of ensanches)
   if([tren,explanada,...nacional].includes(id))franja(id,k,a,m,b,m)
 franja(tren,1,978,3,973,1.5)
 franja(tren,1,972,1.5,966,.25)
 franja(214434074,1,930.9,1.8,941,0);franja(214434074,-1,943,.7,949,0)
 for(const k of [-1,1]){
   franja(explanada,k,-1017,.85,-1012,0)
   franja(aquarama,k,874,.82,884,0)
 }
 // Junta de los tres tramos de la Nacional.
 for(const [i,o] of [[24004567,469217222],[469217222,214434074]]){
   const a=run(i),b=run(o),g=a.length
   asphalt.quad(en(a.at(g-.5,-5.8),.005),en(b.at(.5,-5.8),.005),en(b.at(.5,o===214434074?7.55:5.8),.005),en(a.at(g-.5,o===214434074?7.55:5.8),.005),'#ffffff')
 }
}

// Seto recortado del centro de la glorieta de Jaume I.
// El dado de ficus recortados de Jaume I: una sola copa cuadrada de tres metros
// y medio, sobre una treintena de troncos blanqueados. En el aire se ve en rombo
// respecto a la avenida. Medido sobre la foto, a ojo.
function setoCentral({c},{height,batch}){
 const lado=11.4,giro=.86,y=height(...c)+.13,u=[Math.cos(giro),Math.sin(giro)],en=(a,b)=>[c[0]+u[0]*a-u[1]*b,c[1]+u[1]*a+u[0]*b]
 batch.add(seto,'#3f5c2b',c[0],y+3.85,c[1],lado,3.5,lado,-giro)
 batch.add(box,'#6a4f39',c[0],y+.02,c[1],lado-1.2,.05,lado-1.2,-giro)
 for(let i=0;i<6;i++)for(let j=0;j<5;j++){
   // Cada tronco se ladea un poco: están plantados a ojo.
   const s=i*5+j,[x,z]=en((i-2.5)*1.9+.28*Math.sin(s*2.3),(j-2)*2.25+.28*Math.cos(s*1.7))
   batch.add(tube,s%3?'#d9d4c8':'#c4bdae',x,y+1.12,z,.13,2.3,.13,s,.05+.05*Math.sin(s*3.1))
 }
}

// Verde en el cruce y asfalto gris, sin eje, en el tramo recto. V29–34.
function cicleta({v,view,linea,cicla,flecha,alto}){
 const {strip,paint}=view,camino=v.footpaths.get(bici)
 if(!camino)return
 const p=redondea(camino),tramos=[]
 for(let i=1;i<p.length;i++){
   const l=dist(p[i-1],p[i])
   if(l>.02)tramos.push([p[i-1],p[i],l,yaw(p[i-1],p[i])])
 }
 const eje=[]
 for(const [a,,l,g] of tramos)for(let s=0,n=Math.ceil(l/1.2);s<n;s++)eje.push(move(a,g,l*s/n))
 eje.push(p.at(-1))
 ribbon(eje,3,99,(q,i)=>{
   const [x,z]=eje[i],recto=z>=986,color=recto?gris:verde
   const en=(s,d,h)=>{const [a,b]=q(s,d);return [a,view.height(a,b)+h,b]}
   const banda=(a,b,h,c)=>paint.quad(en(0,a,h),en(1,a,h),en(1,b,h),en(0,b,h),c)
   banda(-1,1,.031,color)
   // En la calzada de Frares no hay borde continuo, solo cuadros.
   const cruza=Math.abs(v.runs.get(224867479).project(x,z).offset)<3.65&&x>-712&&x<-704
   if(!cruza||i%2)for(const k of [-1,1])banda(k*.94,k*1.0,.044,blanco)
   if(!recto&&i%3===0)banda(-.026,.026,.044,blanco)
 })
 for(const [z,ida] of [[1050,1],[1010,1],[975.5,1],[926.6,1]]){
   let k=0
   for(let i=1;i<eje.length;i++)if(Math.abs(eje[i][1]-z)<Math.abs(eje[k][1]-z))k=i
   const g=yaw(eje[Math.max(0,k-1)],eje[Math.min(eje.length-1,k+1)])
   cicla(move(eje[k],g,0,.75),g,.05)
   for(const lado of [-1,1])flecha(move(eje[k],g,1.7*lado,.72*lado),g+(lado<0?Math.PI:0),0,.45,.05)
 }
 // Detención propia antes de Frares a cada lado, distinta de la del coche.
 for(const [x,z,d] of [[-710,948.2,1],[-709.35,938.6,-1]]){
   let k=1
   for(let i=1;i<eje.length;i++)if(dist(eje[i],[x,z])<dist(eje[k],[x,z]))k=i
   const g=yaw(eje[k-1],eje[k])
   const [a,b]=d>0?[-1.4,-.08]:[.08,1.4]
   linea(move(eje[k],g,0,a),move(eje[k],g,0,b),.2,blanco,.05)
   alto(move(eje[k],g,d*1.1,(a+b)/2),g+(d>0?Math.PI:0),.42,.05)
 }
}

// V34. Marca de velocidad sobre el firme.
function treinta(r,s,linea){
 const g=[[[0,1],[1,1],[1,.5],[.3,.5],[1,.5],[1,0],[0,0]],[[0,0],[0,1],[1,1],[1,0],[0,0]]]
 g.forEach((n,i)=>{
   const q=([x,z])=>r.at(s+(z-.5)*1.9,(i-.5)*.95+(x-.5)*.6)
   for(let j=1;j<n.length;j++)linea(q(n[j-1]),q(n[j]),.14)
 })
}

// Tierra y seto entre los dos sentidos de Frares, con el paso adoquinado.
function mediana({run,strip,paving,gravel,height,batch,plants}){
 const a=run(vuelta),b=run(ida)
 const norte=x=>a.at(a.chain(x),-2.86),sur=x=>b.at(b.chain(x),-2.86)
 const en=([x,z],h)=>[x,height(x,z)+h,z]
 for(let x=-463;x<-428;x+=1.75){
   const y=Math.min(-428,x+1.75),paso=y>-448.9&&x<-444.8
   const [p,q,r,s]=[norte(x),norte(y),sur(y),sur(x)]
   ;(paso?paving:gravel).quad(...[p,s,r,q].map(t=>en(t,paso?.024:.075)),paso?'#d6c8b0':'#a39a6e')
 }
 for(let x=-461;x<-430;x+=1.5){
   if(Math.abs(x+446.8)<3.6)continue
   const [p,q]=[norte(x),sur(x)],c=[(p[0]+q[0])/2,(p[1]+q[1])/2]
   batch.add(plants.Seto,'#7f9a5a',c[0],height(...c)+.3,c[1],1.2,.55,.9,x)
 }
}
