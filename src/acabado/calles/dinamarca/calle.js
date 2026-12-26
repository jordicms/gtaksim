import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De RÃ dio CastellÃ³ a l’Alger.
export default boca({
 id:'dinamarca',nombre:'Carrer de Dinamarca',via:'Dinamarca',caras:{...caras,...torres},
 vias:[24031273],zona:[-539,-440,-1481,-1385],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031273,w:4.4,acera:0,p:[[-535,-1388.7],[-495.7,-1426.9],[-490.2,-1432.3],[-444,-1477.4]]}]}
})
