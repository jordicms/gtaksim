import {caras} from './caras.js'
import {torres} from './caras-torres.js'
import {tramo} from '../terra/tramo.js'
import {frente,dibujadas} from '../terra/aparte.js'
import {quitando} from '../bocas/boca.js'
import vista from './vista.js'
import {faroles} from '../sant-antoni/aplique.js'
import {formas} from '../casco/piezas.js'

// Faroles de pared estimados, donde la calle quedaba a oscuras. El 2 alumbra el doble.
const apliques=[[-914.59,87.4,-3.047],[-929.85,151.6,0.092],[-910.34,52.77,-3.04],[-907.38,22.4,-3.048,2],[-915.16,103.8,-3.017,2],[-918.63,138.88,-3.053,2],[-922.12,70.7,0.086],[-927.37,124.66,0.092,2]]
const {muebles}=faroles(apliques)
// En el tramo de hormigón los hoyos de los árboles son redondos, como en la foto.
const eje=z=>-914.6-(z-58.2)*.1037
const hoyo=([x,z])=>z>58&&z<157&&Math.abs(x-eje(z))<5?{tipo:'alcorqueRedondo',y:.02}:{tipo:'alcorque'}
const propias={...muebles,formas:{...muebles.formas,alcorqueRedondo:formas.alcorqueRedondo},
 sitios:(v,dentro)=>[...muebles.sitios(v,dentro),...v.town.fixtures.filter(f=>f.type==='tree'&&dentro(f.p)).map(({p})=>({p,a:-1.47,arbol:true,...hoyo(p)}))]}

// L'Estatut, de Sant Antoni a Cristóbal Colón.
export default tramo({
 apliques,mobiliario:{alcorques:false,propias},
 id:'estatut-mig',vista,nombre:'Carrer de l’Estatut, tramo central',via:"Estatut",caras:quitando({...caras,...torres},[...frente,...dibujadas]),
 zona:[-939,-897,20,157],relleno:1.5,
 vias:[23946322,105892229],
 suelo:{losa:'rojiza',tono:'#cbbdb2'},
 locales:{direccion:/Estatut, (33|37|43)(?!\d)/,vueltas:['aula-side']}
})
