import {albumBook} from './album.js'
import {printVilla} from './prints.js'

export function photoControls(s,ui){
 const {get,text,flat,reset,resize,coarse}=ui
 const book=albumBook(),photos=s.photos
 let dragging,print,pending=false,arrows=new Set(),dirty
 const finder=get('finder'),grid=get('frame')
 function gallery(){
   const {count,saved,full}=book.fill(get('cards'))
   get('saveSheet').hidden=!full
   text('startAlbum',full?'Repetir ruta':'Empezar ruta fotográfica')
   text('albumCount',count+' / 4')
   text('albumHint',!saved?'El navegador no ha podido guardar el álbum. Descarga las imágenes antes de salir.':
     count?'Toca una imagen para descargarla. Al repetir la misión se sustituye cada toma en este navegador.':
     'Las cuatro imágenes se guardan en este navegador. Al reunirlas podrás descargar la lámina completa.')
 }
 get('saveSheet').onclick=async()=>{
   get('saveSheet').disabled=true
   try{await book.sheet()}catch{text('albumHint','No se pudo crear la lámina. Puedes descargar cada imagen por separado.')}
   finally{get('saveSheet').disabled=false}
 }
 function review(dialog){
   const proof=get('proof'),card=dialog?.at==='picture'&&book.get(dialog.index)
   proof.hidden=!card
   if(!card){proof.removeAttribute('src');return}
   proof.src=card.jpg;proof.alt=dialog.name
   if(!book.saved)text('line','Esta toma solo está en memoria. Descárgala en Ciudad antes de cerrar.')
 }
 function redraw(){
   const lens=photos.lens,ready=photos.ready()
   dirty=true
   grid.classList.toggle('aimed',ready)
   const spot=get('aim').style
   spot.left=(50+lens.dx*100)+'%';spot.top=(50+lens.dy*100)+'%'
   text('finderTip',ready?'Enfocado · '+(coarse?'Toca el disparador':'Q para disparar'):(coarse?'Arrastra el punto al centro':'Arrastra o usa las flechas'))
   get('shutter').setAttribute('aria-disabled',String(!ready))
   text('medium',print?'Ilustración':'Foto 3D')
   text('switchPrint',print?'Foto 3D':'Ilustrar')
   text('zoom',lens.zoom===1?'1×':'1,3×')
   get('view').hidden=print;get('aerial').hidden=!print
 }
 function clear(){dragging=null;arrows.clear();pending=false}
 function close(){
   photos.close();clear()
   finder.hidden=true;document.body.classList.remove('shooting')
   get('hud').hidden=false
   reset();resize()
   document.activeElement?.blur()
 }
 function open(){
   if(!photos.near()){photos.jump();reset();return}
   if(!photos.open())return
   clear();reset()
   print=flat()
   get('switchPrint').hidden=print
   get('hud').hidden=true
   get('toast').hidden=true
   get('finder').hidden=false;document.body.classList.add('shooting')
   text('subject',photos.lens.subject.name)
   text('plateNo',s.step+1+' / 4')
   resize()
   grid.focus({preventScroll:true})
 }
 function shutter(){
   if(!photos.ready()){text('finderTip','Primero centra el punto amarillo');return}
   pending=true
 }
 function key(e){
   if(e.code==='Tab'){
     const list=Array.from(finder.querySelectorAll('button:not([hidden]),[tabindex="0"]'))
     list[(list.indexOf(document.activeElement)+list.length+(e.shiftKey?-1:1))%list.length].focus()
     e.preventDefault();return
   }
   e.preventDefault()
   if(pending)return
   if(e.repeat)return
   if(e.code==='Escape')return close()
   if(e.code==='KeyF')return get('center').click()
   if(e.code==='KeyZ')return get('zoom').click()
   if(e.code==='KeyV'&&!flat())return get('switchPrint').click()
   if(e.code==='KeyQ')return shutter()
   if(e.code==='Space'||e.code==='Enter'){
     if(finder.contains(document.activeElement)&&document.activeElement.tagName==='BUTTON')document.activeElement.click()
     else shutter()
     return
   }
   arrows.add(e.code);tick(1/36)
 }
 function tick(dt){
   if(pending||!arrows.size)return
   const pressed=(a,b)=>Number(arrows.has(a)||arrows.has(b))
   const x=pressed('KeyA','ArrowLeft')-pressed('KeyD','ArrowRight')
   const y=pressed('KeyW','ArrowUp')-pressed('KeyS','ArrowDown')
   if(!x&&!y)return
   photos.move(x*dt*.36,y*dt*.54)
   redraw()
 }
 function finish(){
   if(!pending)return
   pending=false
   if(!photos.ready())return
   let captured
   try{captured=book.add(s.step,get(print?'aerial':'view'),s.time,print)}catch{}
   if(!captured){text('finderTip','No se pudo guardar. Prueba otra vez.');return}
   if(photos.shoot()){
     close()
     if(!photos.active())ui.complete()
     ui.dialogue()
   }
 }
 function paint(){
   if(!print)return false
   if(dirty)printVilla(get('aerial'),photos.lens,s.step)
   dirty=false
   return true
 }
 grid.onpointerdown=e=>{
   if(pending||dragging)return
   grid.setPointerCapture(e.pointerId)
   dragging={id:e.pointerId,x:e.clientX,y:e.clientY}
 }
 grid.onpointermove=e=>{
   if(pending||dragging?.id!==e.pointerId)return
   const box=grid.getBoundingClientRect()
   photos.move((e.clientX-dragging.x)/box.width,(e.clientY-dragging.y)/box.height)
   dragging.x=e.clientX;dragging.y=e.clientY
   redraw()
 }
 grid.onlostpointercapture=()=>dragging=null
 get('closeFinder').onclick=close
 get('center').onclick=()=>{arrows.clear();photos.center();redraw()}
 get('shutter').onclick=shutter
 get('zoom').onclick=()=>{
   const lens=photos.lens
   lens.zoom=lens.zoom===1?1.3:1
   redraw()
 }
 get('switchPrint').onclick=()=>{print=!print;redraw()}
 return {open,close,review,gallery,key,release:code=>arrows.delete(code),tick,paint,finish,redraw,clear}
}
