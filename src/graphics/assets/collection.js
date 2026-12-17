import inventory from '../../../assets/graphics/collection/index.json' with {type:'json'}

// Source keys are stable across the three exports in Benicàssim v2.
// Direction is in the assembled glTF scene, including the root quaternion.
const rows=[
 ['banco_paseo','Banco del paseo','street','+Z'],
 ['banco_hormigon','Banco de hormigón','street','±Z'],
 ['papelera','Papelera de poste','street','-X poste'],
 ['farola','Farola de paseo','street','radial'],
 ['mesa_terraza','Mesa redonda','terrace','radial'],
 ['silla_terraza','Silla de aluminio','terrace','+Z'],
 ['sombrilla_terraza','Sombrilla de terraza','terrace','cuadrada'],
 ['mesa_picnic','Mesa de pícnic','beach','±Z'],
 ['tumbona','Tumbona','beach','+Z pies'],
 ['sombrilla_playa','Sombrilla de playa','beach','radial'],
 ['palmera','Palmera','plant','vertical'],
 ['pino','Pino','plant','vertical'],
 ['olivo','Olivo','plant','vertical'],
 ['naranjo','Naranjo','plant','vertical'],
 ['adelfa','Adelfa','plant','vertical'],
 ['utilitario','Utilitario'],['berlina','Berlina'],['taxi','Taxi'],['suv','SUV'],
 ['furgoneta','Furgoneta'],['clasico','Clásico'],['superdeportivo','Superdeportivo'],
 ['roadster','Descapotable'],['todoterreno','Todoterreno'],['muscle','Coupé deportivo']
]
export const collection=Object.freeze(Object.fromEntries(rows.map(([key,label,group='vehicle',front='+Z'])=>
 [key,Object.freeze({key,label,group,front})])))
export const styles=Object.freeze({real:'Semirrealista',low:'Low-poly',toon:'Cartoon'})
export const wheelNames=Object.freeze(['wheel_FL','wheel_FR','wheel_RL','wheel_RR'])

export const collectionId=key=>'collection.'+key.replaceAll('_','-')
export const prototype=Object.freeze({
 banco_paseo:'street.bench',papelera:'street.bin',palmera:'tree.palm',pino:'tree.pine',olivo:'tree.olive'
})
const families={
 vehicle:[4.6,32,115,91],plant:[5.6,27,84,86],street:[1.45,27,82,39],
 terrace:[1.2,21,65,41],beach:[2.3,25,76,45]
}
const spans={palmera:9.4,pino:10,olivo:4.7,adelfa:2.6,naranjo:3.3,farola:4.4,papelera:.95,
 banco_paseo:1.8,banco_hormigon:2,sombrilla_terraza:3,mesa_terraza:.77,silla_terraza:.86}
export const paintOptions=Object.freeze([
 ['original','De fábrica',null],['red','Coral','#a53424'],['blue','Azul profundo','#19466b'],
 ['ivory','Marfil','#e4dfce'],['green','Verde pino','#28584b'],['gold','Ocre','#cf781d']
])
export function collectionAssets(){
 return Object.values(collection).map(({key,label,group,front})=>{
   const [span,near,far,pixels]=families[group]
   const files=inventory[key]
   const lod=['real','low'].map(style=>{
     const {file,bytes,memory,triangles,draws}=files[style]
     const bounds={min:files[style].min,max:files[style].max}
     return {kind:'model',style,bounds,url:'graphics/'+file,distance:style==='real'?near:far,
       minPixels:style==='real'?pixels:6,budget:{triangles,draws,downloadBytes:bytes,residentBytes:memory}}
   })
   const budget=Object.fromEntries(Object.keys(lod[0].budget).map(k=>[k,Math.max(...lod.map(d=>d.budget[k]))]))
   const bounds={
     min:files.real.min.map((x,i)=>Math.min(x,files.low.min[i])),
     max:files.real.max.map((x,i)=>Math.max(x,files.low.max[i]))
   }
   return {id:collectionId(key),label,node:key,group,span:spans[key]??span,front,budget,bounds,
     placement:{metresPerUnit:1,anchor:[0,0,0],rotation:[0,0,0]},
     instancing:{enabled:true,shadows:true,cell:180},vegetation:group==='plant',
     materials:{teak:'wood',trunk:'wood',glass:'glass',paint:'metal',foliage:'leaf'},
     textures:[],variants:group==='vehicle'?paintOptions.map(([id,label,tint])=>({id,label,tint})):[],
     credits:{author:'Brisa',source:'Benicassim_assets_3D_v2.zip · glb/{real,low}/'+key+'.glb',license:'LicenseRef-Brisa-Benicassim-v2'},
     lod:[...lod,{kind:'existing'}],fallback:{kind:'existing'},collision:{owner:'game',shape:'unchanged'}}
 })
}
