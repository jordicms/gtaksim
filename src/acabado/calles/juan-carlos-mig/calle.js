import {caras} from './caras.js'
import {boca} from '../bocas/boca.js'

// Del supermercado a Colòmbia.
export default boca({
 id:'juan-carlos-mig',nombre:'Avinguda de Juan Carlos I',via:'Juan Carlos',caras,
 // El supermercado tiene su propia ficha.
 sin:['-837.7,-755.7/-837.1,-767.6/1','-842.1,-767.8/-841.5,-778.8/1','-841.5,-778.8/-839.8,-778.7/1','-839.8,-778.7/-833.6,-778.4/1','-833.6,-778.4/-827.7,-778.1/1'],
 vias:[24031080],zona:[-862,-836,-904,-792],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031080,w:4.4,acera:0,p:[[-858.2,-787.5],[-851.7,-867.1],[-849,-899.7]]}]}
})
