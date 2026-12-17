import {profileIds} from '../quality/profiles.js'
import {locations} from '../diagnostics/scenes.js'
import {surfaces} from '../materials/surfaces.js'
import {catalog} from '../assets/catalog.js'
import {hhmm} from '../../sim.js'

export const $=id=>document.getElementById(id)
const flags=[
 ['bench','Bancos'],['bin','Papeleras'],['palm','Palmeras'],
 ['materials','Acabados físicos'],['antiTile','Variación de revoco'],
 ['transitions','Transiciones de detalle'],['prefetch','Precarga en movimiento'],
 ['bounce','Luz rebotada'],['haze','Perspectiva atmosférica'],
 ['shadows','Sombras solares'],['reflections','Reflejos locales'],
 ['lighting','Alumbrado intenso'],['ao','Oclusión ambiental'],['bloom','Brillo selectivo'],
 ['natural','Color neutro sin viñeta']
]
export const activeAssets=catalog.list.filter(a=>a.bindings)
export const mobile=matchMedia('(pointer:coarse)').matches

export function controls(state,actions){
 const query=new URLSearchParams(location.search)
 const selector=$('scene'),keys=state.keys={}
 const modes=document.querySelectorAll('[data-mode]')
 function group(title,values){
   const el=document.createElement('optgroup')
   el.label=title
   for(const [id,text] of values)el.append(new Option(text,id))
   selector.append(el)
 }
 group('Recorridos de Benicàssim',locations)
 group('Modelos',activeAssets.map(a=>[a.id,a.label]))
 group('Materiales',Object.values(surfaces).map(f=>['surface.'+f.id,f.label]))
 const ids=[...selector.options].map(o=>o.value)

 function split(percent){
   state.split=Math.max(2,Math.min(98,Math.round(percent)))
   document.documentElement.style.setProperty('--split',state.split+'%')
   $('grip').setAttribute('aria-valuenow',state.split)
   document.querySelector('.flag.before').hidden=innerWidth*state.split/100<111
   document.querySelector('.flag.after').hidden=innerWidth*(100-state.split)/100<126
 }
 const grip=$('grip')
 grip.onpointerdown=e=>{grip.setPointerCapture(e.pointerId);split(e.clientX/innerWidth*100)}
 grip.onpointermove=e=>{if(grip.hasPointerCapture(e.pointerId))split(e.clientX/innerWidth*100)}
 grip.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight','Home','End'].includes(e.code)){
     e.preventDefault()
     split(e.code==='Home'?2:e.code==='End'?98:state.split+(e.code==='ArrowRight'?2:-2))
   }
 }
 grip.ondblclick=()=>split(50)
 function mode(value){
   state.mode=value
   for(const el of modes)el.setAttribute('aria-pressed',el.dataset.mode===value)
   $('divider').hidden=$('base').hidden=value!=='split'
   if(value==='original')actions.release()
   actions.changed()
 }
 for(const button of modes)button.onclick=()=>mode(button.dataset.mode)

 function panel(open){
   $('panel').hidden=!open;$('settings').setAttribute('aria-expanded',open)
   if(open&&innerWidth<720)stats(false)
 }
 function stats(open){
   $('measures').hidden=!open;$('stats').setAttribute('aria-expanded',open)
   if(open&&innerWidth<720)panel(false)
 }
 $('close').onclick=()=>panel(false)
 $('settings').onclick=()=>panel($('panel').hidden)
 $('stats').onclick=()=>stats($('measures').hidden)
 $('show').onclick=()=>{$('hud').hidden=false;$('show').hidden=true}
 $('save').onclick=actions.save
 $('retry').onclick=actions.retry
 for(const [key,label] of flags){
   const el=document.createElement('label'),box=document.createElement('input')
   box.type='checkbox';box.id=key
   box.onchange=()=>{state.flags[key]=box.checked;actions.changed()}
   el.append(label,box);$('techniques').append(el)
 }
 function changeProfile(id){
   const p=actions.profile(id)
   state.profile=p
   for(const button of $('profiles').children)button.setAttribute('aria-pressed',button.dataset.id===id)
   $('quality').textContent=id.toUpperCase()
   const defaults={shadows:!!p.shadowSize,reflections:p.reflections,lighting:p.lighting,
     ao:p.post.ao,bloom:p.post.bloom,bounce:true,haze:true,natural:true}
   for(const [key] of flags){
     const prior=state.flags[key]
     const value=defaults[key]??prior??true
     state.flags[key]=$(key).checked=value
     $(key).disabled=(key==='ao'||key==='bloom'||key==='natural')&&(!p.post.enabled||!state.hdr)
   }
   actions.changed()
 }
 for(const id of profileIds){
   const button=document.createElement('button')
   button.dataset.id=id;button.textContent=id.toUpperCase()
   button.onclick=()=>changeProfile(id)
   $('profiles').append(button)
 }
 $('ev').oninput=()=>{
   state.exposure=+$('ev').value
   $('evValue').value=state.exposure.toFixed(3).replace('.',',')
   actions.changed()
 }
 function play(enabled){
   state.playing=enabled
   $('play').setAttribute('aria-pressed',enabled)
   $('play').setAttribute('aria-label',enabled?'Pausar':'Reproducir')
   $('play').querySelector('use').setAttribute('href',enabled?'#pauseIcon':'#playIcon')
   actions.changed()
 }
 $('play').onclick=()=>play(!state.playing)
 function clock(minute){
   $('hour').value=Math.floor(minute%1440)
   $('clockLabel').value=hhmm(minute)
 }
 $('hour').oninput=()=>{actions.time(+$('hour').value);clock(+$('hour').value);actions.changed()}
 function variant(){
   const asset=activeAssets.find(a=>a.id===state.id)
   $('variantLabel').hidden=!asset
   $('variant').replaceChildren()
   if(!asset)return
   for(const {id} of asset.variants)$('variant').append(new Option(id[0].toUpperCase()+id.slice(1),id))
   $('variant').value=state.variants[asset.id]??asset.variants[0].id
 }
 $('variant').onchange=()=>{state.variants[state.id]=$('variant').value;actions.changed()}
 function changeScene(id){
   selector.value=id
   const location=locations.some(([value])=>id===value)
   const sample=id.startsWith('surface.')
   $('category').textContent=location?'Benicàssim':sample?'Material':'Modelo'
   $('pad').hidden=!mobile||!location
   state.id=id;state.orbit=0;state.lift=0;state.zoom=1
   document.body.classList.toggle('studio',!location)
   play(false);variant()
   const minute=actions.travel(id,!location)
   clock(minute)
   $('instructions').textContent=location?'Arrastra para girar · WASD para moverte · C para cambiar de cámara · H para ocultar':
     'Arrastra para girar · Rueda para acercar · Espacio para animar · H para ocultar'
   if(innerWidth<660)panel(false)
   actions.changed()
 }
 selector.onchange=()=>{changeScene(selector.value);selector.blur()}
 $('next').onclick=()=>changeScene(ids[(selector.selectedIndex+1)%ids.length])
 $('prev').onclick=()=>changeScene(ids[(selector.selectedIndex+ids.length-1)%ids.length])
 $('home').onclick=()=>changeScene(state.id)
 $('reset').onclick=()=>{
   state.flags={};state.variants={}
   $('ev').value=1.065;$('ev').oninput()
   changeProfile(state.profile.id);variant();split(50)
   actions.reset?.()
 }

 let drag
 const view=$('view')
 view.onpointerdown=e=>{
   if(innerWidth<760)panel(false)
   view.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,a:state.orbit,h:state.lift}
 }
 view.onpointermove=e=>{
   if(!drag||!view.hasPointerCapture(e.pointerId))return
   state.orbit=drag.a+(e.clientX-drag.x)*.007
   state.lift=Math.max(-1.35,Math.min(5,drag.h+(e.clientY-drag.y)*.009))
   actions.changed()
 }
 view.onwheel=e=>{
   e.preventDefault();state.zoom=Math.max(.56,Math.min(2.6,state.zoom*Math.exp(e.deltaY*.001)))
   actions.changed()
 }
 for(const b of document.querySelectorAll('[data-key]')){
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[b.dataset.key]=true}
   b.onlostpointercapture=()=>{delete keys[b.dataset.key]}
 }
 const commands={KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',ShiftLeft:'run'}
 addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
   if(e.code==='Escape'){panel(false);stats(false);return}
   if(e.code==='KeyH'){
     $('hud').hidden=!$('hud').hidden;$('show').hidden=!$('hud').hidden
   }
   if(e.target.matches('input,select')||e.code==='Space'&&e.target.matches('button'))return
   if(e.code==='Space'){e.preventDefault();play(!state.playing)}
   if(e.code==='KeyC'){actions.camera();actions.changed()}
   if(commands[e.code])keys[commands[e.code]]=true
 })
 addEventListener('keyup',e=>{delete keys[commands[e.code]]})
 addEventListener('blur',()=>{for(const key of Object.keys(keys))delete keys[key]})
 addEventListener('resize',()=>{actions.resize();split(state.split);actions.changed()})
 split(50)
 $('ev').oninput()
 changeProfile(profileIds.includes(query.get('perfil'))?query.get('perfil'):mobile?'eco':'alto')
 mode([...modes].find(el=>el.dataset.mode===query.get('modo'))?.dataset.mode??'split')
 changeScene(ids.includes(query.get('vista'))?query.get('vista'):'ferrandis')
 return {clock,changeScene,mode,play,changeProfile}
}
