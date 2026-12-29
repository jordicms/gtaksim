import {move} from '../../geo.js'
import {edge} from '../curbs.js'
import {trazos,reparte} from '../trazos.js'
import {dibujaIsletas} from '../glorieta.js'
import {flemingC,flemingB1,flemingB2,flemingB3,flemingB4,flemingS} from './secciones.js'

// Avinguda del Doctor Fleming, leída en la ortofoto enderezada (±0,5 m) y en las fotos de
// la calle. Las cotas son Z. El eje va hacia el norte: +1 es levante y −1 poniente.
export const vias=[flemingC,flemingB1,flemingB2,flemingB3,flemingB4,flemingS]
// [desde, hasta, continuo]. Entre Z 3725 y 3859 no hay eje: lo sustituyen el carril de giro y su cebreado.
const eje=[[3343,3384,1],[3384,3440],[3440,3498,1],[3502,3522],[3525,3725,1],[3859,3885],[3893,3966,1],[3966,3977],[3977,4057,1],[4057,4066],[4066,4100,1],[4110,4340]]
export const ejeFleming=r=>reparte({runs:new Map([[r.id,r]])},[r.id],3343,3725).concat(reparte({runs:new Map([[r.id,r]])},[r.id],3859,4340))
 .flatMap(([,a,b])=>eje.flatMap(([u,w,c])=>{const [p,q]=[Math.max(a,u),Math.min(b,w)];return q-p>.8?[[p,q,c]]:[]}))
// Alcorques largos metidos en la fila de coches: vía, lado, desde, hasta y la planta con su sitio.
const alcorques=[
 [flemingC,1,3378.2,3379.9,'mata',3379],[flemingC,1,3385.7,3387.4,'mata',3386.5],[flemingC,1,3441.2,3442.9,'mata',3442],[flemingC,1,3448.2,3449.9,'mata',3449],
 [flemingS,1,3954.5,3962,'palmera',3957.6],[flemingS,1,3967,3973.5,'palmera',3969.8],[flemingS,1,3988.6,3991.5,'mata',3990.2],[flemingS,1,3996.2,3999.2,'mata',3997.7],
 [flemingS,1,4052.2,4060.5,'palmera',4055.5],[flemingS,1,4082,4085.3,'mata',4083.8],
 [flemingS,-1,3955.8,3964.7,'mata',3960],[flemingS,-1,3988.6,3991.5,'mata',3990.2],[flemingS,-1,3996.2,3999.2,'mata',3997.7],
 [flemingS,-1,4045,4055.3,'mata',4049.8],[flemingS,-1,4082,4085.3,'mata',4083.8],[flemingS,-1,4090.5,4094,'mata',4092]
]
export const orejas=({runs})=>alcorques.flatMap(([id,k,a,b,planta,z])=>{
 const r=runs.get(id)
 if(!r)return []
 const [s,t]=[r.chain(a),r.chain(b)].sort((p,q)=>p-q),e=Math.min(edge(r,s,k),edge(r,t,k)),c=r.chain(z),chaflan=Math.min(.6,(t-s)/4)
 const p=[r.at(s,k*(e-.02)),r.at(s+chaflan,k*(e-1.75)),r.at(t-chaflan,k*(e-1.75)),r.at(t,k*(e-.02))]
 return [{p,relleno:'#94815c',capa:'gravel',plantas:[[planta,...r.at(c,k*(e-.9)),planta==='palmera'?3.4:1.15,z]]}]
})
export function pintaFleming(view){
 const {viario,paint,strip}=view,{linea,marca,cebreado,banda,barra,rumbo}=trazos(view)
 dibujaIsletas(orejas(viario),view)
 for(const [k,a,b]of [[1,3352,3718],[1,3852,4330],[-1,3352,3733],[-1,3863,4330]])for(const [id,u,w]of reparte(viario,vias,a,b))banda(id,k,u,w,{plaza:10.5})
 // Se da un punto de la avenida por su Z, esté en la vía que esté.
 const en=(z,d)=>{const [[id]]=reparte(viario,vias,z-.6,z+.6),r=viario.runs.get(id);return r.at(r.chain(z),d)}
 const raya=(z,d,y,e,w=.12)=>{const n=Math.max(1,Math.ceil(Math.abs(y-z)/3));for(let i=0;i<n;i++)linea(en(z+(y-z)*i/n,d+(e-d)*i/n),en(z+(y-z)*(i+1)/n,d+(e-d)*(i+1)/n),w)}
 const franjas=(a,b,...l)=>{for(const [id,u,w]of reparte(viario,vias,a,b))cebreado(id,u,w,...l)}
 if(viario.runs.has(flemingC)){
   // Franjas a los dos lados donde se acaba el aparcamiento.
   franjas(3726,3738.5,3.5,4.9,{paso:1.8});raya(3726,3.4,3738.5,3.4);raya(3738.5,3.5,3750,4.9)
   franjas(3735,3800,-3.6,-4.7,{paso:2.6});raya(3735,-3.45,3800,-3.45)
   // La cuña que abre el carril de giro, y su raya hasta el cruce de Balaguer. En la calle la cuña
   // llega a 1,2 m; aquí se queda en 0,72 porque los coches del juego van rectos y la pisarían.
   for(const i of [0,1])raya(3732,.05,3744,.18+i*.36,.34)
   franjas(3744,3755,.05,.62);raya(3744,.68,3756,.72);raya(3756,.72,3765,2.45);raya(3765,2.45,3797,2.45);raya(3732,0,3756,0)
   for(const [id,u,w]of reparte(viario,vias,3756,3796))marca(id,-.6,{a:u,b:w,trazo:.9,paso:1.8})
   for(const [id]of reparte(viario,vias,3790,3791.2)){rumbo(id,3790.6,3.7);rumbo(id,3790.6,.9,0,true);rumbo(id,3790.6,-2.1,0,true)}
   for(const [id]of reparte(viario,vias,3796.7,3797.9))barra(id,3797.3,-.5,2.3,.4)
 }
 const sur=viario.runs.get(flemingS)
 if(!sur)return
 const estrecha=(z0,z1,d0,d1)=>s=>{const z=sur.at(s)[1],t=(z-z0)/(z1-z0);return d0+(d1-d0)*t}
 cebreado(flemingS,3834.5,3848.5,0,estrecha(3834,3849,1.7,1),{paso:1.3})
 raya(3834.8,1.75,3859,.05);raya(3834.8,0,3859,0);raya(3849,.45,3858,.12,.5)
 cebreado(flemingS,3834.5,3861,-2.75,-4.7,{paso:1.5});raya(3834.8,-2.6,3862,-2.9)
 // La cebra de Z 3898 lleva el fondo rojo.
 const cebra=sur.marks.find(m=>Math.abs(sur.at(m.s)[1]-3898)<4)
 if(cebra&&!cebra.strokes)strip(paint,move(cebra.p,cebra.a,0,cebra.enter),move(cebra.p,cebra.a,0,cebra.leave),4,0,.045,'#95675d')
}
