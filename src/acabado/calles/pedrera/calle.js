import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'

// Con el Gurugú, detrás de Voramar.
export default boca({
 id:'pedrera',nombre:'Carrer de la Pedrera',via:'Pedrera',caras:{...caras,...torres},
 vias:[24033835,24033475,24883717],zona:[-172,2,-2016,-1805],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:24033835,w:4.4,acera:0,p:[[-3.9,-1808.6],[-19.1,-1816],[-75,-1839.2],[-91.2,-1848.2],[-98.5,-1854],[-104.9,-1862.7],[-113.4,-1874.3],[-124.2,-1884.8],[-164,-1896.2]]},
   {id:24033475,w:4.4,acera:0,p:[[-74.2,-1873.3],[-43.9,-1888.4],[-42,-1892],[-43.5,-1896.1],[-101.3,-1952.9],[-113.2,-1962.5],[-166.9,-2000.8],[-168.3,-2006],[-164.8,-2010.9],[-125.9,-2011.6],[-114.6,-2009.6]]},
   {id:24883717,w:4.4,acera:0,p:[[-9.6,-1937.7],[-96.4,-1961.7],[-113.2,-1962.5]]}]}
})
