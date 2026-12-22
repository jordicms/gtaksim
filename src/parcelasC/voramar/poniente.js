import {obra,conjunto,libre,hueco} from './obra.js'
import {cal,ferro,nogal,porche,puerta,lama,persiana,vidrio,reja,garaje,repetir} from './estilo.js'

// Dinamarca, Suècia, Holanda y la Rambla: chalés de poniente.
const parda='#a98b75',arcilla='#d58a5e',amarillo='#f0d27c',crema='#efe3ca'
const ps=(b,o={})=>Object.fromEntries(b.map(id=>[id,o]))
// CP 1527 · casa blanca a dos aguas con balcón, arco y emparrado.
const arco27=obra(1527,'F1527',{tone:cal,trim:cal,hueco:[1.1,'mallorquina',.9,2.2,nogal],plain:false,teja:true,eave:.4,roofTone:arcilla},{2308:{techo:['dos','S',1.7,.4,arcilla],
 caras:{S:l=>({loggias:[porche(l,0,2,[[.3,1.8,.06,2.35,'galeria'],[.72,1.1,.06,2.4,'arco',nogal]],{n:4,post:.5,inside:cal,lining:cal,guard:0})],rails:[[.5,l*.5,1,'barras',ferro,1,1]],upper:[lama(.14),vidrio(.4,1.6,.06,2.3),vidrio(.6,1.6,.06,2.3),lama(.86)]})}}})
// CP 1569 · blanca, teja a cuatro aguas y dos chimeneas.
const chimeneas=obra(1569,'F1569',{tone:cal,trim:'#b9d3e2',hueco:[1.3,'mallorquina',.9,2.2,nogal],plain:false,teja:true,eave:.65,roofTone:arcilla},{
 2907:{techo:['cuatro','S',2,.65,arcilla],caras:{0:l=>({loggias:[porche(l,0,2,[[.5,2.6,.06,2.4,'galeria']],{n:3,post:.3,inside:cal,lining:cal,guard:0})],flues:[[.2,3,2.6,.9,cal,arcilla],[.95,4,2.6,.8,cal,arcilla]]}),13:{}}}
})
// CP 1570 · cuatro casas malva: balaustrada blanca, chimeneas de ladrillo,
// tejado oscuro y ático acristalado.
const malva='#c79a92',oscura='#5d4a44'
const malvas=conjunto(1570,'F1570',{tone:malva,trim:cal,hueco:[1.2,'persiana',.9,2.2,'#fbfaf5'],bajo:[1.5,'media',.4,2.3,'#ffffff',cal],plain:false,teja:true,eave:.5,roofTone:oscura,paso:3},(b,id)=>{
 const front=libre(b,5)[0],caras={}
 const light=id>=2915&&id<=2918||id===2912
 if(b.levels===2&&front)caras[front.i]=l=>({ground:[vidrio(.3,2.6,.06,2.4),vidrio(.74,2,.06,2.4)],loggias:[porche(l,1,1.5,[[.35,2.2,.06,2.3,'galeria'],[.8,1,.06,2.3,'galeria']],{t:.5,w:l*.62,post:.2,inside:malva,lining:cal,kind:'balaustre',rail:cal})],shades:[[.4,l*.5,1,'#f2efe6',0,0]],flues:[[.12,1.6,2.4,.9,malva,'#8a4b3a']]})
 return b.levels===3?{caras,roofTone:light?parda:oscura,tone:'#e9e4da',hueco:[1.8,'media',.5,2.2,'#ffffff'],eave:.25}:{caras,roofTone:light?parda:oscura}
})
// CP 1578 · amarilla de molduras blancas: fajas en el zócalo, columnas en la
// entrada y galería de balaustres.
const vainilla='#eed98f',moldura={tone:vainilla,trim:cal,hueco:[1.3,'media',.7,2.3,'#ffffff'],bajo:[1.5,'media',.7,2.3,'#ffffff',cal],plain:false,teja:true,eave:.55,roofTone:parda,belt:cal}
const vainilla78=obra(1578,'F1578',moldura,{2958:{techo:['cuatro','E',2,.55,parda],caras:{16:l=>({strips:[[.02,.6,'#b7aea2','sillar',0,1],[.98,.6,'#b7aea2','sillar',0,1]],
  loggias:[porche(l,0,1.6,[[.5,1.5,.06,2.5,'portal',nogal]],{t:.5,w:3.4,n:4,post:.24,inside:vainilla,lining:cal,guard:0})],ground:[vidrio(.12,1.7,.7,2.3),vidrio(.28,1.7,.7,2.3),vidrio(.72,1.7,.7,2.3),vidrio(.88,1.7,.7,2.3)],
  upper:[vidrio(.12,1.3,.7,2.3),vidrio(.28,1.8,.06,2.3),vidrio(.5,2,.06,2.3),vidrio(.72,1.8,.06,2.3),vidrio(.88,1.3,.7,2.3)],rails:[[.5,3.6,1,'balaustre',cal,1,1],[.28,2.4,.6,'balaustre',cal,1,1],[.72,2.4,.6,'balaustre',cal,1,1]],ledges:[[.5,l,.6,.12,.12,cal],[.5,l,1.2,.05,.06,'#dcc87c'],[.5,l,1.8,.05,.06,'#dcc87c'],[.5,l,2.4,.05,.06,'#dcc87c']]})}}})
// CP 1579 a 1585 · casitas amarillas de una y dos plantas con porche y
// barandilla blanca.
const casita={tone:amarillo,trim:cal,hueco:[1.1,'mallorquina',.9,2.2,'#4f7a5a'],bajo:[1.1,'media',.9,2.2,'#ffffff',cal],plain:false,teja:true,eave:.4,roofTone:arcilla}
const porche1=(l,k=0)=>({loggias:[porche(l,k,1.7,[[.3,1.2,.8,1.5,'mallorquina','#4f7a5a'],[.7,1,.06,2.3,'portal','#4f7a5a']],{n:3,post:.24,inside:amarillo,lining:cal,guard:.85,rail:cal,walkIn:undefined})]})
const alto=l=>({...porche1(l),rails:[[.5,l-.5,.9,'barras',cal,1,1]],upper:[lama(.28,1.1,.9,2.2,'#4f7a5a'),vidrio(.68,1.4,.06,2.3)]})
const casitas=[
 ...obra(1579,'F1579',casita,{2963:{techo:['cuatro','O',1.2,.4,arcilla],caras:{1:l=>porche1(l)}}}),
 ...obra(1580,'F1580',casita,{2967:{techo:['cuatro','S',1.3,.4,arcilla],caras:{0:alto}},2965:{plain:true,cap:['barras',2,.9,cal]}}),
 ...obra(1581,'F1581',casita,{2969:{plain:true,teja:undefined,cap:['balaustre',3,.85,cal],caras:{0:l=>porche1(l)}},2971:{plain:true,cap:['balaustre',2,.85,cal]}}),
 ...obra(1582,'F1582',casita,{2972:{techo:['dos','S',1.4,.4,arcilla],caras:{1:alto}}}),
 ...obra(1583,'F1583',{...casita,roofTone:'#b9b6ae'},{2974:{caras:{1:l=>porche1(l)}}}),
 ...obra(1584,'F1584',casita,{2976:{techo:['dos','S',1.4,.4,arcilla],caras:{1:alto}}}),
 ...obra(1585,'F1585',casita,{2978:{techo:['dos','S',1.4,.4,arcilla],caras:{1:alto}}})
]
// CP 1595 y 1601 · chalés pareados de Suècia y Holanda: crema, porche de
// columnas, teja parda y pérgola de madera en el ático de algunos.
const chales=cp=>conjunto(cp,'F'+cp,{tone:crema,trim:'#f6efe0',hueco:[1.3,'persiana',.8,2.2,'#fbfaf5'],bajo:[1.6,'media',.5,2.3,'#ffffff',cal],plain:false,teja:true,eave:.55,roofTone:cp===1595?'#8f7567':parda,paso:3.4},(b,id)=>{
 const open=libre(b,4.8),caras={},tone=[crema,'#f1e8d6','#ead9b8'][Math.floor(id/7)%3]
 if(b.levels===1)for(const f of open.slice(0,1))caras[f.i]=l=>({loggias:[porche(l,0,1.7,[[.28,1.1,.06,2.35,'portal',cal],[.68,2,.06,2.35,'galeria']],{n:3,post:.32,inside:tone,lining:cal,guard:0})]})
 else for(const f of open.slice(0,2))caras[f.i]=l=>({ground:[vidrio(.28,2,.06,2.35),vidrio(.72,1.6,.5,2.3)],rails:[[.3,Math.min(3,l*.45),.9,'balaustre',cal,1,1]],upper:[vidrio(.3,1.8,.06,2.3),persiana(.74,1.4)]})
 return {tone,caras,...(b.levels===1&&open.length?{plain:true,cap:['balaustre',3,.85,cal]}:{})}
})
// CP 1606 · mismo tipo, con la terraza de balaustres sobre el porche.
const pareadas6=conjunto(1606,'F1606',{tone:'#efe6d2',trim:'#f6efe0',hueco:[1.5,'persiana',.7,2.2,'#fbfaf5'],bajo:[1.8,'media',.06,2.35,'#ffffff',cal],plain:false,teja:true,eave:.5,roofTone:parda,paso:3.4},(b,id)=>({
 caras:Object.fromEntries(libre(b,5.4).slice(0,1).map(f=>[f.i,l=>({ground:[puerta(.2,1.1,cal),vidrio(.55,2.6,.06,2.35),vidrio(.86,1.2)],loggias:l>6?[porche(l,0,1.8,[[.2,1.1,.06,2.35,'portal',cal],[.62,2.8,.06,2.35,'galeria']],{n:3,post:.36,inside:'#efe6d2',lining:cal,guard:0})]:undefined})])),
 ...(b.levels===1&&libre(b,3).length?{plain:true,cap:['balaustre',3,.85,cal]}:{})}))
// CP 1596 · casas de la Rambla, una de teja granate y otra con azotea verde.
const rambla=obra(1596,'F1596',{tone:cal,trim:cal,hueco:[1.3,'persiana',.8,2.2,'#fbfaf5'],bajo:[1.5,'media',.6,2.3,'#ffffff',cal],plain:false,teja:true,eave:.45,roofTone:'#7a4a42',paso:3.6},{
 ...ps([3069,3070,3068],{plain:true,teja:undefined,cap:['barras',4,.95,'#e9ebea'],roofTone:'#5f7d63'}),
 3072:{caras:{9:l=>({loggias:[porche(l,0,1.8,[[.5,2.4,.06,2.4,'galeria']],{n:3,post:.34,inside:cal,lining:cal,guard:0})]})}},
 3069:{plain:true,teja:undefined,cap:['barras',4,.95,'#e9ebea'],roofTone:'#5f7d63',caras:{0:l=>({loggias:[0,1].map(k=>porche(l,k,1.8,repetir(3,t=>[t,2,.06,2.3,'galeria']),{n:4,post:.3,inside:cal,lining:cal,rail:'#e9ebea'}))})}}
})
// CP 1600 · crema con escalera exterior y dos faldones que se cruzan.
const faldones=obra(1600,'F1600',{tone:'#efe6d2',trim:'#e9c79a',hueco:[1.2,'mallorquina',.9,2.2,'#5d7f9a'],bajo:[1.3,'media',.9,2.2,'#ffffff',ferro],plain:false,teja:true,eave:.55,roofTone:arcilla},{
 3075:{techo:['dos','N',1.5,.55,arcilla],caras:{1:l=>({loggias:[porche(l,1,1.6,[[.5,1.8,.06,2.3,'galeria']],{n:2,post:.24,inside:'#efe6d2',lining:cal,rail:cal})]})}},3074:{techo:['dos','S',.7,.55,arcilla]}
})
export const alzadosPoniente=[...arco27,...chimeneas,...malvas,...vainilla78,...casitas,...chales(1595),...chales(1601),...pareadas6,...rambla,...faldones]
