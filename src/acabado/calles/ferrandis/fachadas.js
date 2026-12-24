import {axes} from '../../../parcelasA/relieve.js'

// Casas de la avenida. Ninguna tiene registro medido: alturas y paños salen del
// catastro, y colores, terrazas y ritmo de huecos, de mirar la calle (nov. 2024).
// Las medidas de cada hueco son estimadas. `medir` devuelve una cara con el
// mismo formato que las medidas, o nada si vale la estimación general.
const reparte=(L,paso,min=1)=>{const n=Math.max(min,Math.round(L/paso));return Array.from({length:n},(_,j)=>(j+.5)/n)}
const filas=(ts,w,tipos,a,b)=>ts.map((t,j)=>[t,w,tipos[j%tipos.length],a,b])

// Terrazas corridas con antepecho de color y cristal al fondo.
export function torre({tone,franja,trim='#f3ead9',rail='#4a3a30',fondo=1.15,muro=.6,soffit,guard=1.02,ventana='vidrio',chica=['media','vidrio','cerrada'],blanca}){
 return ({L,mar,levels,desde})=>{
   const base={trim,tone,source:'estimado',plain:true,ground:[],upper:[],eave:.1}
   if(L<1.7)return base
   if(L<3.4&&!mar)return {...base,upper:desde>8?[]:[[.5,.72,chica[0],1.05,2.1]]}
   if(mar||L>7.5&&L<9.6){
     // El paño grande mira al mar; en los costados la terraza va en el extremo.
     const w=mar?L-.7:Math.min(4.6,L*.5),t=mar?.5:.72
     return {...base,
       courses:mar?[franja,0,.13,muro,2,levels-1]:undefined,
       loggias:[{from:1,to:levels-1,t,w,d:fondo,wall:muro,bay:Math.max(1,Math.round(w/2.4)),blind:ventana,guard,rail,kind:'barras',inside:tone,lining:tone,...soffit?{soffit}:{}}],
       upper:mar?[]:[[.13,.7,chica[1],1.05,2.1],[.3,.95,chica[0],.9,2.2]],
       strips:mar&&blanca?[[.5,.5,blanca,undefined,1,levels]]:undefined,cap:undefined}
   }
   const ts=reparte(L,2.5,2)
   return {...base,upper:filas(ts,.95,chica,.92,2.18)}
 }
}
const punta=torre({tone:'#e3c79f',franja:'#8a6a4c',rail:'#3c3a37',muro:.52,ventana:'carbon'})
const ambassador=torre({tone:'#ead9be',franja:'#8fb3a9',rail:'#8fa39c',muro:.78,fondo:.62,guard:.8,ventana:'vidrio',chica:['carbon','media','carbon']})
const onAir=torre({tone:'#e8cf8c',franja:'#f1ead8',rail:'#f3eee0',muro:.12,ventana:'galeria',chica:['vidrio','media','cerrada']})
const claro=torre({tone:'#eadfca',franja:'#f4eee0',rail:'#6d7472',muro:.2,ventana:'media'})
const ladrilloRojo=torre({tone:'#b4644a',franja:'#efe6d6',rail:'#dfe3e0',muro:.24,ventana:'carbon',chica:['carbon','media','carbon']})
const ladrillo=torre({tone:'#c98f6c',franja:'#f0e6d3',rail:'#f0ebdf',muro:.3,ventana:'media'})

// Villas y casas de una o dos plantas: enlucido claro, reja y persiana.
const cales=['#f4efe2','#f1e6cf','#ece0c8','#f6f1e6','#efd9bd']
export function villa({L,levels,desde,r}){
 const tone=cales[Math.floor(r*cales.length)],base={tone,trim:'#fbf7ec',source:'estimado',teja:true,eave:.32,plain:false,dado:['#c9b698',.62]}
 if(desde>.9)return {...base,dado:undefined,ground:[],rows:Array.from({length:levels-1},()=>[])}
 if(L<2)return {...base,ground:[],upper:[]}
 const ts=reparte(L,3.2),puerta=L>5?Math.floor(r*7)%ts.length:-1
 return {...base,ground:ts.map((t,j)=>j===puerta?[t,1.05,'portal',.06,2.25]:[t,1.15,'media',.92,2.2,undefined,'reja']),upper:filas(ts,1.15,['media','vidrio','cerrada'],.86,2.25)}
}
// Locales de playa: enlucido blanco y paños de cristal hacia la terraza y el mar.
function playa(tone,zocalo,paso=2.7,sol){
 return ({L,desde})=>{
   const base={tone,trim:'#fffaf0',source:'estimado',plain:true,eave:.12,dado:zocalo,upper:[]}
   if(desde>.9||L<1.8)return {...base,ground:[]}
   const ts=reparte(L-.4,paso)
   return {...base,ground:ts.map((t,j)=>[t,Math.min(1.9,(L-.4)/ts.length-.55),j%3===1&&L>7?'portal':sol??'vitrinas',j%3===1&&L>7?.05:.72,2.42])}
 }
}
const zonas=[
 [[-242,-219,1968,1992],3,punta],
 [[-232,-216,2010,2030],3,ambassador],
 [[-272,-238,1874,1898],3,onAir],
 [[-186,-158,1950,2000],0,playa('#f7f3e8',['#cdb692',.5])],
 [[-172,-156,2012,2068],0,playa('#f4f1e8',['#6fa6c8',.66],3.1)],
 [[-203,-186,1825,1862],0,playa('#f3efe6',['#4b4a4a',.5],3.4,'carbon')],
 [[-229,-211,1926,1944],0,playa('#f3efe5',undefined,3,'carbon')],
 // Muros ciegos de la galería del 124.
 [[-227,-211,1624,1644],0,()=>({tone:'#efe9da',trim:'#f7f2e6',source:'estimado',plain:true,ground:[],upper:[],eave:.08})],
 [[-186,-168,2150,2170],4,ladrilloRojo],[[-186,-168,2172,2192],4,claro],[[-160,-124,2284,2324],4,claro],
 // Comedor del Trinimar: el juego ya lo pintaba acristalado.
 [[14,34,2752,2776],0,({L,desde})=>({tone:'#ead6ab',trim:'#f4ead2',source:'estimado',plain:true,eave:.12,dado:['#cfb07f',.6],upper:[],ground:desde>.9||L<2.6?[]:reparte(L-.4,4.2).map(t=>[t,2.9,'vitrinas',.72,2.6])})],
 // Al norte y al sur se ven de lejos: bloques de vacaciones claros y de ladrillo.
 [[-246,-216,1623,1640],4,claro],[[-242,-222,1660,1722],4,ladrillo],[[-246,-222,1735,1752],4,claro],[[-225,-205,1565,1606],4,claro]
]
export function medir(block,i,desde=0){
 const n=block.p.length,cx=block.p.reduce((s,p)=>s+p[0]/n,0),cz=block.p.reduce((s,p)=>s+p[1]/n,0)
 const {length:L,point,levels}=axes(block,i),o=point(0,0,0),v=point(0,0,1),mar=v[0]-o[0]>.82&&L>4.2
 if(block.fronts?.[i])return
 const dato={L,levels,desde,mar,r:Math.abs(Math.sin(cx*12.9+cz*7.3)*43758)%1}
 for(const [[x0,x1,z0,z1],min,hacer] of zonas)if(cx>x0&&cx<x1&&cz>z0&&cz<z1&&levels>=min)return hacer(dato)
 if(levels<3&&cx>-215&&cz<1825)return villa(dato)
}
