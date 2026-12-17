import * as T from 'three'
import {cone} from '../../art.js'
import {avenue} from '../../avenue.js'
import {cafeSet} from '../../coastProps.js'
import {random} from '../../geo.js'
import {batches} from './batches.js'
import {halfTurn,seaSide} from './layout.js'

// Use the existing models where there is an equivalent. For pieces not
// present in Brisa the reference is an explicit procedural stand-in.
export function reference(scene,models,items){
 const b=batches(scene),{add,cube,orb,rod}=b
 const rng=random(847),white='#fcf5e1',iron='#394b47',timber='#b18458'
 const palms=avenue(null,()=>0,models.props,null,b)
 const car=new T.MeshStandardMaterial({vertexColors:true,roughness:.55})
 car.onBeforeCompile=shader=>{
   shader.vertexShader='attribute float finish;\n'+shader.vertexShader.replace('#include <color_vertex>',
     'vColor=finish==1.?instanceColor:color;')
 }
 function oldCar(item){
   const name=item.original
   const body=models.part(name+'Chasis')
   add(body.geometry,item.paint??'#457e84',0,0,0,1,1,1,halfTurn,0,0,car)
   for(const wheel of ['IF','DF','IT','DT']){
     const {geometry,offset}=models.part(name+wheel)
     add(geometry,0xffffff,-offset.x,offset.y,-offset.z,1,1,1,halfTurn,0,0,car)
   }
 }
 function tree(name,size){
   const g=models.props[name]
   add(g,0xffffff,0,0,0,size,size,size)
   if(g.userData.crown)add(g.userData.crown,0xffffff,0,0,0,size,size,size)
 }
 function furniture(key){
   // Take the table and one of the opposing chairs from the café builder.
   // Rotate into +Z so that all props use the same local forward vector.
   const isTable=key==='mesa_terraza'
   cafeSet((_,shape,c,x,z,y,w,h,d,angle=0,rx=0,rz=0)=>{
     if(isTable&&Math.abs(x)<.3)add(shape,c,x,y,z,w,h,d,angle,rx,rz)
     if(!isTable&&x<-.3)add(shape,c,-z,y,x+.64,w,h,d,angle-seaSide,rx,rz)
   },null,white,'#dcd7c7','#64726f',.64,true)
 }
 function pose(item){
   if(item.asset.group==='vehicle')return oldCar(item)
   switch(item.asset.node){
     case 'banco_paseo':return add(models.props.Banco,0xffffff,0,0,0,1,1,1,halfTurn)
     case 'papelera':return add(models.props.Papelera,0xffffff,0,0,0,1,1,1)
     case 'farola':
       rod(iron,0,1.98,0,.048,3.96,.048)
       rod(iron,0,.32,0,.095,.64,.095)
       orb('#f7ecd5',0,4.07,0,.198,.238,.198)
       return rod(iron,0,4.27,0,.23,.054,.23)
     case 'banco_hormigon':
       cube('#d9cdb6',0,.19,0,2,.38,.55)
       return cube(timber,0,.4,0,2,.04,.55)
     case 'silla_terraza':case 'mesa_terraza':return furniture(item.asset.node)
     case 'sombrilla_terraza':
       rod(iron,0,1.42,0,.04,2.84,.04)
       return cube(white,0,2.65,0,2.98,.166,2.98)
     case 'sombrilla_playa':
       rod(timber,0,1.17,0,.044,2.43,.044)
       return add(cone,'#ebd3a6',0,2.29,0,1.46,.75,1.46)
     case 'tumbona':return cube(white,0,.267,0,.78,.18,1.78,0,.03)
     case 'mesa_picnic':
       cube(timber,0,.77,0,2,.082,.76)
       for(const k of [-1,1]){
         cube(timber,0,.448,k*.69,2,.066,.31)
         cube(timber,k*.76,.38,0,.112,.76,.53)
         cube(iron,k*.76,.372,0,.103,.096,1.56)
       }
       return
     case 'palmera':return palms.palm(0,0,6.45,.91,rng)
     case 'pino':return tree('Pino',8.4)
     case 'olivo':return tree('Olivo',1)
     case 'naranjo':
       rod('#79583b',0,.87,0,.139,1.74,.139)
       return orb('#4d8033',0,2.23,0,1.32,1.14,1.32)
     case 'adelfa':
       orb('#426837',0,1.04,0,1.02,1.19,1.08)
       for(let j=0;j<12;j++)orb('#db8297',.81*Math.sin(j*2.4),1.48+rng()*.46,.82*Math.cos(j*2.4),.1,.1,.1)
       return
     default:throw Error('Falta la referencia de '+item.asset.node)
   }
 }
 for(const item of items)b.place(item.transform,item.fallback,()=>pose(item))
 b.flush()
 return {update:b.update,dispose(){b.dispose();car.dispose()}}
}
