import {catalog} from './catalog.js'
import {collectionId} from './collection.js'

export const cityOptions=[
 ['selection','Selección recomendada'],['prototype','Prototipos Brisa'],
 ['real','Mobiliario v2 semirrealista'],['low','Mobiliario v2 ligero']
]
const compiled=new Map()

// Authoring adjustment, not an edit to the world matrix. Both seats
// face local -Z in Brisa. The heading of the v2 seat is +Z. Fit the
// existing signed bounds, including the offset of the backrest.
function fit(key,data){
 const [x,y,z]=data.min,[u,v,w]=data.max
 const middle=(x+u)/2
 if(key==='papelera'){
   // Preserve the circular cross-section. Include the offset post in
   // the original diameter so the hit test is still conservative.
   const width=.47/(u-x)
   return {anchor:[middle,y,(z+w)/2],metresPerUnit:1,rotation:[0,0,0],stretch:[width,.978/(v-y),width]}
 }
 const depth=(.39817+.283)/(w-z)
 return {anchor:[middle,y,w-.283/depth],metresPerUnit:1,rotation:[0,Math.PI,0],
   stretch:[1.89/(u-x),.93548/(v-y),depth]}
}

function imported(lib,id,key,style,hardware){
 const source=catalog.get(collectionId(key)),prior=lib.get(id)
 const [near,far]=prior.lod
 const lod=source.lod.find(l=>l.style===style)
 return lib.replace(id,{
   credits:source.credits,materials:source.materials,finish:key,hardware,
   placement:fit(key,lod.bounds),bindings:{[Object.keys(prior.bindings)[0]]:key},
   budget:lod.budget,lod:[{...lod,distance:near.distance,minPixels:near.minPixels},far],fallback:source.fallback
 })
}
function local(lib,id,factory,budget,extras={}){
 const [near,far]=lib.get(id).lod
 const generator={kind:'procedural',factory,distance:near.distance,minPixels:near.minPixels}
 return lib.replace(id,{...extras,lod:[generator,far],fallback:{kind:'existing'},
   credits:{author:'Brisa',source:'src/graphics/assets/street.js',license:'LicenseRef-Brisa-Original'},
   budget:{triangles:budget[0],residentBytes:budget[1],draws:budget[2],downloadBytes:0}})
}

// A menu change rebuilds only the presentation. Every catalogue keeps the
// same stable IDs and collision owners. There is no second physical object.
export function cityCatalog(choice='selection',eco=false){
 if(choice==='prototype')return catalog
 if(!cityOptions.some(([id])=>id===choice))throw Error('Selección de ciudad no válida')
 const id=choice+(eco?'-eco':'')
 if(compiled.has(id))return compiled.get(id)
 const selected=choice==='selection'
 const style=selected?(eco?'low':'real'):choice
 let lib=imported(catalog,'street.bench','banco_paseo',style,selected)
 if(selected){
   lib=local(lib,'street.bin','coast-bin',[1400,60000,1],
     {finish:'coast-bin',hardware:true,materials:{slatted:'wood'}})
   lib=local(lib,'tree.palm','avenue-palm',[1500,300000,2],{textures:['Hoja generada 256 × 64']})
 }else lib=imported(lib,'street.bin','papelera',style,false)
 compiled.set(id,lib)
 return lib
}
