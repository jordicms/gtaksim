// Cierres de Montemolino: qué muro, qué reja y qué puertas tiene cada finca y a qué
// calle abre. La línea y el sitio de cada puerta salen de scripts/parcelas-g/lindes.mjs.
// F: visto en la foto del Catastro. E: estimado por las casas vecinas.
// Mismas piezas que parcelasC/casco/vallas.js y parcelasF/norte/vallas.js.
import {tipos} from '../../parcelasF/norte/vallas.js'
const cal='#f8f6f0',crema='#ece0c8',ocre='#dcc08c',negro='#34383a',pardo='#4a3a30',gris='#8d9193',verde='#a9c492',tapa='#e9e6dd',bloque='#b9b8b2'
// La lámina de mampostería ya es parda: su tinte va casi blanco.
const careada='#f7f3ea',rojiza='#efd9cb',amarilla='#f7ecd0'
export const vallas=new Map()
const pon=(cps,source,calle,st,puertas='p C',extra={})=>{for(const cp of [cps].flat()){if(vallas.has(cp))throw Error('valla repetida '+cp);vallas.set(cp,{source,calle,st,puertas,...extra})}}
const {tapia,celosia,balaustre,barras,lamas}=tipos,seta=tipos.verde
const con=(t,h=1.813)=>({...t,seto:[h,.613,verde]})
const T='.',A='Montemolino',X='Alfons',M='Molinàs'
// Muro de piedra, liso o con reja encima. `h` es lo que levanta la piedra.
const pilar=(c,h=1.713)=>[.413,h,c,tapa,'mamposteria',4.8]
const piedra=(c=careada,h=1.713,hoja=[negro,'barras',1.713])=>({muro:[h,.313,c,'mamposteria'],jamba:[.413,h+.2,c,tapa,'mamposteria'],hoja})
const conReja=(c=careada,r=negro,hoja=[r,'barras',1.713])=>({muro:[.913,.313,c,'mamposteria'],reja:[.787,'barras',r,1.713],pilar:pilar(c,1.813),hoja})
const conCelosia=(c=careada,hoja=[cal,'lamasBlancas',1.813])=>({muro:[.913,.313,c,'mamposteria'],reja:[.787,'celosia',cal,1.713],pilar:pilar(c,1.813),hoja})
const malla=(c=bloque,h=.387,r='#4f6b57')=>({muro:[h,.213,c],reja:[1.313,'alambre',r,1.713],hoja:[r,'alambre',1.713]})

// ── Entrada y depósitos
pon([46,567],'F',T,con(malla()),'')
pon(10,'F',A,con(malla()),'C')
pon(4781,'F',A,conReja())
pon(4703,'F',T,con(malla(),1.613),'p C')

// ── Primer tramo de la avenida
pon(4698,'F',X,tapia(bloque,1.713,[gris,'lisa',1.813]))
pon(4739,'F',A,celosia(cal,cal),'p')
pon(4738,'F',A,{muro:[.613,.213,cal],pilar:[.387,1.213,cal,tapa,undefined,3.2],hoja:[cal,'barras',1.213]})
pon(4740,'F',A,tapia('#e3e2dc',1.213,[cal,'barras',1.513]))
pon(4741,'F',A,conReja())
pon(4742,'F',A,tapia(cal,1.013,[negro,'lamas',1.613]))
pon(4743,'F',A,conReja())
pon(4774,'F',A,celosia(ocre,cal,[cal,'lamasBlancas',1.813]))
pon(4773,'F',A,piedra(careada,1.613,[gris,'lisa',1.813]))
pon(4775,'F',A,piedra(careada,1.613,[negro,'barras',1.813]))
pon(4776,'F',A,piedra(careada,1.913,[pardo,'liston',1.913]))

// ── Alfons XIII
pon(4699,'F',X,con(tapia('#b9775f',1.413,[negro,'lamas',1.713])))
pon(4700,'F',X,{...conReja(careada,negro),jamba:[.413,1.913,cal,tapa]})
pon(4701,'F',X,tapia(cal,1.613,[negro,'barras',1.913]))
pon(4729,'F',X,con(tapia(bloque,1.413,[gris,'lisa',1.713])))
pon(4730,'F',X,barras(crema,gris))
pon(4731,'E',X,con(piedra(careada,1.213)))
pon(4732,'F',X,{...celosia('#d9ccb0',cal,[gris,'lisa',1.913])})
pon(4733,'F',X,conReja(careada,negro))
pon(4734,'F',X,conReja(careada,negro),'p G')
pon(4736,'F',X,{muro:[.413,.213,crema],reja:[1.313,'liston',pardo,1.713],hoja:[pardo,'liston',1.713]})
pon(4737,'F',X,conReja(rojiza,negro))
pon(4744,'F',X,balaustre())
pon(4746,'E',X,balaustre())

// ── La curva alta y la bajada
pon(4706,'F',A,balaustre(bloque,[negro,'barras',1.613]))
pon(4707,'F',A,piedra(careada,1.413))
pon(4708,'F',A,tapia(cal,1.413,[cal,'lisa',1.713]))
pon(4710,'F',A,barras(cal,cal,[pardo,'liston',1.813]),'p')
pon(4711,'F',A,{muro:[.913,.213,'#b9775f','ladrillo'],hoja:[negro,'barras',1.413]})
pon(4712,'F',A,piedra(careada,1.413,[gris,'lamas',1.813]))
pon(4713,'F',A,balaustre(crema,[negro,'barras',1.613]))
pon([4745,4747],'F',A,balaustre())
pon(4748,'F',A,balaustre(cal,[negro,'barras',1.613]))
pon(4750,'F',A,tapia(cal,.913,[negro,'barras',1.413]),'C')
pon(4763,'F',A,conReja(),'p C',{saca:1.8})
pon(4764,'F',A,{...barras('#e0b7a0',gris),hoja:[gris,'lamas',1.813]},'p C',{saca:1.8})
pon(4765,'F',A,{muro:[.913,.213,cal],reja:[.813,'liston','#8c8172',1.813],jamba:[.387,1.813,cal,tapa],hoja:[cal,'lamasBlancas',1.813]})
pon(4766,'F',A,piedra(careada,1.913))
pon(4767,'F',A,con(barras(cal,'#3f6a55')))
pon(4768,'F',A,{...balaustre(),muro:[.913,.313,careada,'mamposteria']})
pon(4784,'F',A,tapia(cal,1.713,[cal,'lamasBlancas',1.813]),'p C',{saca:1.5})
pon(541,'F',T,con(barras(cal,negro)))
pon(540,'E',T,malla(),'C')

// ── El bucle del oeste
pon(4714,'F',A,piedra(careada,1.013))
pon(4715,'E',A,piedra(careada,1.213))
pon(4716,'E',A,{muro:[.913,.213,'#c8694a'],reja:[.787,'lamasBlancas',cal,1.713],pilar:[.413,1.813,'#c8694a',tapa,undefined,4.8],hoja:[cal,'lisa',1.813]},'p')
pon(4749,'F',A,tapia('#ecd59a',1.413,[negro,'barras',1.713]))
pon(4753,'F',A,piedra(careada,1.613,[gris,'lisa',1.913]))
pon(4754,'F',A,conCelosia())
pon(4756,'F',T,con(malla()),'')
pon(4758,'F',A,celosia(cal,cal,[pardo,'liston',1.813]))
pon(4759,'F',A,celosia(cal,cal))
pon(4760,'F',A,tapia(cal,1.513,[pardo,'liston',1.813]))
pon(4761,'F',A,conReja(amarilla,cal))
pon(4762,'F',A,piedra(careada,1.413,[cal,'lamasBlancas',1.813]))
pon(4778,'F',A,tapia(cal,1.513,[pardo,'liston',1.813]))
// Caliza gris con malla encima y adelfas detrás.
pon(4779,'F',A,con({...piedra('#e0e6ee',1.213),reja:[.613,'alambre',gris,1.813]},2.013))
pon(4780,'F',A,piedra(amarilla,1.513,[cal,'lamasBlancas',1.813]),'p p C')
pon(4782,'F',A,conReja(careada,negro))

// ── El Molinàs
pon(4719,'F',M,con(malla(crema,.813,'#3f5a49')))
pon(4720,'F',M,barras(crema,negro,[negro,'lisa',1.813]))
pon(4721,'F',M,balaustre('#ecd59a',[negro,'barras',1.713]))
pon(4722,'F',M,tapia(ocre,1.613,[gris,'lisa',1.813]))
pon(4723,'F',M,barras(cal,negro))
pon(4724,'F',M,piedra(careada,1.413,[negro,'lamas',1.813]),'p')
pon(4864,'F',M,barras('#e6c2ab',negro))
pon(4865,'F',M,malla(bloque,.813,gris))
pon(4866,'F',M,celosia(crema,cal))
pon(4867,'F',M,barras('#e0b0a4',negro))
pon(4868,'F',M,{muro:[.713,.213,'#a89880','laja'],reja:[.987,'lamasBlancas',cal,1.813],jamba:[.387,1.813,cal,tapa],hoja:[cal,'lamasBlancas',1.813]})
export const fincas=[...vallas.keys()]
