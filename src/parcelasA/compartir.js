// Los alzados repiten miles de veces los mismos huecos, zócalos y paños
// ciegos. Esta pasada deja una sola copia de cada valor igual. No cambia
// ningún dato: quien los lee ve las mismas filas.
// Lo compartido es de solo lectura. Para ajustar una cara se copia antes.
export function compartir(){
 const known=new Map(),ids=new Map()
 function token(v){
   if(v===undefined)return 'u'
   if(typeof v==='string')return JSON.stringify(v)
   if(typeof v==='number')return Object.is(v,-0)?'-0':''+v
   if(typeof v==='object'&&v)return '#'+ids.get(v)
   return ''+v
 }
 return function share(v){
   if(typeof v!=='object'||!v||ids.has(v))return v
   const list=Array.isArray(v),proto=Object.getPrototypeOf(v)
   if(!list&&proto!==Object.prototype)throw Error('Alzado con un valor que no es un dato')
   let key=list?'[':'{',copy
   if(list){
     copy=v.map(share)
     for(const item of copy)key+=token(item)+','
   }else{
     // La copia vuelve a la forma compacta los objetos a los que se les borró un campo.
     copy={}
     for(const name of Object.keys(v)){
       copy[name]=share(v[name])
       key+=JSON.stringify(name)+token(copy[name])+','
     }
   }
   const old=known.get(key)
   if(old)return old
   known.set(key,copy);ids.set(copy,ids.size)
   return copy
 }
}
