import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la avenida hacia Mas de Sirera.
export default boca({
 id:'colombia-est',nombre:'Carrer de Colòmbia',via:'Col',caras:{...caras,...torres},
 vias:[470381886,470381885],zona:[-646,-473,-896,-866],suelo:{soloAceras:true,sinSolera:true,hondo:3,ejes:[
   {id:470381885,w:4.4,acera:0,p:[[-642.1,-885.1],[-633.5,-883.1],[-627.2,-881.5]]}]}
})
