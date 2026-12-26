import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// De la rotonda del Pont de Ferro al supermercado.
export default boca({
 id:'juan-carlos-dalt',nombre:'Avinguda de Juan Carlos I',via:'Juan Carlos',caras:{...caras,...torres},
 vias:[24030472,24031079],zona:[-862,-812,-722,-578],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24030472,w:4.4,acera:0,p:[[-858.2,-787.5],[-857.7,-765.7],[-856.4,-702.5],[-855.7,-667.2],[-855.6,-663.9],[-855.2,-644.1],[-848.8,-623.7],[-842.8,-589.3],[-842,-582.5]]},
   {id:24031079,w:4.4,acera:0,p:[[-848.8,-623.7],[-821.8,-618.8],[-816.4,-618]]}]}
})
