import {box} from '../../art.js'
import {cortes} from './vista.js'

// Defensas a lo largo de un eje (trazado o vía del lote): `desde` y `hasta` en
// metros, `d` a la derecha del eje, número o función de s.
const f=d=>typeof d==='function'?d:()=>d
const chapa='#aeb3b2',poste='#8b9190'

// Bionda de doble onda con postes cada 4 m. `terminal`: 'abatido' clava la
// punta en el suelo; 'corto' la deja a su altura. `mira` es el lado de los coches.
// `paso`, metros entre cortes: en una curva muy abierta bastan 8. `postes`, su separación.
export function bionda(v,eje,{desde=0,hasta=eje.length,d=0,mira=-1,terminal='abatido',doble=false,paso=2,postes=4}={}){
 const g=f(d),largo=hasta-desde,baja=terminal==='abatido'?Math.min(5,largo/3):0
 const alza=s=>baja?Math.min(1,Math.min(s-desde,hasta-s)/baja):1
 // Perfil de la doble onda: [alto, saliente hacia los coches].
 const onda=[[.46,0],[.52,.08],[.6,.08],[.645,.01],[.69,.08],[.77,.08],[.83,0]]
 // Las puntas llevan su propio corte: si no, un paso largo las alargaría.
 const e=paso>5&&baja?[desde,...cortes(desde+baja,hasta-baja,paso),hasta]:cortes(desde,hasta,paso)
 for(let i=1;i<e.length;i++)for(const k of doble?[mira,-mira]:[mira]){
   const q=(s,[y,o])=>v.en(eje.at(s,g(s)+k*(o+.07)),y*alza(s)-.05)
   for(let j=1;j<onda.length;j++)v.obra.quad(q(e[i-1],onda[j-1]),q(e[i],onda[j-1]),q(e[i],onda[j]),q(e[i-1],onda[j]),j%2?'#b9bdbb':chapa)
 }
 for(const s of cortes(desde,hasta,postes)){
   const h=.8*alza(s)
   if(h<.2)continue
   const [x,y,z]=v.en(eje.at(s,g(s)))
   v.batch.add(box,poste,x,y+h/2-.05,z,.11,h+.1,.07,-eje.angle(s))
 }
}

// Barrera de hormigón de perfil New Jersey o pretil recto (`recto`), en módulos.
export function barrera(v,eje,{desde=0,hasta=eje.length,d=0,alto=.81,recto=false,modulo=6,paso=2,color='#c3c0b6'}={}){
 const g=f(d),p=recto?[[-.17,0],[-.17,alto],[.17,alto],[.17,0]]:[[-.3,0],[-.3,.08],[-.17,.32],[-.1,alto],[.1,alto],[.17,.32],[.3,.08],[.3,0]]
 const e=cortes(desde,hasta,paso)
 const q=(s,[o,y])=>v.en(eje.at(s,g(s)+o),y-(y?0:.12))
 for(let i=1;i<e.length;i++)for(let j=1;j<p.length;j++)
   v.obra.quad(q(e[i-1],p[j-1]),q(e[i],p[j-1]),q(e[i],p[j]),q(e[i-1],p[j]),color)
 for(const s of [desde,hasta])for(let j=1;j<p.length-2;j++)v.obra.tri(q(s,p[0]),q(s,p[j]),q(s,p[j+1]),color)
 for(const s of cortes(desde,hasta,modulo).slice(1,-1)){
   const [x,y,z]=v.en(eje.at(s,g(s)))
   v.batch.add(box,'#8b8a82',x,y+alto*.6,z,.29,alto*.8,.03,-eje.angle(s))
 }
}

// Barandilla de tubos: `tubos` alturas de los largueros, `balaustres` separación
// de los barrotes (0 = sin ellos).
export function barandilla(v,eje,{desde=0,hasta=eje.length,d=0,color='#2f66a5',alto=1.1,tubos=[.35,.72,1.1],balaustres=0,base=0,paso=2}={}){
 const g=f(d),e=cortes(desde,hasta,paso),q=(s,y)=>v.en(eje.at(s,g(s)),base+y)
 for(let i=0;i<e.length;i++){
   v.barra(q(e[i],0),q(e[i],alto),.07,.07,color)
   const [x,y,z]=q(e[i],0)
   v.batch.add(box,color,x,y+alto/2,z,.07,alto,.07,-eje.angle(e[i]))
   if(i)for(const y of tubos)v.barra(q(e[i-1],y),q(e[i],y),y===tubos.at(-1)?.08:.05,.05,color)
 }
 if(balaustres)for(const s of cortes(desde,hasta,balaustres)){
   const [x,y,z]=q(s,0)
   v.batch.add(box,color,x,y+(alto+.12)/2,z,.022,alto-.16,.022,-eje.angle(s))
 }
}

// Contornos sólidos de una defensa o de un muro. Tramos cortos para que sigan
// las curvas (`paso`, su largo). `falta(x, z)` deja fuera los que pisan un vano: allí los dos
// niveles comparten la planta y manda `d1/niveles.js`.
export function solidoLineal(eje,{desde=0,hasta=eje.length,d=0,ancho=.3,falta=()=>false,paso=4}={}){
 const g=f(d),e=cortes(desde,hasta,paso),r=[]
 for(let i=1;i<e.length;i++){
   const [a,b]=[e[i-1],e[i]],p=[eje.at(a,g(a)-ancho/2),eje.at(b,g(b)-ancho/2),eje.at(b,g(b)+ancho/2),eje.at(a,g(a)+ancho/2)]
   if(!p.some(q=>falta(...q)))r.push(p)
 }
 return r
}
