import {move} from '../geo.js'
import {bike,edge,extra,opening,outer,rise,tiled} from './curbs.js'
import {stationSquare} from './station.js'
import {cornerSurfaces} from './junctions.js'
import {pintada,pintaMediana} from './mediana.js'
import {recorte} from './recorte.js'
import {enLadera,dobla,trozos} from './doblez.js'

// Keep junctions, changes in section and both edges of each ramp as
// explicit vertices. Do not interpolate a vertical kerb across a driveway.
function breaks(r){
 const cuts=[...r.stations]
 for(const {lo,hi} of r.openings)cuts.push(lo-.7,lo,hi,hi+.7)
 for(const {lo,hi} of r.bays)cuts.push(lo-.78,lo,hi,hi+.78)
 for(const {lo,hi} of r.wides||[])cuts.push(lo,hi)
 for(const {s,width} of r.cuts)for(const k of [-1,1])cuts.push(s+k*width/2,s+k*(width/2+.88))
 if(r.id===467794289)cuts.push(12,31)
 if(r.kind==='corte')cuts.push(59.67)
 if(r.kind==='head')cuts.push(8,26,31.5,37)
 if(r.kind==='moll')cuts.push(4,17,r.length-15)
 for(let s=2.8;s<r.length;s+=2.8)cuts.push(s)
 return [...new Set(cuts.filter(s=>s>=0&&s<=r.length))].sort((a,b)=>a-b)
}

// `red`, el viario entero: lo que pisa la calzada de otra calle se recorta (recorte.js).
export function publicSurfaces({viario,red,map,asphalt,paving,paint,gravel,height,strip}){
 const ground=([x,z],h)=>[x,height(x,z)+h,z]
 const dot=(layer,p,r,y,color,n=12)=>{
   const at=i=>ground(move(p,i*2*Math.PI/n,r),y)
   for(let j=0;j<n;j++)layer.tri(ground(p,y),at(j),at(j+1),color)
 }
 for(const r of viario.runs.values()){
   // Un viaducto entre muros lleva la sección normal a su propia cota.
   if(r.deck&&!r.viaducto)continue
   const alto=r.viaducto?r.deck:height
   const {w,at,kind,length}=r,half=w/2,ladera=!r.deck&&kind!=='alameda'&&enLadera(r,alto),steps=ladera?dobla(breaks(r),r,alto,half):breaks(r)
   const high=kind==='high',gran=kind==='gran',old=kind==='tomas',shared=tiled(r)
   const rosy=kind==='b1-adoquin',concrete=kind==='concrete'||kind==='b1-hormigon'
   const lane=shared?paving:concrete?gravel:asphalt
   const color=rosy?'#d9b8ab':shared?'#bbbec2':concrete?r.ground??'#bab7ae':kind==='lane'?'#e1e2dd':'#ffffff'
   const tile=r.tiles?.color??(old?'#f4e3cd':rosy?'#e6cbbf':shared?'#e7b5a2':kind==='corte'?'#f6efe3':gran?'#e3dbca':
     high?'#eecfae':kind==='low'?'#d8dce2':'#dfdcd6')
   const q=(s,d,y)=>{const [x,z]=at(s,d);return [x,alto(x,z)+y,z]}
   const band=(layer,a,b,d,e,h,c)=>layer.quad(q(a,d,h),q(b,d,h),q(b,e,h),q(a,e,h),c)
   // La calzada de lado a lado, partida donde el suelo se dobla.
   const calzada=(layer,a,b,h,c)=>{
     const n=ladera?trozos(r,alto,a,half):1,m=ladera?trozos(r,alto,b,half):1
     if(n===1&&m===1)return band(layer,a,b,-half,half,h,c)
     const A=i=>q(a,-half+w*i/n,h),B=j=>q(b,-half+w*j/m,h)
     for(let i=0,j=0;i<n||j<m;)if(j===m||i<n&&(i+1)*m<=(j+1)*n)layer.tri(A(i),B(j),A(++i),c)
     else layer.tri(A(i),B(j),B(++j),c)
   }
   const ajena=red&&!r.deck&&kind!=='alameda'?recorte(red,map.roads,r):null
   const pisa=(s,d)=>!!ajena&&ajena.dentro(...at(s,d))
   // Lo mismo que un paño, sin lo que cae en otra calzada. Cada punto es [s, d, alto].
   const recortado=(layer,puntos,c,acera)=>{
     const trozos=ajena?.parte(puntos.map(([s,d,h])=>[...at(s,d),h]),acera)
     if(!trozos)return false
     const en=([x,z,h])=>[x,alto(x,z)+h,z]
     for(const f of trozos)for(let i=2;i<f.length;i++)layer.tri(en(f[0]),en(f[i-1]),en(f[i]),c)
     return true
   }
   // La acera entre dos cortes son dos triángulos que no siguen el suelo palmo a palmo. Lo que
   // va encima, cintas y franjas, se apoya en ellos: con la cota del suelo salía a dientes.
   const losa=(a,b,k)=>{
     const [x,z]=[edge(r,a,k),edge(r,b,k)],[u,v]=[Math.max(x,outer(r,a,k)),Math.max(z,outer(r,b,k))]
     const y=(s,d)=>q(s,k*d,rise(r,s,k))[1],A=y(a,x),B=y(b,z),C=y(b,v),D=y(a,u)
     return {alabeo:Math.abs(A-B+C-D),de:t=>[x+(z-x)*t,u+(v-u)*t],alto:(t,f)=>f<=t?A+(B-A)*t+(C-B)*f:A+(D-A)*f+(C-D)*t}
   }
   // `recta`: la franja se mide desde el fondo, con el ancho del punto más estrecho.
   const anchos={},recta=k=>anchos[k]??=Math.min(...steps.map(s=>outer(r,s,k)-edge(r,s,k)).filter(w=>w>1.1))
   const franja=(s,e,k,d,f,h,c)=>{
     const en=(s,d)=>{
       let i=1;while(i<steps.length-1&&steps[i]<s)i++
       const a=steps[i-1],b=steps[i],t=(s-a)/(b-a),l=losa(a,b,k),[x,u]=l.de(t),[X,Z]=at(s,k*d)
       return [X,l.alto(t,u-x>.01?Math.max(0,Math.min(1,(d-x)/(u-x))):0)+h,Z]
     }
     // Se parte donde cruza la diagonal de la losa.
     const corte=s=>{let i=1;while(i<steps.length-1&&steps[i]<s)i++;const t=(s-steps[i-1])/(steps[i]-steps[i-1]),[x,u]=losa(steps[i-1],steps[i],k).de(t);return Math.max(d,Math.min(f,x+(u-x)*t))}
     const m=corte(s),n=corte(e)
     if(m>d||n>d)paving.quad(en(s,d),en(e,d),en(e,n),en(s,m),c)
     if(m<f||n<f)paving.quad(en(s,m),en(e,n),en(e,f),en(s,f),c)
   }
   if(kind==='head'){
     // The circular apron is part of the street, clear of the last
     // parallel bay. Keep the kerb open over the whole lane mouth.
     const {centre,angle,inner,outer,first,last}=r.apron
     const arc=(i,d,h)=>ground(move(centre,angle+i*Math.PI/24,d),h)
     dot(asphalt,centre,inner,.005,'#ffffff',48)
     for(let j=first;j<last;j++){
       const band=(d,e,f,g,c)=>paving.quad(arc(j,d,f),arc(j+1,d,f),arc(j+1,e,g),arc(j,e,g),c)
       band(inner,inner,.005,.111,'#989894')
       band(inner,outer,.111,.111,tile)
     }
   }
   if(kind==='alameda'){
     // No street runs through the four dark spheres at the Corte end.
     const end=length-3.85
     for(let a=5.22;a<end;a+=3.8){
       const b=Math.min(a+3.8,end)
       band(paving,a,b,-half,half,.047,'#fbf8f1')
       band(paving,a,Math.max(a,b-.39),-2.65,2.65,.059,'#bfc4ca')
       band(paving,a,b,-.13,.13,.066,'#9b9d98')
       if(b-a<1)continue
       for(const k of [-1,1])band(paving,a,b,k*3.58,k*3.81,.06,'#b5b6b0')
       band(paint,a+.35,a+.91,-.165,.165,.075,'#424b4c')
       for(let j=0;j<7;j++)band(paint,a+.381+j*.077,a+.402+j*.077,-.16,.16,.079,'#94958c')
     }
     continue
   }
   for(let i=1;i<steps.length;i++){
     const a=steps[i-1],b=steps[i],m=(a+b)/2
     if(b-a<.0005)continue
     // Bajo un firme de otro color el asfalto se hunde seis centímetros: así no asoma a parches.
     const floor=shared?.018:concrete?.016:r.firme?.some(([u,w])=>a>u-.01&&b<w+.01)?-.055:.006
     if(lane===asphalt||!recortado(lane,[[a,-half,floor],[b,-half,floor],[b,half,floor],[a,half,floor]],color))calzada(lane,a,b,floor,color)
     for(const k of [-1,1]){
       const outside=outer(r,m,k)
       if(!outside)continue
       const x=edge(r,a,k),z=edge(r,b,k),d=edge(r,m,k),cycle=bike(r,m,k)
       const open=opening(r,m,k),base=half+extra(r,m,k)
       if(base>half&&(lane===asphalt||!recortado(lane,[[a,k*half,floor],[b,k*half,floor],[b,k*base,floor],[a,k*base,floor]],color)))band(lane,a,b,k*half,k*base,floor,color)
       if(open){
         // A recessed base under the mouth fills the strips between the
         // through street and the slightly oblique branch.
         if(!recortado(paving,[[a,k*half,-.043],[b,k*half,-.043],[b,k*outside,-.043],[a,k*outside,-.043]],tile,true))band(paving,a,b,k*half,k*outside,-.043,tile)
         if(!cycle||kind==='corte'||m<5||high&&m<11||kind==='low'&&m>length-10)continue
       }
       if(cycle){
         const top=s=>high?Math.min(.075,rise(r,s,k)):.009
         const g=(s,v,h=0)=>q(s,k*v,top(s)+h)
         if(high){
           paving.quad(g(a,half),g(b,half),g(b,d),g(a,d),'#b89475')
           paving.quad(q(a,k*half,.002),q(b,k*half,.002),g(b,half),g(a,half),'#82847f')
           if(!open&&!r.cuts.some(c=>Math.abs(m-c.s)<c.width/2+.1)){
             // Low grey separating strip along the tiled cycle track.
             paving.quad(g(a,half),g(b,half),g(b,half+.15,.06),g(a,half+.15,.06),'#818886')
             paving.quad(g(a,half+.15,.06),g(b,half+.15,.06),g(b,half+.24),g(a,half+.24),'#c4c7c1')
           }
         }else asphalt.quad(g(a,half),g(b,half),g(b,d),g(a,d),kind==='corte'||r.cycle?'#d48574':'#f4f3f0')
       }else if(d>base+.001&&shared){
         // En una calle de adoquín los coches aparcan sobre el mismo pavimento.
         paving.quad(q(a,k*base,floor),q(b,k*base,floor),q(b,k*z,floor),q(a,k*x,floor),color)
       }else if(d>base+.001){
         asphalt.quad(q(a,k*base,.006),q(b,k*base,.006),q(b,k*z,.006),q(a,k*x,.006),
           gran&&r.id===467794289&&m<31?'#ffffff':'#e0dfd9',1,.15,.41)
       }
       if(open||pintada(r,m,k))continue
       const h=rise(r,a,k),j=rise(r,b,k)
       // The kerb face is a real vertical surface. Its top follows the ramp.
       const plano=losa(a,b,k)
       const walk=(l,u,c,lift=0,layer=paving)=>{
         // Donde la acera acaba, su trasdós muere en el bordillo y no
         // cruza la calzada hasta el eje.
         const en=(t,f)=>{
           const s=t===0?a:t===1?b:a+(b-a)*t,[e,g]=plano.de(t),v=k*(e+(g-e)*f)
           return [s,v,(t===0?h:t===1?j:h+(j-h)*t)*(f===0||f===1)+(f>0&&f<1?plano.alto(t,f)-q(s,v,0)[1]:0)+lift]
         }
         // Una cinta que se separaría de la losa se parte por la diagonal.
         const parte=u-l<1&&plano.alabeo*Math.max(l*(1-l),u*(1-u))>lift*.6
         for(const p of parte?[[en(l,l),en(1,l),en(1,u),en(u,u)],[en(0,l),en(l,l),en(u,u),en(0,u)]]:[[en(0,l),en(1,l),en(1,u),en(0,u)]])
           if(!recortado(layer,p,c,true))layer.quad(...p.map(v=>q(...v)),c)
       }
       if(!shared){
         // La cara del bordillo se queda en el borde de la otra calzada.
         for(let n=ajena&&(pisa(a,k*x)||pisa(b,k*z)||pisa(m,k*d))?Math.ceil((b-a)/.35):1,i=0;i<n;i++){
           const [u,v]=[i/n,(i+1)/n],s=a+(b-a)*u,t=a+(b-a)*v,e=x+(z-x)*u,f=x+(z-x)*v
           if(n===1||!pisa((s+t)/2,k*(e+f)/2))paving.quad(q(s,k*e,.002),q(t,k*f,.002),q(t,k*f,h+(j-h)*v),q(s,k*e,h+(j-h)*u),'#8f918c')
         }
         walk(0,1,k<0&&r.tiles?.izquierda||tile)
         const lip=Math.min(.59,.157/(outside-d))
         walk(0,lip,'#f3f0de',.008)
         if(r.tiles?.band&&outside-d>(r.tiles.desde??1.1)&&(!r.tiles.lado||r.tiles.lado===k)&&(!r.tiles.entre||at(m)[0]>r.tiles.entre[0]&&at(m)[0]<r.tiles.entre[1]))for(const [x,y]of r.tiles.franjas??[[.45,.61]])r.tiles.recta?!pisa(m,k*outside)&&franja(a,b,k,outside-recta(k)*(1-x),outside-recta(k)*(1-y),.009,r.tiles.band):walk(x,y,r.tiles.band,.009)
         if(kind==='corte')walk(.45,.65,'#bf7667',.009)
         if(old){
           walk(.12,.2,'#ac6b5c',.01)
           walk(.72,.8,'#ac6b5c',.01)
         }
         if(r.marks.some(c=>Math.abs(m-c.s)<=1.63)&&!old)
           walk(lip,Math.max(.5,lip+.1),gran||cycle||kind==='corte'?'#c76958':'#c3b598',.01)
       }else{
         walk(0,1,tile)
         walk(0,.1,'#faf1dc',.008)
       }
     }
   }
   if(r.tiles?.step){
     // `tramo`, lo que mide a lo largo cada paño de otro color.
   // `izquierda`, el color del lado izquierdo si es otro; `lado`, si solo un lado los lleva.
   // `entre`, si solo los lleva un trozo de la calle, en X.
   const {step,ink,tramo=.22,entre}=r.tiles
     for(let s=step/2;s<length-.28;s+=step)for(const k of [-1,1]){
       if(r.tiles.lado&&r.tiles.lado!==k)continue
       const d=edge(r,s,k),back=outer(r,s,k)
       if(entre&&(at(s,0)[0]<entre[0]||at(s,0)[0]>entre[1]))continue
       if(!back||s+tramo>length||pisa(s+tramo/2,k*(d+back)/2)||opening(r,s,k)||opening(r,s+tramo,k)||rise(r,s,k)<.11||rise(r,s+tramo,k)<.11||Math.abs(edge(r,s+tramo,k)-d)>.02)continue
       franja(s,s+tramo,k,d+.16,back,.012,ink)
     }
   }
   if(old||shared){
     // Una franja no pisa la acera de la calle de al lado.
     const [x0,x1,z0,z1]=[0,1].flatMap(i=>[Math.min(...r.p.map(p=>p[i]))-9,Math.max(...r.p.map(p=>p[i]))+9])
     const cerca=shared?[...viario.runs.values()].filter(v=>v!==r&&!v.deck&&!tiled(v)&&v.p.some((p,i)=>{const o=v.p[i-1]??p;return Math.max(p[0],o[0])>x0&&Math.min(p[0],o[0])<x1&&Math.max(p[1],o[1])>z0&&Math.min(p[1],o[1])<z1})):[]
     const enOtra=(s,d)=>{const p=at(s,d);return cerca.some(v=>{const h=v.project(...p),l=h.offset<0?-1:1;return h.s>.05&&h.s<v.length-.05&&Math.abs(h.offset)>h.d-.05&&h.d<outer(v,h.s,l)})}
     for(let s=1.6;s<length-.36;s+=old?4.22:3.58)for(const k of [-1,1]){
       if(opening(r,s,k)||rise(r,s,k)<.103&&!shared||pisa(s+.1,k*edge(r,s,k)))continue
       const d=edge(r,s,k),outside=k<0?r.left:r.right
       if(Math.abs(d-edge(r,s+.22,k))>.02)continue
       const h=rise(r,s,k)
       if(shared&&enOtra(s+.1,k*(d+outside)/2))continue
       franja(s,s+.21,k,d,outside,.014,old?'#be7a64':'#ca9382')
       if(old&&s<length-2.15&&rise(r,s+1.98,k)>.103&&!opening(r,s+1.98,k)){
         const p=at(s+1.98,k*(edge(r,s+1.98,k)+outside)*.5)
         dot(paving,p,.57,h+.013,'#c27b68')
         dot(paving,p,.397,h+.02,'#f4e3cb')
       }
     }
   }
 }
 stationSquare({viario,asphalt,paving,paint,gravel,height,strip})
 cornerSurfaces({viario,paving,asphalt,height})
 pintaMediana(viario.runs,edge,asphalt,ground,paint)
 // The three refuges are separated by the actual crossing, not one
 // raised wedge across the pedestrian path.
 const west=viario.runs.get(24806992),east=viario.runs.get(223025593)
 if(west&&east){
   for(const m of west.marks){
     const end=d=>move(m.p,m.a,0,d)
     strip(asphalt,end(m.enter),end(m.leave),4.59,0,.022,'#f9f8f6')
   }
 }
}
