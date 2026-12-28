import {planLote,despeja} from '../lote.js'
import {despejadas as cocheras,corridas,corre} from '../portones.js'
import {marcasLote,carrilSobreAcera} from '../marcas.js'
import {aceras as suelos,arbolado,carrilVerde} from '../muntaner.js'
import {perfiles,acceso,sustituidas,limites,enB2,aparcamiento,pasos,bocas,aceras} from './secciones.js'

// El carril bici de Muntaner sigue por la acera norte hasta Ausiàs March.
function marcasB2(view){
 marcasLote(view)
 return carrilSobreAcera(view,32602189,25924252,1,enB2,carrilVerde)
}

// El lote B2 es un plan aparte con la misma forma que los de A y B1.
// El tráfico conserva la anchura cartográfica y las reglas generales.
// Els Dolors al sur de Quatre Camins: bolardos negros a los dos lados y faroles al
// este. El ritmo sale de las fotos; el sitio exacto de cada uno es estimado.
// En la acera oeste se interrumpen ante García Sangüesa, para que un coche pueda
// girar, y ante Pipes i Carasses, Jinete Pálido y Paola Sánchez.
function mueblesDolors({row,run}){
 const r=run(23976870)
 row(r,-1,.59,'lantern',[24,55.5,92,122,160.5,182.5,204])
 for(const k of [-1,1])row(r,k,.23,'bollard',Array.from({length:44},(_,i)=>6+i*4.7+(k>0?1.6:0)).filter(z=>z<206&&!(k>0&&(z>70&&z<97||z>184))))
}

export const loteB2={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB2,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,draw:marcasB2,mapped:true,
 // Dolors pasa de una franja de casillas a la otra dentro del lote.
 merge:true,configure:suelos,fittings(f){mueblesDolors(f);arbolado(f,enB2)}}

// Quatre Camins 24 (town.js). La fila es real, pero en noviembre de 2024 se
// corta ante las persianas de los garajes, con el bordillo amarillo.
export const despejadas=[[-1106.61,-47.06],[-1100.95,-44.7],[-1095.55,-42.45]]

export const planB2=(map,setbacks,obstacles,parked)=>{
 despeja([...despejadas,...cocheras],obstacles,parked)
 corre(corridas,obstacles,parked)
 const plan=planLote(loteB2,'b2',map,setbacks,obstacles,parked)
 // La Comba, Uruguay y Ausiàs March se juntan en 3 m. Quien gira barre las
 // bocas vecinas: se espera a 9 m, y Uruguay (4,4 m) se pasa por turnos.
 plan.holds=[[-455253324,9],[-34379224,9],[-215621394,9]]
 plan.singleLane=[[215621394]]
 return plan
}
