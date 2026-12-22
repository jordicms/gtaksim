import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,plataforma,adoquin} from '../trazos.js'
import {ribbon} from '../../ribbon.js'
import {ferro,senda,matilde,eivissaMar,cid,felip,jaumeNorte,jaumeCuna,jaumeGiro,jaumeSur} from './secciones.js'

export function dibuja(view){
 const {viario:v}=view
 if(!v.runs.get(cid))return
 marcasLote(view)
 firmeSinAcera(view)
 const {run,marca,barra,rumbo,alto,ceda,treinta,zigzag,cebreado}=trazos(view)
 // Gran Avinguda: doble raya hasta la cuña y tercer carril para girar.
 for(const d of [-.13,.13]){marca(jaumeNorte,d,{w:.1,a:1347,b:1260});}
 const abre=(id,z0,z1,d0,d1)=>{
   const r=run(id),[a,b]=[r.chain(z0),r.chain(z1)]
   for(let i=0;i<8;i++)for(const k of [-1,1]){
     const [s,t]=[a+(b-a)*i/8,a+(b-a)*(i+1)/8],q=j=>k*(d0+(d1-d0)*j/8)
     view.strip(view.paint,r.at(s,q(i)),r.at(t,q(i+1)),.12,0,.041,'#f4f1e4')
   }
 }
 abre(jaumeNorte,1347,1355,.13,.5);abre(jaumeCuna,1355.5,1377.5,.5,1.5)
 for(const d of [-1.5,1.5]){
   marca(jaumeGiro,d,{a:1378,b:1398});marca(jaumeGiro,d,{a:1399,b:1416,trazo:1.8,paso:3})
   marca(jaumeSur,d,{a:1436.5,b:1440,trazo:1.8,paso:3})
 }
 cebreado(jaumeCuna,1359,1375,s=>-.35-.06*(run(jaumeCuna).length-s),s=>.35+.06*(run(jaumeCuna).length-s),{paso:2.4,sesgo:.9})
 rumbo(jaumeGiro,1391,0,-1,true);rumbo(jaumeGiro,1405,0,-1,true)
 ceda(jaumeGiro,1416.5,-1.4,1.4,true)
 rumbo(jaumeGiro,1405,3.2);rumbo(jaumeGiro,1405,-3.2,0,true)
 zigzag(jaumeNorte,1283,1262,3.3,4.6);zigzag(jaumeNorte,1324,1317,-3.3,-4.6)
 // Matilde Salvador sale a la avenida con STOP.
 alto(matilde,-417.6,-2.4,2.5)
 rumbo(matilde,-560,.7);rumbo(matilde,-500,.7)
 // Eivissa y Felip II: límite de 30 y detención en Ferrandis.
 treinta(eivissaMar,-192,-.3);barra(eivissaMar,-186.4,-3.9,3,.36)
 for(const x of [-187,-267,-326,-367])treinta(felip,x,-.45)
 alto(cid,-167.5,-1.6,1.4)
 // El Cid: canto claro entre el adoquín y la losa.
 for(const k of [-1,1])marca(cid,k<0?-1.92:1.62,{w:.12,c:'#d9cdbd',a:-404,b:-169})
 adoquin(view,run(cid),-405,-168.6,-1.95,1.65,'#8f9293')
 rumbo(cid,-395,0)
 sendaGris(view,run(ferro),v.footpaths.get(senda))
}

// Senda gris a poniente de Ferrocarril, tras un separador claro. En Z 1418 se
// aparta de la calle y baja hacia el paso de Gimeno Tomás.
function sendaGris({asphalt,paving,paint,height},r,p){
 const x=(z,d)=>r.at(r.chain(z),d)[0],filas=[]
 for(let z=1260;z<=1418;z+=4)filas.push(z)
 filas.push(1420)
 plataforma(filas.map(z=>[z,x(z,-5),x(z,-2.25)]),asphalt,height,'#ffffff',.03)
 plataforma(filas.map(z=>[z,x(z,-2.25),x(z,-1.9)]),paving,height,'#e2ded2',.05)
 plataforma(filas.map(z=>[z,x(z,-5.12),x(z,-5)]),paint,height,'#e6e1cf',.04)
 if(p)gris({asphalt,paint,height},p.filter(q=>q[1]>1416),2.6,true)
}
// Con `canto` lleva los dos bordillos claros enrasados que separan la bici.
export function gris({asphalt,paint,height},p,w,canto){
 if(p.length>1)ribbon(p,w,2.2,q=>{
   const banda=(capa,a,b,y,c)=>{
     const en=(s,d)=>{const [x,z]=q(s,d);return [x,height(x,z)+y,z]}
     capa.quad(en(0,a),en(1,a),en(1,b),en(0,b),c,.36,1)
   }
   banda(asphalt,-1,1,.028,'#ffffff')
   if(canto)for(const [a,b] of [[-1,-1+.5/w],[1-.5/w,1]])banda(paint,a,b,.036,'#d8d2c1')
 })
}
