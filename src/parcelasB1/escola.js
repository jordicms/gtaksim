import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,hueco,persiana,fila,antepecho,blanco,humo,negro} from '../parcelasB2/fincas.js'
import {pane} from '../parcelasB3/casas.js'

const f=catalogo(plantas)
// CP 5442 · CEIP Santa Àgueda. The long building has cream panels, ribbons
// of windows with yellow shutters and ochre gable walls.
const crema='#ece2cd',ocre='#d3a468',panel='#e0a94e'
const aulas=(n,L,puertas=[])=>{
 const w=Math.min(2.9,L/n-.5),r=k=>(k+.5)/n
 const linea=(s=.95)=>Array.from({length:n},(_,k)=>pane(r(k),w,'galeria',s,2.35,blanco))
 return {trim:'#f7f3e8',belt:'#f7f3e8',ground:Array.from({length:n},(_,k)=>puertas.includes(k)?pane(r(k),1.8,'luna',.06,2.5,humo):pane(r(k),w,'galeria',.95,2.35,blanco)),upper:linea(),
   patches:Array.from({length:n-1},(_,k)=>[(k+1)/n,.42,4.25,1.35,panel]).concat(Array.from({length:n-1},(_,k)=>[(k+1)/n,.42,7.55,1.35,panel])),cap:antepecho('#f7f3e8',.6)}
}
const testero={tone:ocre,trim:'#f7f3e8',ground:[],upper:[],cap:antepecho('#f7f3e8',.6)}
export const escola=[
 ...f(5442,crema,{
   19367:{20:testero,24:testero,1:aulas(8,33.2),27:testero,0:{ground:[],upper:[]},2:testero,3:aulas(1,5.5),5:aulas(1,3.5),7:aulas(3,10.5),11:aulas(1,5.2),13:aulas(1,3.5),15:aulas(1,5.4),17:aulas(3,9.6),18:aulas(2,6.1),19:aulas(9,35.4,[4]),25:aulas(9,35.7,[3])},
   // El lateral de la Comba, en la foto: ladrillo naranja sin ventanas, zócalo blanco y una cristalera al final.
   19371:{9:{tone:'#d39a68',belt:'#c98f5e',finish:'ladrillo',dado:['#f1eee6',.5],trim:'#dcd9cf',ground:[pane(.07,2.1,'galeria',.3,2.6,'#8e989c')],upper:[],cap:['ático',0,.22,'#d9d7cf']},0:{tone:'#d39a68',belt:'#c98f5e',finish:'ladrillo',dado:['#f1eee6',.5],ground:[],upper:[]}},
   19370:{11:{tone:'#f0eee8',ground:[hueco(.3,1.2),hueco(.72,1.2)],cap:antepecho('#f0eee8',.5)}},
   19372:{3:{tone:crema,ground:[],cap:antepecho('#f7f3e8',.4)},4:{tone:crema,ground:[puerta(.85,1.2,humo)]}},19366:{},19363:{},19368:{}
 },{paso:3.3,alto:{19371:2},patio:'#e9e4d8',sin:[19364,19365,19369]})]

// CP 5438 · the Guardia Civil quarters: white blocks over a brown skirting,
// with recessed brown bays around the stairs.
const ladrillo='#8f6552',pardo='#7d5546'
const cuadra=(n,bahias,q={})=>({trim:'#f3f2ee',dado:[ladrillo,2.9,'ladrillo'],ground:fila(n,1.15,hueco),
 upper:Array.from({length:n},(_,k)=>k%2?persiana((k+.5)/n,1.15):hueco((k+.5)/n,1.15)),strips:bahias.map(t=>[t,1.7,pardo,undefined,0,3]),cap:antepecho('#e2ddd2',.3),...q})
export const cuartel=[
 ...f(5438,'#efeeea',{
   19361:{0:cuadra(7,[.36,.64]),2:cuadra(7,[.36,.64],{ground:[...fila(3,1.15).map(([t,...r])=>[t*.42,...r]),puerta(.5,1.5,negro,'luna'),...fila(3,1.15).map(([t,...r])=>[.58+t*.42,...r])]}),1:{trim:'#f3f2ee',dado:[ladrillo,2.9,'ladrillo'],ground:[],upper:[]},4:{trim:'#f3f2ee',dado:[ladrillo,2.9,'ladrillo'],ground:[],upper:[]}},
   19362:{3:cuadra(6,[.34,.66],{ground:[...fila(2,1.15).map(([t,...r])=>[t*.36,...r]),puerta(.5,1.5,negro,'luna'),...fila(2,1.15).map(([t,...r])=>[.64+t*.36,...r])]}),5:cuadra(6,[.34,.66]),0:{ground:[],upper:[hueco(.5,.9)]},4:{ground:[],upper:[hueco(.5,.9)]},1:{ground:[],upper:[]}},
   19358:{5:{trim:'#f3f2ee',dado:[ladrillo,2.9,'ladrillo'],ground:[hueco(.14,1.1),puerta(.38,1.3,negro,'luna'),hueco(.62,1.1),hueco(.86,1.1)],upper:fila(4,1.15),cap:antepecho('#e2ddd2',.3)},4:{ground:[],upper:[hueco(.5,1)]}},
   19360:{0:{trim:'#f3f2ee',dado:[ladrillo,2.9,'ladrillo'],ground:fila(4,1.15),upper:fila(4,1.15),cap:antepecho('#e2ddd2',.3)},1:{dado:[ladrillo,2.9,'ladrillo'],ground:[hueco(.5,1.1)],upper:[hueco(.5,1.1)]}},
   19359:{0:{ground:[pane(.5,1.6,'galeria',1,2.3,humo)],cap:antepecho('#e2ddd2',.3)},1:{ground:[pane(.5,1.2,'galeria',1,2.3,humo)],cap:antepecho('#e2ddd2',.3)}}
 },{paso:3.15})
]
