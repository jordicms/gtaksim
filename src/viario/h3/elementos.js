import * as v from './secciones.js'

const cada=(a,b,paso)=>{const n=Math.max(1,Math.round((b-a)/paso));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)}
export function elementos({run,row,place}){
 // Postes de madera de la línea, vistos en la calle.
 for(const [id,s,d]of [[v.camiVell,14,3.7],[v.camiVell,70,-3.6],[v.camiVell,140,-3.7],[v.roig,250,3.7],[v.roig,315,-3.6],[v.xiva,214,-3.5]])place(run(id),s,d,'poste')
 // En las fotos de fachada hay farolas de columna junto al muro. La separación,
 // de unos 40 m, es estimada.
 for(const [id,k,a,b]of [[v.camiVell,-1,24,424],[v.roig,1,30,490],[v.xiva,-1,20,320],[v.cirerer,-1,30,118],[v.cirererSur,-1,16,150],
   [v.cirererAlto,-1,20,150],[v.ferrer,1,30,160],[v.puro,1,60,410],[v.safanoriero,-1,20,130],[v.cantereres,1,20,150],[v.barranc,-1,30,300]])
   row(run(id),k,'tapia','lamp',cada(a,b,40),-k)
}
