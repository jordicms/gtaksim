import * as T from 'three'
import {random,collides} from '../../../geo.js'
import {box,tube,cone,ball} from '../../../art.js'
import {offset,localPoint} from '../../../ratlla.js'
import {inland} from '../../../terrers.js'
import {Obra,OBRA as O,materialObra,encendido} from './obra.js'
import {firme,losa,rect} from './firme.js'
import {palmeras} from './palmeras.js'
import {arena,materialArena} from './arena.js'
import {matas} from './matas.js'
import {cierre,murete,tubos} from './muros.js'
import {Letreros} from './letreros.js'

// Lo común a todos los tramos de Ferrandis Salvador: suelo de la avenida,
// palmeras, farolas, cierres, patios hundidos y la arena que se mete en el paseo.
// Cada tramo añade lo suyo con `propio`. Los planos son los del juego: no se
// mueve ni un cierre ni una huella.
let obraMat,arenaMat
const piezas=new Set([box,tube,cone,ball])
// Un recorrido de la escena para toda la avenida: lo que puede haber que cambiar.
let censo
function sueltas(scene){
 if(censo)return censo
 censo={copas:[],lisas:[],setos:[]}
 scene.traverse(q=>{
   if(!q.isInstancedMesh)return
   if(q.geometry.name==='Palmera.Tronco'&&!/^Gráficos/.test(q.parent?.name))censo.copas.push(q)
   if(q.userData.detail===undefined)return
   if(q.geometry===tube)censo.lisas.push(q);else if(q.geometry.name==='Seto.Copa')censo.setos.push(q)
 })
 return censo
}
// Los sombreadores se encargan al empezar y la tarjeta los prepara mientras se
// levanta el tramo: así no se para el juego la primera vez que se ven.
let avisada=false
function calentar({scene,renderer,camera},mallas){
 if(avisada||!renderer?.compileAsync)return
 avisada=true
 const g=new T.Group();g.add(...mallas.map(([material,atributos])=>{
   const b=new T.BufferGeometry();for(const [k,n] of Object.entries(atributos))b.setAttribute(k,new T.Float32BufferAttribute(new Float32Array(3*n),n))
   const q=new T.Mesh(b,material);q.receiveShadow=q.castShadow=true;return q
 }))
 renderer.compileAsync(g,camera,scene).catch(()=>{})
}
export function avenida({z0,z1,arena:playa,especie,propio}){
 return function* montar(ctx){
   const {scene,map,mat,small,camera,s,almacen}=ctx,survey=map.street||map.inland,{height,terrers:plan,eurosol}=survey,r=random(Math.round(z0*7))
   obraMat??=materialObra(mat.uniforms,small);arenaMat??=materialArena(mat.uniforms,small)
   calentar(ctx,[[obraMat,{position:3,normal:3,uv:2,color:4,obra:2}],...playa?[[arenaMat,{position:3,normal:3,uv:2,cubre:1}]]:[]])
   const o=new Obra(height),rotulos=new Letreros(),plantas={lista:[],r},fuera=[],tz=(x,z)=>localPoint(plan.at,x,z),en=z=>z>=z0&&z<z1
   // Hueco orientado del que se quitan las piezas sueltas del juego.
   const quita=(q,w,l,y0=.02,y1=3,{rotulo=true}={})=>fuera.push({x:q[0],z:q[1],c:Math.cos(q[2]||0),s:Math.sin(q[2]||0),w:w/2,l:l/2,y0,y1,rotulo,R:Math.hypot(w,l)/2})
   yield* firme(o,plan,height,[z0,z1])
   yield
   // BUS en la calzada: pintura plana donde el juego pone listones.
   for(const f of plan.features)if(f.kind==='bus_stop'&&en(f.z)&&f.z<2410){
     const k=Math.sign(f.d),z=f.z+4*k,d=.84*k
     quita(plan.at(z+k*.5,d+k*.78),2.3,1.9,-.02,.06)
     ;['111101110101111','101101101101111','111100111001111'].forEach((g,j)=>{for(let i=0;i<15;i++)if(g[i]==='1'){
       const t=z+k*Math.floor(i/3)*.255,e=d+k*(.03+j*.61+i%3*.15),P=(a,b)=>{const [X,Z]=plan.at(t+a,e+b);return [X,height(X,Z)+.03,Z]}
       o.cara([P(-.128,-.076),P(.128,-.076),P(.128,.076),P(-.128,.076)],O.liso,'#bd9a3e')
     }})
   }
   // Farolas: báculo gris con brazo corto, donde ya alumbran las del juego.
   const farolas=[]
   for(const [x,y,z] of ctx.world.lights){
     if(z<z0-6||z>z1+6||Math.abs(y-height(x,z)-6.151)>.02)continue
     const [t,d]=tz(x,z);if(!en(t)||Math.abs(d-inland(t)-1.03)>.15)continue
     const q=plan.at(t,d-1.34);farolas.push(q);quita(q,1.1,.6,.02,6.6);quita(plan.at(t,d-.3),2.6,.6,6,6.6)
     o.poste(q,O.metal,'#8d9592',0,0,0,.42,.105,10,.1);o.poste(q,O.metal,'#9aa19e',0,0,.42,6.02,.075,9,.045);o.caja(q,O.granito,'#a9a59b',0,0,.15,.34,.05,.34,{bisel:.02})
     const P=(u,h)=>{const [X,Z]=offset(q,u,0);return [X,height(q[0],q[1])+h,Z]}
     o.tubo([P(0,5.9),P(.05,6.08),P(.3,6.2),P(.9,6.25)],.034,O.metal,'#9aa19e',7);o.caja(q,O.metal,'#5d6665',1.24,0,6.245,.82,.085,.26,{bisel:.03,rz:.03});o.caja(q,O.vidrio,'#d8d4c4',1.24,0,6.196,.6,.02,.19)
     // Papelera de rejilla colgada del báculo, una sí y otra no.
     if(farolas.length%2){o.poste(q,O.metal,'#56615d',-.02,.23,.52,1.0,.15,10,.17);o.poste(q,O.metal,'#3f4846',-.02,.23,.98,1.02,.178,10)}
   }
   yield
   // Cierres de parcela a los dos lados.
   if(!propio?.cierres)for(const f of plan.fences){
     if(!en(f.z))continue
     const q=plan.at(f.z,f.d),l=Math.hypot(...[0,1].map(i=>plan.at(f.a,f.d)[i]-plan.at(f.b,f.d)[i]))+.02
     quita(q,.62,l+.5,.02,2.35);cierre(o,q,l,f.side,f.type,plantas)
   }
   yield
   // Patios hundidos: solado, muros, antepecho y pasamanos.
   for(const c of eurosol?.courts??[]){
     const [t]=tz(c.origin[0],c.origin[1]);if(!en(t))continue
     yield
     const {number,floor,datum,plans,walls,planters}=c,suelo=number===124?'#e2d6c1':number===138?'#dcc3a6':'#dccab0'
     for(const p of plans)losa(o,p,datum+floor+.012,O.gres,suelo,.33,c.origin[2])
     const [m,col,tapa,rail]=number===124?[O.liso,'#efeadd','#f4f0e4','#eae7dc']:number===138?[O.plaqueta,'#8c6557','#e6d6ba','#2f6b4c']:[O.mamposteria,'#b3a284','#e2d3b2','#2f6b4c']
     for(const {q,l,w,style} of walls){
       quita(q,w+.3,l+.12,floor+datum-height(q[0],q[1])-.3,1.9)
       const calle=style==='street',base=height(q[0],q[1]),arriba=calle?.82:1.0,n=Math.ceil(l/4)
       for(let j=0;j<n;j++){
         const e=l/n,k=offset(q,0,(j+.5-n/2)*e),y=height(k[0],k[1]),abajo=datum+floor-y-.05
         o.caja(k,m,col,0,0,(arriba+abajo)/2,w,arriba-abajo,e+.01,{piso:.6});o.caja(k,O.granito,tapa,0,0,arriba+.035,w+.09,.07,e+.02,{bisel:.018})
         if(calle||number===124)tubos(o,k,e,arriba+.06,arriba+.44,rail,{barras:number===124?.14:0,r:.022})
       }
     }
     for(const {q,r:R} of planters){const h=number===124?1.57:1.26,alto=datum+floor+h-height(q[0],q[1]);quita(q,2.6*R,2.6*R,alto+.12,alto+2);for(let i=0;i<5;i++){const a=i*1.57+R,[x,z]=offset(q,Math.cos(a)*R*.5,Math.sin(a)*R*.5);plantas.lista.push({x,z,y:datum+floor+h+.02,ancho:R*.8,alto:.95})}}
   }
   for(const a of eurosol?.aprons??[]){
     const [t]=tz(a.q[0],a.q[1]);if(!en(t))continue
     const verde=/^#(8|9)/.test(a.color)&&a.color!=='#bc8d68',p=rect(offset(a.q,(a.ax+a.bx)/2,(a.az+a.bz)/2),a.bx-a.ax,a.bz-a.az)
     losa(o,p,(x,z)=>height(x,z)+a.h+.006,verde?O.seto:O.gres,verde?'#77883f':a.color,verde?0:.4,a.q[2])
   }
   yield
   const duros=[],edificios=[]
   if(propio)yield* propio({o,rotulos,plantas,quita,height,plan,survey,r,s,small,offset,duros})
   yield
   for(const b of map.buildings){const [x,z]=b.p[0];if(x<-400||z<z0-60||z>z1+60)continue;const [t,d]=tz(x,z);if(t>z0-40&&t<z1+40&&d>4&&d<70)edificios.push(b.p)}
   // Palmeras: donde están las del juego, con su altura.
   const palmas=[],{copas,lisas,setos}=sueltas(scene)
   yield
   const m=new T.Matrix4(),p=new T.Vector3(),e=new T.Vector3(),g=new T.Quaternion(),vistas=new Set()
   for(const q of copas)for(let i=0;i<q.count;i++){
     q.getMatrixAt(i,m);m.decompose(p,g,e);if(p.z<z0-30||p.z>z1+30||e.y<2)continue
     const pie=new T.Vector3(0,-.5,0).applyMatrix4(m),[t,d]=tz(pie.x,pie.z);if(!en(t)||d<-60||d>70)continue
     const k=pie.x.toFixed(1)+pie.z.toFixed(1);if(vistas.has(k))continue;vistas.add(k)
     palmas.push({x:pie.x,y:pie.y,z:pie.z,h:e.y,fin:[p.x*2-pie.x,p.z*2-pie.z],especie:especie?.(t,d,e.y,r)??(e.y>8.6?'washingtonia':d>25?'datilera':'canaria')})
   }
   yield
   // Las de la playa son de otra hechura: tronco liso de 20 cm.
   for(const q of lisas)for(let i=0,a=q.instanceMatrix.array;i<q.count;i++){
     const z=a[i*16+14],x=a[i*16+12];if(z<z0-20||z>z1+20||x<plan.at(z,0)[0]||x>plan.at(z,130)[0])continue
     q.getMatrixAt(i,m);m.decompose(p,g,e);if(Math.abs(e.x-.2)>.002||Math.abs(e.z-.2)>.002||e.y<3.8)continue
     const pie=new T.Vector3(0,-.5,0).applyMatrix4(m),[t]=tz(pie.x,pie.z);if(en(t))palmas.push({x:pie.x,y:pie.y,z:pie.z,h:e.y,fin:[p.x*2-pie.x,p.z*2-pie.z],lisa:true,especie:r()<.6?'datilera':'washingtonia'})
   }
   // Matas de bola del juego: ramas de verdad en el mismo sitio y talla.
   const seto=q=>q.geometry.name==='Seto.Copa',maceta=new Set()
   for(const q of setos)for(let i=0;i<q.count;i++){
     q.getMatrixAt(i,m);m.decompose(p,g,e);const [t,d]=tz(p.x,p.z);if(p.z<z0-20||p.z>z1+20||!en(t)||d<-45||d>70)continue
     maceta.add(p.x.toFixed(2)+p.z.toFixed(2));const giro=new T.Euler().setFromQuaternion(g,'YXZ').y,l=Math.max(1,Math.round(e.z/1.1))
     for(let j=0;j<l;j++){const v=((j+.5)/l-.5)*e.z*1.2,x=p.x+Math.sin(giro)*v,z=p.z+Math.cos(giro)*v;plantas.lista.push({x,z,y:p.y-e.y*.45,ancho:Math.max(.3,e.x*.58),alto:Math.max(.3,e.y*.95),tono:d>12?'#b9c08f':undefined})}
   }
   yield
   const bosque=yield* palmeras(ctx,palmas,'Ferrandis '+z0)
   yield
   const verde=matas(ctx,plantas.lista,'Ferrandis '+z0)
   yield
   const geo=playa&&(yield* arena(height,plan,{z0,z1},{duros,edificios,small,fondo:7})),manto=geo&&new T.Mesh(geo,arenaMat)
   yield
   const malla=o.malla(obraMat,'Obra · Ferrandis '+z0)
   yield
   const letras=rotulos.malla(height,'Rótulos · Ferrandis '+z0),nuevas=[malla,manto,letras].filter(Boolean)
   if(manto){manto.name='Arena · Ferrandis '+z0;manto.receiveShadow=true;manto.renderOrder=1}
   for(const q of nuevas)scene.add(q)
   yield
   // Se apartan las piezas del juego que ocupan esos sitios.
   const guardado=almacen(),casillas=new Map()
   for(const q of fuera)for(let i=Math.floor((q.x-q.R)/8);i<=(q.x+q.R)/8;i++)for(let j=Math.floor((q.z-q.R)/8);j<=(q.z+q.R)/8;j++){const k=i*4096+j;casillas.has(k)?casillas.get(k).push(q):casillas.set(k,[q])}
   const tapa=(x,y,z,rotulo)=>casillas.get(Math.floor(x/8)*4096+Math.floor(z/8))?.some(q=>{const u=x-q.x,v=z-q.z,h=y-height(q.x,q.z);return h>q.y0&&h<q.y1&&(!rotulo||q.rotulo)&&Math.abs(u*q.c-v*q.s)<q.w&&Math.abs(u*q.s+v*q.c)<q.l})
   const cajaZ=[z0-40,z1+40],hoja=q=>/^Palmera\./.test(q.geometry.name)
   yield* guardado.apartar(scene,(x,z)=>z>cajaZ[0]&&z<cajaZ[1]&&x>-420&&x<1100,(q,x,y,z)=>{
     if(q.userData.detail===undefined)return false
     if(seto(q))return maceta.has(x.toFixed(2)+z.toFixed(2))
     if(palmas.some(a=>a.lisa&&(Math.hypot(a.fin[0]-x,a.fin[1]-z)<.12&&Math.abs(y-a.y-a.h)<.5||q.geometry===tube&&Math.hypot((a.x+a.fin[0])/2-x,(a.z+a.fin[1])/2-z)<.03)))return true
     if(hoja(q)||q.geometry===ball)if(palmas.some(a=>Math.hypot(a.fin[0]-x,a.fin[1]-z)<.32&&(q.geometry!==ball||y-a.y>a.h*.8)||hoja(q)&&Math.hypot(a.x-x,a.z-z)<.45))return true
     return piezas.has(q.geometry)&&!!tapa(x,y,z)
   })
   const planos=scene.children.filter(q=>q.isMesh&&!q.isInstancedMesh&&q.geometry.type==='PlaneGeometry'&&q.material.isMeshBasicMaterial&&tapa(q.position.x,q.position.y,q.position.z,true))
   return {malla,manto,bosque,verde,letras,guardado,palmas,
     activar(si){for(const q of nuevas)q.visible=si;if(verde)verde.visible=si;bosque?.ver(si);guardado.poner(!si);for(const q of planos)q.visible=!si},
     actualizar(rhythm){encendido.value=1-rhythm.light;bosque?.actualizar(s.t,camera);if(letras)letras.material.emissiveIntensity=.42*(1-rhythm.light)},
     soltar(){this.activar(false);for(const q of nuevas){scene.remove(q);q.geometry.dispose()}if(letras){letras.material.map.dispose();letras.material.dispose()}if(verde){scene.remove(verde);verde.dispose()}bosque?.soltar()}}
 }
}
export {collides,murete}
