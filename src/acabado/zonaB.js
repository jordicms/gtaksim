// Casas de B4 que no están en el inventario. La planta sale del Catastro en
// la CP 5866 y de la ortofoto PNOA de julio de 2024 en las demás, con medio
// metro de margen. La altura se deduce de la sombra. Fachadas estimadas.
import {taller} from '../parcelasC/casco/fachada.js'
import {roofRecord} from '../roofPlan.js'

const villa='PNOA de julio de 2024. Fachada estimada',estructura='PNOA de julio de 2024. Bloque en obra'
const vistas=[
 // Farja, CP 5688: casa de teja con dos alas bajas al norte y otra al oeste.
 {plot:5688,source:villa,levels:2,h:6.4,caras:'mppfpm',p:[[-526.2,199.6],[-510.4,199.6],[-510.4,203.6],[-513,203.6],[-513,218.6],[-526.2,218.6]]},
 {plot:5688,source:villa,levels:1,h:3.2,caras:'ppmp',p:[[-526.2,190.6],[-522,190.4],[-522,199.6],[-526.2,199.6]]},
 {plot:5688,source:villa,levels:1,h:3.2,caras:'ppmp',p:[[-515.4,190.2],[-510.4,190],[-510.4,199.6],[-515.4,199.6]]},
 {plot:5688,source:villa,levels:1,h:3.2,caras:'pmfp',p:[[-538,208.6],[-526.2,208.6],[-526.2,215],[-538,215]]},
 // Farja, CP 5477: dos casas blancas iguales, casi terminadas.
 {plot:5477,source:villa,levels:2,h:6.5,caras:'fppp',p:[[-561,240.6],[-546.7,241.3],[-547.1,249],[-561.4,248.3]]},
 {plot:5477,source:villa,levels:1,h:3.2,caras:'mpppp',p:[[-561.4,248.3],[-553.5,248.7],[-554.1,260.9],[-559.5,260.6],[-561.8,257]]},
 {plot:5477,source:villa,levels:2,h:6.5,caras:'fppp',p:[[-541.1,241.5],[-527.1,242.2],[-527.5,249.7],[-541.5,249]]},
 {plot:5477,source:villa,levels:1,h:3.2,caras:'mpppp',p:[[-541.5,249],[-533.6,249.4],[-534.2,262.6],[-539.5,262.3],[-541.8,258.6]]},
 // Mas Castell, CP 5866: casa baja entre pinos.
 {plot:5866,source:'Catastro de 2025. Fachada estimada',levels:1,h:3.3,caras:'fppppppppppppp',
  p:[[-321.7,303.4],[-309.3,302.5],[-308.9,308.5],[-311.9,308.7],[-311.7,311.7],[-310.5,311.6],[-310.4,312.8],[-316.6,313.2],[-316.5,314.9],[-328,315.7],[-328.4,309.5],[-326.5,309.4],[-326.7,306.2],[-321.5,305.8]]},
 // CP 5854, entre Gregal y el barranco: tres bloques en estructura.
 {plot:5854,source:estructura,levels:4,h:12.6,caras:'ffff',p:[[-299.5,115],[-284.1,116.2],[-285.2,132],[-300.6,130.8]]},
 {plot:5854,source:estructura,levels:4,h:12.6,caras:'ffff',p:[[-271.8,116.6],[-256.4,117.8],[-257.4,131.4],[-272.8,130.2]]},
 {plot:5854,source:estructura,levels:4,h:12.6,caras:'ffff',p:[[-277.7,142.4],[-259.4,143.9],[-260.6,159.2],[-278.9,157.7]]}
]
const linea=({plot,p,levels,caras},i)=>{
 const q=p.map(v=>v.map(n=>Math.round(n*10)))
 return [plot,i,levels,q[0],q.slice(1).map((v,k)=>`${v[0]-q[k][0]} ${v[1]-q[k][1]}`).join(' '),caras].join(':')
}
const casas=taller(vistas.map(linea).join('\n')),casa=(k,s)=>casas.finca(vistas[k].plot,vistas[k].source,s)

casa(0,{tone:'#efe4cd',trim:'#dccbab',mira:180,b:'W4.2 V1.4#nogal V1.4#nogal',a:'V1.3#nogal B2.6#nogal V1.3#nogal',bp:'~V1.2#nogal',ap:'~V1.1#nogal',
 hoja:'mallorquina',v:'nogal',baranda:'barras',hierro:'#3b3d3f',porche:1.8,teja:'hip',caida:.15,alero:.45,barro:'#d2ad8a',cubierta:true})
casa(4,{tone:'#f5f3ed',trim:'#e3e0d7',mira:0,b:'H2.2#plomo P1.1#carbon V1.6#plomo',bb:'H2.2#plomo P1.1#carbon V1.6#plomo',a:'V1.6#plomo H2.4#plomo V1.6#plomo',bp:'~H2.2#plomo',ap:'~V1.5#plomo',
 hoja:'vidrio',v:'plomo',azotea:'#c4c4c1',remate:['ático',.6,2],liso:true,cubierta:true})
casa(8,{tone:'#ece6da',trim:'#d9d2c3',mira:0,b:'V1.5#plomo P1.1#carbon H2.2#plomo',bp:'~V1.4#plomo',
 hoja:'vidrio',v:'plomo',azotea:'#8d979b',remate:['ático',.4,1],liso:true,cubierta:true})
// Pilares, forjados y huecos sin cerrar, con barandillas de obra.
casa(9,{tone:'#bdb8ad',trim:'#aaa59a',b:'~W3.4',bb:'~W3.4',porche:1.4,a:'~T4.2',hoja:'carbon',v:'#4b4844',dentro:'#6d6962',hondo:1.4,baranda:'barras',hierro:'#a9adad',
 aire:.5,losa:'#a5a096',azotea:'#b9a68c',liso:true,cubierta:true})

// Cubiertas planas, por número de la paleta de cubiertas.
const cubiertas={5477:2,5866:5,5854:4}
const todas=casas.filas()
export const casasB=vistas.map(({plot,source,p,levels,h},k)=>{
 const faces={},filas=todas.filter(r=>r[0]===k)
 // Un solo color de cubierta para todos los cuerpos de la parcela.
 const roofTone=todas.find(r=>vistas[r[0]].plot===plot&&r[4].whole)?.[4].roofTone
 for(const [,i,,from,spec]of filas){
   if(spec.whole)for(let j=0;j<p.length;j++)faces[j]??={...spec.rest,source}
   // La estructura no tiene puertas ni ventanas dentro de cada vano.
   faces[i]={...spec,source:from,...(plot===5854&&spec.loggias?{loggias:spec.loggias.map(l=>({...l,slots:[]}))}:{})}
 }
 for(const f of Object.values(faces))f.roofTone=roofTone
 return {plot,source,p,levels,h,faces,...cubiertas[plot]&&{roofRecord:roofRecord(cubiertas[plot])}}
})
