import {shell,details,skyline} from './blocks.js'
self.onmessage=({data:{id,op,recipe}})=>{
 try{
   const value=({shell,details,skyline})[op](recipe)
   const buffers=op!=='details'?Object.values(value).filter(Boolean).flatMap(attrs=>Object.values(attrs).map(a=>a.buffer)):[value.buffer]
   self.postMessage({id,value},buffers)
 }catch(error){self.postMessage({id,error:String(error)})}
}
