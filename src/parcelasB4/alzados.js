import {alzadosEste} from './este/alzados.js'
import {alzadosOeste} from './oeste/alzados.js'
import {alzadosSur} from './sur/alzados.js'
import {vestuarios} from './vestuarios.js'
import {galeriaRomerets} from './galeriaRomerets.js'
import {casaPista} from './casaPista.js'
import {amarilla} from './amarilla.js'
import {viserasPaseo} from './viserasPaseo.js'
import {patiosPaseo} from './patiosPaseo.js'
import {prismaPaseo} from './prismaPaseo.js'
import {villaTramuntana} from './villaTramuntana.js'
import {chaletsLamas} from './chaletsLamas.js'
import {chaletsPiedra} from './chaletsPiedra.js'
import {marfil} from './marfil.js'
import {olasColon} from './olasColon.js'
import {rombosQuerol} from './rombosQuerol.js'
import {plieguesSegarra} from './plieguesSegarra.js'
import {sequiotaQuiebro} from './sequiotaQuiebro.js'
import {localesQuerol} from './localesQuerol.js'
import {querolPares} from './querolPares.js'
import {trasGaramar} from './trasGaramar.js'
import {parejasPeris} from './parejasPeris.js'
import {miradorPeris} from './miradorPeris.js'
import {rombosPeris} from './rombosPeris.js'
import {raconet} from './raconet.js'
import {rejasAzules} from './rejasAzules.js'
import {taller} from './taller.js'
import {querolImpares} from './querolImpares.js'
import {dosFrentes} from './dosFrentes.js'
import {mosaicoPeris} from './perisMosaico.js'
import {salada,casaQuerol} from './salada.js'
import {sequiotaSur} from './sequiotaSur.js'
import {arcosPeris} from './arcosPeris.js'
import {hotelBulevard} from './bulevard.js'
import {colonB4} from './colon.js'
import {campoB4} from './campo.js'
import {eliesB4} from './elies.js'

// Detail is in the existing elevation and carpentry batches. Do not add a
// separate set of instanced rails or trim behind the projecting reveals.
export const alzadosB4=[
 ...eliesB4,...campoB4,...colonB4,
 ...hotelBulevard,
 ...arcosPeris,
 ...sequiotaSur,
 ...salada,...casaQuerol,
 ...mosaicoPeris,
 ...dosFrentes,
 ...querolImpares,
 ...taller,
 ...rejasAzules,
 ...raconet,
 ...rombosPeris,
 ...miradorPeris,
 ...parejasPeris,
 ...trasGaramar,
 ...querolPares,
 ...localesQuerol,
 ...sequiotaQuiebro,
 ...plieguesSegarra,
 ...rombosQuerol,
 ...olasColon,
 ...marfil,
 ...chaletsPiedra,
 ...chaletsLamas,
 ...villaTramuntana,
 ...prismaPaseo,
 ...patiosPaseo,
 ...viserasPaseo,
 ...amarilla,
 ...casaPista,
 ...galeriaRomerets,
 ...vestuarios,
 ...alzadosEste,
 ...alzadosOeste,
 ...alzadosSur
].map(([id,i,key,source,spec])=>{
 // A continuation is already closed by the adjoining BU, or is a
 // completely open side of a porch. Don't draw a foundation across it.
 const f={lightJoinery:true,...spec}
 if(f.cantilever)f.roofSoffit=true
 if(f.continuation)f.ground=[]
 if(f.rest?.continuation)f.rest={domestic:!!f.domestic,...f.rest,ground:[]}
 return [id,i,key,source,f]
})

// A second panel on edge zero must not reinstate the inferred domestic
// front when the signed whole-house specification is on another edge.
// The existing store check in fitGround still owns every retail panel.
const homes=new Set(alzadosB4.filter(r=>r[4].whole&&r[4].domestic).map(r=>r[0]))
for(const [id,i,,,f]of alzadosB4)if(i===0&&homes.has(id))f.domestic=true
