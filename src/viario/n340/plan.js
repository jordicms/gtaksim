import {perfiles,acceso,sustituidas,limites,enN340,bocas,guiadas,enteras,ejesMedidos,glorietas,propias} from './secciones.js'
import {configura} from './calle.js'
import {solidos,dibuja} from './suelo.js'
import {elementos} from './elementos.js'

export const loteN340={
 profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enN340,whole:enteras,traces:ejesMedidos,
 parking:[],crossings:[],mouths:bocas,rings:glorietas,islands:solidos,
 guided:guiadas,propias,mapped:true,configure:configura,fittings:elementos,draw:dibuja
}
