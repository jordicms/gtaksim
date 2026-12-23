import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {gris} from '../e1/suelo.js'
import {muros} from './muros.js'
import {senda,pista,jaume,jaumeSur,gimeno,azahar,astoriaMar,callejon,barraques,barraquesMar} from './secciones.js'

export function dibuja(view){
 const {viario:v}=view
 if(!v.runs.get(jaume))return
 marcasLote(view)
 firmeSinAcera(view)
 muros(view)
 const {marca,barra,rumbo,alto,treinta,zigzag}=trazos(view)
 // Gran Avinguda: eje discontinuo y vados amarillos junto al restaurante.
 marca(jaumeSur,0,{a:1467,b:1452,trazo:2,paso:5});for(const d of [-1.5,1.5])marca(jaumeSur,d,{a:1440,b:1452,trazo:1.8,paso:3})
 marca(jaume,0,{trazo:2,paso:5})
 zigzag(jaume,1606,1586,3.7,5);zigzag(jaume,1560,1550,3.7,5);zigzag(jaume,1594,1575,-3.7,-5)
 // Gimeno Tomás junto al campo de fútbol: eje, 30 y línea de detención.
 marca(gimeno,0,{trazo:2,paso:5.5})
 treinta(gimeno,-906,2);barra(gimeno,-856,.3,3.6,.36)
 // Una raya discontinua separa la banda de paso en las calles estrechas.
 marca(azahar,1.5,{trazo:1.6,paso:2.6});marca(barraquesMar,-1.75,{trazo:1.4,paso:2.6})
 for(const z of [1557,1591,1616])rumbo(callejon,z,-.35)
 zigzag(callejon,1551,1557,1.4,2.7);zigzag(callejon,1592,1611,1.4,2.7)
 alto(astoriaMar,-190.5,-3.2,3.2);barra(barraques,-431,-2.4,2.4,.36)
 for(const id of [senda,pista])gris(view,v.footpaths.get(id)||[],id===senda?2.6:3,id===senda)
}
