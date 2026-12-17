import {library} from './library.js'
export {library,placementMatrix} from './library.js'
import {collectionAssets} from './collection.js'

const own={author:'Brisa',source:'scripts/graphics/models.mjs',license:'LicenseRef-Brisa-Original'}
const legacy={author:'Brisa',source:'src/ y assets/ del juego',license:'LicenseRef-Brisa-Original'}
const placement={metresPerUnit:1,anchor:[0,0,0],rotation:[0,0,0]}
const instancing={enabled:true,shadows:true,cell:180}
const fallback={kind:'existing'}
const inactive=[
 ['street.lamp','Farola'],['street.bollard','Bolardo'],['street.sign','Señal urbana'],
 ['terrace.table','Mesa'],['terrace.chair','Silla'],
 ['terrace.parasol','Sombrilla'],['facade.door','Puerta'],['facade.window','Ventana'],
 ['facade.balcony','Balcón'],['facade.blind','Persiana'],['boundary.fence','Cerramiento'],
 ['boundary.wall','Muro'],['traffic.vehicle','Vehículo'],['traffic.pedestrian','Peatón']
].map(([id,label])=>({id,label,credits:legacy,placement,instancing:{enabled:false},fallback,
 collision:{owner:'game'},lod:[{kind:'existing'}]}))

const wood=[{id:'miel',tint:'#ffffff'},{id:'nogal',tint:'#c69f86'}]
function definition(id,label,filename,bindings,collision,metres,pixels,budget,surfaces,variants=wood){
 return {id,label,placement,instancing,collision,credits:own,bindings,variants,
   materials:surfaces,textures:[],fallback:{kind:'procedural',factory:filename},
   lod:[{kind:'model',url:'graphics/'+filename+'.glb',distance:metres,minPixels:pixels},{kind:'existing'}],
   budget:{triangles:budget[0],downloadBytes:budget[1],residentBytes:budget[2],draws:budget[3]}}
}
const grove=[
 ['tree.pine','Pino mediterráneo','pine',{'Pino':'Fuste','Pino.Copa':'Copa'},1.2,34,74],
 ['tree.olive','Olivo','olive',{'Olivo':'Fuste','Olivo.Copa':'Copa'},4.9,38,63],
 ['tree.cypress','Ciprés','cypress',{'Cipres':'Fuste','Cipres.Copa':'Copa'},6.2,39,68],
 ['plant.shrub','Arbusto','shrub',{'Bosque.Seto.Copa':'Copa'},1.45,22,44],
 ['plant.hedge','Seto','hedge',{'Seto.Copa':'Copa'},1.38,13,66],
 ['plant.grass','Hierba','grass',{'Hierba':'Hierba'},.86,14,42]
].map(([id,label,factory,bindings,span,distance,minPixels])=>({
 id,label,span,bindings,placement,instancing,vegetation:true,collision:{owner:'game',shape:'unchanged'},fallback,
 credits:{...own,source:'src/graphics/vegetation/grove.js'},
 materials:{wood:'wood',spray:'leaf',blades:'leaf'},textures:factory==='grass'?[]:['ramilla procedural 256'],
 variants:[{id:'natural',tint:'#ffffff'},{id:'seco',tint:'#ffdb99'}],
 lod:[{kind:'procedural',factory,distance,minPixels},{kind:'existing'}],
 budget:{triangles:factory==='pine'?1850:6000,downloadBytes:0,residentBytes:1250000,draws:3}
}))
const entries=[
 definition('street.bench','Banco','bench',{Banco:'Banco'},
   {owner:'furniture',shape:'capsule',axis:'x',halfSegment:.76,radius:.32},
   45,32,[4200,160000,200000,3],{teak:'wood',enamel:'metal',hardware:'metal'}),
 definition('street.bin','Papelera','bin',{Papelera:'Papelera'},
   {owner:'furniture',shape:'circle',radius:.24},
   30,26,[5700,230000,260000,4],{teak:'wood',enamel:'metal',hardware:'metal',liner:'metal'}),
 definition('tree.palm','Palmera','palm',{'Palmera.Tronco':'Tronco','Palmera.Hoja':'Hoja'},
   {owner:'game',shape:'unchanged'},58,44,[2200,240000,270000,2],
   {bark:'wood',frond:'leaf'},[{id:'verde',tint:'#ffffff'},{id:'oliva',tint:'#ebb96c'}]),
 ...grove,...inactive,...collectionAssets()
]
// One projected size for each assembled crown, even though its leaves
// are individually scaled and the trunk is centred halfway up.
Object.assign(entries.find(d=>d.id==='tree.palm'),{
 vegetation:true,cluster:{span:6.5,pivot:{Tronco:[0,.5,0],Hoja:[0,0,0]}}
})

export const catalog=library(entries)
