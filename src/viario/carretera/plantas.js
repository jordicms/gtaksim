import {tube} from '../../art.js'

// Planta suelta sobre el terreno, por nombre. `alto` en metros.
//   pino, palmera, cipres, olivo, adelfa (con flor), mata, seto.
export function plantador(view){
 const {batch,plants,props,palm,pine,height}=view
 return function planta(tipo,x,z,h=1,giro=0,base=0){
   const y=height(x,z)+base
   if(tipo==='pino')return pine(x,z,h)
   if(tipo==='palmera')return palm(x,z,h)
   if(tipo==='cipres')return batch.add(props.Cipres,0xffffff,x,y-.1,z,h*.24,h*.24,h*.24,giro)
   if(tipo==='olivo')return batch.add(props.Olivo,0xffffff,x,y-.16,z,h*.3,h*.3,h*.3,giro)
   if(tipo==='adelfa'){
     batch.add(plants.Seto,'#5d7f45',x,y+h*.42,z,h*.62,h*.55,h*.62,giro)
     return batch.add(plants.Flor,'#ffffff',x,y+h*.62,z,h*.6,h*.48,h*.6,giro+1.1)
   }
   if(tipo==='tronco')return batch.add(tube,'#7a6248',x,y+h/2,z,.09,h,.09,giro)
   batch.add(plants.Seto,tipo==='seto'?'#4e7239':'#7c8d54',x,y+h*.45,z,h*.7,h*.6,h*.7,giro)
 }
}
