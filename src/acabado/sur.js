// Repaso de la mitad sur, ya con todas las zonas juntas.
// Casas que se ven en la ortofoto y no están en el inventario, y paredes de
// edificios hechos a mano que daban a la calle sin ningún hueco.
import {taller} from '../parcelasC/casco/fachada.js'

// Plano de las casas añadidas: planta de la ortofoto PNOA de 2024, con medio
// metro de margen. La altura sale de la foto del Catastro o de la sombra.
const vistas=[
 {plot:4997,source:'PNOA 2024 y Catastro, foto de abril de 2017',levels:2,h:6.4,caras:'pppfpppf',
  p:[[-466.7,940.3],[-457.5,938.5],[-457.8,936.8],[-449.2,935],[-447.7,942.4],[-456.3,944.2],[-455.9,946.5],[-465,948.3]]},
 {plot:4879,source:'PNOA 2024. Fachada estimada',levels:2,h:7.2,caras:'pfpf',
  p:[[-153.1,1347.9],[-135.5,1349.2],[-136.8,1361.1],[-153.7,1359.8]]},
 {plot:4881,source:'PNOA 2024 y Catastro, foto de abril de 2017',levels:2,h:6.4,caras:'q1pppff',
  p:[[-158.3,1402.2],[-146.6,1403.4],[-146.3,1400.3],[-142.5,1400.7],[-143.6,1411.8],[-159.2,1410.2]]},
 {plot:4881,source:'PNOA 2024. Fachada estimada',levels:1,h:3.1,caras:'ppmp',
  p:[[-156.5,1398],[-146.2,1399.1],[-146.6,1403.4],[-156.9,1402.3]]}
]
const linea=({plot,p,levels,caras},i)=>{
 const q=p.map(v=>v.map(n=>Math.round(n*10)))
 return [plot,i,levels,q[0],q.slice(1).map((v,k)=>`${v[0]-q[k][0]} ${v[1]-q[k][1]}`).join(' '),caras].join(':')
}
const casas=taller(vistas.map(linea).join('\n')),casa=(k,s)=>casas.finca(vistas[k].plot,vistas[k].source,s)

// Porche ancho con terraza de balaustres hacia el pino de Jaume I.
casa(0,{tone:'#d9ad84',trim:'#f0e6cf',mira:90,b:'W5.6',a:'Q5.6#nogal',bb:'V1.4#nogal S2.4#nogal',aa:'~V1.2#nogal',bp:'~V1.3#nogal',ap:'~V1.2#nogal',
 hoja:'mallorquina',v:'nogal',baranda:'balaustre',hierro:'#f0e6cf',vuelo:1.1,porche:2,teja:'hip',caida:.15,alero:.4,barro:'#d9a585',cubierta:true})
// Caja blanca de azotea gris con placas. La casa naranja de la foto de 2017 ya no está.
casa(1,{tone:'#eae8e2',trim:'#d6d4cd',mira:90,b:'~H3.2#plomo',a:'~Q3#plomo',bb:'V1.4x.7#plomo P1.2#carbon V1.4x.7#plomo',aa:'~V1.8x1#plomo',bp:'~V1.5x1#plomo',ap:'~V1.4x1#plomo',
 hoja:'vidrio',v:'plomo',baranda:'mate',hierro:'#c3cccc',azotea:'#b9b9b6',remate:['ático',.7,2],liso:true,cubierta:true})
// Salmón con rejas negras, piedra en la planta baja y dos chimeneas.
casa(2,{tone:'#dd946f',trim:'#efe0c4',mira:180,b:'R1.6 R1.7 _1 R1.2 R1.5',a:'R1.5 _1 R1.4 R1.2 R.8',bb:'P1.1#granate R1.5x.7',aa:'R1.1 R1.1 R1.1',bp:'~V1.6#carbon',ap:'~V1.4#carbon',
 hoja:'persiana',v:'carbon',reja:'negro',zocalo:['#c9a77f',.95,'laja'],teja:'hip',caida:.15,alero:.4,barro:'#e2b593',cubierta:true,
 vol:{3:{zocalo:undefined,bp:'~H2.2#carbon',teja:undefined,azotea:'#dcc3a2',remate:['ático',.3,1]}}})

export const casasVistas=vistas.map(({plot,source,p,levels,h},k)=>{
 const faces={}
 for(const [,i,,from,spec]of casas.filas().filter(r=>r[0]===k)){
   if(spec.whole)for(let j=0;j<p.length;j++)faces[j]??={...spec.rest,source}
   faces[i]={...spec,source:from}
 }
 return {plot,source,p,levels,h,faces}
})

// Edificios con un frente hecho a mano y el resto liso. La m marca las caras
// que ya estaban hechas o tapadas, que no se tocan.
const paredes=taller(`4661:15635:1:-4660,15970:56-225 159 40-55 224:ppmp
4811:16130:1:-4489,13117:-547-83 18-120-79-12 9-59-13-34 22-28 5-35 19 5 10 3 18 6 16 6 11 5 19 8 15 8 14 8-9 63 50 8-2 10 42 6 1-10 120 18 33 52 47-40 70 11-1 9 41 7 1-10 52 8 9-63 12-3 29-5 22-3 24-1 22-1 21 1-5 36 13 33-23 28-9 60-79-12:mppppppppppppppmmmmmmmmmmmmmmmppppppppppp
4811:16131:2:-4498,12864:-9 63-52-8-1 10-41-7 1-9-70-11-47 40-33-52-120-18-1 10-42-6 2-10-50-8 9-63 11 7 6-35 21 6 12 4 14 5 14 5 22 10 14 6 15 8 10-26 184 28 2 28 14-3 15-2 13-2 14-1 16-1 11-1 14 0 24 1-6 35:mmmmmmmmmmmmmmmmpppppppmpmppppppppmm
4923:16851:2:-8087,8761:25 2-9 78-78-9-4 31-32-3-35-3-81-10 8-68-14-2 6-42 52 7:pmmmmmmmmppp
4991:17013:1:-3221,10495:0-28 21 0 22 0-1 28-21 0:pmmpmm
4991:17014:1:-3127,10547:1-52 13 0 0 52-13 0:mmpmm
4991:17015:2:-3469,10501:0 32-53 0 0-107 53 1 0 44:pppmpp
4991:17016:2:-3439,10471:0-44 52 0 0 107-53 0 1-33:pmpppp
4991:17017:2:-3261,10489:0 45-53 0 1-107 52 0 0 41:pppmpp
4991:17018:2:-3127,10547:-106 0 0-53 12 1 21 0 21 0 53 0:ppmmmpp
4991:17019:2:-3221,10467:-12 0 0-53 107 0 0 53-52 0-22 0:mpmppmm
5108:17652:1:-4086,8845:85-4 3 62-85 4:ppmm`)
const F='Catastro, foto de abril de 2017. Caras sin foto estimadas'
// Villas de Frares: persianas blancas y rejas, como en la foto de la esquina.
const villa=tone=>({tone,b:'',bp:'~V1.2#blanco',ap:'~V1.1#blanco'})
paredes.finca(4991,F,{...villa('#ecd5b4'),trim:'#f4ecdc',hoja:'mallorquina',v:'blanco',hueco:1.9,
 vol:{17015:villa('#fffbef'),17017:villa('#e1b58f'),17013:{bp:'V1#blanco'},17014:{bp:'H2.4#blanco'}},
 caras:{'17015/0':{b:'V.9#blanco',a:'V.9#blanco'},'17018/6':{b:'',a:'V1.5#blanco'}}})
// La Òpera: las alas siguen con las ventanas enrejadas de su propio frente.
paredes.finca(4811,F,{tone:'#edece5',trim:'#f8f6ef',bp:'~R1.5x1.5#blanco',ap:'~V1.6x1.1#plomo',hoja:'media',v:'blanco',reja:'#8d9092',hueco:1.6,
 vol:{16131:{bp:'~H2.4#plomo',hoja:'vidrio'}}})
paredes.finca(4661,F,{tone:'#f2eddb',trim:'#dcd6c2',bp:'~V1.5x1.1#verde',hoja:'media',v:'verde',hueco:3})
paredes.finca(4923,F,{tone:'#f5efdf',trim:'#e6decb',bp:'~v.6',ap:'~V1.6x1.1#blanco',hoja:'vidrio',v:'blanco',hueco:1.6})
paredes.finca(5108,F,{tone:'#fff8e6',trim:'#dcd6c6',bp:'R1.2x1.1#azul _2 R1.2x1.1#azul',reja:'negro',hoja:'media',v:'azul',caras:{'17652/1':{b:'R1.2x1.1#azul'}}})

// Solo se visten esas caras: el resto del edificio conserva su dibujo.
export const alzadosAcabadoSur=paredes.filas().map(([bu,i,key,source,{whole,rest,align,domestic,...spec}])=>[bu,i,key,source,spec])
