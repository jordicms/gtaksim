// Qué versión se está jugando y cómo pasar a la última. La página pesa mucho y
// el navegador puede tener guardada una anterior: se compara con un archivo
// mínimo, que nunca se guarda, y si no coincide se vuelve a cargar una vez.
const visto='brisa-version-1'
export function texto({id,fecha}){
 const dia=new Date(fecha)
 return 'Versión '+(Number.isNaN(+dia)?'':dia.toLocaleString('es-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · ')+id
}
// `recarga` solo al abrir. Con la partida en marcha se avisa y decide quien juega.
export function decide({mia,ultima,intentada,desde}){
 if(typeof ultima!=='string'||!/^[a-f0-9]{8}$/.test(ultima)||ultima===mia)return 'al día'
 return intentada!==ultima&&desde<15000?'recarga':'avisa'
}
export function alDia({id},{pide=fetch,guarda=()=>sessionStorage,pagina=location,reloj=()=>performance.now()}={}){
 let ultimo=-Infinity,aviso
 async function mira(abriendo){
   const ahora=reloj()
   if(ahora-ultimo<600000)return
   ultimo=ahora
   let ultima
   try{
     const r=await pide('./version.json',{cache:'no-store'})
     if(!r.ok)return
     ultima=(await r.json()).id
   }catch{return}
   // Sin dónde apuntarlo no se recarga: podría repetirse sin fin.
   let intentada=ultima,sitio
   try{sitio=guarda();intentada=sitio.getItem(visto)}catch{}
   const que=decide({mia:id,ultima,intentada,desde:abriendo?reloj():Infinity})
   if(que==='recarga'){
     try{sitio.setItem(visto,ultima)}catch{return avisa()}
     return pagina.reload()
   }
   if(que==='avisa')avisa()
 }
 function avisa(){
   if(aviso||typeof document==='undefined')return
   aviso=document.createElement('button')
   aviso.id='versionNueva';aviso.type='button'
   aviso.textContent='Hay una versión nueva · Actualizar'
   aviso.onclick=()=>pagina.reload()
   document.body.append(aviso)
 }
 if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(!document.hidden)void mira(false)})
 return mira(true)
}
