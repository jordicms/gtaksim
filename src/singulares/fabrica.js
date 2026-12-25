// La fábrica de Lacus y Jobelsa, en la N-340 (finca 740). Cubierta en diente de sierra
// leída en la ortofoto; frentes, rótulos y chapa, de la foto del Catastro. Los patios
// de atrás no salen en ninguna foto: su muro blanco es estimado.
import data from '../../data/benicassim.json' with {type:'json'}

const F='Catastro, foto de fachada, y ortofoto PNOA',E='Ortofoto PNOA. Fachada estimada'
const blanco='#f1f0ea',bloque='#e6e5de',chapa='#f6f6f2',azul='#7fb4d2',gris='#7f97a6',negro='#34383a'
const largo=Math.hypot(119.1,14.4),nave={origen:[-1435,2127],eje:[119.1/largo,14.4/largo],paso:10.07,alto:1.9}
const alto=6.4,oxido='#a4583f'
// La esquina plana de cemento queda sin dientes: u 83 a 120, v 90 a 116.
const grande=[[0,20.2,0,59.4],[20.2,83.2,0,146],[83.2,120,0,90],[20.9,51.5,146,150.4]]
const frente=[[51.5,83,146,177.8],[83,112,116.2,146],[83,141,146,178],[141,151.2,146,178,oxido],[120.1,141,90.1,116],[141,150,90.1,116,'#b39a8c']]

const filas=[]
const lado=(p,i)=>{const a=p[i],b=p[(i+1)%p.length];return {a,b,l:Math.hypot(b[0]-a[0],b[1]-a[1])}}
// `caras`: por número de lado, lo que lleva. Las demás van con el muro liso.
function edificio(bu,comun,caras,fuente=()=>E){
 const {p,levels}=data.buildings[bu],n=p.length,lejos=[0,Math.floor(n/3),Math.floor(2*n/3)]
 const base={ground:[],plain:true,lightJoinery:true,trim:'#dcdbd4',tone:blanco,...comun}
 const orden=[...new Set([0,...Object.keys(caras).map(Number)])]
 orden.forEach((i,k)=>{
   const {a,b,l}=lado(p,i),{align,sierra,...resto}=base
   filas.push([bu,i,[a,b,levels].join('/'),fuente(i),{...resto,...caras[i]?.(l),...(k?{}:{whole:[n,...lejos.flatMap(j=>[j,...p[j]])],rest:resto,domestic:true,ownRoof:true,align,sierra})}])
 })
}
// Fila de ventanas bajas y apaisadas, a cuatro metros y medio del suelo.
const ventanas=(l,paso=5,w=2.1,y=4.35)=>{const n=Math.max(1,Math.floor(l/paso));return Array.from({length:n},(_,k)=>[(k+.5)/n,w,y,.75,'#ffffff','vidrio'])}
const muro=l=>({patches:ventanas(l),finish:'pintada'})
const persianas=(l,n)=>({patches:[...ventanas(l,7),...Array.from({length:n},(_,k)=>[(k+.5)/n,3.6,0,3.7,'#c9cdcc','persiana'])]})
edificio(3675,{storeys:[1,alto],roofTone:'#a9b7bc',align:[-1427,2150],sierra:{...nave,zonas:grande}},{
 1:l=>persianas(l,4),2:muro,3:l=>persianas(l,1),4:muro,5:l=>persianas(l,3)})
// Sur: hilera de ventanas bajo los hastiales de chapa. Este: banda de chapa, puerta y rótulos.
edificio(3674,{storeys:[1,alto],roofTone:'#9a9b98',align:[-1306.3,2322],sierra:{...nave,zonas:frente}},{
 1:l=>({patches:[[.5,3,0,3.2,negro,'persiana']]}),
 16:l=>({finish:'pintada',patches:ventanas(l,5.2)}),
 // Del frente de Lacus: anuncio, ventanas y puerta. La banda sube hasta el diente.
 15:l=>({finish:'pintada',patches:[[.5,l,alto-1.05,2.98,chapa,'chapaVertical'],[.29,11.6,2.75,2.55,'#ffffff'],[.62,1.7,3.7,.75,'#ffffff','vidrio'],[.93,2.6,3.7,.75,'#ffffff','vidrio'],[.66,3.4,0,2.5,'#3f4a63','persiana']]}),
 14:l=>({patches:[...ventanas(l,6,2.1,3.7)]}),
 13:l=>({tone:'#ece9df',patches:[[.5,l*.8,.9,1.7,'#ffffff','lacado']]}),
 12:l=>({tone:azul}),
 11:l=>({tone:azul,patches:[[.5,l,alto-.9,2.62,'#8cc3df','chapaVertical'],...ventanas(l,3.6,2.2,3.4)]}),
 10:()=>({tone:azul}),9:()=>({tone:azul}),
 8:l=>({tone:blanco,patches:[[.5,l,alto-.9,2.62,'#8cc3df','chapaVertical']]}),
 7:l=>({patches:ventanas(l,6)}),6:l=>({patches:ventanas(l,6)})},i=>[7,8,9,10,11,12,15,16].includes(i)?F:E)
// Cuerpos menores: la nave estrecha del patio y la caseta de chapa roja del sur.
edificio(3673,{storeys:[1,4.2],tone:'#dcdad2',roofTone:'#a9b7bc',align:[-1445,2297]},{0:l=>({patches:[]}),1:l=>({patches:Array.from({length:5},(_,k)=>[(k+.5)/5,3.4,0,3.4,'#b9bfbf','persiana'])})})
edificio(3676,{storeys:[1,2.9],tone:'#cfc9bf',roofTone:'#b2655c',align:[-1397,2313]},{1:l=>({patches:[[.3,2.4,0,2.3,'#8f9698','persiana']]})})
export const alzadosFabrica=filas
