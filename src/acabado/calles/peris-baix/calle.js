import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca,quitando} from '../bocas/boca.js'
import {dibujadas} from '../terra/aparte.js'

// Las dos calzadas de Miquel Peris, de la plaza de la Estación a Sequiota.
export default boca({
 id:'peris-baix',nombre:'Carrer de Miquel Peris i Segarra, de la Estació a Sequiota',via:'Miquel Peris',caras:quitando({...caras,...torres},dibujadas),
 // Faroles de pared estimados en las casas del oeste, que quedaban a oscuras. Los tres alumbran el doble.
 apliques:[[-827.95,17.4,-0.091,2],[-823.16,77.01,-0.079,2],[-824.65,112.92,-0.079,2]],
 vias:[24806992,223025593,24808068,223025592,664892721],zona:[-848,-790,-82,113],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24808068,w:4.4,acera:0,p:[[-826.7,-10.4],[-827.3,-18.2],[-828.2,-30.9],[-835.6,-41.6],[-844.2,-43.6]]}]}
})
