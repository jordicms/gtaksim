import {axes} from '../../parcelasA/relieve.js'
import {random} from '../../geo.js'
import {skinStyle} from '../../housing.js'
import {semillaDe} from './alzado.js'

// Los tipos de casa del juego que tienen un aire propio (housing.js): madera,
// contraventanas o arcos. Solo se usan donde no hay nada medido que seguir.
const aires={
 4:{arco:1.6},
 5:{madera:'#775038',hojas:'#3f6352'},
 6:{madera:'#5c412c',hojas:'#5c412c'},
 8:{arco:1.02,madera:'#2a6b63',hojas:'#763d32'}
}
const muros=['#f3e3c0','#efd9b0','#f0cfae','#f5eee0','#e6bd9f','#f1ead8','#e6d6b4']

// Fachadas y medianeras que nadie ha medido. Todo lo de aquí es estimado y se
// hace sobrio a propósito: el color de la casa, sus alturas y poco más.
// `desde` es la altura a partir de la que se ve desde la calle.
export function estimado(block,i,desde=0){
 const a=axes(block,i),{length:L,level,levels}=a,r=random(semillaDe(block,i)+31),n=block.p.length,q=Number(i)
 const vecina=[(q+1)%n,(q+n-1)%n].map(j=>block.elevations?.[j]).find(Boolean)??Object.values(block.elevations??{})[0]
 const tinte=block.veranda?.cover.body??block.home?.tint??block.family?.tint??block.hotel?.body??(typeof block.civic==='string'?block.civic:undefined)
 // Una medianera conserva el color que ya tenía la casa; lo que da a la calle
 // sigue el de la fachada medida de al lado.
 const color=desde>.9&&tinte?tinte:vecina?.tone??tinte,tipo=block.home?.band??block.family?.band??block.hotel?.band??skinStyle(block.p[0],block.h,block.coastal)
 const tone=color??(aires[tipo]&&levels<4?muros[Math.floor(random(semillaDe(block,0)+7)()*muros.length)]:'#e9dcc3'),base={estimado:true,plain:true,tone,trim:vecina?.trim??'#f0e7d6',upper:[],source:'estimado'}
 // Los retornos cortos siguen a la fachada que doblan.
 if(L<1.4||L<2.2&&vecina&&desde<.9)return {...base,...vecina?{belt:vecina.belt,dado:vecina.dado,finish:vecina.finish,plain:vecina.plain??false,eave:vecina.eave,teja:vecina.teja}:{plain:false},...block.fronts?.[i]?{}:{ground:[]}}
 const tienda=!!block.fronts?.[i]
 // Los edificios públicos y los locales modelados aparte llevan aquí un muro
 // liso: sus huecos de verdad, si los tienen, ya están puestos delante.
 if(block.civic)return tienda?base:{...base,ground:[]}
 if(desde>.9){
   // Medianera sobre la casa de al lado: ciega, o con una columna de ventanas
   // pequeñas de baño y escalera. Las traseras y los patios sí tienen huecos,
   // como ya les suponía el juego.
   const pega=[(q+1)%n,(q+n-1)%n].some(j=>block.elevations?.[j]),filas=[]
   const ts=pega?L>5&&r()<.5?[.3+r()*.4]:[]:Array.from({length:Math.max(1,Math.round(L/3.6))},(_,j,k=Math.max(1,Math.round(L/3.6)))=>(j+.5)/k)
   for(let j=1;j<levels;j++)filas.push(j*level>desde-.3?ts.map(t=>pega?[t,.62,'cerrada',1.25,2.05]:[t,Math.min(1.15,L*.5),['media','cerrada','vidrio'][Math.floor(r()*3)],.95,2.25]):[])
   return {...base,ground:[],rows:filas}
 }
 // Cara a la calle con su pie: hueco sobre hueco y una faja lisa. La puerta va
 // solo en la cara más larga de una casa sin nada medido: si no, ya está en otra.
 const aire=!vecina&&levels<4?aires[tipo]??{}:{},{arco,madera,hojas}=aire
 const huecos=Math.max(1,Math.round(L/3.1)),paso=L/huecos,t=j=>(j+.5)/huecos,w=Math.min(arco??(hojas?1:1.12),paso*.5)
 const clase=()=>arco?'arco':['media','cerrada','vidrio'][Math.floor(r()*3)]
 const upper=Array.from({length:huecos},(_,j)=>[t(j),w,clase(),.86,2.32,madera])
 const larga=!Object.keys(block.elevations??{}).length&&!Object.keys(block.fronts??{}).length&&block.p.every((_,j)=>axes(block,j).length<=L+.01)
 const puerta=larga?Math.floor(r()*huecos):-1,alto=Math.min(2.3,level-.5)
 const ground=tienda?undefined:upper.map(([u,a,n],j)=>j===puerta?[u,Math.min(1.15,L*.5),'portal',.06,alto]:hojas||arco?[u,a,n,.9,alto,madera]:[u,a,'media',.95,alto,undefined,'reja'])
 const shutters=[]
 if(hojas&&paso>w+1.12)for(let n=tienda?1:0;n<levels;n++)for(let j=0;j<huecos;j++)if(n||j!==puerta)shutters.push([t(j),w,n*level+(n?.86:.9),n?Math.min(1.46,level-.98):alto-.9,hojas])
 return {...base,plain:false,eave:.16,upper,...ground?{ground}:{},...shutters.length?{shutters}:{}}
}
