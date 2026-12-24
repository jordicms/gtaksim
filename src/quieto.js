import {Object3D} from 'three'

// Three vuelve a calcular en cada cuadro el sitio de todo lo que hay en la
// escena, y aquí casi nada se mueve: nueve de cada diez piezas llevan sus
// puntos ya en coordenadas de la ciudad y están colocadas en el origen.
//  · Esas, si llevan ESPERA cuadros quietas, dejan de repasarse. Por si alguna
//    echa a andar, se mira una parte en cada cuadro y se da la vuelta en VUELTA.
//  · Las sueltas colocadas en otro sitio, o aún sin colocar, se comparan
//    siempre, y solo se recalculan si han cambiado.
//  · Lo escondido espera a que se vuelva a ver.
//  · Lo demás (coches, gente, bici, cámara) sigue como siempre.
// Los sectores entran y salen solos: se escucha a la escena y a sus grupos.
// `quieto=no` en la dirección vuelve a recalcularlo todo, para comparar.
const ESPERA=30,VUELTA=20
const base=Object3D.prototype.updateMatrixWorld
const origen=({position:p,quaternion:q,scale:s})=>p.x===0&&p.y===0&&p.z===0&&q.x===0&&q.y===0&&q.z===0&&q.w===1&&s.x===1&&s.y===1&&s.z===1
const normal=o=>o.matrixAutoUpdate&&o.matrixWorldAutoUpdate&&o.updateMatrixWorld===base
// Un modelo suelto en el origen, sin colocar todavía, no cuenta: puede moverse.
const enSitio=o=>{
 if(!origen(o)||o.isSprite)return false
 if(o.isInstancedMesh||o.isBatchedMesh)return true
 const e=o.geometry.boundingSphere
 return !!e&&(Math.hypot(e.center.x,e.center.z)>8||e.radius>60)
}
const pieza=o=>(o.isMesh||o.isPoints||o.isLine||o.isSprite)&&!o.children.length&&normal(o)

function mueve(o,fuerza){
 if(!o.visible){o.matrixWorldNeedsUpdate=true;return}
 if(o.updateMatrixWorld!==base){o.updateMatrixWorld(fuerza);return}
 if(o.matrixAutoUpdate)o.updateMatrix()
 if(o.matrixWorldNeedsUpdate||fuerza){
   if(o.matrixWorldAutoUpdate)o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix)
   o.matrixWorldNeedsUpdate=false;fuerza=true
 }
 for(const h of o.children)mueve(h,fuerza)
}
// Dónde estaba una pieza suelta la última vez que se calculó.
function cambia(o,a){
 const {position:p,quaternion:q,scale:s}=o
 if(a[0]===p.x&&a[1]===p.y&&a[2]===p.z&&a[3]===q.x&&a[4]===q.y&&a[5]===q.z&&a[6]===q.w&&a[7]===s.x&&a[8]===s.y&&a[9]===s.z)return false
 a[0]=p.x;a[1]=p.y;a[2]=p.z;a[3]=q.x;a[4]=q.y;a[5]=q.z;a[6]=q.w;a[7]=s.x;a[8]=s.y;a[9]=s.z
 return true
}

export function quieto(scene){
 // Todas cuelgan de la escena o de un grupo que está en el origen.
 const quietas=new Set(),sueltas=new Map(),vivas=new Set(),grupos=new Set(),nuevas=new Map()
 let activo=new URLSearchParams(globalThis.location?.search).get('quieto')!=='no',ronda=[],va=0,turno=0
 const llega=e=>entra(e.child),marcha=e=>sale(e.child)
 function entra(o){vivas.add(o);nuevas.set(o,turno+ESPERA)}
 function sale(o){
   quietas.delete(o);sueltas.delete(o);vivas.delete(o);nuevas.delete(o)
   if(grupos.delete(o))cierra(o)
 }
 function abre(o){o.addEventListener('childadded',llega);o.addEventListener('childremoved',marcha);for(const h of o.children)entra(h)}
 function cierra(o){o.removeEventListener('childadded',llega);o.removeEventListener('childremoved',marcha);for(const h of o.children)sale(h)}
 function reparte(o){
   nuevas.delete(o)
   // Escondida no se había calculado todavía.
   if(normal(o)){o.updateMatrix();o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix)}
   if(pieza(o)){vivas.delete(o);enSitio(o)?quietas.add(o):sueltas.set(o,[])}
   else if(o.isGroup&&normal(o)&&origen(o)){vivas.delete(o);grupos.add(o);abre(o)}
 }
 function despierta(o){sale(o);vivas.add(o)}
 function suelta(a,o){
   if(o.children.length||!normal(o))despierta(o)
   else if(cambia(o,a)){o.updateMatrix();o.matrixWorld.multiplyMatrices(o.parent.matrixWorld,o.matrix);o.matrixWorldNeedsUpdate=false}
 }
 function repasa(){
   let n=Math.ceil(quietas.size/VUELTA)
   if(va>=ronda.length){ronda=[...quietas];va=0}
   while(n--&&va<ronda.length){
     const o=ronda[va++]
     if(quietas.has(o)&&(!origen(o)||!pieza(o)))despierta(o)
   }
 }
 abre(scene)
 scene.updateMatrixWorld=function(fuerza){
   if(!activo||fuerza)return base.call(scene,fuerza)
   turno++
   for(const [o,cuando] of nuevas){if(cuando>turno)break;reparte(o)}
   repasa()
   for(const o of grupos)if(!origen(o)||!normal(o))despierta(o)
   sueltas.forEach(suelta)
   for(const o of vivas)mueve(o,false)
 }
 return {get activo(){return activo},poner(v){activo=v},
   get estado(){return {quietas:quietas.size,sueltas:sueltas.size,vivas:vivas.size,grupos:grupos.size}}}
}
