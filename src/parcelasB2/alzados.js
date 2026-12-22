import {comba} from './comba.js'
import {villas} from './villas.js'
import {municipal} from './municipal.js'
import {salzNorte} from './salzNorte.js'
import {abril} from './abril.js'
import {terracota} from './terracota.js'
import {oliveresSur} from './oliveresSur.js'
import {dolors} from './dolors.js'
import {hilera} from './hilera.js'
import {castelloOest} from './castelloOest.js'
import {castelloEst} from './castelloEst.js'
import {segarra,estatutPonent} from './segarra.js'
import {sanguesa,cubells} from './sanguesaCubells.js'
import {dolorsNord} from './dolorsNord.js'
import {interiores} from './interiores.js'
import {dolorsSud} from './dolorsSud.js'
import {oliveresNord} from './oliveresNord.js'
import {desert} from './desert.js'
import {tarrega} from './tarrega.js'
import {bodolz} from './bodolz.js'

// B2 · las seis casillas entre Mediterrània y el casco.
// Mismas filas que alzadosB4: [BU, cara, posición, fuente, tratamiento].
export const alzadosB2=[
 ...comba,...villas,...municipal,...salzNorte,...abril,
 ...terracota,...oliveresSur,...dolors,...hilera,
 ...castelloOest,...castelloEst,...segarra,...estatutPonent,...sanguesa,...cubells,...dolorsNord,...interiores,
 ...dolorsSud,...oliveresNord,...desert,...tarrega,...bodolz
].map(([id,i,key,source,spec])=>{
 // A continuation is already closed by the adjoining BU: no foundation.
 const f={lightJoinery:true,...spec}
 if(f.cantilever)f.roofSoffit=true
 if(f.continuation)f.ground=[]
 if(f.rest?.continuation)f.rest={domestic:!!f.domestic,...f.rest,ground:[]}
 return [id,i,key,source,f]
})
// A panel on edge zero must not bring the inferred domestic front back when
// the signed specification of the whole house sits on another edge.
const homes=new Set(alzadosB2.filter(r=>r[4].whole&&r[4].domestic).map(r=>r[0]))
for(const [id,i,,,f]of alzadosB2)if(i===0&&homes.has(id))f.domestic=true
