import {ranges,airborne} from '../../stream.js'
import {displayProfile,mediumDpr} from '../../resolution.js'

const MiB=1024**2
const levels={
 eco:{
   high:false,ground:{...ranges.eco},air:{...airborne.eco},shadowSize:0,
   texture:256,vegetation:.48,models:.52,reflections:false,lighting:false,
   post:{enabled:false,samples:0,ao:false,bloom:false},assetBytes:2*MiB,detailTriangles:0
 },
 medio:{
   high:true,ground:{detail:128,draw:345,load:422,keep:510},air:{detail:43,draw:518,load:610,keep:675},
   shadowSize:1024,texture:256,vegetation:.72,models:.78,reflections:false,lighting:true,
   post:{enabled:false,samples:0,ao:false,bloom:false},assetBytes:4*MiB,detailTriangles:58000
 },
 alto:{
   high:true,ground:{...ranges.high},air:{...airborne.high},shadowSize:2048,
   texture:512,vegetation:1,models:1,reflections:true,lighting:true,
   post:{enabled:true,samples:4,ao:true,bloom:true},assetBytes:8*MiB,detailTriangles:165000
 },
 ultra:{
   high:true,ground:{detail:202,draw:540,load:642,keep:740},air:{detail:72,draw:720,load:825,keep:910},
   shadowSize:3072,texture:512,vegetation:1.28,models:1.35,reflections:true,lighting:true,
   post:{enabled:true,samples:4,ao:true,bloom:true},assetBytes:16*MiB,detailTriangles:410000
 }
}

export const profileIds=Object.freeze(Object.keys(levels))

// Eco and Alto reuse the current initial (including touch Auto) scale.
// A laboratory comparison fixes both sides at the same resolution.
export function profile(id,display,overrides={}){
 if(!Object.hasOwn(levels,id))throw Error('Perfil desconocido '+id)
 const base=structuredClone(levels[id])
 const {width,height,dpr=1,mobile=false}=display
 const {steps,start}=displayProfile({width,height,dpr,mobile,high:base.high})
 const resolution=id==='medio'?Math.min(steps[start],mediumDpr):
   id==='ultra'?Math.min(Math.max(1,dpr),2,Math.sqrt(4e6/Math.max(1,width*height))):steps[start]
 const result={id,resolution,...base,...overrides}
 for(const name of ['ground','air','post'])result[name]={...base[name],...overrides[name]}
 for(const {draw,load,keep,detail} of [result.ground,result.air]){
   if(!(detail>=0&&detail<=draw&&draw<load&&load<keep&&Number.isFinite(keep)))throw Error('Radios de sector no válidos')
 }
 if(!(result.resolution>0&&result.resolution<=4))throw Error('Resolución no válida')
 if(![256,512].includes(result.texture)||![0,1024,2048,3072].includes(result.shadowSize))throw Error('Textura no válida')
 for(const field of ['assetBytes','models','vegetation','detailTriangles']){
   if(!Number.isFinite(result[field])||result[field]<0)throw Error('Presupuesto no válido')
 }
 return result
}

export function applyShadows(sun,renderer,size){
 sun.castShadow=renderer.shadowMap.enabled=!!size
 if(!size){
   sun.shadow.map?.dispose()
   sun.shadow.map=null
   return
 }
 const actual=Math.min(size,renderer.capabilities.maxTextureSize)
 if(sun.shadow.mapSize.x===actual)return
 sun.shadow.map?.dispose()
 sun.shadow.map=null
 sun.shadow.mapSize.set(actual,actual)
 sun.shadow.needsUpdate=true
}
