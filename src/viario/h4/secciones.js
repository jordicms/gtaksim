import {abreBocas} from '../lote.js'
import {medidas} from '../g1/medidas.js'
import {ejes as centrados} from './ejes.js'
import * as v from './vias.js'

// La Bartola y el monasterio, X −4800 a −4240 y Z 500 a 1340. Caminos particulares que
// salen de la carretera del Desert, sin acera. Lecturas sobre la ortofoto del PNOA
// extendida a lo largo de cada eje (±0,4 m; bajo los pinos, estimadas). Ver
// docs/fidelidad/viario/h4. Las cotas van en metros desde el comienzo de cada vía.
export * from './vias.js'

export const limites=[[-4800,-4240,500,1340]]
export const dentro=(x,z)=>x>=-4800&&x<-4240&&z>=500&&z<1340
export const enH4=dentro
export const ejes=centrados
export const metros=true

export const calles=new Map([...v.anchos].map(([id,w])=>[id,[w,0,0,'b1']]))
export const enteras=new Set(calles.keys())
const m=medidas(calles,new Map())
export const {perfiles,aceras,paso}=m
// [vía, lado, desde, hasta, metros de más].
export const ensanches=[]
export const guiadas=new Set(perfiles.keys())
// Todos son caminos de una sola finca: el tráfico no pasa por ellos.
export const acceso=new Set(calles.keys())
export const sustituidas=new Set()
export const glorietas=[],islas=[],pasos=[],bocas=abreBocas(perfiles,dentro)
export const aparcamiento=[]

// Firme de otro color: [vía, desde, hasta, ancho, color]. Tierra rojiza en La Bartola,
// hormigón claro en el depósito del centro y en la masía, y empedrado junto a la verja.
const claro='#cfcabd',tierra='#c0a083',piedra='#a89c8c'
export const firmes=[[v.bartola,0,294,4.3,tierra],[v.albercas,0,67,3.1,tierra],[v.deposito,0,114,4.3,claro],[v.masia,0,51,4.1,claro],
 [v.empedrado,8,113,3.9,piedra],[v.cuadra,0,14,3.3,tierra],[v.huerta,0,40,4.1,claro]]
export const remiendos=[[v.monasterio,196,212,-.9,1.4]]
