import {conjunto,libre,obra} from './obra.js'
import {cal,porche,puerta,reja,terraza} from './estilo.js'
import {cerca,hoja,paso,porton} from './cercas.js'

// Tres fincas que cruzan Z = -1260: el Hotel Vista Alegre, la casa del porche
// de Vila-roig y la casa de la galería blanca del paseo. Fotografía catastral.
// CP 1586 · bloque crema con cuerpos de terraza entre losas pardas y baranda
// blanca. La entrada del hotel (BU 2981) conserva su local.
const crema86='#f4e6bf',parda86='#a06a4c'
const balcon=(l,desde=0)=>({trim:parda86,ownTerraces:true,loggias:[terraza(.5,l-.35,1.5,{from:desde,to:3,inside:crema86,lining:cal,rail:'#f6f5f0',bay:Math.max(1,Math.round(l/2.4)),blind:'galeria'})]})
const vista=conjunto(1586,'F1586',{tone:crema86,trim:cal,hueco:[1.1,'persiana',.9,2.2,parda86],bajo:[1.3,'media',.6,2.3,parda86],plain:true,cap:['ático',0,.5,parda86],roofTone:'#d8c3a4',paso:3.2},(b,id)=>{
 if(id===2994)return {cap:['ático',0,.6,cal],caras:{16:{numbers:[[.5,14.7,'HOTEL VISTA ALEGRE',.34,'#b0623f']]}}}
 if(id===2985||id===2990)return {}
 const [f]=libre(b,3.3)
 return f?{caras:{[f.i]:id===2981?l=>({...balcon(l,1),local:true}):l=>balcon(l)}}:{}
})
// CP 1594 · casa baja: porche con borde de teja, puerta granate, rejas blancas.
const reja94=t=>reja(t,1.2,.8,2.1,'#f4f3ee')
const porche94=obra(1594,'F1594',{tone:cal,trim:cal,hueco:undefined,bajo:[1.2,'media',.8,2.1,'#ffffff','#f4f3ee'],plain:true,cap:['ático',0,.35,cal],roofTone:'#cfa07e',paso:3.4},{
 3023:{caras:{S:{ground:[reja94(.27),reja94(.74)],shades:[[.27,1.6,.4,'#c98058',0,0],[.74,1.6,.4,'#c98058',0,0]]}}},
 3026:{caras:{S:l=>({loggias:[porche(l,0,2.2,[[.3,1,.06,2.3,'portal','#7a2f33'],[.72,1.5,.8,2.1,'media','#ffffff','#f4f3ee']],{n:2,post:.4,inside:cal,lining:cal,guard:0})],crest:undefined})}},
 3025:{tone:'#f3e3dc'}
})
// CP 1654 · dos galerías blancas de postes finos hacia el mar.
const galeria=obra(1654,'F1654',{tone:cal,trim:cal,hueco:[1.2,'mallorquina',.9,2.2,'#f1f0ea'],bajo:[1.2,'media',.8,2.2,'#ffffff',cal],plain:true,cap:['ático',0,.3,cal],roofTone:'#e4e2da',paso:3.4},{
 3359:{caras:{1:l=>({loggias:[0,1].map(k=>porche(l,k,3.2,k?[[.2,1.6,.06,2.3,'galeria'],[.5,1.6,.06,2.3,'galeria'],[.8,1.6,.06,2.3,'galeria']]:[[.25,1.4,.7,2.2,'media','#ffffff',cal],[.5,1.8,.06,2.3,'portal',cal],[.78,1.4,.7,2.2,'media','#ffffff',cal]],{n:5,post:.13,inside:cal,lining:cal,rail:'#ffffff'}))})}},
 3358:{caras:{O:{ground:[puerta(.5,1,cal)]}}}
})
export const alzadosLinde=[...vista,...porche94,...galeria]

const blanco='#f8f6f0',canto='#e9e6dd',forja='#4f7f78'
export const limitesLinde=[
 // Baranda blanca sobre murete, abierta ante los escalones del hotel.
 ...cerca(1586,0,'F1586',{hasta:22.6,wall:[.55,.28,blanco,'viejo',canto],top:[.8,'barras','#f4f3ee',1.75],noRim:true,pilar:[0,.45,1.45,'#d9c6a2',canto],huecos:[paso(13.3,4.9)]}),
 ...cerca(1594,0,'F1594',{wall:[.6,.26,blanco,'viejo',canto],top:[.95,'forja',forja,1.7],noRim:true,pilar:[0,.42,1.75,blanco,canto],huecos:[hoja(12,1.2,1.7,forja,'forja'),porton(21,3.2,1.75,forja,'barras')]}),
 ...cerca(1654,0,'E',{wall:[.7,.28,blanco,'viejo',canto],noRim:true,seto:[1.6,.8,.1,.6],pilar:[0,.45,1.85,blanco,canto],huecos:[porton(8,3.2,1.75,'#f1efe8','barras')]})
]
