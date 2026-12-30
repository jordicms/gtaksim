// Los diez sectores de Benicàssim y lo que queda entre ellos. Los límites siguen avenidas,
// la vía, la N-340 y los huecos sin casas. Cada baldosa de 180 m es de un solo sector: el que
// tiene más casas en ella o, si no hay ninguna, el de su centro.
import {LADO} from './zona.mjs'

export const sectores=[
 {id:'casco',nombre:'Casco antiguo y estación',seReconocePor:['Sant Tomàs','la iglesia','la estación']},
 {id:'voramar',nombre:'Les Vil·les y Voramar',seReconocePor:['Hotel Voramar','Villa Elisa','Villa Ana','Villa El Barco','l’Almadrava']},
 {id:'torre',nombre:'Torre Sant Vicent',seReconocePor:['la Torre','la rotonda del Torreón','els Terrers']},
 {id:'aquarama',nombre:'Aquarama y els Terrers',seReconocePor:['Aquarama','el club de tenis','el paseo marítimo']},
 {id:'heliopolis',nombre:'Heliòpolis',seReconocePor:['los campings','el Palmerar','la avenida Jaume I']},
 {id:'serradal',nombre:'El Serradal y la Ratlla',seReconocePor:['la calle Mohíno','la avenida Doctor Fleming','la playa del Serradal']},
 {id:'montornes',nombre:'Montornés y la Parreta',seReconocePor:['les Palmes','la avenida de la Parreta']},
 {id:'montemolino',nombre:'Montemolino',seReconocePor:['la urbanización de la colina']},
 {id:'refugi',nombre:'El Refugi',seReconocePor:['les Creuetes','el camino del Desert']},
 {id:'desert',nombre:'Desert y Bartolo',seReconocePor:['el convento','la cruz del Bartolo']},
 {id:'enlaces',nombre:'Campos y carreteras',seReconocePor:['la AP-7','la N-340','los campos entre barrios'],entreSectores:true}
]
// Una línea quebrada como función: dado x devuelve z, o al revés.
function linea(puntos,eje){
 const p=[...puntos].sort((a,b)=>a[eje]-b[eje]),otro=1-eje
 return t=>{
   if(t<=p[0][eje])return p[0][otro]
   for(let i=1;i<p.length;i++)if(t<=p[i][eje]){const a=p[i-1],b=p[i];return a[otro]+(b[otro]-a[otro])*(t-a[eje])/(b[eje]-a[eje])}
   return p.at(-1)[otro]
 }
}
const violant=linea([[-838,-452],[-138,-391]],0)
const frares=linea([[-1062,874],[-906,905],[-735,941],[-533,999],[-359,1032],[-201,1031]],0)
const senia=linea([[-878,2032],[-699,2086],[-489,2142],[-265,2204]],0)
const mohino=linea([[-1112,2983],[-911,2980],[-634,3064],[-429,3124],[-210,3189],[-9,3249],[252,3246]],0)
const via=linea([[-846,-532],[-823,-361],[-813,-280],[-808,-195],[-795,314]],1)
const n340=linea([[-1190,300],[-1080,640],[-1100,801],[-1238,2114],[-1339,2978],[-1387,3468]],1)

export function sectorDe(x,z){
 if(x<-3650)return z<1450?'desert':'refugi'
 if(x<-2250&&z>2200)return 'montornes'
 if(x>-2150&&x<-1580&&z>60&&z<1150)return 'montemolino'
 if(x>-1700&&x<via(z)&&z>-900&&z<560)return 'casco'
 if(z<violant(x)&&x>-900&&x>=via(z)-(z<-900?900:0))return 'voramar'
 if(x>=via(z)&&z<frares(x))return 'torre'
 if(z>=300&&x>n340(z)+15){
   if(z<frares(x))return 'torre'
   if(z<senia(x))return 'aquarama'
   if(z<mohino(x))return 'heliopolis'
   if(x>-1000)return 'serradal'
 }
 return 'enlaces'
}
// Mapa de 'i,j' a sector, para las baldosas que se le den.
export function reparto(cells,baldosas){
 const de=new Map()
 for(const k of baldosas){
   const votos=new Map(),[i,j]=k.split(',').map(Number)
   for(const b of cells.get(k)??[]){
     const n=b.p.length,s=sectorDe(b.p.reduce((t,q)=>t+q[0],0)/n,b.p.reduce((t,q)=>t+q[1],0)/n)
     votos.set(s,(votos.get(s)??0)+1)
   }
   // Las casetas sueltas del campo no se llevan una baldosa que ya es de un barrio.
   const mejores=[...votos].sort((a,b)=>(a[0]==='enlaces')-(b[0]==='enlaces')||b[1]-a[1])
   de.set(k,mejores[0]?.[0]??sectorDe((i+.5)*LADO,(j+.5)*LADO))
 }
 return de
}
