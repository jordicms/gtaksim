import {tono,mezcla,viveza,claridad} from './taller.js'
import {propias} from './fichas.js'

// Lo que se ve tras el cristal: una sala con fondo y los muebles de cada
// oficio. Todo son cajas ligeras; el género de las baldas lo dibuja el material.
const familias={
 moda:'ropa',joyeria:'joyas',optica:'optica',farmacia:'farmacia',banco:'banco',oficina:'oficina',servicio:'oficina',academia:'oficina',clinica:'clinica',veterinaria:'clinica',
 peluqueria:'peluqueria',bar:'bar',restaurante:'comedor',pub:'pub',pizza:'comedor',cafe:'cafe',panaderia:'horno',helados:'helados',
 fruta:'fruta',plantas:'plantas',hotel:'hotel',arte:'arte',estudio:'arte',foto:'foto',tecnologia:'movil',hogar:'hogar',
 tienda:'tienda',souvenir:'tienda',drogueria:'tienda',prensa:'tienda',ferreteria:'tienda',mascotas:'tienda',belleza:'belleza',deporte:'deporte'
}
export const familia=t=>familias[t]??'tienda'
const paredes={ropa:'#e9e2d6',joyas:'#d9d2c6',optica:'#9db9b8',farmacia:'#f0f3ef',banco:'#dfe3e4',oficina:'#e8e4da',clinica:'#e6eeee',peluqueria:'#e4dcd5',
 bar:'#b98f5e',comedor:'#cdb08a',pub:'#4a3a35',cafe:'#d8c3a4',horno:'#e2c9a0',helados:'#f0e6d8',fruta:'#e5dcc0',plantas:'#dfe2d0',hotel:'#d9cdb9',
 arte:'#eeebe4',foto:'#d5d3cf',movil:'#e8ebec',hogar:'#dfd3c2',tienda:'#e8e0d0',belleza:'#f0e6e4',deporte:'#e6e4dc',zaguan:'#d9d2c4'}
const suelos={bar:['#8d6a4c',1],comedor:['#9a7450',1],pub:['#4f3b30',1],cafe:['#a57f58',1],ropa:['#b39470',1],hogar:['#a5855f',1],hotel:['#c6b69c',0],arte:['#a89a86',1],peluqueria:['#8e8780',0],deporte:['#c2a57c',1],oficina:['#a9a39a',0],zaguan:['#a39a8c',0]}

export function interior(t,sala){
 const {l,r,H,D,tipo,oficio,azar,tonos,acento,puerta,bajo=0,fino,lejos}=sala
 const W=r-l,y0=.02+bajo,yc=Math.min(H-.22,3.25),B=-D,F=-.2,m='fondo'
 const pared=tono(mezcla(paredes[tipo],acento,.12),.9),[suelo,madera]=suelos[tipo]??['#c3bbad',0]
 const de=(...l)=>l[Math.floor(azar()*l.length)]
 const genero=tonos.filter(c=>viveza(c)>.12||claridad(c)>.35)
 const bien=c=>mezcla(c,'#8c8478',.22)
 const color=()=>bien(genero.length>1&&azar()<.6?genero[Math.floor(azar()*genero.length)]:de('#b5523e','#4c7391','#d6b25c','#6d8b5e','#d9d0bd','#8a5a6b','#3f4a58','#c98b57','#e6dfd0'))

 // Focos del techo: la luz de cada vértice sale de aquí.
 const nx=Math.max(1,Math.round(W/1.7)),nz=Math.max(1,Math.round(D/1.6)),focos=[]
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)focos.push([l+(i+.5)*W/nx,yc-.05,F-(j+.5)*(D-.2)/nz])
 const calida=['bar','comedor','pub'].includes(tipo)?.75:1.05
 t.lamparas=(x,y,z,a,b,c)=>{
   let s=.09
   for(const [u,h,v] of focos){
     const p=u-x
     // En una sala ancha, los focos del otro extremo no se notan.
     if(p*p>42)continue
     const q=h-y,w=v-z,d=p*p+q*q+w*w+.35,k=Math.sqrt(d)
     s+=(Math.max(0,(p*a+q*b+w*c)/k)*.78+.22)*Math.max(.12,q/k)/d*1.5
   }
   const cerca=Math.exp(z*.52)
   const pie=1-.38*Math.exp(-Math.max(0,y-y0)*4)*(b<.5?1:0)
   return [(.03+.62*cerca*(.5+.5*Math.max(0,c*.7+b*.3)))*pie,Math.min(1,s*.42*calida*pie)]
 }
 const huellas=[]
 const caja=(u,y,v,w,h,d,c,clase='liso',o={})=>{if(y<.25&&h>.12)huellas.push([u-w/2,u+w/2,v-d/2,v+d/2,Math.min(1,h/.5)]);return t.caja(m,{u,y:y0+y,w,h,v0:v-d/2,v1:v+d/2,o:{c,clase,...o},sin:(o.sin??'b')+(lejos?'ab':'')})}
 const plano=(q,c,clase='liso',o={})=>t.cara(m,q,{c,clase,...o})

 // Sala: se teje en paños para que la luz haga manchas en paredes y suelo.
 const gx=fino?Math.max(2,Math.round(W/.8)):1,gz=fino?Math.max(2,Math.round(D/.8)):1,gy=fino?3:1
 for(let i=0;i<gx;i++)for(let j=0;j<gz;j++){
   const a=l+W*i/gx,b=l+W*(i+1)/gx,c=F-(D-.2)*j/gz,d=F-(D-.2)*(j+1)/gz
   plano([[a,yc,d],[b,yc,d],[b,yc,c],[a,yc,c]],tipo==='pub'?'#2c2725':'#e9e6df','liso')
 }
 for(let k=0;k<gy;k++){
   const a=y0+(yc-y0)*k/gy,b=y0+(yc-y0)*(k+1)/gy
   for(let i=0;i<gx;i++){const p=l+W*i/gx,q=l+W*(i+1)/gx;plano([[p,a,B],[q,a,B],[q,b,B],[p,b,B]],['bar','pub'].includes(tipo)?mezcla(pared,'#9a5a3c',.4):pared,['bar','pub','comedor'].includes(tipo)&&azar.fijo>.4?'ladrillo':'liso')}
   for(let j=0;j<gz;j++){const c=F-(D-.2)*j/gz,d=F-(D-.2)*(j+1)/gz
     plano([[l,a,c],[l,a,d],[l,b,d],[l,b,c]],pared);plano([[r,a,d],[r,a,c],[r,b,c],[r,b,d]],pared)}
 }
 for(const [u,,v] of focos){
   const largo=['farmacia','banco','oficina','clinica','tienda','movil'].includes(tipo),a=largo?.55:.075,b=largo?.09:.075
   plano([[u-a,yc-.012,v-b],[u+a,yc-.012,v-b],[u+a,yc-.012,v+b],[u-a,yc-.012,v+b]],tipo==='pub'?'#ffb36a':calida<1?'#ffdca8':'#fff3dd','luz')
 }

 // Muebles.
 // Solo donde hay libros, revistas, carpetas o ropa doblada va el género de
 // canto; en lo demás son botes, cajas y paquetes.
 const genero2=['libreria','prensa'].includes(oficio)||['ropa','oficina','arte','foto'].includes(tipo)?'producto':'envase'
 // Fila de género mirando a la calle, con alturas desiguales.
 const fila=(u,y,v,w,h,d,dato=48)=>{
   const n=fino?Math.max(1,Math.round(w/.42)):1
   for(let i=0;i<n;i++){
     const k=h*(.62+.38*azar()),p=w/n
     caja(u-w/2+p*(i+.5),y,v,p*.94,k,d,color(),genero2,{dato:Math.round(dato*(.6+azar())),sin:'blr',base:y0+y})
   }
 }
 const estante=(u,w,{h=2.15,n=5,v=B+.18,d=.32,c='#d9d2c5',dato=48,zoc=.12,luz=true}={})=>{
   caja(u,0,B+.02,w,h,.03,tono(c,.82),'liso',{sin:'lrb'})
   for(const k of [-1,1])caja(u+k*(w/2-.015),0,v,.03,h,d,c,'liso')
   if(w>1.5&&fino)caja(u,0,v,.025,h,d,c)
   for(let i=0;i<n;i++){
     const y=zoc+(h-zoc)*i/n,p=(h-zoc)/n
     caja(u,y,v,w-.05,.025,d,c,'liso',{sin:'lrb'})
     fila(u,y+.025,v-.02,w-.09,p*.78,d*.75,dato)
   }
   caja(u,h-.03,v,w,.05,d+.02,c)
   if(luz&&fino)plano([[u-w/2+.05,y0+h-.035,v+d/2-.05],[u+w/2-.05,y0+h-.035,v+d/2-.05],[u+w/2-.05,y0+h-.035,v+d/2],[u-w/2+.05,y0+h-.035,v+d/2]],'#fff0d2','luz')
 }
 // Estantería pegada a una pared lateral.
 const lateral=(k,v0,v1,{h=2,n=5,d=.32,c='#d9d2c5',dato=48}={})=>{
   const u=k<0?l+d/2+.02:r-d/2-.02,cv=(v0+v1)/2,L=Math.abs(v1-v0)
   caja(u,0,Math.max(v0,v1)-.015,d,h,.03,c);caja(u,h,cv,d,.04,L,c)
   for(let i=0;i<n;i++){
     const y=.12+(h-.12)*i/n,p=(h-.12)/n,q=fino?Math.max(1,Math.round(L/.6)):1
     caja(u,y,cv,d,.025,L,c)
     for(let j=0;j<q;j++)caja(u+k*.03,y+.025,Math.min(v0,v1)+L*(j+.5)/q,d-.08,p*.78*(.65+.35*azar()),L/q*.95,color(),genero2,{dato,base:y0+y+.025})
   }
 }
 const mostrador=(u,v,w,{h=1.02,d=.6,c='#b49772',tapa='#e6e1d6',clase='madera',caja:maq=true}={})=>{
   caja(u,0,v,w,h,d,c,clase);caja(u,h,v,w+.08,.045,d+.08,tapa)
   caja(u,0,v+.012,w,.09,d,tono(c,.45))
   if(maq){const p=u+w*.28;caja(p,h+.045,v-.05,.3,.05,.28,'#2b2f33');t.cara(m,[[p-.17,y0+h+.12,v+.06],[p+.17,y0+h+.12,v+.06],[p+.17,y0+h+.36,v-.02],[p-.17,y0+h+.36,v-.02]],{c:'#3a4045',clase:'liso'})}
 }
 const mesa=(u,v,{a=.7,h=.74,c='#a9805a',pie='#34363a',mantel}={})=>{
   if(mantel)caja(u,h-.26,v,a+.02,.27,a+.02,mantel);else caja(u,h-.035,v,a,.035,a,c,'madera')
   caja(u,0,v,.06,h-.03,.06,pie);if(fino)caja(u,0,v,.4,.025,.4,pie)
   if(fino){t.torno(m,u-.12,v+.1,[[.0,y0+h],[.035,y0+h+.002],[.03,y0+h+.11]],{c:'#dfe6e6'},6);caja(u+.14,h,v-.05,.09,.1,.05,'#e9e4da')}
 }
 const silla=(u,v,g=0,{c='#8a623f',h=.45}={})=>{
   const x=Math.sin(g)*.19,z=Math.cos(g)*.19
   caja(u,h-.03,v,.4,.04,.4,c,'madera')
   if(Math.abs(x)>Math.abs(z))caja(u-x,h,v,.03,.42,.38,c,'madera');else caja(u,h,v-z,.38,.42,.03,c,'madera')
   if(fino)for(const p of [-.17,.17])for(const q of [-.17,.17])caja(u+p,0,v+q,.03,h-.03,.03,tono(c,.7),'liso',{sin:'ab'})
   else caja(u,0,v,.3,h,.3,tono(c,.5))
 }
 const taburete=(u,v,c='#4a3328')=>{if(!fino){caja(u,.7,v,.32,.07,.32,c);caja(u,0,v,.05,.7,.05,'#8f9294');return}t.torno(m,u,v,[[.17,y0+.7],[.18,y0+.74],[.16,y0+.78],[0,y0+.785]],{c},8);caja(u,0,v,.045,.7,.045,'#8f9294');t.torno(m,u,v,[[.19,y0],[.17,y0+.03],[0,y0+.035]],{c:'#7c7f82'},8)}
 const colgante=(u,v,y=2,c='#2f3234',R=.16)=>{
   t.tubo(m,[[u,yc,v],[u,y0+y+.14,v]],.007,{c:'#222'},3)
   t.torno(m,u,v,[[R,y0+y],[R*.86,y0+y+.09],[R*.25,y0+y+.18],[.02,y0+y+.2]],{c},10)
   t.torno(m,u,v,[[0,y0+y-.02],[.05,y0+y],[.05,y0+y+.05]],{c:'#ffd9a0',clase:'luz'},6)
 }
 const planta=(u,v,h=1.1,y=0)=>{
   const tiesto=de('#c9bda8','#a8593b','#5b5f60')
   if(fino)t.torno(m,u,v,[[.11,y0+y],[.15,y0+y+.28],[.13,y0+y+.28],[0,y0+y+.26]],{c:tiesto},8);else caja(u,y,v,.24,.28,.24,tiesto)
   const n=fino?9:2
   for(let i=0;i<n;i++){
     const a=i*2.4+azar(),R=.12+.2*azar(),q=y+.3+(h-.3)*(.45+.55*azar()),c=de('#47683c','#5a7a45','#3b5a36'),x=Math.cos(a),z=Math.sin(a)
     plano([[u,y0+y+.26,v],[u+x*R*.6-z*.05,y0+q*.75,v+z*R*.6+x*.05],[u+x*R,y0+q,v+z*R],[u+x*R*.6+z*.05,y0+q*.72,v+z*R*.6-x*.05]],c,'hoja')
     plano([[u,y0+y+.26,v],[u+x*R*.6+z*.05,y0+q*.72,v+z*R*.6-x*.05],[u+x*R,y0+q,v+z*R],[u+x*R*.6-z*.05,y0+q*.75,v+z*R*.6+x*.05]],tono(c,.8),'hoja')
   }
 }
 const cuadro=(u,y,w,h,c,v=B+.03,marco='#2d2b29')=>{caja(u,y,v,w+.06,h+.06,.03,marco);plano([[u-w/2,y0+y+.03,v+.055],[u+w/2,y0+y+.03,v+.055],[u+w/2,y0+y+h+.03,v+.055],[u-w/2,y0+y+h+.03,v+.055]],c,'liso')}
 const pantalla=(u,y,w,h,c,v=B+.05)=>{caja(u,y-.02,v,w+.04,h+.04,.05,'#17191b');t.cara(m,[[u-w/2,y0+y,v+.06],[u+w/2,y0+y,v+.06],[u+w/2,y0+y+h,v+.06],[u-w/2,y0+y+h,v+.06]],{c,clase:'pantalla',uv:[[0,0],[1,0],[1,400],[0,400]].map(q=>[q[0]*400,q[1]])})}
 const maniqui=(u,v,g=0)=>{
   const c=color(),d=color(),p='#d8cbb8'
   t.torno(m,u,v,[[.16,y0+.12],[.03,y0+.14],[.02,y0+.3]],{c:'#a9abab'},8)
   for(const k of [-1,1])t.tubo(m,[[u+k*.08,y0+.2,v],[u+k*.085,y0+.55,v+.01],[u+k*.09,y0+.95,v]],[.045,.06,.085],{c:azar.fijo>.5?d:p,clase:'ropa'},6)
   t.torno(m,u,v,[[.19,y0+.62+.25*azar()],[.165,y0+.95],[.12,y0+1.13],[.165,y0+1.33],[.17,y0+1.42],[.06,y0+1.5],[.045,y0+1.56]],{c,clase:'ropa'},10,1,.66)
   for(const k of [-1,1])t.tubo(m,[[u+k*.17,y0+1.41,v],[u+k*.23,y0+1.15,v+.02],[u+k*.2,y0+.9,v+.08]],[.045,.038,.028],{c},5)
   t.torno(m,u,v,[[.035,y0+1.54],[.07,y0+1.6],[.085,y0+1.69],[.06,y0+1.78],[0,y0+1.8]],{c:p},8,1,1.1)
 }
 // Barra con ropa colgada: cada prenda es una hoja fina.
 const perchero=(u,v,L,{h=1.45,z=false}={})=>{
   const p=z?[[u,y0+h,v-L/2],[u,y0+h,v+L/2]]:[[u-L/2,y0+h,v],[u+L/2,y0+h,v]]
   t.tubo(m,p,.014,{c:'#8c8f90'},4)
   for(const [a,b,c] of p)t.tubo(m,[[a,y0,c],[a,b,c]],.014,{c:'#8c8f90'},4)
   const n=fino?Math.round(L/.075):Math.round(L/.3),e=L/n
   for(let i=0;i<n;i++){
     const q=-L/2+e*(i+.5),k=.62+.28*azar(),c=color()
     z?caja(u,h-k-.03,v+q,.42,k,e*.72,c,'ropa'):caja(u+q,h-k-.03,v,e*.72,k,.42,c,'ropa')
   }
 }
 const peana=(u,v,w,h,d=.45,c='#e9e5dc')=>caja(u,0,v,w,h,d,c)
 // Muestras del escaparate: volúmenes pequeños a tamaño real.
 const muestras=(u,v,w,y,tam=.16)=>{
   const n=Math.max(1,Math.round(w/(tam*1.9)))
   for(let i=0;i<n;i++){
     const x=u-w/2+w*(i+.5)/n+(azar()-.5)*.04,k=tam*(.6+.8*azar()),q=azar()
     if(q<.5)caja(x,y,v+(azar()-.5)*.1,tam*.85,k,tam*.6,color());else if(q<.8)t.torno(m,x,v,[[tam*.34,y0+y],[tam*.4,y0+y+k*.5],[tam*.14,y0+y+k*.8],[tam*.15,y0+y+k]],{c:color()},8)
     else caja(x,y,v,tam*1.1,k*.5,tam*.8,color(),'producto',{dato:30})
   }
 }
 const botellas=(u,y,v,w,h=.29)=>{
   if(!fino)return fila(u,y,v,w,h,.08,34)
   const n=Math.floor(w/.095)
   for(let i=0;i<n;i++){
     const c=de('#3b5a34','#6d3a1e','#c9a45a','#d8dcd6','#2c3a30','#8c2f26','#476a7c'),x=u-w/2+w*(i+.5)/n,k=h*(.8+.25*azar())
     t.torno(m,x,v,[[.036,y0+y],[.036,y0+y+k*.6],[.013,y0+y+k*.76],[.013,y0+y+k]],{c},5)
   }
 }
 const vitrina=(u,v,w,que='dulce')=>{
   caja(u,0,v,w,.42,.72,que==='helado'?'#e9e6df':'#b08a5f',que==='helado'?'liso':'madera')
   caja(u,.42,v-.32,w,.86,.05,'#d8d6d0')
   for(const [y,d] of [[.45,.62],[.75,.5],[1.02,.38]]){
     if(que==='helado'&&y>.5)continue
     caja(u,y-.02,v-.3+d/2,w-.04,.018,d,'#cfd3d3')
     const n=fino?Math.round(w/(que==='helado'?.19:.13)):4,p=w/n
     for(let i=0;i<n;i++)for(let j=0;j<(que==='helado'?2:fino?2:1);j++){
       const x=u-w/2+p*(i+.5),z=v-.3+d*(j+.6)/(que==='helado'?2:2.2)
       if(que==='helado')t.torno(m,x,z,[[p*.42,y0+.62],[p*.4,y0+.7],[p*.2,y0+.77],[0,y0+.79]],{c:bien(de('#f2e3c2','#e8a7b0','#7a4a30','#b9d3a0','#f3efe6','#d98a4a','#c94f5e','#e8cf74'))},7)
       else if(que==='carne')caja(x,y,z,p*.86,.05+.04*azar(),d/2.6,de('#a83a34','#c4615a','#8c2c2a','#d99a8a','#b34b41'));else t.torno(m,x,z,[[p*.36,y0+y],[p*.4,y0+y+.03],[p*.2,y0+y+.07],[0,y0+y+.075]],{c:de('#b87434','#d9a55c','#8a4d24','#e9d3a8','#7a3b26','#c98a48','#d8707a')},6)
     }
   }
   // Frente de cristal curvo, resuelto con un perfil claro.
   caja(u,.42,v+.35,w,.02,.02,'#c9cccc');caja(u,1.28,v-.12,w,.03,.45,'#dfe1e0')
   plano([[u-w/2+.03,y0+1.272,v-.3],[u+w/2-.03,y0+1.272,v-.3],[u+w/2-.03,y0+1.272,v-.24],[u-w/2+.03,y0+1.272,v-.24]],'#fff0d0','luz')
 }
 const pizarra=(u,y,w,h,v=B+.05,c='#23282a')=>{
   caja(u,y,v,w,h,.03,'#8a6a48','madera');caja(u,y+.03,v+.03,w-.06,h-.06,.06,c)
   if(fino){const n=Math.floor((h-.16)/.075);for(let i=0;i<n;i++){const k=(w-.2)*(.45+.45*azar());caja(u-(w-.16)/2+k/2,y+h-.14-i*.075,v+.09,k,.016,.02,i?'#cfcabd':'#e2b66a','liso',{sin:'abrl'})}}
 }
 const silueta=(u,v,L=1.6,c='#6f7d78')=>{caja(u,.14,v,L,.28,.75,c,'ropa');caja(u,.42,v-.3,L,.38,.18,c,'ropa');for(const k of [-1,1])caja(u+k*(L/2-.08),.14,v,.16,.46,.75,tono(c,.92),'ropa')}
 const escritorio=(u,v,c='#c9ab82')=>{
   caja(u,.71,v,1.35,.035,.66,c,'madera');for(const k of [-1,1])caja(u+k*.62,0,v,.05,.71,.6,'#4d5154')
   caja(u,.2,v+.3,1.2,.42,.02,tono(c,.85),'madera')
   caja(u+.25,.745,v-.05,.2,.015,.16,'#2a2d30');caja(u+.25,.76,v-.06,.04,.12,.03,'#2a2d30');caja(u+.25,.86,v-.05,.52,.32,.025,'#1e2124')
   caja(u-.35,.745,v+.05,.22,.03,.3,'#f0ede4');if(fino)caja(u-.42,.745,v-.18,.09,.12,.07,de('#b5523e','#4c7391'))
   silla(u,v-.62,Math.PI,{c:'#3d4348'});silla(u-.3,v+.72,0,{c:'#59636a'})
 }
 const izq=puerta==null?.5:(puerta-l)/W<.5, // la puerta queda a la izquierda
   lado=izq?1:-1,libre=izq?r-W*.3:l+W*.3 // centro de la parte sin puerta
 const vano=sala.ventanas // [centro,ancho] de cada escaparate sin puerta
 const escaparate=f=>{for(const [u,w,b] of vano)if(w>.5)f(u,Math.min(w-.12,3.4),b)}
 const fondoE=D-.4

 // Sombrero sobre su soporte.
 const sombrero=(u,y,v,c,L=6,R=.15)=>{
   t.torno(m,u,v,[[R,y0+y],[R*1.02,y0+y+.012],[R*.62,y0+y+.03],[R*.56,y0+y+.11],[0,y0+y+.12]],{c,clase:'liso'},L,1,1.12)
   if(L>8)t.torno(m,u,v,[[R*.645,y0+y+.03],[R*.62,y0+y+.062]],{c:de('#2b2a2c','#7c3a2c','#31475a')},L,1,1.12)
 }
 const paja=()=>de('#d9b77c','#c99c5a','#ece0c6','#8a5a35','#b8553c','#3c3a3a','#6f7f86')
 const kits={
   sombreros(){
     for(let i=0;i<5;i++){const y=.55+i*.38;caja(l+W/2,y,B+.18,W-.4,.03,.32,'#a87a4c','madera');if(!fino){fila(l+W/2,y+.03,B+.2,W-.5,.16,.2,90);continue}const n=Math.floor((W-.5)/.4);for(let j=0;j<n;j++)sombrero(l+.3+(W-.6)*(j+.5)/n,y+.03,B+.2,paja())}
     mostrador(libre,B+1.2,1.3);for(const k of [-1,1])lateral(k,F-1,B+.6,{n:4,c:'#b98c5c',dato:60});if(W>4)perchero(l+W*.5,-D*.5,1.2)
     escaparate((u,w,b)=>{
       caja(u,0,-.58,w,b+.1,.6,'#a87a4c','madera')
       const n=Math.max(2,Math.round(w/.42));for(let k=0;k<(fino?3:1);k++)for(let i=0;i<n;i++){
         const x=u-w/2+w*(i+.5+(k%2?.18:-.18))/n,h=b+.22+k*.5+.1*(i%2),v=-.42-k*.16
         t.tubo(m,[[x,y0+b+.1,v],[x,y0+h,v]],.011,{c:'#6d5138'},4);t.torno(m,x,v,[[.075,y0+h],[.08,y0+h+.05],[.05,y0+h+.09],[0,y0+h+.1]],{c:'#b89468'},8);sombrero(x,h+.03,v,paja(),fino?12:5)
       }
     })
   },
   tienda(){
     estante(l+W/2,W-.3,{h:2.25,n:5,c:'#dcd3c2'})
     lateral(-lado,F-1,B+.5);if(W>3.6)lateral(lado,F-1.1,B+.5)
     mostrador(libre,B+1.15,Math.min(1.6,W*.36))
     if(W>4)caja(l+W/2,0,-D*.5,.9,.85,.55,'#cdbb9c','madera'),fila(l+W/2,.85,-D*.5,.85,.28,.45)
     escaparate((u,w,b)=>{const h=Math.max(.3,b+.06);caja(u,0,-.48,w,h,.42,'#d8ccb4','madera');muestras(u,-.46,w*.9,h,.2);if(fino&&w>1.2)muestras(u+.05,-.6,w*.8,h+.02,.3)})
   },
   ferreteria(){
     // Panel de herramienta colgada sobre las baldas bajas.
     estante(l+W/2,W-.3,{h:1,n:3,c:'#c9ccca',dato:70,luz:false});caja(l+W/2,1.05,B+.04,W-.3,1.3,.03,'#cfc7b4')
     const n=Math.max(4,Math.floor((W-.5)/.17))
     for(let i=0;i<n;i++){
       const x=l+.25+(W-.5)*(i+.5)/n,y=1.2+.5*(i%2),h=.24+.16*azar(),k=i%4,c=de('#b8342b','#2f6d9a','#d8a22e','#2d2f31','#3f7a4c')
       if(k===3)caja(x,y,B+.08,.12,.17,.04,'#ece8dc'),caja(x,y+.03,B+.105,.08,.09,.02,c)
       else{caja(x,y,B+.08,.032,h*.45,.03,c);caja(x,y+h*.45,B+.075,.014,h*.4,.014,'#a4a8aa');k?caja(x,y+h*.85,B+.08,.05+.05*k,.04,.03,'#8f9496'):0}
     }
     lateral(-lado,F-1,B+.5,{c:'#c9ccca',dato:70});if(W>3.6)lateral(lado,F-1.1,B+.5,{c:'#c9ccca',dato:90})
     mostrador(libre,B+1.15,Math.min(1.6,W*.36))
     escaparate((u,w,b)=>{const h=Math.max(.3,b+.06);caja(u,0,-.48,w,h,.42,'#c9ccca');for(let i=0,q=Math.max(2,Math.round(w/.3));i<q;i++){const x=u-w/2+w*(i+.5)/q,k=.12+.16*azar();i%3?caja(x,h,-.46,.2,k,.2,de('#b8342b','#2f6d9a','#d8a22e','#ddd8cb')):t.torno(m,x,-.46,[[.08,y0+h],[.085,y0+h+.17],[.09,y0+h+.18],[0,y0+h+.185]],{c:de('#dcdfde','#2f6d9a','#c8c2b2')},10)}})
   },
   belleza(){
     estante(l+W/2,W-.3,{h:2.25,n:6,c:'#f1edea',dato:8});lateral(-lado,F-.9,B+.5,{c:'#f1edea',dato:8,n:6})
     mostrador(libre,B+1.2,1.3,{c:'#efe9e6',clase:'liso',tapa:'#ffffff'})
     escaparate((u,w,b)=>{for(let i=0,n=Math.max(1,Math.round(w/.55));i<n;i++){const h=b+.12+.28*azar();peana(u-w/2+w*(i+.5)/n,-.5,.38,h,.34,'#f3efec');muestras(u-w/2+w*(i+.5)/n,-.48,.32,h,.09)}})
   },
   ropa(){
     lateral(-lado,F-1.4,B+.4,{n:4,c:'#cdb592',dato:60,h:1.9});perchero(lado>0?r-.4:l+.4,-D*.55,D*.5,{z:true})
     estante(l+W*.5,Math.min(W-.5,2.4),{h:2,n:5,c:'#cbb18a',dato:70})
     mostrador(l+W*.5-lado*W*.12,B+1.05,1.2,{c:'#e4ddd0',clase:'liso'})
     if(W>3)perchero(l+W*.5+lado*.3,-D*.45,.95)
     escaparate((u,w,b)=>{peana(u,-.55,w,Math.max(.1,b),.62,'#d9cdb8');const n=Math.max(1,Math.round(w/.85));for(let i=0;i<n;i++){maniquiEn(u-w/2+w*(i+.5)/n,-.52-(i%2)*.12,b)}})
   },
   joyas(){
     estante(l+W/2,W-.3,{h:2.1,n:6,c:'#5a4636',dato:4});mostrador(l+W/2,B+1.2,W*.6,{c:'#4d3c30',tapa:'#cfd8d8'})
     escaparate((u,w,b)=>{const h=Math.max(.75,b+.1);caja(u,0,-.48,w,h,.44,'#e9e2d4')
       for(let i=0,n=Math.round(w/.2);i<n;i++){const x=u-w/2+w*(i+.5)/n,k=.06+.16*azar();caja(x,h,-.5+(i%2)*.12,.13,k,.11,de('#33302e','#f2eee6','#7c2f35'));if(fino)t.torno(m,x,-.44+(i%2)*.12,[[.03,y0+h+k*.5],[.034,y0+h+k*.5+.012],[.03,y0+h+k*.5+.024]],{c:'#e0b75a'},8)}})
   },
   optica(){
     // Paneles iluminados con monturas a su tamaño, no iconos.
     let quedan=90
     const gafas=(u,y,v)=>{
       if(--quedan<0)return
       const c=de('#1f2022','#5b3a26','#8a2f34','#2e4660','#a58c5f','#6d7173')
       if(!fino)return caja(u,y,v,.13,.04,.02,c)
       for(const k of [-1,1]){
         const p=[];for(let i=0;i<=8;i++){const a=i/8*6.283;p.push([u+k*.034+Math.cos(a)*.027,y0+y+.022+Math.sin(a)*.021,v+.01])}
         t.tubo(m,p,.0032,{c},3);t.disco(m,u+k*.034,y0+y+.022,v+.008,.025,.019,{c:de('#9fb0b2','#54616a','#b8c4c2')},7)
       }
     }
     const panel=(u,w)=>{
       caja(u,.55,B+.04,w,1.75,.05,'#f4f6f4')
       for(let i=0;i<(W>6?4:6);i++){const y=.72+i*(W>6?.38:.26);caja(u,y-.012,B+.1,w-.08,.012,.11,'#dfe7e6','liso',{sin:'b'})
         const n=Math.floor((w-.15)/.21);for(let j=0;j<n;j++)gafas(u-(w-.15)/2+(w-.15)*(j+.5)/n,y,B+.1)}
       plano([[u-w/2,y0+2.32,B+.08],[u+w/2,y0+2.32,B+.08],[u+w/2,y0+2.36,B+.08],[u-w/2,y0+2.36,B+.08]],'#fffaf0','luz')
     }
     const n=Math.max(1,Math.floor((W-.3)/1.15));for(let i=0;i<n;i++)panel(l+.15+(W-.3)*(i+.5)/n,(W-.3)/n-.1)
     mostrador(libre,B+1.35,1.4,{h:.78,c:'#e8e4dc',clase:'liso'});silla(libre,B+2.05,0,{c:'#3f6f78'})
     escaparate((u,w,b)=>{
       const h=Math.max(.55,b+.08);caja(u,0,-.5,w,h,.46,'#eceae4')
       const k=Math.max(2,Math.round(w/.42))
       for(let i=0;i<k;i++){const x=u-w/2+w*(i+.5)/k,q=h+.05+.3*(i%3)/2;caja(x,h,-.52,.24,q-h,.2,de('#d9d3c7','#b9cfd0','#e8ded0'));gafas(x-.0,q,-.47);if(fino&&i%2)gafas(x,h,-.36)}
     })
   },
   farmacia(){
     estante(l+W/2,W-.24,{h:2.35,n:7,c:'#f3f5f2',dato:4});for(const k of [-1,1])lateral(k,F-.9,B+.45,{c:'#f3f5f2',dato:6,n:6,h:2.1})
     mostrador(l+W/2,B+1.35,Math.min(W-1.6,2.6),{c:'#dfe8e0',clase:'liso',tapa:'#ffffff'})
     const u=l+W/2;caja(u,2.42,B+.08,.34,.11,.05,'#1f9b5b','luz');caja(u,2.305,B+.08,.11,.34,.05,'#1f9b5b','luz')
     escaparate((u,w,b)=>{const h=Math.max(.35,b+.05);caja(u,0,-.5,w,h,.45,'#e8efe8');muestras(u,-.48,w*.9,h,.15);cuadro(u,h+.5,Math.min(.6,w*.4),.8,de('#cfe3d6','#e7d8c4','#c8dbe6'),-.72,'#e9ece8')})
   },
   banco(){
     const c=acento
     caja(l+W/2,0,B+.06,W-.1,2.6,.05,mezcla(c,'#e8e8e4',.72));caja(l+W/2,1.95,B+.1,W-.1,.32,.05,c)
     for(let i=0,n=Math.max(1,Math.floor(W/2.3));i<n;i++)escritorio(l+W*(i+.5)/n,B+1.25,'#d6cfc1')
     caja(lado>0?r-.45:l+.45,0,-1.5,.62,1.75,.5,'#d3d7d8');pantalla(lado>0?r-.45:l+.45,1.15,.36,.27,mezcla(c,'#a9c7da',.5),-1.24)
     escaparate((u,w,b)=>{caja(u,b+.55,-.42,Math.min(1,w*.5),1.25,.03,mezcla(c,'#ffffff',.12));caja(u,b+.7,-.37,Math.min(.8,w*.4),.42,.03,'#e9e4da');caja(u,b+1.5,-.37,Math.min(.6,w*.3),.07,.03,'#f2efe8');caja(u,b+1.38,-.37,Math.min(.45,w*.24),.04,.03,'#f2efe8')})
     planta(libre+lado*W*.22,-.95,1.35);pantalla(l+W/2,1.25,1,.56,'#8fb0c6')
   },
   oficina(){
     const n=Math.max(1,Math.floor(W/2.2));for(let i=0;i<n;i++)escritorio(l+W*(i+.5)/n,B+1.5-(i%2)*.25)
     estante(l+W*.5-lado*W*.2,Math.min(1.6,W*.42),{h:1.95,n:5,dato:10,c:'#c8ab82',luz:false})
     for(let i=0;i<(W>3.4?2:1);i++)cuadro(l+W*.5+lado*(W*.14+i*.75),1.4,.55,.72,de('#c3d2cf','#d8c49c','#b8c4d4','#cfae96'))
     planta(lado>0?r-.4:l+.4,B+.5,1.5)
     // Fichas colgadas de cables tras el cristal.
     escaparate((u,w,b)=>{const k=Math.max(2,Math.min(5,Math.round(w/.52))),f=Math.min(3,Math.floor((2.05-b)/.42))
       for(let i=0;i<k;i++){const x=u-w/2+w*(i+.5)/k;if(fino)t.tubo(m,[[x-.12,y0+b+.3,-.3],[x-.12,yc-.4,-.3]],.0025,{c:'#9a9c9c'},3)
         for(let j=0;j<f;j++){const y=b+.42+j*.42;caja(x,y,-.3,.3,.32,.008,'#f4f1e8');plano([[x-.13,y0+y+.12,-.294],[x+.13,y0+y+.12,-.294],[x+.13,y0+y+.3,-.294],[x-.13,y0+y+.3,-.294]],de('#7fa4bd','#b99a72','#8ea37a','#c7b49a','#6f8ba3'),'producto',{dato:90})}}})
   },
   clinica(){
     mostrador(l+W/2+lado*W*.1,B+1.1,Math.min(2,W*.5),{h:1.08,c:'#dfe9e8',clase:'liso',tapa:'#ffffff'})
     caja(l+W/2,1.5,B+.05,W*.6,.5,.03,mezcla(acento,'#d5e5e4',.55));planta(lado>0?r-.4:l+.4,-1.2,1.3)
     for(let i=0;i<3;i++)silla((lado>0?r-.45:l+.45),-1.8-i*.55,-lado*Math.PI/2,{c:'#6fa0a3'})
     escaparate((u,w,b)=>{planta(u-w*.3,-.6,.7,b);if(w>1)caja(u+w*.15,b+.35,-.45,w*.4,.95,.02,'#e5eeec')})
   },
   peluqueria(){
     const n=Math.max(1,Math.floor((W-.4)/1.15))
     for(let i=0;i<n;i++){
       const u=l+.2+(W-.4)*(i+.5)/n;caja(u,.75,B+.05,.72,1.3,.04,'#3b3632');plano([[u-.32,y0+.8,B+.075],[u+.32,y0+.8,B+.075],[u+.32,y0+2,B+.075],[u-.32,y0+2,B+.075]],'#aeb9bb','pantalla',{uv:[[0,60],[0,60],[0,260],[0,260]]})
       caja(u,.7,B+.2,.95,.04,.32,'#ded5ca');muestras(u,B+.18,.6,.74,.07)
       t.torno(m,u,B+1,[[.26,y0],[.24,y0+.04],[.04,y0+.06],[.04,y0+.42]],{c:'#a7abad'},10);caja(u,.42,B+1,.56,.12,.54,'#26262a');caja(u,.54,B+1.25,.5,.5,.1,'#26262a');for(const k of [-1,1])caja(u+k*.29,.54,B+1,.06,.2,.44,'#333338')
     }
     mostrador(libre,-1.25,1,{c:mezcla(acento,'#d8cfc6',.6),clase:'liso'})
     lateral(-lado,-1.2,B+1.4,{n:5,dato:8,h:1.8})
     escaparate((u,w,b)=>{peana(u,-.5,w,b+.12,.36,'#e2d9cf');muestras(u,-.48,w*.8,b+.12,.1);planta(u+w*.36,-.55,.65,b+.1)})
   },
   barra(tam=.62){
     // Barra al fondo con botellero iluminado.
     const w=Math.min(6,W*tam),u=lado>0?r-w/2-.1:l+w/2+.1
     caja(u,0,B+.25,w,.9,.42,'#4c3527','madera');caja(u,.95,B+.03,w,1.35,.03,'#2f2723')
     for(let i=0;i<3;i++){const y=1.12+i*.42;caja(u,y,B+.16,w-.1,.03,.24,'#6b4a31','madera');botellas(u,y+.03,B+.17,w-.2)
       plano([[u-w/2+.08,y0+y-.002,B+.06],[u+w/2-.08,y0+y-.002,B+.06],[u+w/2-.08,y0+y-.002,B+.1],[u-w/2+.08,y0+y-.002,B+.1]],'#ffd08a','luz')}
     const v=B+1.35;caja(u,0,v,w,1.06,.46,mezcla('#6d472d',acento,.2),'madera');caja(u,1.06,v+.04,w+.06,.06,.6,'#3d2a20','madera');t.tubo(m,[[u-w/2,y0+.2,v+.36],[u+w/2,y0+.2,v+.36]],.018,{c:'#b9975a'},5)
     caja(u-w*.3,1.12,v-.02,.5,.36,.36,'#b9bdbf');caja(u-w*.3,1.4,v+.17,.36,.05,.02,'#33383a')
     t.tubo(m,[[u+w*.2,y0+1.12,v],[u+w*.2,y0+1.42,v],[u+w*.2,y0+1.44,v+.1]],.025,{c:'#d3b06a'},6)
     const n=Math.floor(w/(W>20?1.2:fino||W<10?.62:1.5));for(let i=0;i<n;i++)taburete(u-w/2+w*(i+.5)/n,v+.6)
     const k=Math.max(1,Math.round(w/(W>20?2:fino||W<10?1:2.2)));for(let i=0;i<k;i++)colgante(u-w/2+w*(i+.5)/k,v+.1,2.02,azar.fijo>.5?'#8a5a34':'#2b2e30')
     return [u,w]
   },
   bar(){
     kits.barra();pizarra(lado>0?l+W*.17:r-W*.17,1.35,Math.min(.8,W*.26),.95)
     escaparate((u,w)=>{const n=Math.max(1,Math.round(w/1.35));for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n;mesa(x,-.85);silla(x-.55,-.85,-Math.PI/2);silla(x+.55,-.85,Math.PI/2)}})
   },
   // En un salón de más de 20 m, menos mesas y sin lámparas: no cabría de cerca.
   comedor(){
     if(W>4.4)kits.barra(.45);else{caja(l+W/2,0,B+.25,W*.7,.95,.4,'#5a3d2a','madera');botellas(l+W/2,.95,B+.25,W*.6);for(let i=0;i<2;i++)cuadro(l+W*(.3+.4*i),1.55,.6,.45,de('#a5532f','#c6a15a','#6f8250'))}
     const c=azar.fijo>.45?mezcla('#f1ece1',acento,.12):null,nu=Math.max(1,Math.min(fino?W>20?4:8:4,Math.floor(W/(fino||W<10?1.75:3.4)))),nv=W>4.4?1:2
     for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const u=l+W*(i+.5)/nu,v=-.95-j*1.55;if(puerta!=null&&Math.abs(u-puerta)<.75&&!j)continue;mesa(u,v,{mantel:c});if(!fino&&W>10)continue;silla(u-.56,v,-Math.PI/2);silla(u+.56,v,Math.PI/2);if(W<20)colgante(u,v,1.85,mezcla(acento,'#3a332d',.5),.18)}
   },
   pub(){
     kits.barra(.75);for(const [u,w] of vano){if(w<.8)continue;mesa(u,-.8,{h:1.05,a:.55});taburete(u-.45,-.8);taburete(u+.45,-.8)}
     cuadro(lado>0?l+.6:r-.6,1.5,.7,.5,de('#7d2f45','#2f5d7d','#a5762f'))
   },
   cafe(){
     const u=l+W/2+lado*W*.14,w=Math.min(W*.6,2.4);vitrina(u,B+1.25,w)
     caja(u,0,B+.22,W*.7,.95,.4,'#8a6442','madera');caja(u-w*.2,.95,B+.25,.6,.42,.34,'#b4b8ba');caja(u-w*.2,1.3,B+.43,.5,.05,.02,'#23282a')
     for(let i=0;i<2;i++){const y=1.55+i*.38;caja(u,y,B+.15,w,.03,.24,'#9b734c','madera');botellas(u,y+.03,B+.15,w*.9,.2)}
     pizarra(lado>0?l+W*.17:r-W*.17,1.3,Math.min(.75,W*.28),1)
     for(let i=0;i<2;i++)colgante(u-w*.25+i*w*.5,B+1.35,1.95,azar.fijo>.5?'#d9cbb2':'#2f3a3a')
     escaparate((u,w)=>{const n=Math.max(1,Math.round(w/1.3));for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n;mesa(x,-.82,{a:.6});silla(x-.5,-.82,-Math.PI/2,{c:'#b08a5c'});silla(x+.5,-.82,Math.PI/2,{c:'#b08a5c'})}})
   },
   carne(){
     const w=Math.min(W*.7,3.6),u=l+W/2+lado*(W-w)*.25;vitrina(u,B+1.35,w,'carne')
     caja(l+W/2,.9,B+.04,W-.2,1.5,.03,'#e9ebe7','suelo');estante(l+W/2-lado*W*.3,W*.3,{h:2.1,n:5,dato:40})
     // Jamones y embutido colgados de una barra.
     t.tubo(m,[[u-w/2,y0+2.25,B+.4],[u+w/2,y0+2.25,B+.4]],.014,{c:'#a5a9ab'},4)
     const n=Math.floor(w/.24);for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n,j=i%3;t.torno(m,x,B+.4,j?[[0,y0+1.45],[.09,y0+1.55],[.085,y0+1.75],[.035,y0+2],[.02,y0+2.24]]:[[0,y0+1.6],[.03,y0+1.64],[.03,y0+2.15],[0,y0+2.24]],{c:j?de('#8a4a2c','#a4623a','#6f3a26'):'#7d2f25'},7)}
     escaparate((u,w,b)=>{caja(u,0,-.5,w,Math.max(.3,b+.05),.42,'#cdbd9f','madera');muestras(u,-.48,w*.9,Math.max(.3,b+.05),.17)})
   },
   horno(){
     const w=Math.min(W*.72,3.4),u=l+W/2+lado*(W-w)*.3;vitrina(u,B+1.3,w)
     // Baldas inclinadas con barras y hogazas.
     for(let i=0;i<4;i++){const y=1+i*.36;caja(u,y,B+.2,w,.03,.36,'#a97b4c','madera')
       const n=fino?Math.round(w/.17):6;for(let j=0;j<n;j++){const x=u-w/2+w*(j+.5)/n,c=de('#c98a45','#a9652c','#dcaa66','#8f5527')
         i%2?t.tubo(m,[[x,y0+y+.03,B+.1],[x,y0+y+.09,B+.2],[x,y0+y+.06,B+.34]],[.02,.045,.02],{c},6):t.torno(m,x,B+.22,[[.075,y0+y+.03],[.085,y0+y+.07],[.05,y0+y+.12],[0,y0+y+.13]],{c},7)}}
     caja(u,0,B+.2,w,.95,.36,'#8c6440','madera');pizarra(lado>0?l+W*.13:r-W*.13,1.35,Math.min(.65,W*.22),.9)
     for(let i=0;i<2;i++)colgante(u-w*.25+i*w*.5,B+1.4,1.95,'#c2a070')
     escaparate((u,w,b)=>{const h=Math.max(.5,b+.05);caja(u,0,-.5,w,h,.42,'#b48a5a','madera');const n=fino?Math.round(w/.2):W<10?4:2;for(let i=0;i<n;i++)t.torno(m,u-w/2+w*(i+.5)/n,-.5+(i%2)*.12,[[.08,y0+h],[.09,y0+h+.04],[.05,y0+h+.09],[0,y0+h+.1]],{c:de('#c98a45','#dcaa66','#8f5527','#e9d3a8')},7)})
   },
   helados(){
     vitrina(l+W/2+lado*W*.12,-1.5,Math.min(W*.66,3.6),'helado');caja(l+W/2,0,B+.25,W*.8,.95,.45,'#e9e4d8')
     for(let i=0,n=Math.max(2,Math.floor(W/1.2));i<n;i++)cuadro(l+W*(i+.5)/n,1.45,.62,.8,bien(de('#e8a7b0','#b9d3a0','#f0d28a','#8f5a3c')),B+.03,'#f3efe6')
     fila(l+W*.3,.95,B+.25,W*.25,.3,.2,12);for(let i=0;i<3;i++)colgante(l+W*(i+.5)/3,-1.6,2.05,mezcla(acento,'#ffffff',.2),.14)
     escaparate((u,w)=>{if(w>1.4){mesa(u-w*.2,-.7,{a:.55,c:'#e9e6df'});silla(u+w*.12,-.7,Math.PI/2,{c:'#d9b9a8'})}})
   },
   fruta(){
     const banca=(u,v,w)=>{const n=Math.max(1,Math.round(w/.48));for(let i=0;i<n;i++)for(let j=0;j<2;j++){
       const x=u-w/2+w*(i+.5)/n,y=.45+j*.24,z=v-.2-j*.38,c=de('#d8842c','#b8332b','#6d9440','#e3c23f','#8a3f5a','#c9d07a','#b5502f'),a=w/n*.46
       caja(x,0,z,a*2,y,.36,'#a67c4c','madera');if(fino)for(let p=0;p<4;p++)for(let q=0;q<3;q++)t.torno(m,x-a*.75+a*.5*p,z-.12+q*.12,[[.05,y0+y-.01],[.056,y0+y+.035],[0,y0+y+.085]],{c},6);else caja(x,y,z,a*1.8,.06,.32,c)}}
     // Cajones de fruta en tres alturas contra el fondo.
     for(let i=0;i<3;i++){
       const y=.55+i*.52,z=B+.24;caja(l+W/2,y,z,W-.3,.03,.44,'#a67c4c','madera')
       const q=Math.max(2,Math.floor((W-.3)/.5)),p=(W-.3)/q
       for(let j=0;j<q;j++){
         const x=l+.15+p*(j+.5),c=de('#d8842c','#b8332b','#6d9440','#e3c23f','#8a3f5a','#c9d07a','#b5502f','#e8dcb8')
         caja(x,y+.03,z,p*.92,.12,.36,'#c39a63','madera')
         if(fino){caja(x,y+.13,z-.05,p*.84,.04,.2,tono(c,.8));for(let k=0,n=W>7?3:4;k<n;k++)t.torno(m,x-p*.33+p*.66*k/(n-1),z+.12,[[.052,y0+y+.14],[0,y0+y+.23]],{c},6)}else caja(x,y+.13,z,p*.84,.07,.3,c)
       }
     }
     mostrador(libre,B+1.1,1.1)
     escaparate((u,w)=>banca(u,-.45,w));if(W>3)banca(l+W/2-lado*W*.2,-1.9,1.5)
   },
   plantas(){
     for(let k=0;k<3;k++)caja(l+W/2,0,B+.25+k*.34,W-.5,1.15-k*.36,.34,'#a8845a','madera')
     const n=Math.floor(W/.38);for(let i=0;i<n;i++)for(let k=0;k<3;k++)planta(l+.4+(W-.8)*(i+.5)/n,B+.25+k*.34,.55+.3*azar(),1.15-k*.36)
     mostrador(libre,B+1.9,1.2);escaparate((u,w,b)=>{const k=Math.max(2,Math.round(w/.42));for(let i=0;i<k;i++)planta(u-w/2+w*(i+.5)/k,-.5-(i%2)*.18,.7+.4*azar(),b)})
   },
   hotel(){
     mostrador(l+W/2+lado*W*.16,B+.95,Math.min(2.6,W*.42),{h:1.1,c:'#8d6a48',tapa:'#e8e0d0'})
     caja(l+W/2+lado*W*.16,1.3,B+.05,Math.min(2.8,W*.46),1.1,.04,'#6f5138','madera')
     silueta(l+W/2-lado*W*.22,-1.7,1.7,'#7d8a84');mesa(l+W/2-lado*W*.22,-.95,{a:.6,h:.42});planta(lado>0?l+.45:r-.45,-1.1,1.6)
     for(let i=0,n=Math.max(2,Math.floor(W/1.7));i<n;i++)colgante(l+W*(i+.5)/n,-1.6,2.1,'#d9c8a6',.2)
     cuadro(l+W/2-lado*W*.22,1.45,1.1,.7,'#8fa9b3')
   },
   arte(){
     const n=Math.max(2,Math.floor(W/1.15));for(let i=0;i<n;i++){const h=.6+.4*azar(),u=l+W*(i+.5)/n;cuadro(u,1.2,.7,h,de('#b9673f','#44657d','#cdb06a','#7f8f68','#92504a'));if(fino)for(let k=0;k<4;k++)caja(u+(azar()-.5)*.4,1.3+azar()*(h-.35),B+.12,.12+.2*azar(),.08+.18*azar(),.01,color(),'liso',{sin:'abrl'})}
     caja(l+W/2,0,-D*.55,.4,1.05,.4,'#f0ece4');t.torno(m,l+W/2,-D*.55,[[.1,y0+1.05],[.14,y0+1.2],[.05,y0+1.35],[.09,y0+1.5],[0,y0+1.58]],{c:'#8d6b4c'},10)
     escaparate((u,w,b)=>{cuadro(u,b+.4,Math.min(.95,w*.55),.75,de('#5c7f8d','#c08a4e','#94554a'),-.62,'#8a6a45')})
   },
   foto(){
     estante(l+W/2-lado*W*.18,W*.5,{h:2,n:5,dato:24,c:'#3b3f42'});mostrador(libre,B+1.2,1.4,{c:'#5b6064',clase:'liso'})
     for(let i=0;i<3;i++)cuadro(l+W/2+lado*W*(.1+.13*i),1.3+(i%2)*.35,.32,.42,de('#c9ab8a','#9fb3bd','#d7c7b0'))
     escaparate((u,w,b)=>{const n=Math.max(2,Math.round(w/.42));for(let i=0;i<n;i++)cuadro(u-w/2+w*(i+.5)/n,b+.12+(i%2)*.5,.28,.38,de('#c8a88c','#8fa5b0','#d9c9b2','#a4877a','#6f8290'),-.42-(i%2)*.12,de('#2d2b29','#c2a26a','#efece5'))})
   },
   movil(){
     caja(l+W/2,.9,B+.05,W-.3,1.4,.04,mezcla(acento,'#e8ebec',.55))
     // Fundas y cajas colgadas en el panel, y televisores.
     const mt=W>3.4&&oficio==='tecnologia'
     for(let i=0;i<4;i++)for(let j=0,n=Math.floor((W-.7)*(mt?.5:1)/.17);j<n;j++)caja((izq?r-.35:l+.35)+(izq?-1:1)*j*.17,1+i*.31,B+.12,.1,.2,.04,de('#2b3036','#e9e9e4','#3d6f93','#b8584c','#8d9aa0','#d9b35a'))
     if(mt)for(let i=0;i<2;i++)pantalla(l+W/2+(izq?-1:1)*(.55),1+i*.62,.95,.54,de('#5b93b5','#7f9f76','#b78a5a'),B+.12)
     mostrador(libre,B+1.2,1.5,{c:'#eceeee',clase:'liso',tapa:mezcla(acento,'#ffffff',.3)});0
     if(W>3.6){caja(l+W/2-lado*W*.15,.86,-D*.5,1.3,.05,.6,'#dcc49c','madera');for(const k of [-1,1])caja(l+W/2-lado*W*.15+k*.5,0,-D*.5,.08,.86,.5,'#f1f1ee');if(fino)for(let i=0;i<4;i++)caja(l+W/2-lado*W*.15-.45+i*.3,.91,-D*.5+.1,.08,.012,.16,'#16181a')}
     escaparate((u,w,b)=>{const h=b+.3;caja(u,0,-.46,w,h,.32,'#eceeee');const n=Math.max(2,Math.round(w/.3));for(let i=0;i<n;i++){const x=u-w/2+w*(i+.5)/n;pantalla(x,h+.06,.08,.15,de('#7fb0cc','#c98fa6','#8fbf9c','#d8b774'),-.45)}})
   },
   hogar(){
     estante(l+W*.5-lado*W*.2,W*.42,{h:2.1,n:4,c:'#a57d54',dato:60});silueta(libre,-1.7,1.6,de('#8b9a92','#b3795a','#c9b999'))
     cuadro(libre,1.45,.95,.65,'#b98f5f');mostrador(l+W*.5-lado*W*.2,B+1.2,1)
     // Telas colgadas y una lámpara de pie.
     escaparate((u,w,b)=>{const n=Math.max(2,Math.round(w/.34));for(let i=0;i<n;i++)caja(u-w/2+w*(i+.5)/n,b+.55,-.62,w/n*.94,1.45,.05,mezcla(color(),'#e6dccb',.45),'ropa');caja(u,b+2,-.62,w,.03,.03,'#6d5138');peana(u,-.45,w,Math.max(.12,b),.3,'#cbb691');muestras(u,-.42,w*.7,Math.max(.12,b),.2)})
   },
   zapatos(){
     // Pares sueltos en baldas y cajas apiladas detrás.
     const par=(u,y,v)=>{const c=de('#2a2726','#6b3f28','#a87446','#7c2f35','#e4dccd','#31475a','#b98a5c'),s=de('#e8e2d4','#1f1d1c','#8a6a48');for(const k of fino?[-.058,.058]:[0]){const a=fino?.085:.19
       caja(u+k,y,v,a,.022,.25,s);caja(u+k,y+.022,v+.06,a*.96,.05,.125,c);caja(u+k,y+.022,v-.065,a*.88,.085,.115,c)}}
     estante(l+W/2,W-.3,{h:2.2,n:7,c:'#d9cbb2',dato:6})
     for(let i=0;i<4;i++){const y=.42+i*.38,u=lado>0?l+.2:r-.2;caja(u,y,-D*.5,.32,.025,D*.5,'#cdb592','madera');for(let j=0,n=fino?Math.floor(D*.5/.3):2;j<n;j++)par(u,y+.025,-D*.75+D*.5*(j+.5)/n)}
     mostrador(libre,B+1.15,Math.min(1.3,W*.4));caja(l+W/2,0,-D*.5,Math.min(1.1,W*.35),.42,.42,'#7a4b3a','ropa')
     escaparate((u,w,b)=>{for(let k=0;k<3;k++){const y=Math.max(.12,b)+k*.24,v=-.4-k*.2;caja(u,k?y-.03:0,v,w,k?.03:y,.24,'#e6dcc8');for(let i=0,n=Math.max(2,Math.floor(w/.3));i<n;i++)par(u-w/2+w*(i+.5)/n,y,v)}})
   },
   costura(){
     // Taller de arreglos: máquina, tabla con telas, hilos en la pared y encargos colgados.
     lateral(-lado,F-1.6,B+.4,{n:4,c:'#cdb592',dato:60,h:1.7});perchero(libre,B+.55,Math.min(2.4,W*.4))
     for(const u of [libre,libre-lado*1.5]){if(u<l+.7||u>r-.7)continue
       caja(u,.7,-D*.42,1.15,.04,.56,'#c9ab82','madera');for(const k of [-1,1])caja(u+k*.5,0,-D*.42,.05,.7,.48,'#4d5154')
       caja(u+.12,.74,-D*.42,.4,.05,.17,'#e9e6df');caja(u+.27,.79,-D*.42,.1,.2,.13,'#e9e6df');caja(u+.1,.93,-D*.42,.4,.08,.12,'#e9e6df');caja(u-.08,.79,-D*.42,.05,.15,.09,'#cfd2d2');caja(u-.32,.74,-D*.42,.32,.06,.36,color(),'ropa');silla(u,-D*.42-.55,Math.PI)}
     if(fino)for(let i=0;i<3;i++)for(let j=0;j<12;j++)caja(l+W/2-.7+j*.12,1.5+i*.15,B+.09,.045,.08,.045,de('#b8342b','#2f6d9a','#d8a22e','#f0ece2','#3f7a4c','#7a4b7c','#2d2f31'))
     escaparate((u,w,b)=>{peana(u,-.5,w,Math.max(.1,b),.5,'#d9cdb8');const n=Math.max(1,Math.floor(w/1.1));for(let i=0;i<n;i++)maniquiEn(u-w/2+w*(i+.5)/n,-.52,b)})
   },
   tatuaje(){
     for(let i=0;i<3;i++)for(let j=0,n=Math.max(2,Math.floor((W-.5)/.42));j<n;j++)cuadro(l+.25+(W-.5)*(j+.5)/n,1+i*.46,.28,.34,de('#ece6d8','#e3d6bd','#c9563f','#4a7a86','#2e3134'))
     const u=libre;caja(u,.5,-D*.55,1.75,.14,.62,'#1f2022','ropa');caja(u,0,-D*.55,.3,.5,.4,'#8f9294');caja(u-.62,.6,-D*.55,.5,.22,.6,'#1f2022','ropa');taburete(u+.2,-D*.55+.62,'#1f2022')
     mostrador(lado>0?l+W*.32:r-W*.32,B+1.1,1.1,{c:'#33302e',tapa:'#d9d5cc'});colgante(u,-D*.55,1.95)
     escaparate((u,w,b)=>{peana(u,-.45,w,Math.max(.12,b),.3,'#33302e');planta(u-w*.3,-.5,.55,Math.max(.12,b));cuadro(u+w*.12,b+.4,Math.min(.6,w*.5),.75,'#e6dfd0',-.6)})
   },
   dulces(){
     // Baldas y botes de caramelos de colores, y las cajas de granel delante.
     const vivo=()=>de('#d8434f','#f0a93a','#f2d65c','#6db35c','#4aa0c9','#d46fa8','#f4efe4','#7a4a30')
     const bote=(u,y,v)=>{const c=vivo();if(!fino)return caja(u,y,v,.15,.2,.15,c);t.torno(m,u,v,[[.07,y0+y],[.078,y0+y+.02],[.078,y0+y+.15],[.055,y0+y+.18]],{c},9);t.torno(m,u,v,[[.06,y0+y+.18],[.06,y0+y+.21],[0,y0+y+.212]],{c:'#b8342b'},9)}
     estante(l+W/2,W-.3,{h:2.25,n:6,c:'#f1edea',dato:26});mostrador(libre,B+1.15,Math.min(1.4,W*.45),{c:'#c8387c',clase:'liso',tapa:'#ffffff'})
     for(const k of [-1,1])for(let i=0;i<4;i++){const u=k<0?l+.2:r-.2,y=.5+i*.36;caja(u,y,-D*.5,.3,.025,D*.45,'#f1edea');for(let j=0,n=fino?Math.floor(D*.45/.2):3;j<n;j++)bote(u,y+.025,-D*.725+D*.45*(j+.5)/n)}
     escaparate((u,w,b)=>{const h=Math.max(.35,b+.06);caja(u,0,-.48,w,h,.42,'#f1edea');for(let k=0;k<2;k++)for(let i=0,n=Math.max(2,Math.floor(w/.2));i<n;i++)bote(u-w/2+w*(i+.5)/n,h,-.38-k*.18)})
   },
   // Portal o vivienda: buzones, puerta de la escalera y visillos. Estimado.
   zaguan(){
     if(puerta!=null){
       const u=Math.min(r-.55,Math.max(l+.55,puerta)),k=u>l+W/2?-1:1
       caja(u,0,B+.03,.86,2.06,.05,'#6f5138','madera');caja(puerta,0,-.62,.85,.014,.46,'#4b443b')
       if(W>2.1)for(let i=0;i<(fino?3:1);i++)for(let j=0;j<(fino?4:1);j++)fino?caja(u+k*(.72+j*.27),1.05+i*.17,B+.06,.25,.15,.13,'#8f9290'):caja(u+k*1.1,1.05,B+.06,1.06,.49,.13,'#8f9290')
     }
     escaparate((u,w,b)=>plano([[u-w/2,y0+b,-.27],[u+w/2,y0+b,-.27],[u+w/2,yc-.1,-.27],[u-w/2,yc-.1,-.27]],'#e4dccb','ropa'))
   },
   deporte(){
     caja(l+W/2,1,B+.06,W-.5,1.3,.02,'#aeb9bb');for(let i=0,n=Math.floor(W/.75);i<n;i++)caja(l+W*(i+.5)/n,0,-D*.55,.58,.012,1.5,de('#7d6b91','#6f9a95','#a5746b'))
     planta(lado>0?r-.4:l+.4,B+.5,1.5);estante(l+.7,.9,{h:1.1,n:3,dato:80,c:'#c9ab82',luz:false})
     escaparate((u,w,b)=>{planta(u-w*.34,-.55,.8,b);planta(u+w*.34,-.55,.6,b)})
   }
 }
 function maniquiEn(u,v,y){const a=t.lote(m),i=a.total;maniqui(u,v);for(let k=i;k<a.total;k++)a.p[k*4+1]+=Math.round(y*1000)}
 for(const f of propias.generos)Object.assign(kits,f({t,m,l,r,W,D,B,y0,fino,lado,libre,de,caja,estante,lateral,mostrador,escaparate,cuadro}))
 kits[sala.kit??(oficio==='ferreteria'?'ferreteria':tipo)]()
 // El suelo va al final: se oscurece al pie de cada mueble y junto a las paredes.
 const lampara=t.lamparas,sx=fino?Math.min(28,Math.round(W/.36)):1,sz=fino?Math.round(D/.36):1
 t.lamparas=(x,y,z,...n)=>{
   let k=1-.3*Math.exp(-Math.min(x-l,r-x,z-B)/.22)
   for(const [a,b,c,d,f] of huellas){const p=Math.max(a-x,0,x-b),q=Math.max(c-z,0,z-d);k*=1-.6*f*Math.exp(-Math.hypot(p,q)/.16)}
   return lampara(x,y,z,...n).map(v=>v*Math.max(.22,k))
 }
 for(let i=0;i<sx;i++)for(let j=0;j<sz;j++){
   const a=l+W*i/sx,b=l+W*(i+1)/sx,c=F-(D-.2)*j/sz,d=F-(D-.2)*(j+1)/sz
   plano([[a,y0,c],[b,y0,c],[b,y0,d],[a,y0,d]],suelo,'suelo',{dato:madera})
 }
 t.lamparas=null
}
