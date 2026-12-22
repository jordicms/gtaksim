import {fleet,paints,profileKey} from './vehicles.js'

const el=id=>document.getElementById(id)
export function garageUI(s,view,apply){
 const preview=el('preview'),back=el('recoverCar')
 back.onclick=()=>{if(s.recoverCar())apply(s.vehicle)}
 const cycle=el('takeBike')
 cycle.onclick=()=>{
   if(!s.equip('bici'))return apply(s.vehicle)
   el('garageHint').textContent=s.garageReason('bici')
 }
 let model,shade,yaw=-.96,drag=null,queued=false
 function render(){
   queued=false
   if(!el('menu').hidden&&!el('garage').hidden)view?.preview(preview,model.id,paints[shade][1],yaw)
 }
 function refresh(){
   if(!queued){queued=true;requestAnimationFrame(render)}
 }
 function choose(v,i=s.garage.colors[v.id]){
   model=v;shade=i
   for(const node of el('models').children)node.setAttribute('aria-pressed',node.dataset.car===v.id)
   for(const node of el('colors').children)node.setAttribute('aria-pressed',Number(node.dataset.color)===i)
   el('colorName').textContent=paints[i][0]
   el('modelName').textContent=v.name
   el('description').textContent=v.note
   el('topSpeed').textContent=Math.round(3.6*v.limit)+' km/h'
   el('mass').textContent=(v.size[2]*1000).toLocaleString('es-ES')+' kg'
   el('turnRadius').textContent=(1/v.lock).toFixed(1).replace('.',',')+' m'
   const reason=s.garageReason(v.id)
   el('garageHint').textContent=reason
   el('takeCar').disabled=!!reason
   el('takeCar').textContent=s.borrowed?'Conduces el '+s.vehicle.name:v!==s.vehicle?'Elegir '+v.name:s.garage.colors[v.id]!==shade?'Aplicar pintura':'Seguir con '+v.name
   refresh()
 }
 for(const v of fleet){
   const button=document.createElement('button'),small=document.createElement('small')
   button.dataset.car=v.id;button.textContent=v.name;small.textContent=v.kind;button.append(small)
   button.onclick=()=>choose(v)
   el('models').append(button)
 }
 paints.forEach(([name,color],i)=>{
   const button=document.createElement('button')
   button.dataset.color=i;button.style.setProperty('--swatch',color)
   button.title=name;button.setAttribute('aria-label',name)
   button.onclick=()=>choose(model,i);el('colors').append(button)
 })
 el('takeCar').onclick=()=>{
   const reason=s.equip(model.id,shade)
   if(reason){el('garageHint').textContent=reason;return}
   try{localStorage.setItem(profileKey,JSON.stringify(s.garage))}catch{}
   apply(model)
 }
 preview.onpointerdown=e=>{drag=e.clientX;preview.setPointerCapture(e.pointerId)}
 preview.onpointermove=e=>{
   if(drag==null)return
   yaw-=(e.clientX-drag)*.011;drag=e.clientX;refresh()
 }
 preview.onlostpointercapture=()=>drag=null
 preview.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();yaw+=e.key==='ArrowRight'?.2:-.2;refresh()
 }
 el('studio').hidden=!view
 return ()=>{
   drag=null;yaw=-.96
   back.hidden=!s.personal
   if(s.personal){
     const reason=s.recoverReason()
     back.disabled=!!reason
     back.textContent=reason||(s.personal.model.bike?'Volver a mi bici':'Volver a mi '+s.personal.model.name)
   }
   // La bici no tiene ficha aquí: el garaje sigue enseñando tu coche.
   cycle.hidden=s.riding()||!!s.personal
   const reason=cycle.hidden?'':s.garageReason('bici')
   cycle.disabled=!!reason;cycle.textContent=reason||'Dejar el coche y coger la bici'
   const shown=s.personal?.model||s.vehicle
   choose(shown.bike?s.garage.id&&fleet.find(v=>v.id===s.garage.id):shown)
 }
}
