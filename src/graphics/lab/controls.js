import {profileIds} from '../quality/profiles.js'
import {locations} from '../diagnostics/scenes.js'
import {views,isExhibition} from '../showcase/layout.js'
import {surfaces} from '../materials/surfaces.js'
import {catalog} from '../assets/catalog.js'
import {cityOptions} from '../assets/city.js'
import {prototype,paintOptions} from '../assets/collection.js'
import {hhmm} from '../../sim.js'

export const $=id=>document.getElementById(id)
const flags=[
 ['street','Mobiliario del paseo'],['terrace','Terraza'],['beach','Equipamiento de playa'],
 ['vehicle','Vehículos de exposición'],['plant','Jardín mediterráneo'],['culling','Descarte fuera de cámara'],
 ['visitors','Paseantes y terraza ocupada'],
 ['canopy','Copa ligera de palmera'],
 ['flowers','Ramas y flores de adelfa'],
 ['bench','Bancos'],['bin','Papeleras'],['palm','Palmeras'],
 ['pine','Pinos'],['olive','Olivos'],['cypress','Cipreses'],
 ['shrub','Arbustos'],['hedge','Setos'],['grass','Hierba baja'],['wind','Viento en hojas nuevas'],
 ['materials','Acabados físicos'],['antiTile','Variación de revoco'],
 ['transitions','Transiciones de detalle'],['prefetch','Precarga en movimiento'],
 ['bounce','Luz rebotada'],['haze','Perspectiva atmosférica'],
 ['shadows','Sombras solares'],['reflections','Reflejos locales'],
 ['lighting','Alumbrado intenso'],['ao','Oclusión ambiental'],['bloom','Brillo selectivo'],
 ['natural','Color neutro sin viñeta'],['lamps','Faros y pilotos'],['brake','Luz de freno'],
 ['blink','Intermitentes al animar'],['reverse','Marcha atrás']
]
export const activeAssets=catalog.list.filter(a=>a.bindings)
export const mobile=matchMedia('(pointer:coarse)').matches
const surfaceRanges=[
 ['width','Ancho de repetición',.2,10,.01,' m'],['roughness','Rugosidad',.04,1,.01],
 ['normal','Relieve',0,2.4,.01],['variation','Variación de color',0,.6,.005],
 ['wear','Desgaste',0,.75,.01],['dirt','Suciedad',0,.7,.01],
 ['near','Detalle pleno',0,50,1,' m'],['far','Fin de detalle',52,250,1,' m']
]

function surfaceTools(id,actions){
 const panel=$('surfaceOptions')
 panel.replaceChildren()
 panel.hidden=!id
 if(!id)return
 const values=actions.materials.values(id)
 for(const [key,text,min,max,step,unit=''] of surfaceRanges){
   const label=document.createElement('label')
   const output=document.createElement('output'),input=document.createElement('input')
   Object.assign(input,{type:'range',min,max,step,value:values[key],id:'swatch-'+key})
   const format=()=>{output.value=Number(input.value).toLocaleString('es-ES')+unit}
   input.oninput=()=>{
     actions.materials.tune(id,{[key]:Number(input.value)})
     format();actions.changed()
   }
   format()
   label.append(text,output,input);panel.append(label)
 }
 const note=document.createElement('p')
 note.className='note'
 note.textContent=values.layer!=null?'La foto base y sus juntas se conservan. Los ajustes se aplican también a las fachadas compatibles.':
   'La muestra base es un color liso. El relieve, la escala y el desgaste se comparten con los modelos que usan este acabado.'
 panel.append(note)
}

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
 group('Exposición · Escena de prueba',views)
 group('Recorridos de Benicàssim',locations)
 for(const [key,name] of Object.entries({street:'Paseo',terrace:'Terraza',beach:'Playa',plant:'Jardín',vehicle:'Vehículos'})){
   group('Benicàssim v2 · '+name,catalog.list.filter(a=>a.group===key).map(a=>[a.id,a.label]))
 }
 group('Mobiliario',activeAssets.filter(a=>!a.vegetation).map(a=>[a.id,a.label]))
 group('Vegetación',activeAssets.filter(a=>a.vegetation).map(a=>[a.id,a.label]))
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
   if(open){$('panel').scrollTop=0;if(innerWidth<720)stats(false)}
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
   $('photoSize').value=p.texture
   $('shadowSize').value=p.shadowSize||1024
   $('shadowSize').disabled=!p.shadowSize
   $('samples').value=p.post.samples
   $('samples').disabled=!(p.post.enabled&&state.hdr)
   const defaults={shadows:!!p.shadowSize,reflections:p.reflections,lighting:p.lighting,
     ao:p.post.ao,bloom:p.post.bloom,bounce:true,haze:true,natural:true,
     brake:false,blink:false,reverse:false,lamps:true}
   for(const [key] of flags){
     const prior=state.flags[key]
     const value=defaults[key]??prior??true
     state.flags[key]=$(key).checked=value
     $(key).disabled=(key==='ao'||key==='bloom'||key==='natural')&&(!p.post.enabled||!state.hdr)
   }
   actions.changed()
 }
 for(const name of ['photoSize','shadowSize','samples'])$(name).onchange=()=>{
   const p=state.profile
   state.profile=actions.profile(p.id,{texture:+$('photoSize').value,
     shadowSize:p.shadowSize?+$('shadowSize').value:0,post:{samples:+$('samples').value}})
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
 function labels(){
   const before=state.outdoor?(state.reference==='low'?'Low-poly':'Referencia'):state.id.startsWith('collection.')?
     ({prototype:'Prototipo',original:'Actual',low:'Low-poly'})[state.reference]:'Actual'
   const after=state.id.startsWith('collection.')?'Semirrealista':'Propuesta'
   state.labels=[before,after]
   document.querySelector('.flag.before').textContent=before
   document.querySelector('.flag.after').textContent=after
   document.querySelector('[data-mode=original]').textContent=before
   document.querySelector('[data-mode=enhanced]').textContent=after
 }
 $('reference').onchange=()=>{
   if(!state.outdoor)actions.release()
   state.reference=$('reference').value;labels();actions.changed()
 }
 for(const [id,title] of cityOptions)$('source').append(new Option(title,id))
 function source(value){
   state.choice=$('source').value=value
   $('sourceNote').textContent={
     selection:'Banco v2 con herrajes, papelera de madera y palmera de hojas plegadas. Eco usa el banco ligero.',
     prototype:'Banco, papelera de madera y palmera de alta densidad de Brisa.',
     real:'Banco y papelera de poste v2 ajustados al espacio del juego. Palmera del prototipo.',
     low:'Banco y papelera de poste ligeros. Palmera del prototipo.'
   }[value]
   actions.changed()
 }
 $('source').onchange=()=>source($('source').value)
 function focus(value){
   state.orbit=state.lift=0;state.zoom=1
   if(value!=='route')play(false)
   const success=actions.focus(value)
   state.focus=$('focus').value=success?value:'route'
   $('focusNote').hidden=success&&value==='route'
   $('focusNote').textContent=success?'Arrastra para girar. Con WASD vuelves al recorrido.':
     'No hay una pieza cercana a la vista. Prueba en Heliòpolis.'
   actions.changed()
 }
 $('focus').onchange=()=>focus($('focus').value)
 source(cityOptions.some(([id])=>id===query.get('catalogo'))?query.get('catalogo'):'selection')
 for(const [value,name] of paintOptions)$('paint').append(new Option(name,value))
 state.vehicle={}
 function chassis(){
   const [,,paint]=paintOptions.find(([value])=>value===$('paint').value)
   state.vehicle={paint,steer:+$('turn').value*Math.PI/180,heave:+$('spring').value/100}
   $('turnValue').value=$('turn').value+'°'
   $('springValue').value=(+$('spring').value).toLocaleString('es-ES')+' cm'
   actions.changed()
 }
 $('turn').oninput=$('spring').oninput=$('paint').onchange=chassis
 chassis()
 function configure(){
   const asset=activeAssets.find(a=>a.id===state.id)
   const source=state.id.startsWith('collection.')?catalog.get(state.id):null
   const vehicle=source?.group==='vehicle'||state.outdoor
   $('collectionPanel').hidden=!(source||state.outdoor)
   $('vehicleControls').hidden=!vehicle
   if(state.outdoor){
     $('referenceLabel').hidden=false
     $('reference').replaceChildren(new Option('Brisa + formas simples','existing'),new Option('Low-poly v2','low'))
     state.reference='existing'
     $('compareNote').textContent='Escena ficticia sin tráfico. La referencia usa modelos de Brisa y formas simples para las piezas sin equivalente. Eco elige los GLB ligeros.'
   }else if(source){
     const reference=$('reference')
     reference.replaceChildren()
     const compare=prototype[source.node]
     if(compare)reference.append(new Option('Prototipo Brisa','prototype'),new Option('Brisa actual','original'))
     reference.append(new Option('Low-poly v2','low'))
     $('referenceLabel').hidden=!compare
     state.reference=reference.value
     $('compareNote').textContent=source.lod[0].budget.triangles.toLocaleString('es-ES')+' triángulos · '+
       source.lod[0].budget.draws+' dibujos en semirrealista. '+(vehicle?'Reproduce para girar las ruedas.':'La propuesta muestra siempre el modelo cercano.')
   }
   labels()
   const surface=state.id.startsWith('surface.')?state.id.slice(8):null
   const sample=!!(asset||surface||source||state.outdoor)
   $('buffers').hidden=sample&&!state.outdoor
   $('cityChoice').hidden=sample&&!['street.bench','street.bin','tree.palm'].includes(state.id)
   $('focusLabel').hidden=sample||state.id==='vuelo'
   const available=new Set(['shadows','materials','reflections'])
   if(state.outdoor)for(const k of ['street','terrace','plant','vehicle','beach','culling','visitors','canopy',
     'flowers','transitions','antiTile','wind','bounce','haze','ao','bloom','natural','lighting'])available.add(k)
   if(asset)available.add(asset.id.split('.')[1])
   if(asset?.vegetation||source?.vegetation)available.add('wind')
   if(vehicle)for(const k of ['lamps','brake','reverse','blink'])available.add(k)
   if(source?.node==='farola')available.add('lamps')
   if(state.id==='plant.shrub')available.add('grass')
   if(state.id==='plant.grass')available.delete('materials')
   if(surface==='plaster'||surface==='concrete')available.add('antiTile')
   for(const [key] of flags)$(key).parentElement.hidden=sample?!available.has(key):
     ['street','terrace','plant','vehicle','beach','culling','visitors','canopy','flowers','lamps','brake','reverse','blink'].includes(key)
   $('panel').scrollTop=0
   $('assetsInfo').hidden=!!surface
   surfaceTools(surface,actions)
   variant()
 }
 function changeScene(id){
   selector.value=id
   const location=locations.some(([value])=>id===value)
   const sample=id.startsWith('surface.')
   state.outdoor=isExhibition(id)
   $('category').textContent=state.outdoor?'Exposición':location?'Benicàssim':sample?'Material':id.startsWith('collection.')?'Benicàssim v2':'Modelo'
   $('pad').hidden=!mobile||!(location||state.outdoor)
   state.id=id;focus('route')
   document.body.classList.toggle('studio',!location&&!state.outdoor)
   play(false);configure()
   const minute=actions.travel(id,!location,state.outdoor)
   clock(minute)
   $('instructions').textContent=state.outdoor?'Arrastra para mirar · WASD para pasear · Espacio para animar el mar y el viento · H para ocultar':
     location?'Arrastra para girar · WASD para moverte · C para cambiar de cámara · H para ocultar':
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
   source('selection')
   focus('route')
   $('ev').value=1.065;$('ev').oninput()
   $('turn').value=$('spring').value=0;$('paint').value='original';chassis()
   actions.materials.reset()
   changeProfile(state.profile.id);configure();split(50)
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
 changeScene(ids.includes(query.get('vista'))?query.get('vista'):'paseo-lab')
 return {clock,changeScene,mode,play,changeProfile,focus}
}
