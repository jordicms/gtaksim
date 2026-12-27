// Busca dónde asoma el relieve lejano (malla de 50 m de world.js) por encima del terreno
// y escribe cuánto bajar cada vértice en src/campo/sierra.js.
//   node scripts/campo/sierra.mjs
import {writeFileSync} from 'node:fs'
import {ciudad} from '../../test/comun-viario.mjs'
import {bajoSierra} from '../../src/viario/ap7/nivel.js'
const {height}=ciudad('ap7',()=>true),baja=new Map(),alto=new Map(),suelo=new Map()
const P=(x,z)=>{const k=x+','+z;if(!alto.has(k))alto.set(k,bajoSierra(x,z,height(x,z))-7);return alto.get(k)-(baja.get(k)||0)}
const S=(x,z)=>{const k=x*1e5+z;if(!suelo.has(k))suelo.set(k,height(x,z)-.23);return suelo.get(k)}
for(let vuelta=0;vuelta<6;vuelta++){
 let n=0
 for(let x=-5000;x<0;x+=50)for(let z=-3000;z<4600;z+=50){
   const a=P(x,z),b=P(x+50,z),c=P(x+50,z+50),d=P(x,z+50);let e=0
   for(let u=3;u<50;u+=5.5)for(let v=3;v<50;v+=5.5){
     const s=u/50,t=v/50,y=t>s?a+(d-a)*t+(c-d)*s:a+(b-a)*s+(c-b)*t
     e=Math.max(e,y-S(x+u,z+v))
   }
   if(e<=0)continue
   n++;for(const k of [[x,z],[x+50,z],[x+50,z+50],[x,z+50]].map(String))baja.set(k,Math.ceil((baja.get(k)||0)+e+.5))
 }
 console.log('vuelta',vuelta,'asoma en',n);if(!n)break
}
writeFileSync('src/campo/sierra.js',`// Generado por scripts/campo/sierra.mjs. No editar.
// Metros que baja cada vértice del relieve lejano para no asomar sobre el terreno.
const baja={${[...baja].map(([k,v],i)=>(i%8||!i?'':'\n ')+`'${k}':${v}`).join(',')}}
export const hunde=(x,z)=>baja[x+','+z]||0
`)
