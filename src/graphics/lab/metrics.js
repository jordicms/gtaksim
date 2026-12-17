import {distribution,countPasses} from '../diagnostics/metrics.js'
import {$} from './controls.js'
import {catalog} from '../assets/catalog.js'

const number=n=>n.toLocaleString('es-ES')
const fixed=n=>n.toFixed(1).replace('.',',')
export function meter(view,store,state){
 const counter=countPasses(view.renderer.info)
 let last=0,since=0,samples=[],reads={},report={}
 function reset(){
   last=since=0;samples=[];reads={};report={}
   $('fps').textContent='— FPS';$('working').hidden=true
 }
 function pass(key){
   reads[key]=counter.take()
 }
 function frame(now,presentation){
   if(last&&now>last)samples.push(now-last)
   last=now
   if(!since)since=now
   if(now-since<800||samples.length<12)return
   const periods=distribution(samples),fps=1000*samples.length/(now-since)
   const {geometries,textures}=view.renderer.info.memory
   const stream=view.stream.stats(),assets=presentation.stats()
   const pending=(document.body.classList.contains('studio')||state.outdoor?0:stream.queued+stream.pending+stream.waiting)+store.stats().pending
   const current=state.mode==='original'?reads.original:reads.enhanced
   report={fps,periods,geometries,textures,stream,assets,pending,passes:{...reads}}
   $('fps').textContent=Math.round(fps)+' FPS'
   $('working').hidden=pending===0
   $('retry').hidden=assets.errors.length===0
   const details=Object.entries(assets.instances??{}).map(([k,n])=>n+' × '+catalog.get(k).label.toLowerCase())
   $('assetsInfo').textContent=assets.errors.length?'Fallo de carga. '+assets.errors[0]:
     state.mode==='original'?'Referencia · '+state.labels[0]:details.length?'Piezas sustituidas · '+details.join(' · '):
     'Sin modelos sustituidos en este encuadre.'
   if(!$('measures').hidden){
     const rows=[
       ['Mediana · p95 · p99', [periods.median,periods.p95,periods.p99].map(fixed).join(' / ')+' ms'],
       ...Object.entries(reads).map(([key,v])=>[state.labels[key==='original'?0:1],number(v.calls)+' dib. · '+fixed(v.triangles/1000)+' k△']),
       ['Geometrías · texturas',geometries+' · '+textures],
       ...(state.outdoor?[
         ['Objetos · pendientes',assets.sources+' · '+pending],
         ['Semirrealista / low', (assets.high??0)+' / '+(assets.low??0)]
       ]:document.body.classList.contains('studio')?[['Pendientes',pending]]:[
         ['Sectores · pendientes',stream.blocks+' · '+pending],
         ['LOD 0 / 1 / 2',stream.lod.join(' / ')]
       ]),
       ['Modelos en caché',assets.entries+' · '+fixed(assets.bytes/1048576)+' MiB'],
       ['Descargas · aciertos',assets.loads+' · '+assets.hits],
       ['Piezas en transición',assets.transitions??0],
       ['Búfer 3D',view.renderer.domElement.width+' × '+view.renderer.domElement.height]
     ]
     $('readings').replaceChildren(...rows.map(([key,value])=>{
       const line=document.createElement('div'),label=document.createElement('span')
       label.textContent=key;line.append(label,String(value));return line
     }))
     $('statNote').textContent=(state.mode==='split'?'FPS de la comparación completa, con dos pases y copia. ':'FPS de un solo encuadre. ')+
       'El tiempo incluye la interfaz. MiB del contenido de modelos. '+(current?.triangles?'':'Esperando al renderizador.')
   }
   samples=[];since=now
 }
 return {pass,reset,frame,read:()=>report,passes:()=>reads}
}

export function saveComparison(state,left,right,missing=false){
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 c.width=right.width;c.height=right.height
 const x=Math.round(c.width*state.split/100)
 ctx.drawImage(right,0,0)
 ctx.drawImage(left,0,0,x,c.height,0,0,x,c.height)
 ctx.fillStyle='#fffcf0';ctx.fillRect(x-1,0,2,c.height)
 const font=Math.max(12,c.width/86),pad=font*.7
 ctx.font='600 '+font+'px system-ui'
 const labels=missing?['Referencia','Con reservas']:state.labels
 for(const [text,align] of [[labels[0],'left'],[labels[1],'right']]){
   const w=Math.ceil(ctx.measureText(text).width+2*pad)
   const start=align==='left'?pad:c.width-pad-w
   ctx.fillStyle='#072932e8';ctx.fillRect(start,pad,w,2.4*font)
   ctx.fillStyle='#fffcf0';ctx.fillText(text,start+pad,pad+1.53*font)
 }
 const name='Brisa-'+state.id+'-'+state.profile.id+'.png'
 c.toBlob(blob=>{
   if(!blob)return
   const a=document.createElement('a')
   a.href=URL.createObjectURL(blob);a.download=name;a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 },'image/png')
}
