import {plantas} from './plantas.js'
import {catalogo,puerta,garaje,hueco,fila,antepecho,blanco,humo} from '../parcelasB2/fincas.js'
import {pane} from '../parcelasB3/casas.js'

// The works units on the slip road of Font Tallada, side by side.
const f=catalogo(plantas)
const chapa='#c9cfd1',azul='#3f5c86'
const cinta=(t,w,c=azul)=>pane(t,w,'galeria',.85,2.35,c)
export const naves=[
 ...f(4939,chapa,{16867:{1:{tone:chapa,upper:[],cap:['ático',0,1.1,'#dfe3e4']}},16865:{7:{ground:[garaje(.35,3.6),puerta(.75,1)],upper:[],cap:antepecho(chapa,.6)}},16866:{}},{paso:4.2}),
 ...f(4940,'#e0d2a6',{16868:{2:{trim:'#d6dbdd',upper:[],cap:['ático',0,1.6,chapa]}},16869:{2:{trim:'#d6dbdd',upper:[hueco(.3,1.2,humo),hueco(.7,1.2,humo)],cap:['ático',0,1.6,chapa]}}},{paso:3.6,alto:{16868:2}}),
 ...f(4941,'#dfd8c9',{
   16870:{14:{trim:'#ece7db',belt:'#ece7db',upper:[.1,.27,.44,.6,.76,.91].map((t,k)=>cinta(t,2.7,k%2?'#7d97ad':azul)),cap:['ático',0,1,'#dfd8c9']},2:{trim:'#ece7db',belt:'#ece7db',upper:[.2,.5,.8].map(t=>cinta(t,2.7)),cap:['ático',0,1,'#dfd8c9']},17:{upper:fila(5,1.6)}},
   16871:{0:{trim:'#8b979f',upper:[.1,.3,.5,.7,.9].map(t=>pane(t,1.7,'galeria',.08,2.9,azul)),cap:['ático',0,1,'#dfd8c9']}},
   16872:{1:{tone:'#d9d4c6',upper:[],cap:['ático',0,1,chapa]},7:{tone:'#d9d4c6',ground:[],upper:[],cap:['ático',0,1,chapa]},8:{tone:'#d9d4c6',ground:[],upper:[]},9:{tone:'#d9d4c6',ground:[],upper:[]}}},{paso:3.5}),
 ...f(4942,'#bdb8ad',{
   16873:{5:{upper:[hueco(.5,1.8,humo)],ground:[puerta(.5,1.2,humo)],cap:['ático',0,1,chapa]},0:{ground:[],upper:[]}},
   16874:{0:{trim:'#cbc6bb',upper:[],cap:['ático',0,1.5,chapa]},7:{trim:'#cbc6bb',upper:[],cap:['ático',0,1.5,chapa]}},16875:{}},{paso:4.2})
]
