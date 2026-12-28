// Lo primero que corre en la página, con la portada ya puesta: qué
// versión es, si hay una más nueva y los avisos de fallos. Va aparte para
// enterarse también de lo que falle mientras se carga lo demás.
import {vigila} from './avisos.js'
import {alDia,texto} from './version.js'

const version=BRISA_VERSION
window.brisaVersion={...version,texto:texto(version)}
const web=/^https?:$/.test(location.protocol)
window.brisaAvisos=vigila(version.id)
if(web&&!new URLSearchParams(location.search).has('ensayo'))alDia(version)
