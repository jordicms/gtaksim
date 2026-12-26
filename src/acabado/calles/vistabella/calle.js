import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Con Noruega y Gozalbo.
export default boca({
 id:'vistabella',nombre:'Carrer de Vistabella',via:'Vistabella',caras:quitando({...caras,...torres},dibujadas),
 vias:[24031305,24031303,24031413],zona:[-442,-323,-1457,-1355],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24031305,w:4.4,acera:0,p:[[-327.2,-1453],[-344,-1421.3],[-346.3,-1415.5],[-345.8,-1411.4],[-349.9,-1359.5]]},
   {id:24031303,w:4.4,acera:0,p:[[-389.1,-1363.1],[-383.4,-1419.8]]},
   {id:24031413,w:4.4,acera:0,p:[[-438.1,-1428.6],[-429.5,-1425.1],[-383.4,-1419.8],[-346.3,-1415.5]]}]}
})
