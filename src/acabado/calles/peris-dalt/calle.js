import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De Sequiota a Músic Albéniz y la rotonda.
export default boca({
 // Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
 apliques:[[-817.47,154.91,-0.069,2],[-815.71,208.7,-0.012,2],[-807.94,275.3,-0.08,2],[-809.36,254.71,-0.062,2]],
 id:'peris-dalt',vista,nombre:'Carrer de Miquel Peris i Segarra, de Sequiota a Albéniz',via:'Miquel Peris',caras:{...caras,...torres},
 // El portal de Les Torres, igual que en peris-sud.
 sin:['-821.4,341.1/-821.0,345.5/4'],
 vias:[223025594,223025596,1217387227,664892720,664892734,664892735,664892719],zona:[-840,-782,113,300],suelo:{soloAceras:true,hondo:3,
   // Rigolas de Sequiota y de Músic Albéniz que se metían en las glorietas.
   limpiar:{rigolas:[[[-818.6,110.1],[-814,114.4]],[[-827,286.5],[-822.5,290.2]]]},ejes:[
   {id:1217387227,w:4.4,acera:0,p:[[-803.3,276.6],[-807.7,286.9]]},
   {id:664892735,w:6.6,acera:0,p:[[-797.3,290.7],[-802,287.3],[-807.7,286.9]]},
   {id:664892719,w:6.6,acera:0,p:[[-807.7,286.9],[-812.7,289.5],[-815.7,294.2]]}]}
})
