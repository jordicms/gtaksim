import {axes} from '../../parcelasA/relieve.js'
import {random} from '../../geo.js'
import {semillaDe} from './alzado.js'

// Fachadas y medianeras que nadie ha medido. Todo lo de aquí es estimado y se
// hace sobrio a propósito: el color de la casa, sus alturas y poco más.
// `desde` es la altura a partir de la que se ve desde la calle.
export function estimado(block,i,desde=0){
 const a=axes(block,i),{length:L,level,levels}=a,r=random(semillaDe(block,i)+31),n=block.p.length,q=Number(i)
 const vecina=[(q+1)%n,(q+n-1)%n].map(j=>block.elevations?.[j]).find(Boolean)??Object.values(block.elevations??{})[0]
 const tinte=block.veranda?.cover.body??block.home?.tint??block.family?.tint??block.hotel?.body??(typeof block.civic==='string'?block.civic:undefined)
 // Una medianera conserva el color que ya tenía la casa; lo que da a la calle
 // sigue el de la fachada medida de al lado.
 const tone=(desde>.9&&tinte?tinte:vecina?.tone??tinte)??'#e9dcc3',base={estimado:true,plain:true,tone,trim:vecina?.trim??'#f0e7d6',upper:[],source:'estimado'}
 // Los retornos cortos siguen a la fachada que doblan.
 if(L<1.4||L<2.2&&vecina&&desde<.9)return {...base,...vecina?{belt:vecina.belt,dado:vecina.dado,finish:vecina.finish,plain:vecina.plain??false,eave:vecina.eave,teja:vecina.teja}:{plain:false},...block.fronts?.[i]?{}:{ground:[]}}
 const tienda=!!block.fronts?.[i]
 if(desde>.9){
   // Medianera sobre la casa de al lado: ciega, o con una columna de ventanas
   // pequeñas de baño y escalera. Las traseras y los patios sí tienen huecos,
   // como ya les suponía el juego.
   const pega=[(q+1)%n,(q+n-1)%n].some(j=>block.elevations?.[j]),filas=[]
   const ts=pega||block.civic?L>5&&r()<.5?[.3+r()*.4]:[]:Array.from({length:Math.max(1,Math.round(L/3.6))},(_,j,k=Math.max(1,Math.round(L/3.6)))=>(j+.5)/k)
   for(let j=1;j<levels;j++)filas.push(j*level>desde-.3?ts.map(t=>pega||block.civic?[t,.62,'cerrada',1.25,2.05]:[t,Math.min(1.15,L*.5),['media','cerrada','vidrio'][Math.floor(r()*3)],.95,2.25]):[])
   return {...base,ground:[],rows:filas}
 }
 // Cara a la calle con su pie: hueco sobre hueco, persiana y una faja lisa.
 const huecos=Math.max(1,Math.round(L/3.1)),t=j=>(j+.5)/huecos,w=Math.min(1.12,L/huecos*.5)
 const upper=Array.from({length:huecos},(_,j)=>[t(j),w,['media','cerrada','vidrio'][Math.floor(r()*3)],.86,2.32])
 const puerta=Math.floor(r()*huecos),alto=Math.min(2.3,level-.5)
 const ground=tienda?undefined:upper.map(([u,a],j)=>j===puerta?[u,Math.min(1.15,L*.5),'portal',.06,alto]:[u,a,'media',.95,alto,undefined,'reja'])
 return {...base,plain:false,eave:.16,upper,...ground?{ground}:{}}
}
