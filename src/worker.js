import {shell,details,skyline} from './blocks.js'
import {guarda,saca} from './guardado.js'
import {compacta} from './packSurface.js'
import {astc} from './astc.js'
import {ramo} from './flora/follaje.js'
import {pintaLamina} from './flora/lamina.js'
import {recoge} from './recoge.js'
const lamina=({tipo,lado})=>pintaLamina((c,w,h)=>ramo(c,w,h,tipo),lado,lado,new OffscreenCanvas(lado,lado))
// El trabajador tiene su propia memoria, que cuenta para la misma página, y la del juego no
// la recoge. En el teléfono (`junta`) suelta la suya cada tantos encargos y al quedarse
// parado: solo de comprimir láminas y mallas dejaba unos 100 MB.
const TANTOS=40
let encargos=0,parado=0,recogiendo=false
function limpia(){
 if(recogiendo)return
 recogiendo=true;encargos=0
 recoge(4).then(()=>{recogiendo=false})
}
self.onmessage=async({data:{id,op,recipe,junta}})=>{
 if(junta){
   clearTimeout(parado);parado=setTimeout(limpia,700)
   if(++encargos>=TANTOS)limpia()
 }
 try{
   if(op==='guarda'){const value=await guarda(recipe);return self.postMessage({id,value},[value.buffer])}
   if(op==='saca'){const value=await saca(recipe);return self.postMessage({id,value},value.map(a=>a.buffer))}
   if(op==='astc'){const value=astc(recipe);return self.postMessage({id,value},[value.buffer])}
   const value=({shell,details,skyline,lamina})[op](recipe)
   const suelto=op==='details'||op==='lamina',mallas=suelto?[]:Object.entries(value).filter(([,v])=>v)
   // En el móvil las paredes se empaquetan aquí, y no en el hilo del juego.
   if(junta)for(const [k,v] of mallas)value[k]=compacta(v)
   const buffers=suelto?[value.buffer]:mallas.flatMap(([k])=>junta?[...value[k].piezas.map(p=>p[1].buffer),...value[k].indice?[value[k].indice.buffer]:[]]:Object.values(value[k]).map(a=>a.buffer))
   self.postMessage({id,value},buffers)
 }catch(error){self.postMessage({id,error:String(error)})}
}
