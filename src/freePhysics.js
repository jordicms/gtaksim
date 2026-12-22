// Keep the optional solver outside the main bundle. Only free driving
// uses its fixed clock. Missions, walking and Mohino keep their own clocks.
export function freePhysics(s,height,notice){
 let factory,engine,version=0,remainder=0,pending=false
 const driving=()=>s.job<0&&!s.vehicle.bike&&!s.foot&&!s.room&&!s.lab&&!s.race
 function clear(){
   const current=engine
   engine=null;remainder=0
   current?.dispose()
 }
 function fail(error){
   factory=null
   try{clear()}catch{}
   console.warn(error)
   notice('Contactos Rapier no disponibles · Física clásica')
 }
 async function select(loader){
   const ticket=++version
   clear();factory=null;pending=!!loader
   if(!loader)return
   try{
     const module=await loader()
     if(ticket!==version)return
     if(typeof module.street!=='function')throw Error('Versión de Rapier incompatible')
     factory=module.street
   }catch(error){if(ticket===version)fail(error)}
   finally{if(ticket===version)pending=false}
 }
 function advance(dt,keys,simulate){
   if(!factory||!driving()){
     if(engine)clear()
     return false
   }
   remainder+=dt
   while(remainder>=1/60-1e-10){
     remainder-=1/60
     simulate(1/60,keys)
     if(!driving()||!factory)break
   }
   return true
 }
 function before(){
   if(!factory||!driving())return
   try{
     engine??=factory(s,height)
     engine.begin()
   }catch(error){fail(error)}
 }
 function after(dt,safe){
   if(!engine)return
   try{
     engine.step(dt,safe)
     return engine.handles
   }catch(error){fail(error)}
 }
 return {select,clear,advance,before,after,driving,
    get pending(){return pending},get selected(){return !!factory},get stats(){return engine?.stats}}
}
