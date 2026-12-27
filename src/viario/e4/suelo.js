import {marcasLote} from '../marcas.js'
import {trazos,firmeSinAcera} from '../trazos.js'
import {gris} from '../e1/suelo.js'
import {senda,pista,sagunt,jaume,puntaMar,columbretes,columbretesMedio,vicent,xivert,almenaraSur,torreblanca,gimenoMar} from './secciones.js'

export function dibuja(view){
 const {viario:v,strip,paint,paving,height}=view
 if(!v.runs.get(jaume))return
 marcasLote(view)
 firmeSinAcera(view)
 const {marca,barra,rumbo,zigzag}=trazos(view)
 // Gran Avinguda: eje, línea de los aparcamientos y vados amarillos.
 for(const d of [-.13,.13]){marca(jaume,d,{w:.1,a:1978,b:1932});marca(jaume,d,{w:.1,a:1920,b:1835})}
 marca(jaume,-3.4,{a:1978,b:1946,trazo:1,paso:2});marca(jaume,3.4,{a:1978,b:1955,trazo:1,paso:2})
 zigzag(jaume,1945,1938,-3.7,-5);zigzag(jaume,1923,1916,-3.7,-5);zigzag(jaume,1952,1940,3.7,5)
 // Detenciones y sentidos de las calles de una dirección.
 barra(columbretes,-558.5,-2.1,2.7,.36);barra(columbretesMedio,-546,-1.5,1.5,.36)
 rumbo(columbretes,-735,-.6);rumbo(vicent,1880,-.6);rumbo(xivert,1905,-.6)
 rumbo(puntaMar,-222,0);rumbo(almenaraSur,1935,.2);barra(torreblanca,1941.6,-2.6,1.5,.36)
 marca(gimenoMar,.5,{a:-245,b:-284,trazo:2,paso:5.5})
 // Isleta entre los dos ramales de Gimeno Tomás.
 const isla=[[-233.6,1840.3],[-229.6,1841.5],[-226,1841.9],[-224.3,1843.3],[-224.6,1845.4],[-226.4,1846.8],[-228.4,1846.4]]
 const en=([x,z],h)=>[x,height(x,z)+h,z]
 for(let i=1;i<isla.length-1;i++)paving.tri(en(isla[0],.035),en(isla[i],.035),en(isla[i+1],.035),'#b7a588')
 isla.forEach((p,i)=>strip(paint,p,isla[(i+1)%isla.length],.22,0,.05,'#dcd8cc'))
 for(const id of [senda,pista,sagunt])gris(view,v.footpaths.get(id)||[],id===pista?3:id===senda?2.6:2.4,id===senda)
}
