import {edge} from '../curbs.js'

// Últimos metros antes de Comín. La línea doble entre los carriles de la
// avenida se desvía al abrirse el de giro. Las cuñas cierran las plazas.
export function enlaces({viario,paint,strip}){
 const line=(a,b,w=.12,c='#fffdf2')=>strip(paint,a,b,w,0,.041,c)
 const previo=viario.runs.get(597036557),sur=viario.runs.get(467794307)
 if(previo)for(const d of [-.135,.135])for(let s=0;s<previo.length;s+=3)
   line(previo.at(s,d),previo.at(Math.min(s+3,previo.length),d))
 if(sur){
   for(const k of [-1,1]){
     const d=k*.135
     line(sur.at(0,d),sur.at(sur.length,d-1.62))
     const e=k*(edge(sur,0,k)-.19)
     line(sur.at(0,k*3.35),sur.at(10,e))
     for(let j=0;j<5;j++)line(sur.at(.4+j*1.63,e),
       sur.at(1.33+j*1.63,e-(e-3.35*k)*(.86-j*.161)),.29)
   }
   for(let s=3;s<sur.length;s+=3.8)line(sur.at(s,1.61),sur.at(Math.min(sur.length,s+1.9),1.61))
 }
 const r=viario.runs.get(169409381)
 if(r){
   for(let j=0;j<6;j++){
     const a=r.chain(-706.4-j*1.97),b=a+.98
     line(r.at(a,1.8),r.at(b,3.35),.14,'#f8bc37')
     line(r.at(b,3.35),r.at(b+.99,1.8),.14,'#f8bc37')
   }
 }
}
