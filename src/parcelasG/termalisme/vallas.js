// Cierres de Termalisme: qué muro, qué reja y qué puertas tiene cada finca y a qué
// calle abre. La línea y el sitio de cada puerta salen de scripts/parcelas-g/lindes.mjs.
// F: visto en la foto del Catastro. E: estimado por las casas vecinas.
import {tipos} from '../../parcelasF/norte/vallas.js'
const cal='#f8f6f0',negro='#34383a',verde='#a9c492',tapa='#e9e6dd',bloque='#b9b8b2',rojo='#a3262c'
const careada='#f7f3ea',rojiza='#d3a596'
export const vallas=new Map()
const pon=(cp,source,calle,st,puertas='p C')=>vallas.set(cp,{source,calle,st,puertas})
const {tapia}=tipos,con=(t,h=1.813)=>({...t,seto:[h,.613,verde]})
const T='.'
const malla=(c=bloque,h=.387,r='#4f6b57')=>({muro:[h,.213,c],reja:[1.313,'alambre',r,1.713],hoja:[r,'alambre',1.713]})

// Muro bajo de piedra vieja, con pilares de ladrillo junto a la puerta.
const viejo={muro:[.913,.313,careada,'mamposteria'],jamba:[.413,1.713,'#b9775f',tapa,'ladrillo'],hoja:[negro,'barras',1.713]}
pon(1,'F',T,{...viejo,hoja:[rojo,'barras',1.813]},'C')
pon(22,'F',T,con(viejo,1.413),'p')
pon(502,'F',T,viejo)
// El pinar: seto alto, y el muro naranja de almenas.
pon(13,'E',T,con(malla(),1.813))
pon(14,'F',T,tapia('#deb588',1.113,[cal,'barras',1.613]))
// Piedra rojiza y reja de forja negra.
pon(640,'F',T,{muro:[.913,.313,rojiza,'mamposteria'],reja:[.913,'barras',negro,1.813],pilar:[.413,2.013,rojiza,tapa,'mamposteria',4.8],hoja:[negro,'barras',1.913]})
pon(1450,'F',T,con(malla(bloque,.387,negro)))
pon(1513,'F',T,{muro:[.613,.213,cal],reja:[1.013,'barras',negro,1.613],hoja:[negro,'barras',1.713]})
pon(1618,'F',T,{muro:[.613,.213,'#e3cb84'],reja:[.413,'celosia','#f1e3b4',1.013],hoja:[negro,'barras',1.013]},'p')
pon(1620,'F',T,{muro:[.513,.213,cal],reja:[.813,'barras',negro,1.313],pilar:[.387,1.413,cal,tapa,undefined,4.8],hoja:[negro,'barras',1.313]},'p')
// Brezo de suelo a techo y el ciprés recortado por encima.
pon(1657,'F',T,{muro:[.213,.213,bloque],reja:[1.413,'brezo','#9a8468',1.713],seto:[2.813,.813,verde],hoja:[negro,'barras',1.713]},'C')
export const fincas=[...vallas.keys()]
