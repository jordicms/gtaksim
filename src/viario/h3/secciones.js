import {abreBocas} from '../lote.js'
import {medidas} from '../g1/medidas.js'
import {ejes as centrados} from './ejes.js'
import {anchos,camiVell,camiVellFondo,roig,cirererSur,cirererAlto,ferrer,puro,safanoriero,cantereres,barranc,solsida,pinar,xiva} from './vias.js'

// El Refugi, X −4860 a −4140 y Z 1620 a 2700. Calles de asfalto a media ladera, sin
// acera ni bordillo, entre muros de piedra. Lecturas sobre la ortofoto del PNOA
// extendida a lo largo de cada eje (±0,3 m). Ver docs/fidelidad/viario/h3. La
// carretera del Desert y Creuetes las lleva src/desert.js: aquí no entran. Las cotas
// van en metros desde el comienzo de cada vía.
export * from './vias.js'

export const limites=[[-4860,-4140,1620,2700]]
export const dentro=(x,z)=>x>=-4860&&x<-4140&&z>=1620&&z<2700
export const enH3=dentro
export const ejes=centrados
export const metros=true

export const calles=new Map([...anchos].map(([id,w])=>[id,[w,0,0,'b1']]))
export const enteras=new Set(calles.keys())
const m=medidas(calles,new Map()),{fila}=m
export const {perfiles,aceras,paso}=m
// [vía, lado, desde, hasta, metros de más]: apartaderos y el tramo ancho del Barranc,
// que pasada la última casa se queda en un camino de hormigón de tres metros.
export const ensanches=[
 [barranc,-1,3,308,.8],[barranc,1,3,308,.8],
 [roig,-1,270,284,1.6],[roig,-1,328,352,1],[cirererSur,1,80,99,3],[cirererSur,1,100,110,1.4],
 [camiVell,1,205,268,.4],[ferrer,1,95,165,.5]
]
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set([camiVellFondo,pinar])
export const sustituidas=new Set()
export const glorietas=[],islas=[],pasos=[],bocas=abreBocas(perfiles,dentro)
// Un coche suelto, visto en la ortofoto. La plaza mide 6 m.
const coche=(id,k,s)=>fila(id,k,s-3,s+3)
export const aparcamiento=[[camiVell,1,82],[camiVell,-1,253.1],[roig,1,17.1],[cantereres,1,102.1],[cirererAlto,-1,36],[ferrer,1,135]].map(q=>coche(...q))

// Firme de otro color: [vía, desde, hasta, ancho, color]. Hormigón claro rayado en las
// cuestas del Puro, viejo en Safanoriero y Barranc, y tierra al final de Cantereres.
const claro='#cfcabd',viejo='#b9b3a5',tierra='#b79f7f'
export const firmes=[[puro,36,214,4.7,claro],[puro,346,422,4.7,claro],[safanoriero,14,144,4.1,viejo],[barranc,312,419,3.3,viejo],
 [xiva,8,38,4.8,claro],[cantereres,158,199,4.6,tierra],[pinar,0,82,3.1,tierra],[solsida,20,92,3.4,viejo]]
// Remiendos de asfalto nuevo del Camí Vell: [vía, desde, hasta, centro, ancho].
export const remiendos=[[camiVell,14,35,-1.2,2],[camiVell,36,49,-1.1,2.2],[camiVell,65,75,-.9,2.2],[safanoriero,2.4,11,.1,2.4],[barranc,287,291,.4,1.3]]
// Parches de hormigón claro en media calzada: [vía, desde, hasta, centro, ancho].
export const parches=[[camiVell,28,72,1.4,1.8],[camiVell,83,96,1.4,1.8],[camiVell,160,166,1.6,1.3],[roig,403,406,-1.2,1.2],[roig,460,467,1.5,.9]]
