import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {boca} from '../bocas/boca.js'
import vista from './vista.js'

// De la rotonda de Albéniz a Carles Salvador.
export default boca({
 id:'peris-sud',vista,nombre:'Carrer de Miquel Peris i Segarra, de la rotonda a Carles Salvador',via:'Miquel Peris',caras:{...caras,...torres},
 // El portal va entre cuerpos que avanzan y conservan su perfil medido.
 sin:['-821.4,341.1/-821.0,345.5/4'],
 vias:[23945682,223025592,586081314],zona:[-840,-800,300,358],suelo:{soloAceras:true,hondo:3,ejes:[
   {id:23945682,w:4.4,acera:0,p:[[-814.9,356.3],[-809.7,346.3],[-811.4,322.8]]},
   {id:223025592,w:4.4,acera:0,p:[[-815.5,300.9],[-816.4,323.4]]},
   {id:586081314,w:4.4,acera:0,p:[[-811.4,322.8],[-810,315],[-806.1,307.8]]}]},
 direccion:/Peris i Segarra/,portales:['torres-portal']
})
