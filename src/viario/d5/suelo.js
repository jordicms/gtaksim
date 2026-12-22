import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera,amarillo} from '../trazos.js'
import {sendaFerrocarril} from '../ferrocarril.js'
import {vila,cervantesMar,cervantesPlaza,ferro,jaume,romeretsFin,albaceteNorte,albacete,vents} from './secciones.js'

export function dibuja(view){
 const {viario:v}=view
 if(!v.runs.get(cervantesMar))return
 marcasLote(view)
 firmeSinAcera(view)
 const t=trazos(view),{run,marca,barra,rumbo,alto,treinta,zigzag,cebreado}=t

 // Ferrocarril: senda de dos bandas y 30 en la calzada.
 sendaFerrocarril(view,t,run(ferro),720,900)
 for(const z of [863,765])treinta(ferro,z,0)

 // Gran Avinguda: doble raya continua, dársena y zona amarilla junto a Vila-real.
 for(const d of [-.13,.13])marca(jaume,d,{w:.1})
 zigzag(jaume,798,769,-3.3,-4.95)
 zigzag(jaume,896.5,883.5,3.3,4.95)
 for(const z of [745.5])barra(jaume,z,-5.1,-3.2,.12,amarillo)
 rumbo(jaume,735,1.6);rumbo(jaume,735,-1.6,0,true)
 rumbo(jaume,881,1.6);rumbo(jaume,881,-1.6,0,true)

 // Cervantes: STOP al llegar a la avenida, por los dos lados.
 alto(cervantesMar,-411,-1.9,2.6)
 barra(cervantesPlaza,-425.4,-2,0,.36)
 marca(cervantesPlaza,.55,{a:-426,b:-436})
 cebreado(cervantesMar,-156,-161.5,1.3,2.7)
 rumbo(cervantesMar,-222,-.8);rumbo(cervantesMar,-335,-.3)

 // Vila-real: raya de aparcamiento a la derecha y STOP en la avenida.
 marca(vila,1.25,{a:-221.5,b:-271,trazo:1.8,paso:3.6})
 marca(vila,.48,{a:-286,b:-311,trazo:1.8,paso:3.6})
 alto(vila,-408,-2.2,2.2)
 barra(vila,-143.5,-2.2,2.4,.36)
 rumbo(vila,-205,-.6);rumbo(vila,-325,-.4)

 // Quatre Vents: banda blanca de aparcamiento a la izquierda.
 marca(vents,-2.05,{a:-714.5,b:-648.5,trazo:2.2,paso:4})
 marca(vents,2.05,{a:-644,b:-631,trazo:1.8,paso:3.4})
 rumbo(vents,-722,.35);rumbo(vents,-655,.35)
 rumbo(romeretsFin,734,0)
 marca(albaceteNorte,-.9,{a:777,b:783.5,trazo:1.8,paso:3.2})
 marca(albacete,-1.7,{a:817,b:828,trazo:1.8,paso:3.2})
}
