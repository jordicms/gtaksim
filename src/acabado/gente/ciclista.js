import * as T from 'three'
import {postura,resuelve,complexion} from './figura.js'
import {persona,lineal} from './elenco.js'

// Quien lleva el jugador. Misma ropa a pie y en bici.
const color=lineal
export function jugador(){
 const q=persona(.4242,{mujer:false,edad:'joven',arriba:'h_camiseta',abajo:'h_bermuda',pelo:'h_corto',sin:true,color:'#3f646b',colorBajo:'#3a3f49',zapato:'#c4c0b6',dibujo:0})
 const piel=color('#c79c87'),pelo=color('#2a1c15');q.piezas=q.piezas.filter(([n])=>!/gafas/.test(n))
 for(const [,f] of q.piezas)f.set(piel,12)
 for(const [n,f] of q.piezas)if(/cabeza|corto/.test(n))f.set(pelo,4)
 q.piezas[0][1][7]=.22
 const alta=q.piezas.find(([n])=>n==='h_camiseta')[1]
 q.piezas.push(['x_mochila',new Float32Array([0,.42,6,0,...color('#5b5444'),0,...color('#c9c4b4'),0,...piel,1])])
 const guantes=['h_guantes',new Float32Array([0,.42,7,0,...color('#2f3a41'),0,...color('#80693d'),0,...piel,1])]
 q.alto=1;q.S=complexion(q.e,{barriga:.95,caderas:.92});q.modo.brio=1;q.modo.encorva=.03
 q.montado=[...q.piezas.map(([n,f])=>[n==='h_camiseta'?'c_torso':n,f]),guantes]
 q.brazos=[['c_brazos',alta],guantes]
 return q
}
const v3=(x,y,z)=>new T.Vector3(x,y,z),mezcla=T.MathUtils.lerp,sube=T.MathUtils.smoothstep
// Medidas de la bici de src/bikeView.js.
const R=.34,eje=v3(0,.29,.06),biela=.17,lado=.118,alta=v3(0,.86,-.3),giro=Math.atan2(.07,.2)
const punos=[-1,1].map(k=>[v3(k*.228,1.075,-.302),v3(k*.346,1.062,-.226)])
export function ciclista(scene,lote,q){
 const P=postura(),raiz=new Float64Array(12),raizB=new Float64Array(12)
 let bici,body,viejo,manos,brazos,barra,columna,pie=1,vel=0,cab=0,cabV=0,cad=1,lean=0
 const aColumna=new T.Matrix4().makeRotationX(-giro).multiply(new T.Matrix4().makeTranslation(-alta.x,-alta.y,-alta.z)),dir=new T.Matrix4()
 const g=v3(),a=v3(),b=v3(),th=v3(),dd=v3(),n=v3(),fijo=[[0,0,0],[0,0,0]],codo=[[0,0,0],[0,0,0]],palma=[new Float64Array(9),new Float64Array(9)]
 function busca(){
   scene.traverse(o=>{if(o.name==='Ciclista'&&!viejo)viejo=o});if(!viejo)return false
   body=viejo.parent;bici=body.parent
   columna=body.children.find(o=>o.isGroup&&o.children.length===1&&o.children[0].isGroup);barra=columna.children[0]
   manos=barra.children.find(o=>o.isGroup&&!o.name);brazos=body.children.find(o=>o.isGroup&&o!==viejo&&o!==columna)
   return true
 }
 // Mano cerrada sobre el puño: dedos hacia delante y abajo, pulgar hacia dentro.
 function agarra(k,o){
   const e=q.e,s=k?1:-1,[p1,p2]=punos[k],m=1.06
   a.copy(p1).applyMatrix4(dir);b.copy(p2).applyMatrix4(dir)
   g.lerpVectors(a,b,.52);th.subVectors(a,b).normalize()
   dd.set(s*-.06,-.36,-1);dd.addScaledVector(th,-dd.dot(th)).normalize()
   n.crossVectors(th,dd);if(n.y<0)n.negate()
   // Base destino (x, dedos, pulgar) por el reposo traspuesto.
   const X=v3().crossVectors(dd,th),F=[X.x,dd.x,th.x,X.y,dd.y,th.y,X.z,dd.z,th.z],r=e.reposo,i=(k?10:7)*9
   for(let f=0;f<3;f++)for(let c=0;c<3;c++)palma[k][f*3+c]=F[f*3]*r[i+c]+F[f*3+1]*r[i+3+c]+F[f*3+2]*r[i+6+c]
   g.addScaledVector(dd,-.083*m).addScaledVector(n,.0285*m)
   fijo[k][0]=g.x;fijo[k][1]=g.y;fijo[k][2]=g.z;const A=P.brazos[k];A.fijo=fijo[k];A.palma=palma[k];A.codo=0;A.vuelta=0;A.codoHacia=codo[k]
 }
 const filas=(m,o)=>{const e=m.elements;for(let r=0;r<3;r++)for(let c=0;c<4;c++)o[r*4+c]=e[c*4+r];return o}
 return {
   montado:()=>!!viejo,
   apaga(){},
   // Tras actualizar la bici y antes de dibujar.
   actualizar(s,dt,nivel){
     if(!viejo&&!busca())return false
     const r=s.foot||s.flight?null:s.ride,primera=manos.visible
     if(!r||!s.vehicle?.bike||!(viejo.visible||primera))return false
     viejo.visible=manos.visible=brazos.visible=false
     const v=s.speed,quieto=Math.abs(v)<.35&&!r.pedalling?1:0,k=dt?Math.min(1,dt*5.5):1
     pie+=(quieto-pie)*k;cad+=((r.pedalling?1:0)-cad)*(dt?Math.min(1,dt*4):1)
     const pp=sube(pie,0,1),de=r.standing,giraC=r.crank
     // Parado, la bici se vence un poco hacia el pie que apoya.
     // Desde los ojos no: movería el manillar en la pantalla.
     if(!primera)body.rotation.z+=.085*pp
     body.updateMatrix();bici.updateWorldMatrix(true,true)
     dir.copy(columna.matrix).multiply(barra.matrix).multiply(aColumna)
     filas(body.matrixWorld,raiz)
     const e=q.e,bal=Math.sin(giraC),resp=Math.sin(s.t*1.7)*.006,empuje=cad*(1-pp)
     const curva=T.MathUtils.clamp(r.curve*1.5,-.55,.55);cabV+=(curva-cabV)*(dt?Math.min(1,dt*4):1)
     // Sentado: pelvis en el sillín. De pie: arriba y adelante, con balanceo.
     P.x=de*.030*bal-.045*pp+.006*bal*empuje;P.y=1.028+de*(.085+.012*Math.sin(giraC*2))-.030*pp;P.z=.262-de*.19-.035*pp
     const inc=.20+.16*de+.05*empuje+sube(Math.abs(v),4,11)*.07-.05*pp
     P.pelvis[0]=inc*.75;P.pelvis[1]=.035*bal*empuje;P.pelvis[2]=(.030*empuje+.04*de)*-bal+.05*pp
     P.vientre[0]=inc*.55+resp;P.vientre[1]=-.02*bal*empuje;P.vientre[2]=.03*bal*(empuje*.6+de)-.03*pp
     P.pecho[0]=inc*.35+.05;P.pecho[1]=-.015*bal*empuje-cabV*.12;P.pecho[2]=.02*bal*(empuje*.4+de)-.04*pp
     const suma=inc*1.65+.05
     P.cuello[0]=-suma*.42+.10;P.cuello[1]=-cabV*.35;P.cuello[2]=r.lean*.25
     P.cabeza[0]=-suma*.50-.03+.012*Math.sin(s.t*.8)+.06*pp*Math.sin(s.t*.37);P.cabeza[1]=-cabV*.5+pp*.35*Math.sin(s.t*.43)*Math.sin(s.t*.17+1);P.cabeza[2]=r.lean*.3-.02*pp
     for(let i=0;i<2;i++){
       const l=i?1:-1;agarra(i);codo[i][0]=l*.62;codo[i][1]=-1;codo[i][2]=.35
       const A=P.pies[i],an=giraC,py=eje.y-l*Math.cos(an)*biela,pz=eje.z+l*Math.sin(an)*biela
       // Punta más baja al empujar y al subir por detrás.
       const alturaP=l*Math.cos(an),pun=-(.16+.10*Math.sin(an*1+(i?0:Math.PI))-.05*alturaP)-.12*de
       const c=Math.cos(pun),n=Math.sin(pun),x=l*(lado+.012),y=py+.013+e.tobillo*c-.120*n*1,z=pz+.120*c+e.tobillo*n
       const suelo=i?0:pp
       A.x=mezcla(x,-.235,suelo);A.y=mezcla(y,.158,suelo)+.05*Math.sin(Math.PI*suelo)*(suelo<1?1:0);A.z=mezcla(z,.06,suelo)
       A.punta=mezcla(pun,-.62,suelo);A.dedos=.58*suelo;A.abre=mezcla(.05,.22,suelo);A.rodilla=[l*(.02+.10*suelo),.25,-1]
     }
     const f=lote.fila();resuelve(e,q.S,P,lote.matrices,f*256,raiz)
     if(!primera){for(const [m,k] of q.montado)lote.pieza(f,m,k,nivel,0);return true}
     // En primera persona la sombra es la del cuerpo entero. Los brazos nacen a
     // los lados de la cámara y no del tronco, que quedaría delante.
     for(const [m,k] of q.montado)lote.pieza(f,m,k,/bermuda/.test(m)?nivel:-1,0)
     const h=lote.fila(),t=de*.05
     P.x=0;P.pelvis[0]=P.vientre[0]=P.pecho[0]=0;P.pelvis[1]=P.vientre[1]=P.pecho[1]=P.pelvis[2]=P.vientre[2]=P.pecho[2]=0
     P.y=.955-.150+t;P.z=.29
     for(let i=0;i<2;i++){codo[i][0]=(i?1:-1)*.9;codo[i][1]=-.75;codo[i][2]=.15}
     resuelve(e,q.S,P,lote.matrices,h*256,raiz)
     for(const [m,k] of q.brazos)lote.pieza(h,m,k,nivel,-1)
     return true
   }}
}
